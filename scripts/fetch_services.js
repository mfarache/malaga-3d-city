#!/usr/bin/env node
/**
 * Fetches urban service/transport layers for Málaga, Spain:
 * 1. Official Málaga Open Data taxi ranks (datosabiertos.malaga.eu CKAN, EPSG:4326)
 * 2. Official EMT bus stops (lineasyparadas.geojson, deduplicated per stop)
 * 3. OpenStreetMap hospitals & health centres (amenity=hospital|clinic)
 * 4. OpenStreetMap Metro de Málaga stations (station=light_rail|subway)
 *
 * Output: public/data/services.json
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'public', 'data');

fs.mkdirSync(DATA_DIR, { recursive: true });

// Slightly wider than the render core so edge landmarks (Barbarela, Carranque,
// Hospital Regional, La Rosaleda corridor) are also captured.
const MALAGA_BBOX = '36.69,-4.48,36.74,-4.39';
const USER_AGENT = 'Malaga3D-Digital-Twin/1.0 (mfarache@gmail.com)';

// Official Málaga Open Data CKAN resources
const TAXI_RESOURCE_ID = '043d3dd0-1abf-4967-84af-6f00bf616980'; // CSV EPSG:4326
const EMT_STOPS_URL = 'https://datosabiertos.malaga.eu/recursos/transporte/EMT/EMTLineasYParadas/lineasyparadas.geojson';

/**
 * Query Overpass API with robust endpoint fallback and rate-limit handling
 */
async function queryOverpass(query, timeoutMs = 90000) {
  const endpoints = [
    'https://overpass-api.de/api/interpreter',
    'https://overpass.kumi.systems/api/interpreter',
    'https://overpass.private.coffee/api/interpreter'
  ];

  const body = `data=${encodeURIComponent(query)}`;

  for (const url of endpoints) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'User-Agent': USER_AGENT,
          'Accept': 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body,
        signal: controller.signal
      });
      clearTimeout(timer);

      if (res.status === 429 || res.status === 406) {
        console.warn(`   Overpass endpoint ${url} rejected (${res.status}), trying next...`);
        await new Promise(r => setTimeout(r, 2000));
        continue;
      }

      if (!res.ok) {
        console.warn(`   Overpass endpoint ${url} status ${res.status}, trying next...`);
        continue;
      }

      const text = await res.text();
      if (!text.startsWith('{')) {
        console.warn(`   Overpass endpoint ${url} returned non-JSON (busy?), trying next...`);
        await new Promise(r => setTimeout(r, 3000));
        continue;
      }

      return JSON.parse(text);
    } catch (err) {
      console.warn(`   Overpass endpoint ${url} error: ${err.message}, trying next...`);
      await new Promise(r => setTimeout(r, 1500));
    }
  }
  throw new Error('All Overpass API endpoints failed.');
}

/**
 * Official taxi ranks from datosabiertos.malaga.eu (SDOGEOMETRIA WKT points)
 */
async function fetchTaxiStops() {
  console.log('[1/4] Fetching official taxi ranks (datosabiertos.malaga.eu)...');
  const url = `https://datosabiertos.malaga.eu/api/action/datastore_search?resource_id=${TAXI_RESOURCE_ID}&limit=1000`;
  const res = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT, 'Accept': 'application/json' }
  });
  if (!res.ok) throw new Error(`Taxi CKAN API failed: ${res.status}`);
  const json = await res.json();
  if (!json.success || !json.result?.records) throw new Error('Invalid taxi records');

  const stops = [];
  for (const rec of json.result.records) {
    const wkt = rec.SDOGEOMETRIA;
    if (!wkt || typeof wkt !== 'string') continue;
    const m = wkt.match(/POINT\s*\(\s*([-\d.]+)\s+([-\d.]+)\s*\)/i);
    if (!m) continue;
    stops.push({
      name: rec.NOMBRE || rec.DESCRIPCION || 'Parada de taxi',
      address: (rec.DIRECCION || '').trim() || null,
      coordinates: [parseFloat(m[1]), parseFloat(m[2])]
    });
  }
  console.log(`   Retrieved ${stops.length} taxi ranks.`);
  return stops;
}

/**
 * Official EMT bus stops — one row per (line, stop), deduplicated by codParada.
 */
