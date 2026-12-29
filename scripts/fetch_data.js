#!/usr/bin/env node
/**
 * Fetches, cleans, and compacts geospatial datasets for Málaga, Spain:
 * 1. Official Málaga Open Data Buildings (EPSG:4326) + OpenStreetMap height/landmark tags
 * 2. OpenStreetMap Coastline, Water Bodies, Parks, and Beaches
 * 3. OpenStreetMap Road Network (Highways with lane, surface, and sidewalk metadata)
 * 4. OpenStreetMap Points of Interest, Monuments, Statues, and Street Furniture
 * 5. Curated Málaga Topography (Gibralfaro, Victoria, Sancha, Calvario hills)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'public', 'data');

fs.mkdirSync(DATA_DIR, { recursive: true });

const MALAGA_BBOX = '36.69,-4.45,36.74,-4.39';
const USER_AGENT = 'Malaga3D-Digital-Twin/1.0 (mfarache@gmail.com)';

// Official Málaga Open Data CKAN API for building footprints
const MALAGA_EDIFICIO_RESOURCE_ID = 'b29d5844-18a3-49bf-8673-4c25ad2f15eb';

/**
 * Fetches official building footprints from datosabiertos.malaga.eu
 */
async function fetchOfficialBuildings() {
  console.log('[1/4] Fetching official Málaga City building footprints (datosabiertos.malaga.eu)...');
  const url = `https://datosabiertos.malaga.eu/api/action/datastore_search?resource_id=${MALAGA_EDIFICIO_RESOURCE_ID}&limit=100000`;
  const res = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT, 'Accept': 'application/json' }
  });
  if (!res.ok) throw new Error(`Official Málaga API failed: ${res.status}`);
  const json = await res.json();
  if (!json.success || !json.result?.records) throw new Error('Invalid records in official Málaga data');

  const records = json.result.records;
  console.log(`   Retrieved ${records.length} official building polygons.`);

  // Convert WKT POLYGON strings into GeoJSON polygon coordinates
  const buildings = [];
  let skipped = 0;

  for (const rec of records) {
    const wkt = rec.SDOAREA;
    const uso = rec.USO;
    if (!wkt || typeof wkt !== 'string' || !wkt.startsWith('POLYGON')) {
      skipped++;
      continue;
    }

    // Parse coordinates: POLYGON ((lon lat, lon lat, ...))
    const match = wkt.match(/POLYGON\s*\(\(([^)]+)\)\)/i);
    if (!match) {
      skipped++;
      continue;
    }

    const coordPairs = match[1].split(',').map(pair => {
      const [lon, lat] = pair.trim().split(/\s+/).map(Number);
      return [lon, lat];
    });

    // Ensure ring is closed and has >= 4 points
    if (coordPairs.length < 4) {
      skipped++;
      continue;
    }
    const first = coordPairs[0];
    const last = coordPairs[coordPairs.length - 1];
    if (first[0] !== last[0] || first[1] !== last[1]) {
      coordPairs.push([...first]);
    }

    buildings.push({
      id: rec.ID_EDIFICIO || rec.FID,
      uso: uso,
      geometry: coordPairs
    });
  }

  console.log(`   Cleaned ${buildings.length} polygons (${skipped} malformed skipped).`);
  return buildings;
}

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

      if (res.status === 429) {
        console.warn(`   Overpass endpoint ${url} rate-limited (429), trying next...`);
        await new Promise(r => setTimeout(r, 2000));
        continue;
      }

      if (!res.ok) {
        console.warn(`   Overpass endpoint ${url} status ${res.status}, trying next...`);
        continue;
      }

      const text = await res.text();
      if (!text.startsWith('{')) {
        console.warn(`   Overpass endpoint ${url} returned non-JSON, trying next...`);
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
 * Fetches OpenStreetMap data (height tags, named roads, POIs, parks, water, coastline)
 */
async function fetchOpenStreetMap() {
  console.log('[2/4] Fetching OpenStreetMap details (landmarks, building heights, roads, parks, coastline)...');

  const query = `
    [out:json][timeout:60];
    (
      // Buildings with explicit heights or notable names
      way["building"]["height"](${MALAGA_BBOX});
      way["building"]["building:levels"](${MALAGA_BBOX});
      way["building"]["name"](${MALAGA_BBOX});

      // Coastline & Water
      way["natural"="coastline"](${MALAGA_BBOX});
      way["natural"~"^(beach|water|bay)$"](${MALAGA_BBOX});
      relation["natural"~"^(beach|water|bay)$"](${MALAGA_BBOX});
      way["waterway"](${MALAGA_BBOX});
      way["water"](${MALAGA_BBOX});

      // Parks and Green Spaces
      way["leisure"~"^(park|garden)$"](${MALAGA_BBOX});
      relation["leisure"~"^(park|garden)$"](${MALAGA_BBOX});
      way["landuse"~"^(grass|forest|meadow)$"](${MALAGA_BBOX});

      // Road Network
      way["highway"~"^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street|pedestrian|service|footway|cycleway|path)$"](${MALAGA_BBOX});

      // Ports, Piers, and Breakwaters
      way["man_made"~"^(pier|breakwater|quay)$"](${MALAGA_BBOX});
      way["harbour"](${MALAGA_BBOX});
      way["landuse"="harbour"](${MALAGA_BBOX});

      // Key POIs, Monuments, and Statues
      node["tourism"~"^(attraction|museum|viewpoint|artwork)$"](${MALAGA_BBOX});
      node["historic"](${MALAGA_BBOX});
      node["amenity"~"^(place_of_worship|theatre|arts_centre)$"](${MALAGA_BBOX});
      way["tourism"~"^(attraction|museum|gallery)$"](${MALAGA_BBOX});
      way["historic"](${MALAGA_BBOX});
      way["amenity"~"^(place_of_worship|theatre|arts_centre)$"](${MALAGA_BBOX});
      relation["tourism"~"^(attraction|museum)$"](${MALAGA_BBOX});
      relation["historic"](${MALAGA_BBOX});

      // Street Lamps & Trees in prominent avenues if available
      node["highway"="street_lamp"](${MALAGA_BBOX});
      node["natural"="tree"](${MALAGA_BBOX});
    );
    out geom;
  `;

  const data = await queryOverpass(query);
  console.log(`   Received ${data.elements.length} OpenStreetMap elements.`);

  const heightMap = new Map(); // id -> { height?: number, levels?: number, name?: string }
  const roads = [];
  const waterAndCoast = [];
  const parks = [];
  const pois = [];
  const streetFurniture = [];

  for (const el of data.elements) {
    const tags = el.tags || {};
    const id = String(el.id);

    // Building height & names
    if (tags.building && (tags.height || tags['building:levels'] || tags.name)) {
      let heightM = null;
      if (tags.height) {
        const hStr = String(tags.height).trim().toLowerCase();
        const num = parseFloat(hStr);
        if (!isNaN(num)) {
          heightM = hStr.includes('ft') ? num * 0.3048 : num;
        }
      }
      let levels = null;
      if (tags['building:levels']) {
        const lNum = parseInt(tags['building:levels'], 10);
        if (!isNaN(lNum) && lNum > 0 && lNum < 200) levels = lNum;
      }

      heightMap.set(id, {
        height: heightM,
        levels: levels,
        name: tags.name || null
      });
    }

    // Roads
    if (tags.highway && el.type === 'way' && el.geometry) {
      roads.push({
        id: el.id,
        highway: tags.highway,
        name: tags.name || null,
        lanes: tags.lanes ? parseInt(tags.lanes, 10) : null,
        maxspeed: tags.maxspeed || tags['maxspeed:type'] || null,
        surface: tags.surface || null,
        geometry: el.geometry.map(p => [p.lon, p.lat])
      });
    }

    // Water / Coastline
    if (
      tags.natural === 'coastline' ||
      tags.natural === 'water' ||
      tags.natural === 'beach' ||
      tags.waterway ||
      tags.water ||
      tags.harbour ||
      tags.man_made === 'pier' ||
      tags.man_made === 'breakwater' ||
      tags.man_made === 'quay' ||
      tags.landuse === 'harbour'
    ) {
      waterAndCoast.push({
        id: el.id,
        type: el.type,
        tags: {
          natural: tags.natural,
          waterway: tags.waterway,
          water: tags.water,
          harbour: tags.harbour,
          man_made: tags.man_made,
          landuse: tags.landuse,
          name: tags.name
        },
        geometry: el.geometry ? el.geometry.map(p => [p.lon, p.lat]) : undefined,
        center: el.center ? [el.center.lon, el.center.lat] : undefined
      });
    }

    // Parks & Green Spaces
    if (
      tags.leisure === 'park' ||
      tags.leisure === 'garden' ||
      tags.landuse === 'grass' ||
      tags.landuse === 'forest' ||
      tags.landuse === 'meadow'
    ) {
      parks.push({
        id: el.id,
        type: el.type,
        leisure: tags.leisure,
        landuse: tags.landuse,
        name: tags.name || null,
        geometry: el.geometry ? el.geometry.map(p => [p.lon, p.lat]) : undefined,
        center: el.center ? [el.center.lon, el.center.lat] : undefined
      });
    }

    // POIs & Monuments
    if (
      tags.tourism ||
      tags.historic ||
      tags.amenity === 'place_of_worship' ||
      tags.amenity === 'theatre' ||
      tags.amenity === 'arts_centre' ||
      (tags.name && (tags.man_made === 'tower' || tags.man_made === 'lighthouse'))
    ) {
      const coord = el.lat && el.lon ? [el.lon, el.lat] : (el.center ? [el.center.lon, el.center.lat] : null);
      if (coord) {
        pois.push({
          id: el.id,
          osmType: el.type,
          name: tags.name || tags['name:en'] || 'Point of Interest',
          tourism: tags.tourism,
          historic: tags.historic,
          amenity: tags.amenity,
          man_made: tags.man_made,
          coordinates: coord,
          wikidata: tags.wikidata || null,
          wikipedia: tags.wikipedia || null
        });
      }
    }

    // Street Lamps & Trees
    if (tags.highway === 'street_lamp' || tags.natural === 'tree') {
      if (el.lat && el.lon) {
        streetFurniture.push({
          id: el.id,
          type: tags.highway === 'street_lamp' ? 'lamp' : 'tree',
          coordinates: [el.lon, el.lat]
        });
      }
    }
  }

  return {
    heightMap: Object.fromEntries(heightMap),
    roads,
    waterAndCoast,
    parks,
    pois,
    streetFurniture
  };
}

/**
 * Curated landmarks and topography for Málaga
 */
function getCuratedLandmarks() {
  return {
    center: { name: 'Málaga Historic Center', lat: 36.7218, lon: -4.4214, elevation: 15 },
    peaks: [
      { name: 'Monte Gibralfaro', lat: 36.7235154, lon: -4.4105594, ele: 130, radius: 550 },
      { name: 'Monte Victoria', lat: 36.7314471, lon: -4.4067625, ele: 194, radius: 800 },
      { name: 'Monte Sancha', lat: 36.7238863, lon: -4.4026447, ele: 111, radius: 600 },
      { name: 'Cerro de la Palma', lat: 36.7392006, lon: -4.43918, ele: 187, radius: 700 }
    ],
    landmarks: [
      {
        id: 'alcazaba',
        name: 'Alcazaba de Málaga',
        subtitle: 'Moorish Fortress & Palace',
        category: 'Historic Citadel',
        lat: 36.721120,
        lon: -4.415932,
        elevation: 48,
        description: 'An 11th-century Moorish citadel built on the ruins of a Roman fortress, featuring intricate horseshoe arches, lush courtyards, and panoramic views over Málaga.',
        camera: { pos: [36.7228, 55, -4.4135], target: [36.7211, 42, -4.4160] }
      },
      {
        id: 'gibralfaro',
        name: 'Castillo de Gibralfaro',
        subtitle: 'Castle & Military Museum',
        category: 'Castle & Ramparts',
        lat: 36.723439,
        lon: -4.411738,
        elevation: 125,
        description: 'A monumental fortress built in 1319 by Yusuf I of Granada to protect the Alcazaba, offering sweeping vistas of the city, port, and Mediterranean Sea.',
        camera: { pos: [36.7252, 138, -4.4095], target: [36.7234, 122, -4.4118] }
      },
      {
        id: 'cathedral',
        name: 'Catedral de Málaga (La Manquita)',
        subtitle: 'Cathedral of the Incarnation',
        category: 'Gothic-Renaissance Cathedral',
        lat: 36.720173,
        lon: -4.419609,
        elevation: 18,
        description: 'Constructed between 1528 and 1782, famous for its unfinished south tower ("La Manquita" - the little one-armed lady) blending Gothic, Renaissance, and Baroque styles.',
        camera: { pos: [36.7215, 35, -4.4175], target: [36.7202, 24, -4.4196] }
      },
      {
        id: 'roman_theatre',
        name: 'Teatro Romano',
        subtitle: '1st-Century Roman Amphitheater',
        category: 'Archaeological Ruins',
        lat: 36.721273,
        lon: -4.416868,
        elevation: 14,
        description: 'One of the oldest monuments in Málaga, built in the 1st century AD under Emperor Augustus at the foot of the Alcazaba.',
        camera: { pos: [36.7222, 28, -4.4155], target: [36.7213, 15, -4.4169] }
      },
      {
        id: 'picasso_museum',
        name: 'Museo Picasso Málaga',
        subtitle: 'Palacio de Buenavista',
        category: 'Art Museum & Renaissance Palace',
        lat: 36.721437,
        lon: -4.418009,
        elevation: 18,
        description: 'Housed in the 16th-century Palacio de Buenavista, featuring one of the most comprehensive collections of works by Pablo Picasso in Spain.',
        camera: { pos: [36.7224, 32, -4.4165], target: [36.7214, 19, -4.4180] }
      },
      {
        id: 'malagueta_beach',
ame: 'La Malagueta Beach',
        subtitle: 'Playa de la Malagueta',
        category: 'Urban Beach & Promenade',
        lat: 36.716404,
        lon: -4.4083137,
        elevation: 2,
        description: 'The iconic central beach of Málaga, famous for its wide golden sands, palm-tree promenade, and historic bullring (Plaza de Toros de La Malagueta).',
        camera: { pos: [36.7185, 25, -4.4060], target: [36.7164, 2, -4.4085] }
      },
      {
        id: 'larios_street',
        name: 'Calle Marqués de Larios',
        subtitle: 'Gran Vía & Shopping Boulevard',
        category: 'Pedestrian Shopping Street',
        lat: 36.7187,
        lon: -4.4216,
        elevation: 12,
        description: 'Málaga\'s premier pedestrian boulevard, opened in 1887, featuring neoclassical facades, historic lampposts, and lively outdoor cafes.',
        camera: { pos: [36.7200, 18, -4.4205], target: [36.7187, 10, -4.4218] }
      },
      {
        id: 'la_farola',
        name: 'La Farola de Málaga',
        subtitle: 'Málaga Lighthouse',
        category: 'Heritage Lighthouse',
        lat: 36.7141676,
        lon: -4.4145422,
        elevation: 4,
        description: 'An iconic 18th-century lighthouse and symbol of Málaga, standing 42 meters tall at the entrance of the Port of Málaga.',
        camera: { pos: [36.7152, 45, -4.4132], target: [36.7142, 20, -4.4146] }
      },
      {
        id: 'muelle_uno',
        name: 'Muelle Uno & Centre Pompidou',
        subtitle: 'Port Waterfront & Cultural Hub',
        category: 'Marina & Arts Complex',
        lat: 36.7168269,
        lon: -4.4136692,
        elevation: 3,
        description: 'A vibrant pedestrian pier and marina lined with palm trees, boutique shops, open-air terraces, and the Centre Pompidou Málaga.',
        camera: { pos: [36.7180, 28, -4.4120], target: [36.7168, 5, -4.4138] }
      },
      {
        id: 'gibralfaro_viewpoint',
        name: 'Mirador de Gibralfaro',
        subtitle: 'Panoramic Balcony over the Bay',
        category: 'Scenic Viewpoint',
        lat: 36.7232782,
        lon: -4.4102284,
        elevation: 115,
        description: 'The premier panoramic viewpoint overlooking Málaga Cathedral, La Malagueta Beach, the bullring, and the entire Curve of the Bay.',
        camera: { pos: [36.7245, 130, -4.4085], target: [36.7165, 15, -4.4100] }
      },
      {
        id: 'plaza_toros',
        name: 'Plaza de Toros de La Malagueta',
        subtitle: 'Neo-Mudéjar Bullring (1876)',
        category: 'Bullring & Arena',
        lat: 36.720356,
        lon: -4.410785,
        elevation: 7,
        description: 'Málaga\'s 16-sided neo-Mudéjar bullring, opened in 1876 and a Bien de Interés Cultural, with brick arcades, a tiled roof ring and tiered seating around the sand arena.'
      },
      {
        id: 'atarazanas',
        name: 'Mercado de Atarazanas',
        subtitle: 'Nasrid Gate & Iron Market Hall',
        category: 'Historic Market',
        lat: 36.71843,
        lon: -4.424061,
        elevation: 4,
        description: 'Málaga\'s central market (1879), built around the restored 14th-century Nasrid horseshoe arch of the old shipyards, with an iron-and-glass roof and a great stained-glass window.'
      },
      {
        id: 'ayuntamiento',
        name: 'Ayuntamiento de Málaga',
        subtitle: 'Casa Consistorial',
        category: 'City Hall',
        lat: 36.720369,
        lon: -4.415025,
        elevation: 7,
        description: 'The city hall on Avenida Cervantes, a 19th-century neoclassical palace with a central clock tower facing the port.'
      },
      {
        id: 'aduana',
        name: 'Palacio de la Aduana (Museo de Málaga)',
        subtitle: 'Neoclassical Palace & Museum',
        category: 'Museum & Palace',
        lat: 36.719969,
        lon: -4.417158,
        elevation: 8,
        description: 'The grand 19th-century customs palace, now the Museo de Málaga, with rusticated stonework, a columned portico, corner pavilions and a slate roof.'
      },
      {
        id: 'victoria',
        name: 'Santuario de la Victoria',
        subtitle: 'Patroness Sanctuary',
        category: 'Baroque Church',
        lat: 36.72911,
        lon: -4.412964,
        elevation: 31,
        description: 'The basilica of Málaga\'s patroness, Santa María de la Victoria: a long ochre church with a bell tower, a four-arch portico and a tiled dome.'
      },
      {
        id: 'santiago',
        name: 'Iglesia de Santiago',
        subtitle: 'Oldest Church in Málaga',
        category: 'Mudéjar Church',
        lat: 36.722334,
        lon: -4.417509,
        elevation: 12,
        description: 'The oldest church in Málaga (15th century), a Mudéjar temple with a brick tower and a brick horseshoe portal — Picasso was baptised here.'
      },
      {
        id: 'cervantes',
        name: 'Teatro Cervantes',
        subtitle: '19th-Century Playhouse',
        category: 'Neoclassical Theatre',
        lat: 36.724774,
        lon: -4.41845,
        elevation: 17,
        description: 'Málaga\'s main theatre (1870), a cream neoclassical playhouse with a curved pediment on the Plaza del Siglo.'
      },
      {
        id: 'concepcion',
        name: 'Iglesia de la Concepción',
        subtitle: 'Baroque Parish Church',
        category: 'Baroque Church',
        lat: 36.720151,
        lon: -4.422507,
        elevation: 6,
        description: 'A 17th-century baroque church in the old town with a brick-and-stone tower and an ornate white portal.'
      },
      {
        id: 'episcopal',
        name: 'Palacio Episcopal',
        subtitle: 'Bishop\'s Palace',
        category: 'Baroque Palace',
        lat: 36.720426,
        lon: -4.420431,
        elevation: 7,
        description: 'The rose-and-ochre baroque bishop\'s palace beside the cathedral, with a grey stone portal, balcony and white pinnacled balustrade.'
      },
      {
        id: 'pompidou',
        name: 'Centre Pompidou Málaga',
        subtitle: 'The Colourful Cube',
        category: 'Modern Art Centre',
        lat: 36.7190429,
        lon: -4.4132463,
        elevation: 5,
        description: 'The Pompidou\'s first overseas outpost: a glass cube of translucent red, blue, green and yellow panels on the Muelle Uno quay.'
      },
      {
        id: 'rosaleda',
        name: 'Estadio La Rosaleda',
        subtitle: 'Home of Málaga CF',
        category: 'Football Stadium',
        lat: 36.734793,
        lon: -4.426562,
        elevation: 17,
        description: 'Málaga CF\'s 30,000-seat stadium in the north of the city, with blue-and-white stands and four corner floodlights.'
      },
      {
        id: 'san_felipe_neri',
        name: 'Iglesia de San Felipe Neri',
        subtitle: 'Baroque Church & Octagonal Tower',
        category: 'Baroque Church',
        lat: 36.725857,
        lon: -4.4218,
        elevation: 16,
        description: 'An 18th-century baroque church with a cream facade, statue niches and one of Málaga\'s most photographed octagonal tiled towers.'
      },
      {
        id: 'san_juan',
        name: 'Iglesia de San Juan',
        subtitle: 'Oldest Parish in Málaga',
        category: 'Mudéjar Church',
        lat: 36.720517,
        lon: -4.42339,
        elevation: 6,
        description: 'The oldest parish church in Málaga, with a tall tiered brick tower and an archway at its base in the heart of the old town.'
      },
      {
        id: 'esperanza',
        name: 'Basílica de la Esperanza',
        subtitle: 'Basílica del Dulce Nombre de Jesús',
        category: 'Neo-Gothic Basilica',
        lat: 36.718123,
        lon: -4.426848,
        elevation: 4,
        description: 'A 20th-century white basilica with a long nave, stained-glass arches, a bell-gable and a distinctive octagonal brick tower crowned by a green tiled dome.'
      },
      {
        id: 'merced',
        name: 'Plaza de la Merced',
        subtitle: 'Obelisk Square & Picasso\'s Birthplace',
        category: 'Historic Square',
        lat: 36.72305,
        lon: -4.4176,
        elevation: 14,
        description: 'One of Málaga\'s great squares, dominated by the white Torrijos obelisk and shaded by flowering trees, right beside Picasso\'s birthplace.'
      },
      {
        id: 'casa_picasso',
        name: 'Casa Natal de Picasso',
        subtitle: 'Picasso\'s Birthplace Museum',
        category: 'Historic House',
        lat: 36.723669,
        lon: -4.417918,
        elevation: 13,
        description: 'The 19th-century townhouse on Plaza de la Merced where Pablo Picasso was born in 1881, now a museum and foundation.'
      },
      {
        id: 'thyssen',
        name: 'Museo Carmen Thyssen',
        subtitle: 'Palacio de Villalón',
        category: 'Art Museum & Palace',
        lat: 36.721438,
        lon: -4.423155,
        elevation: 6,
        description: 'A 16th-century palace with a carved stone baroque portal and iron balconies, home to the Carmen Thyssen collection of Andalusian painting.'
      },
      {
        id: 'cac',
        name: 'CAC Málaga',
        subtitle: 'Centro de Arte Contemporáneo',
        category: 'Contemporary Art Centre',
        lat: 36.714048,
        lon: -4.425411,
        elevation: 5,
        description: 'Málaga\'s contemporary art centre: a white modernist cube with a glazed entrance, slatted pergola and roof lantern on the banks of the Guadalmedina.'
      },
      {
        id: 'cementerio_ingles',
        name: 'Cementerio Inglés',
        subtitle: 'Historic English Cemetery',
        category: 'Historic Cemetery',
        lat: 36.721685,
        lon: -4.406824,
        elevation: 22,
        description: 'Founded in 1831 as the first Protestant cemetery in Spain, a walled garden of cypresses, marble tombs and a small chapel near the seafront.'
      },
      {
        id: 'fuerte_san_lorenzo',
        name: 'Fuerte de San Lorenzo',
        subtitle: 'Coastal Battery',
        category: 'Coastal Fort',
        lat: 36.71726,
        lon: -4.424842,
        elevation: 4,
        description: 'An 18th-century coastal battery in the Soho district, with a low semicircular stone parapet facing the port.'
      },
      {
        id: 'mirador_san_miguel',
        name: 'Mirador de San Miguel',
        subtitle: 'Panoramic Terrace over the Old Town',
        category: 'Scenic Viewpoint',
        lat: 36.733426,
        lon: -4.41763,
        elevation: 45,
        description: 'A hillside viewpoint north of the old town with sweeping views over the cathedral, the port and the bay.'
      },
      {
        id: 'parque_malaga',
        name: 'Parque de Málaga',
        subtitle: 'Paseo del Parque Gardens',
        category: 'Botanical Park',
        lat: 36.71931,
        lon: -4.41722,
        elevation: 5,
        description: 'Málaga\'s palm-lined botanical park along the Paseo del Parque, laid out in 1897 with exotic trees, pergolas and fountains between the city and the port.'
      },
      {
        id: 'plaza_constitucion',
        name: 'Plaza de la Constitución',
        subtitle: 'Civic Square at Calle Larios',
        category: 'Historic Square',
        lat: 36.72109,
        lon: -4.42199,
        elevation: 7,
        description: 'Málaga\'s civic living room at the northern end of Calle Larios, with arcaded houses and the monument to the 1812 Constitution.'
      }
    ]
  };
}

async function main() {
  console.log('=== Málaga 3D Geospatial Data Pipeline ===');

  // 1. Fetch official Málaga City open data buildings
  const officialBuildings = await fetchOfficialBuildings();

  // 2. Fetch OpenStreetMap details
  const osmData = await fetchOpenStreetMap();

  // 3. Curated landmarks and peaks
  const curated = getCuratedLandmarks();

  // Save consolidated optimized datasets
  const buildingsFile = path.join(DATA_DIR, 'buildings.json');
  fs.writeFileSync(buildingsFile, JSON.stringify({
    count: officialBuildings.length,
    heights: osmData.heightMap,
    footprints: officialBuildings
  }), 'utf-8');
  console.log(`Saved ${buildingsFile} (${(fs.statSync(buildingsFile).size / 1024 / 1024).toFixed(2)} MB)`);

  const roadsFile = path.join(DATA_DIR, 'roads.json');
  fs.writeFileSync(roadsFile, JSON.stringify({ count: osmData.roads.length, roads: osmData.roads }), 'utf-8');
  console.log(`Saved ${roadsFile} (${osmData.roads.length} road segments)`);

  const naturalFile = path.join(DATA_DIR, 'natural.json');
  fs.writeFileSync(naturalFile, JSON.stringify({
    coastAndWater: osmData.waterAndCoast,
    parks: osmData.parks
  }), 'utf-8');
  console.log(`Saved ${naturalFile}`);

  const poisFile = path.join(DATA_DIR, 'pois.json');
  fs.writeFileSync(poisFile, JSON.stringify({
    landmarks: curated.landmarks,
    osmPois: osmData.pois,
    streetFurniture: osmData.streetFurniture
  }), 'utf-8');
  console.log(`Saved ${poisFile} (${curated.landmarks.length} curated landmarks)`);

  const terrainFile = path.join(DATA_DIR, 'terrain.json');
  fs.writeFileSync(terrainFile, JSON.stringify({
    center: curated.center,
    peaks: curated.peaks
  }), 'utf-8');
  console.log(`Saved ${terrainFile}`);

  console.log('=== Málaga Geospatial Data Ready! ===');
}

main().catch(err => {
  console.error('Fatal error during data fetch:', err);
  process.exit(1);
});
