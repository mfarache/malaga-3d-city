/**
 * Fetch IGN PNOA-LiDAR derived rasters for the Málaga 3D Digital Twin (open data):
 *  1. MDT (Elevacion25830_5) — 5 m LiDAR terrain -> resampled into terrain_grid.json (25 m local grid)
 *  2. MDS normalized building heights (mdsn_e025, 2.5 m) -> per-building real height (b.h)
 *
 * Services (WCS 2.0.1, native CRS EPSG:3042/25830, axis order y x):
 *   https://servicios.idee.es/wcs-inspire/mdt?version=2.0.1&request=GetCoverage&service=WCS
 *   https://wcs-mds.idee.es/mds?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage
 *
 * Outputs:
 *   public/data/terrain_grid.json        (replaced with LiDAR MDT, 401x401 @ 25 m, ±5 km)
 *   public/data/malaga_buildings_compact.json (adds h: real height in meters)
 */

import fs from 'node:fs';
import path from 'node:path';
import { geoMercator } from 'd3-geo';

const DATA_DIR = path.resolve('public/data');

const ORIGIN = { lat: 36.7218, lon: -4.4214 };
const SCALE = 6378137 * Math.cos(ORIGIN.lat * Math.PI / 180);
const projection = geoMercator().center([ORIGIN.lon, ORIGIN.lat]).scale(SCALE).translate([0, 0]);

const TERRAIN_HALF = 5000; // meters around origin
const TERRAIN_N = 401;     // 25 m grid
const MDT_RES = 5;         // meters
const MDS_RES = 2.5;       // meters

// WGS84 -> UTM zone 30N (EPSG:25830)
function utm30(lat, lon) {
  const a = 6378137, f = 1 / 298.257223563, k0 = 0.9996;
  const e2 = f * (2 - f), ep2 = e2 / (1 - e2);
  const phi = lat * Math.PI / 180, lam = lon * Math.PI / 180;
  const lam0 = (-3) * Math.PI / 180; // zone 30 central meridian
  const N = a / Math.sqrt(1 - e2 * Math.sin(phi) ** 2);
  const T = Math.tan(phi) ** 2;
  const C = ep2 * Math.cos(phi) ** 2;
  const A = Math.cos(phi) * (lam - lam0);
  const M = a * ((1 - e2 / 4 - 3 * e2 ** 2 / 64 - 5 * e2 ** 3 / 256) * phi
    - (3 * e2 / 8 + 3 * e2 ** 2 / 32 + 45 * e2 ** 3 / 1024) * Math.sin(2 * phi)
    + (15 * e2 ** 2 / 256 + 45 * e2 ** 3 / 1024) * Math.sin(4 * phi)
    - (35 * e2 ** 3 / 3072) * Math.sin(6 * phi));
  const x = k0 * N * (A + (1 - T + C) * A ** 3 / 6 + (5 - 18 * T + T ** 2 + 72 * C - 58 * ep2) * A ** 5 / 120) + 500000;
  const y = k0 * (M + N * Math.tan(phi) * (A ** 2 / 2 + (5 - T + 9 * C + 4 * C ** 2) * A ** 4 / 24
    + (61 - 58 * T + T ** 2 + 600 * C - 330 * ep2) * A ** 6 / 720));
  return [x, y];
}

function localToLonLat(x, z) {
  return projection.invert([x, -z]);
}

