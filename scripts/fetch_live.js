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

// Line metadata — terminus names per direction. Verified against stop
// itineraries: sentido 1 runs toward cabeceraVuelta, sentido 2 toward
// cabeceraIda (e.g. L75 s2 starts at "Aeropuerto - Llegadas").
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
  return { fetchedAt: new Date().toISOString(), lines };
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  let fail = 0;
  for (const [file, fn] of [['buses.geojson', fetchBuses], ['emt_lines.json', fetchLines]]) {
    try {
      fs.writeFileSync(path.join(outDir, file), JSON.stringify(await fn(), null, 1));
    } catch (e) { fail++; console.error(`${file}: ${e.message}`); }
  }
  if (fail === 2) process.exit(1);
}
main();
