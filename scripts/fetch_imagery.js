/**
 * Fetch real imagery and elevation for the Málaga 3D Digital Twin:
 *  1. IGN PNOA orthophoto (WMTS, open data CC-BY 4.0) stitched for the city core
 *  2. AWS Terrain Tiles (terrarium PNG, open) resampled into a local elevation grid
 *  3. Per-building roof colors sampled from the orthophoto
 *
 * Outputs:
 *   public/data/malaga_ortho.jpg
 *   public/data/ortho_meta.json
 *   public/data/terrain_grid.json
 *   public/data/malaga_buildings_compact.json (adds rc: [r,g,b] per building)
 */

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { geoMercator } from 'd3-geo';

const DATA_DIR = path.resolve('public/data');

const ORIGIN = { lat: 36.7218, lon: -4.4214 };
const SCALE = 6378137 * Math.cos(ORIGIN.lat * Math.PI / 180);
const projection = geoMercator().center([ORIGIN.lon, ORIGIN.lat]).scale(SCALE).translate([0, 0]);

// City core bbox (buildings dataset + margin)
const BBOX = { minLon: -4.4475, maxLon: -4.3965, minLat: 36.7025, maxLat: 36.7405 };
const ORTHO_ZOOM = 17;
const TERRAIN_ZOOM = 14;
const TERRAIN_HALF = 5000; // meters, covers ±5km around origin
const TERRAIN_N = 201;

function lonLatToTile(lon, lat, z) {
  const n = 2 ** z;
  const x = Math.floor((lon + 180) / 360 * n);
  const y = Math.floor((1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * n);
  return [x, y];
}

function tileToLonLat(x, y, z) {
  const n = 2 ** z;
  const lon = x / n * 360 - 180;
  const lat = Math.atan(Math.sinh(Math.PI * (1 - 2 * y / n))) * 180 / Math.PI;
  return [lon, lat];
}

function projectToLocal(lon, lat) {
  const [x, y] = projection([lon, lat]);
  return [x, -y];
}

async function fetchWithRetry(url, { retries = 4, as = 'buffer' } = {}) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'malaga-3d-twin/1.0 (educational project)' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return as === 'buffer' ? Buffer.from(await res.arrayBuffer()) : await res.text();
    } catch (err) {
      if (attempt === retries) throw err;
      await new Promise(r => setTimeout(r, 400 * (attempt + 1)));
    }
  }
}

async function runPool(items, concurrency, worker, onProgress) {
  let index = 0;
  let done = 0;
  const results = new Array(items.length);
  async function next() {
    while (index < items.length) {
      const i = index++;
      results[i] = await worker(items[i], i);
      done++;
      if (onProgress && (done % 20 === 0 || done === items.length)) onProgress(done, items.length);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, next));
  return results;
}