// ---------------------------------------------------------------------------
// Minimal uncompressed 16-bit GeoTIFF strip reader (single band, little endian)
// ---------------------------------------------------------------------------
function readTiff16(buf) {
  const ifd = buf.readUInt32LE(4);
  const n = buf.readUInt16LE(ifd);
  const tags = {};
  const typeSize = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 12: 8 };
  for (let i = 0; i < n; i++) {
    const o = ifd + 2 + i * 12;
    const tag = buf.readUInt16LE(o);
    const type = buf.readUInt16LE(o + 2);
    const count = buf.readUInt32LE(o + 4);
    let off = o + 8;
    if (typeSize[type] * count > 4) off = buf.readUInt32LE(o + 8);
    const vals = [];
    for (let k = 0; k < count; k++) {
      if (type === 3) vals.push(buf.readUInt16LE(off + k * 2));
      else if (type === 4) vals.push(buf.readUInt32LE(off + k * 4));
      else if (type === 12) vals.push(buf.readDoubleLE(off + k * 8));
      else vals.push(buf[off + k]);
    }
    tags[tag] = count === 1 ? vals[0] : vals;
  }
  const W = tags[256], H = tags[257], bps = tags[258];
  const offs = Array.isArray(tags[273]) ? tags[273] : [tags[273]];
  const counts = Array.isArray(tags[279]) ? tags[279] : [tags[279]];
  const data = new Int16Array(W * H);
  let row = 0;
  for (let s = 0; s < offs.length; s++) {
    const rowsInStrip = counts[s] / (W * (bps / 8));
    for (let r = 0; r < rowsInStrip && row < H; r++, row++) {
      const src = offs[s] + r * W * 2;
      for (let x = 0; x < W; x++) data[row * W + x] = buf.readInt16LE(src + x * 2);
    }
  }
  const tie = tags[33922] || [0, 0, 0, 0, 0, 0];
  const scale = tags[33550] || [1, 1, 0];
  return { W, H, data, xMin: tie[3], yMax: tie[4], dx: scale[0], dy: scale[1] };
}

function sampleRaster(r, x, y) {
  const col = (x - r.xMin) / r.dx;
  const row = (r.yMax - y) / r.dy;
  const c0 = Math.floor(col), r0 = Math.floor(row);
  if (c0 < 0 || r0 < 0 || c0 >= r.W - 1 || r0 >= r.H - 1) return null;
  const tx = col - c0, ty = row - r0;
  const v00 = r.data[r0 * r.W + c0];
  const v10 = r.data[r0 * r.W + c0 + 1];
  const v01 = r.data[(r0 + 1) * r.W + c0];
  const v11 = r.data[(r0 + 1) * r.W + c0 + 1];
  return (v00 * (1 - tx) + v10 * tx) * (1 - ty) + (v01 * (1 - tx) + v11 * tx) * ty;
}