async function fetchBusStops() {
  console.log('[2/4] Fetching official EMT bus stops (lineasyparadas.geojson)...');
  const res = await fetch(EMT_STOPS_URL, {
    headers: { 'User-Agent': USER_AGENT, 'Accept': 'application/json' }
  });
  if (!res.ok) throw new Error(`EMT GeoJSON failed: ${res.status}`);
  const lines = await res.json();
  if (!Array.isArray(lines)) throw new Error('Unexpected EMT GeoJSON payload');

  const stops = new Map();
  for (const line of lines) {
    for (const p of line.paradas || []) {
      const s = p.parada || {};
      if (s.codParada == null || s.latitud == null || s.longitud == null) continue;
      if (!stops.has(s.codParada)) {
        stops.set(s.codParada, {
          name: s.nombreParada || `Parada ${s.codParada}`,
          address: (s.direccion || '').trim() || null,
          coordinates: [s.longitud, s.latitud],
          lines: []
        });
      }
      const entry = stops.get(s.codParada);
      if (line.userCodLinea && !entry.lines.includes(line.userCodLinea)) {
        entry.lines.push(line.userCodLinea);
      }
    }
  }
  console.log(`   Retrieved ${stops.size} unique EMT bus stops.`);
  return [...stops.values()];
}

/**
 * OSM hospitals / health centres and Metro de Málaga stations.
 */
async function fetchOsmServices() {
  console.log('[3/4] Fetching OSM hospitals, health centres and metro stations...');
  const query = `
    [out:json][timeout:90];
    (
      nwr["amenity"~"^(hospital|clinic)$"](${MALAGA_BBOX});
      nwr["healthcare"="hospital"](${MALAGA_BBOX});
      nwr["station"~"^(light_rail|subway)$"](${MALAGA_BBOX});
      nwr["railway"="subway_entrance"](${MALAGA_BBOX});
    );
    out tags center 600;
  `;

  const data = await queryOverpass(query);
  console.log(`   Received ${data.elements.length} OSM elements.`);

  const hospitals = [];
  const metroStations = new Map();
  const metroEntrances = [];

  for (const el of data.elements) {
    const tags = el.tags || {};
    const coord = (el.lat != null && el.lon != null)
      ? [el.lon, el.lat]
      : (el.center ? [el.center.lon, el.center.lat] : null);
    if (!coord) continue;

    if (tags.amenity === 'hospital' || tags.amenity === 'clinic' || tags.healthcare === 'hospital') {
      hospitals.push({
        name: tags.name || (tags.amenity === 'clinic' ? 'Centro de salud' : 'Hospital'),
        kind: tags.amenity === 'clinic' ? 'clinic' : 'hospital',
        emergency: tags.emergency || null,
        coordinates: coord
      });
      continue;
    }

    if (tags.station === 'light_rail' || tags.station === 'subway') {
      const name = tags.name || 'Estación de metro';
      // Deduplicate: keep the 'station' tagged element per name
      if (!metroStations.has(name)) {
        metroStations.set(name, {
          name,
          kind: tags.station,
          underground: tags.location === 'underground' || tags.station === 'subway',
          coordinates: coord
        });
      }
      continue;
    }

    if (tags.railway === 'subway_entrance') {
      metroEntrances.push({
        name: tags.name || 'Acceso metro',
        coordinates: coord
      });
    }
  }

  // Merge lone entrances whose station node is missing (e.g. entrances only mapped)
  for (const e of metroEntrances) {
    if (!metroStations.has(e.name)) {
      metroStations.set(e.name, {
        name: e.name,
        kind: 'subway',
        underground: true,
        coordinates: e.coordinates
      });
    }
  }

  console.log(`   ${hospitals.length} hospitals/clinics, ${metroStations.size} metro stations, ${metroEntrances.length} entrances.`);
  return { hospitals, metroStations: [...metroStations.values()], metroEntrances };
}

async function main() {
  console.log('=== Málaga 3D Services/Transport Data Pipeline ===');

  const [taxiStops, busStops, osm] = await Promise.all([
    fetchTaxiStops(),
    fetchBusStops(),
    fetchOsmServices()
  ]);

  const servicesFile = path.join(DATA_DIR, 'services.json');
  fs.writeFileSync(servicesFile, JSON.stringify({
    meta: {
      name: 'Málaga Services & Transport Layers',
      sources: {
        taxi: 'Ayuntamiento de Málaga — Paradas de taxis (datosabiertos.malaga.eu)',
        bus: 'EMT Málaga — Líneas y paradas (datosabiertos.malaga.eu)',
        hospitals: 'OpenStreetMap (ODbL)',
        metro: 'OpenStreetMap (ODbL)'
      }
    },
    hospitals: osm.hospitals,
    metroStations: osm.metroStations,
    metroEntrances: osm.metroEntrances,
    taxiStops,
    busStops
  }), 'utf-8');

  console.log(`Saved ${servicesFile}`);
  console.log(`   ${osm.hospitals.length} hospitals/clinics, ${osm.metroStations.length} metro stations, ${taxiStops.length} taxi ranks, ${busStops.length} bus stops.`);
  console.log('=== Services Data Ready! ===');
}

main().catch(err => {
  console.error('Fatal error during services fetch:', err);
  process.exit(1);
});
