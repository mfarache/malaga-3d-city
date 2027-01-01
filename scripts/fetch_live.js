#!/usr/bin/env node
/**
 * Live-data snapshotter — bakes a fresh EMT bus snapshot the site can serve
 * same-origin as a last-resort fallback:
 *
 *   buses.geojson  — EMT Málaga vehicle positions (datosabiertos.malaga.eu,
 *                    ~60 s refresh, no key required)
 *
 * Usage: node scripts/fetch_live.js [--out <dir>]   (default public/data/live)
 *
 * At runtime the client fetches the feed itself via the same-origin
 * `emt-live` path (vite dev proxy, vercel.json / _redirects on static hosts)
 * or public CORS relays; this snapshot is the fallback when all fail.
 */
import fs from 'node:fs';
import path from 'node:path';

const EMT_URL = 'https://datosabiertos.malaga.eu/recursos/transporte/EMT/EMTlineasUbicaciones/lineasyubicaciones.geojson';
const LINES_URL = 'https://datosabiertos.malaga.eu/recursos/transporte/EMT/EMTLineasYParadas/lineasyparadas.geojson';
const GTFS = 'https://datosabiertos.malaga.eu/recursos/transporte/EMT/lineasYHorarios';
const WX_URL = 'https://api.open-meteo.com/v1/forecast?latitude=36.7213&longitude=-4.4213&current=weather_code,temperature_2m,precipitation,cloud_cover,wind_speed_10m,wind_direction_10m&wind_speed_unit=ms&timezone=Europe%2FMadrid';

const outIdx = process.argv.indexOf('--out');
const outDir = outIdx >= 0 ? process.argv[outIdx + 1] : 'public/data/live';

async function fetchBuses() {
  const res = await fetch(EMT_URL);
  if (!res.ok) throw new Error(`EMT feed ${res.status}`);
  const arr = await res.json();
  const buses = arr.map((f) => ({
    bus: String(f.codBus ?? f.properties?.codBus ?? ''),
    line: String(f.codLinea ?? f.properties?.codLinea ?? '').replace(/\.0$/, ''),
    dir: String(f.sentido ?? f.properties?.sentido ?? ''),
    stop: String(f.codParIni ?? f.properties?.codParIni ?? ''),
    at: String(f.properties?.last_update ?? ''),
    lon: +f.geometry.coordinates[0],
    lat: +f.geometry.coordinates[1]
  })).filter((b) => b.bus && Number.isFinite(b.lon) && Number.isFinite(b.lat));
  console.log(`EMT: ${buses.length} buses`);
  return { fetchedAt: new Date().toISOString(), buses };
}

// Minimal quoted-field-aware CSV parser → array of row arrays.
function parseCSV(text) {
  const rows = [];
  let row = [], cur = '', inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else inQ = false; }
      else cur += c;
    } else if (c === '"') inQ = true;
    else if (c === ',') { row.push(cur); cur = ''; }
    else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
    else if (c !== '\r') cur += c;
  }
  if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
  return rows;
}

async function fetchCSV(name) {
  const res = await fetch(`${GTFS}/${name}.csv`);
  if (!res.ok) throw new Error(`GTFS ${name} ${res.status}`);
  const rows = parseCSV(await res.text());
  const head = rows[0], col = Object.fromEntries(head.map((h, i) => [h, i]));
  return { rows: rows.slice(1), col };
}

// Approximate meters between two [lon,lat] points (comparison-only).
const mDist = (a, b) =>
  Math.hypot((a[0] - b[0]) * Math.cos(b[1] * Math.PI / 180) * 111320, (a[1] - b[1]) * 110540);