async function fetchCoverage(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'malaga-3d-twin/1.0 (educational project)' } });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`WCS ${res.status}: ${txt.slice(0, 300)}`);
  }
  const ct = res.headers.get('content-type') || '';
  if (!ct.includes('tiff')) {
    const txt = await res.text();
    throw new Error(`WCS unexpected content-type ${ct}: ${txt.slice(0, 300)}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  return readTiff16(buf);
}

// ---------------------------------------------------------------------------
// 1. LiDAR terrain (MDT 5 m) -> local 25 m grid
// ---------------------------------------------------------------------------
async function fetchMdt() {
  const corners = [
    localToLonLat(-TERRAIN_HALF, -TERRAIN_HALF),
    localToLonLat(TERRAIN_HALF, TERRAIN_HALF)
  ].map(([lon, lat]) => utm30(lat, lon));
  const xMin = Math.floor(Math.min(corners[0][0], corners[1][0]) / MDT_RES) * MDT_RES - 50;
  const xMax = Math.ceil(Math.max(corners[0][0], corners[1][0]) / MDT_RES) * MDT_RES + 50;
  const yMin = Math.floor(Math.min(corners[0][1], corners[1][1]) / MDT_RES) * MDT_RES - 50;
  const yMax = Math.ceil(Math.max(corners[0][1], corners[1][1]) / MDT_RES) * MDT_RES + 50;
  console.log(`MDT (LiDAR 5m): x ${xMin}..${xMax} y ${yMin}..${yMax} (${((xMax - xMin) / MDT_RES)}x${((yMax - yMin) / MDT_RES)} px)`);

  const url = `https://servicios.idee.es/wcs-inspire/mdt?version=2.0.1&request=GetCoverage&service=WCS` +
    `&COVERAGEID=Elevacion25830_5&FORMAT=GEOTIFFINT16` +
    `&SUBSET=y(${yMin},${yMax})&SUBSET=x(${xMin},${xMax})`;
  const raster = await fetchCoverage(url);
  console.log(`  MDT raster ${raster.W}x${raster.H} tie(${raster.xMin}, ${raster.yMax}) res ${raster.dx}`);

  const n = TERRAIN_N;
  const step = (TERRAIN_HALF * 2) / (n - 1);
  const elev = new Array(n * n);
  let minE = Infinity, maxE = -Infinity;
  for (let j = 0; j < n; j++) {
    const z = -TERRAIN_HALF + j * step;
    for (let i = 0; i < n; i++) {
      const x = -TERRAIN_HALF + i * step;
      const [lon, lat] = localToLonLat(x, z);
      const [ux, uy] = utm30(lat, lon);
      const v = sampleRaster(raster, ux, uy);
      const e = v === null ? 0 : Math.round(v * 10) / 10;
      elev[j * n + i] = e;
      if (e < minE) minE = e;
      if (e > maxE) maxE = e;
    }
  }
  const grid = { minX: -TERRAIN_HALF, minZ: -TERRAIN_HALF, size: TERRAIN_HALF * 2, n, step, elev };
  fs.writeFileSync(path.join(DATA_DIR, 'terrain_grid.json'), JSON.stringify(grid));
  console.log(`Saved LiDAR terrain_grid.json (${n}x${n}, step ${step}m) elev ${minE}..${maxE}m`);
}

// ---------------------------------------------------------------------------
// 2. MDS normalized building heights (2.5 m) -> per-building height
// ---------------------------------------------------------------------------
async function fetchBuildingHeights() {
  const orthoMeta = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'ortho_meta.json'), 'utf8'));
  const { minLon, maxLon, minLat, maxLat } = orthoMeta.bounds;
  const sw = utm30(minLat, minLon);
  const ne = utm30(maxLat, maxLon);
  const xMin = Math.floor(sw[0] / MDS_RES) * MDS_RES;
  const xMax = Math.ceil(ne[0] / MDS_RES) * MDS_RES;
  const yMin = Math.floor(sw[1] / MDS_RES) * MDS_RES;
  const yMax = Math.ceil(ne[1] / MDS_RES) * MDS_RES;
  console.log(`MDS normalized heights (2.5m): x ${xMin}..${xMax} y ${yMin}..${yMax} (${((xMax - xMin) / MDS_RES)}x${((yMax - yMin) / MDS_RES)} px)`);

  const url = `https://wcs-mds.idee.es/mds?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage` +
    `&COVERAGEID=mdsn_e025&FORMAT=GEOTIFFINT16` +
    `&SUBSET=y(${yMin},${yMax})&SUBSET=x(${xMin},${xMax})`;
  const raster = await fetchCoverage(url);
  console.log(`  MDS raster ${raster.W}x${raster.H} tie(${raster.xMin}, ${raster.yMax}) res ${raster.dx}`);

  const buildingsPath = path.join(DATA_DIR, 'malaga_buildings_compact.json');
  const data = JSON.parse(fs.readFileSync(buildingsPath, 'utf8'));

  let withHeight = 0;
  const heights = [];
  for (const b of data.buildings) {
    const ring = b.ring;
    if (!ring || ring.length < 4) continue;

    // Sample the MDS over the footprint: vertices + centroid + radial midpoints
    let cx = 0, cy = 0;
    for (const [lo, la] of ring) { cx += lo; cy += la; }
    cx /= ring.length; cy /= ring.length;

    const samples = [];
    const push = (lon, lat) => {
      const [ux, uy] = utm30(lat, lon);
      const v = sampleRaster(raster, ux, uy);
      if (v !== null) samples.push(v);
    };
    push(cx, cy);
    for (const [lo, la] of ring) {
      push(lo, la);
      push((lo + cx) / 2, (la + cy) / 2);
    }

    const valid = samples.filter(v => v >= 2);
    if (valid.length < 3) continue;

    valid.sort((a, b) => a - b);
    // 75th percentile of footprint samples ≈ roof height
    const h = valid[Math.floor(valid.length * 0.75)];
    if (h >= 3 && h <= 120) {
      b.h = Math.round(h * 10) / 10;
      withHeight++;
      heights.push(b.h);
    }
  }

  fs.writeFileSync(buildingsPath, JSON.stringify(data));
  heights.sort((a, b) => a - b);
  const pct = (p) => heights[Math.floor(heights.length * p)];
  console.log(`LiDAR heights assigned to ${withHeight}/${data.buildings.length} buildings.`);
  console.log(`Height percentiles p10/p50/p90/p99: ${pct(0.1)} / ${pct(0.5)} / ${pct(0.9)} / ${pct(0.99)} m (max ${heights[heights.length - 1]} m)`);
}

async function main() {
  await fetchMdt();
  await fetchBuildingHeights();
  console.log('LiDAR fetch done.');
}

main().catch(err => {
  console.error('LiDAR fetch failed:', err);
  process.exit(1);
});