// ---------------------------------------------------------------------------
// 1. Orthophoto
// ---------------------------------------------------------------------------
async function fetchOrthophoto() {
  const [x0, y1] = lonLatToTile(BBOX.minLon, BBOX.minLat, ORTHO_ZOOM);
  const [x1, y0] = lonLatToTile(BBOX.maxLon, BBOX.maxLat, ORTHO_ZOOM);
  const cols = x1 - x0 + 1;
  const rows = y1 - y0 + 1;
  const TILE = 256;
  const width = cols * TILE;
  const height = rows * TILE;
  console.log(`Orthophoto: z=${ORTHO_ZOOM} tiles x=${x0}..${x1} y=${y0}..${y1} (${cols}x${rows}) -> ${width}x${height}px`);

  const jobs = [];
  for (let ty = y0; ty <= y1; ty++) {
    for (let tx = x0; tx <= x1; tx++) jobs.push({ tx, ty });
  }

  const tiles = await runPool(jobs, 10, async ({ tx, ty }) => {
    const url = `https://www.ign.es/wmts/pnoa-ma?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0` +
      `&LAYER=OI.OrthoimageCoverage&STYLE=default&TILEMATRIXSET=GoogleMapsCompatible` +
      `&TILEMATRIX=${ORTHO_ZOOM}&TILEROW=${ty}&TILECOL=${tx}&FORMAT=image/jpeg`;
    const buf = await fetchWithRetry(url);
    const raw = await sharp(buf).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    return { tx, ty, data: raw.data };
  }, (d, t) => console.log(`  ortho tiles ${d}/${t}`));

  // Stitch into one RGB buffer
  const out = Buffer.alloc(width * height * 3);
  for (const { tx, ty, data } of tiles) {
    const ox = (tx - x0) * TILE;
    const oy = (ty - y0) * TILE;
    for (let row = 0; row < TILE; row++) {
      const srcStart = row * TILE * 3;
      const dstStart = ((oy + row) * width + ox) * 3;
      data.copy(out, dstStart, srcStart, srcStart + TILE * 3);
    }
  }

  const jpgPath = path.join(DATA_DIR, 'malaga_ortho.jpg');
  await sharp(out, { raw: { width, height, channels: 3 } })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(jpgPath);
  console.log(`Saved ${jpgPath} (${(fs.statSync(jpgPath).size / 1e6).toFixed(1)} MB)`);

  // Geographic bounds of the stitched image
  const [minLon, maxLat] = tileToLonLat(x0, y0, ORTHO_ZOOM);
  const [maxLon, minLat] = tileToLonLat(x1 + 1, y1 + 1, ORTHO_ZOOM);
  const [xMin, zMin] = projectToLocal(minLon, minLat);
  const [xMax, zMax] = projectToLocal(maxLon, maxLat);

  const meta = {
    file: '/data/malaga_ortho.jpg',
    zoom: ORTHO_ZOOM,
    tileSize: TILE,
    width,
    height,
    bounds: { minLon, maxLon, minLat, maxLat },
    local: { xMin, xMax, zMin: -zMax, zMax: -zMin } // scene z = -north
  };
  fs.writeFileSync(path.join(DATA_DIR, 'ortho_meta.json'), JSON.stringify(meta, null, 2));
  console.log(`Ortho local bounds x:[${xMin.toFixed(0)}, ${xMax.toFixed(0)}] z:[${zMin.toFixed(0)}, ${zMax.toFixed(0)}]`);
  return { meta, rgb: out };
}

// ---------------------------------------------------------------------------
// 2. Terrain elevation grid
// ---------------------------------------------------------------------------
function decodeTerrarium(rgb) {
  // Terrarium: elevation = (R * 256 + G + B / 256) - 32768
  const elev = new Float32Array(256 * 256);
  for (let i = 0; i < 256 * 256; i++) {
    elev[i] = rgb[i * 3] * 256 + rgb[i * 3 + 1] + rgb[i * 3 + 2] / 256 - 32768;
  }
  return elev;
}