// GTFS route shapes — the real driven road path per line/direction, used to
// simulate buses along the streets instead of a spline through the stops.
// Returns Map "shortName|dir(0|1)" -> downsampled [[lon,lat], ...].
async function fetchShapes() {
  const [trips, routes, shapes] = await Promise.all([fetchCSV('trips'), fetchCSV('routes'), fetchCSV('shapes')]);

  const shortName = {}; // route_id -> route_short_name (matches codLinea)
  for (const r of routes.rows) shortName[r[routes.col.route_id]] = String(r[routes.col.route_short_name]);

  const shapeCounts = new Map(); // "route|dir|shape" -> trips
  for (const t of trips.rows) {
    const k = `${t[trips.col.route_id]}|${t[trips.col.direction_id]}|${t[trips.col.shape_id]}`;
    shapeCounts.set(k, (shapeCounts.get(k) || 0) + 1);
  }
  const modal = new Map(); // "short|dir" -> shape_id (most trips)
  for (const [k, c] of shapeCounts) {
    const [r, d, s] = k.split('|');
    const key = `${shortName[r]}|${d}`;
    if (!modal.has(key) || c > modal.get(key).c) modal.set(key, { s: +s, c });
  }

  const byShape = new Map(); // shape_id -> [[lon,lat,dist]]
  for (const r of shapes.rows) {
    const id = +r[shapes.col.shape_id];
    if (!byShape.has(id)) byShape.set(id, []);
    byShape.get(id).push([+r[shapes.col.shape_pt_lon], +r[shapes.col.shape_pt_lat], +r[shapes.col.shape_pt_sequence], +r[shapes.col.shape_dist_traveled]]);
  }
  for (const pts of byShape.values()) pts.sort((a, b) => a[2] - b[2]);

  const out = new Map();
  for (const [key, { s }] of modal) {
    const pts = byShape.get(s);
    if (!pts || pts.length < 2) continue;
    const keep = [pts[0]];
    let last = pts[0][3];
    for (const p of pts.slice(1, -1)) {
      if (p[3] - last >= 12 || !Number.isFinite(p[3])) { keep.push(p); last = p[3]; }
    }
    keep.push(pts[pts.length - 1]);
    out.set(key, keep.map((p) => [+p[0].toFixed(6), +p[1].toFixed(6)]));
  }
  console.log(`GTFS shapes: ${out.size} direction geometries`);
  return out;
}

// Line metadata — terminus names per direction. Verified against stop
// itineraries: sentido 1 runs toward cabeceraVuelta, sentido 2 toward
// cabeceraIda (e.g. L75 s2 starts at "Aeropuerto - Llegadas").
// g1/g2 = GTFS road geometry when available; direction_id ↔ sentido is
// assigned per line by matching shape termini to r1/r2 terminus stops.
async function fetchLines() {
  const res = await fetch(LINES_URL);
  if (!res.ok) throw new Error(`EMT lines ${res.status}`);
  const arr = await res.json();
  const lines = {};
  for (const l of arr) {
    const key = String(l.codLineaStr ?? l.codLinea ?? '').replace(/\.0$/, '');
    if (!key) continue;
    const route = (s) => (l.paradas || [])
      .filter((p) => p.sentido === s)
      .map((p) => [p.parada.longitud, p.parada.latitud, p.parada.nombreParada]);
    lines[key] = {
      name: l.nombreLinea || '',
      s1: l.cabeceraVuelta || '', s2: l.cabeceraIda || '',
      r1: route(1), r2: route(2)
    };
  }
  console.log(`EMT lines: ${Object.keys(lines).length}`);

  try {
    const geoms = await fetchShapes();
    const end = (a) => a[a.length - 1];
    const termDist = (shape, stops) => mDist(shape[0], stops[0]) + mDist(end(shape), end(stops));
    let matched = 0;
    for (const [key, L] of Object.entries(lines)) {
      const d0 = geoms.get(`${key}|0`), d1 = geoms.get(`${key}|1`);
      const r1 = L.r1, r2 = L.r2;
      if (d0 && d1 && r1?.length > 1 && r2?.length > 1) {
        const a = termDist(d0, r1) + termDist(d1, r2);
        const b = termDist(d0, r2) + termDist(d1, r1);
        L.g1 = a <= b ? d0 : d1;
        L.g2 = a <= b ? d1 : d0;
        matched++;
      } else if ((d0 || d1) && (r1?.length > 1 || r2?.length > 1)) {
        const g = d0 || d1;
        const t1 = r1?.length > 1 ? termDist(g, r1) : Infinity;
        const t2 = r2?.length > 1 ? termDist(g, r2) : Infinity;
        L[t1 <= t2 ? 'g1' : 'g2'] = g;
        matched++;
      }
    }
    console.log(`Route geometry matched for ${matched} lines`);
  } catch (e) {
    console.error(`GTFS shapes skipped: ${e.message}`);
  }
  return { fetchedAt: new Date().toISOString(), lines };
}

async function fetchWeather() {
  const res = await fetch(WX_URL);
  if (!res.ok) throw new Error(`Open-Meteo ${res.status}`);
  const json = await res.json();
  if (!json?.current) throw new Error('Open-Meteo: empty current');
  console.log(`Open-Meteo: code ${json.current.weather_code}, ${json.current.temperature_2m}°C`);
  return { fetchedAt: new Date().toISOString(), current: json.current };
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  let fail = 0;
  for (const [file, fn] of [['buses.geojson', fetchBuses], ['emt_lines.json', fetchLines], ['weather.json', fetchWeather]]) {
    try {
      fs.writeFileSync(path.join(outDir, file), JSON.stringify(await fn(), null, 1));
    } catch (e) { fail++; console.error(`${file}: ${e.message}`); }
  }
  if (fail === 2) process.exit(1);
}
main();
