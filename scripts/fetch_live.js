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

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'buses.geojson'), JSON.stringify(await fetchBuses(), null, 1));
}
main().catch((e) => { console.error(e.message); process.exit(1); });