async function fetchTerrain() {
  // Local ±TERRAIN_HALF meters -> lon/lat via inverse projection
  function localToLonLat(x, z) {
    const [lon, lat] = projection.invert([x, -z]);
    return [lon, lat];
  }
  const [lonW, latN] = localToLonLat(-TERRAIN_HALF, TERRAIN_HALF);
  const [lonE, latS] = localToLonLat(TERRAIN_HALF, -TERRAIN_HALF);

  const [x0, y1] = lonLatToTile(lonW, latS, TERRAIN_ZOOM);
  const [x1, y0] = lonLatToTile(lonE, latN, TERRAIN_ZOOM);
  console.log(`Terrain: z=${TERRAIN_ZOOM} tiles x=${x0}..${x1} y=${y0}..${y1}`);

  const jobs = [];
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) jobs.push({ tx, ty });

  const tiles = await runPool(jobs, 8, async ({ tx, ty }) => {
    const url = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${TERRAIN_ZOOM}/${tx}/${ty}.png`;
    const buf = await fetchWithRetry(url);
    const raw = await sharp(buf).removeAlpha().raw().toBuffer();
    return { tx, ty, elev: decodeTerrarium(raw) };
  }, (d, t) => console.log(`  terrain tiles ${d}/${t}`));

  // Build grid over local coords: sample each grid node by lon/lat -> global tile pixel
  const n = TERRAIN_N;
  const step = (TERRAIN_HALF * 2) / (n - 1);
  const elevGrid = new Array(n * n);
  const zTiles = 2 ** TERRAIN_ZOOM;
  const tileByKey = new Map(tiles.map(t => [`${t.tx},${t.ty}`, t.elev]));

  function sample(lon, lat) {
    const fx = (lon + 180) / 360 * zTiles * 256;
    const fy = (1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * zTiles * 256;
    const ix = Math.floor(fx);
    const iy = Math.floor(fy);
    const tx = Math.floor(ix / 256);
    const ty = Math.floor(iy / 256);
    const t = tileByKey.get(`${tx},${ty}`);
    if (!t) return 0;
    return t[(iy - ty * 256) * 256 + (ix - tx * 256)];
  }

  for (let j = 0; j < n; j++) {
    const z = -TERRAIN_HALF + j * step; // row 0 = south (z=-5000)
    for (let i = 0; i < n; i++) {
      const x = -TERRAIN_HALF + i * step;
      const [lon, lat] = projection.invert([x, -z]);
      elevGrid[j * n + i] = Math.round(sample(lon, lat) * 10) / 10;
    }
  }

  const grid = {
    minX: -TERRAIN_HALF,
    minZ: -TERRAIN_HALF,
    size: TERRAIN_HALF * 2,
    n,
    step,
    elev: elevGrid
  };
  fs.writeFileSync(path.join(DATA_DIR, 'terrain_grid.json'), JSON.stringify(grid));
  const minE = Math.min(...elevGrid), maxE = Math.max(...elevGrid);
  console.log(`Saved terrain_grid.json (${n}x${n}, step ${step.toFixed(1)}m) elev ${minE.toFixed(1)}..${maxE.toFixed(1)}m`);
  return grid;
}

// ---------------------------------------------------------------------------
// 3. Sample roof colors from orthophoto into buildings dataset
// ---------------------------------------------------------------------------
function colorizeBuildings(ortho) {
  const { meta, rgb } = ortho;
  const buildingsPath = path.join(DATA_DIR, 'malaga_buildings_compact.json');
  const data = JSON.parse(fs.readFileSync(buildingsPath, 'utf8'));

  // Web Mercator pixel coords for lon/lat inside stitched ortho image
  const z = meta.zoom;
  const n = 2 ** z;
  const worldPx = (lon, lat) => {
    const px = (lon + 180) / 360 * n * 256;
    const py = (1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * n * 256;
    return [px, py];
  };
  const [px0, py0] = worldPx(meta.bounds.minLon, meta.bounds.maxLat); // top-left of stitched image

  const samplePixel = (px, py) => {
    const ix = Math.round(px - px0);
    const iy = Math.round(py - py0);
    if (ix < 0 || iy < 0 || ix >= meta.width || iy >= meta.height) return null;
    const o = (iy * meta.width + ix) * 3;
    return [rgb[o], rgb[o + 1], rgb[o + 2]];
  };

  let colored = 0;
  for (const b of data.buildings) {
    const ring = b.ring;
    if (!ring || ring.length < 4) continue;
    // Centroid
    let lon = 0, lat = 0;
    for (const [lo, la] of ring) { lon += lo; lat += la; }
    lon /= ring.length;
    lat /= ring.length;

    // Sample a 5-point cross around the centroid (~3m offsets) and average
    const [cx, cy] = worldPx(lon, lat);
    const offsets = [[0, 0], [3, 0], [-3, 0], [0, 3], [0, -3]];
    let r = 0, g = 0, bl = 0, cnt = 0;
    for (const [dx, dy] of offsets) {
      const c = samplePixel(cx + dx, cy + dy);
      if (c) { r += c[0]; g += c[1]; bl += c[2]; cnt++; }
    }
    if (cnt > 0) {
      b.rc = [Math.round(r / cnt), Math.round(g / cnt), Math.round(bl / cnt)];
      colored++;
    }
  }

  fs.writeFileSync(buildingsPath, JSON.stringify(data));
  console.log(`Colored ${colored}/${data.buildings.length} buildings with roof colors.`);
}

// ---------------------------------------------------------------------------
async function main() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const ortho = await fetchOrthophoto();
  await fetchTerrain();
  colorizeBuildings(ortho);
  console.log('Done.');
}

main().catch(err => {
  console.error('Imagery fetch failed:', err);
  process.exit(1);
});
