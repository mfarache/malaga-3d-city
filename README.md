# Málaga 3D — Digital Twin

An interactive 3D digital twin of Málaga, Spain, built with [Three.js](https://threejs.org/) and real open geodata. ~12,000 real building footprints extruded over a LiDAR terrain, draped with an official IGN orthophoto, and hand-detailed landmarks — from the Gibralfaro castle ruins to the Palmeral de las Sorpresas pergola on the port.

**Live demo:** https://mfarache.github.io/malaga-3d-city/

## Features

- **Real city fabric** — 12,130 building footprints from Málaga Open Data / OSM, extruded with facade textures, roof gables and per-building heights sampled from IGN LiDAR (MDS)
- **Terrain** — 5 m IGN PNOA-LiDAR elevation model; buildings ground into slopes, roads drape the surface
- **Orthophoto base** — IGN PNOA aerial imagery stitched and draped over the terrain mesh
- **Hand-built landmarks** — Alcazaba & Roman Theatre, Castillo de Gibralfaro (double-walled ridge enclosure, ruined stretches), Catedral "La Manquita" (asymmetric towers, crossing dome), Plaza de Toros de La Malagueta (two-register arcade + open bowl), Mercado de Atarazanas (stained-glass window), La Farola lighthouse, Centre Pompidou cube
- **Muelle Uno + Palmeral de las Sorpresas** — the 376 m wavy pergola on bamboo-cluster supports with 251 hanging slats, palm grove, quay promenade, awnings, market stalls and moored yachts
- **Río Guadalmedina** — sunken concrete channel with central stream, bank railings, level bridge decks and a bowstring-arch footbridge
- **Living city** — traffic on real road lanes, animated pedestrians, street life, harbor boats and cranes, flying gulls, a border collie
- **Live data** — real EMT bus positions (updated ~every minute, interpolated between polls). Click the `EN VIVO` status for a live city map — clicking any bus flies the camera to it and pings it with a beacon
- **Atmosphere** — time-of-day presets (Mediodía, Tarde, Atardecer, Noche, day cycle), sun rays, SSR, height fog, bloom
- **Explore modes** — orbit camera, cinematic flythrough, guided tour with narration, seagull fly mode (`Gaviota`), first-person walk mode (`Paseo`)
- **POI layer** — 33 landmark pins projected live to screen with label collision avoidance; minimap + compass

## Quick start

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # production bundle -> dist/
npm run preview    # serve the built bundle locally
```

## Data pipeline

All datasets are fetched from open sources and written to `public/data/`:

```sh
npm run setup
```

which runs:

| Script | Source | Output |
| --- | --- | --- |
| `fetch-data` | Málaga Open Data (CKAN) + OpenStreetMap/Overpass | `buildings.json`, `roads.json`, `natural.json`, `pois.json` |
| `fetch-services` | Málaga Open Data + OSM | `services.json` (taxi ranks, EMT bus stops, hospitals, metro) |
| `optimize-data` | local compaction pass | `malaga_*_compact.json` typed arrays |
| `fetch-imagery` | IGN PNOA WMTS orthophoto + AWS Terrain Tiles | `malaga_ortho.jpg`, `terrain.json`, `ortho_meta.json` |
| `fetch-lidar` | IGN WCS MDT (5 m) + MDS building heights | `terrain_grid.json`, per-building `h` |

The fetched JSON/JPG assets are committed so the app runs without the pipeline; re-run `npm run setup` only to refresh data.

**Live feeds:** the EMT feed sends no CORS headers, so the client fetches it through a same-origin path, `emt-live`, that each host proxies to the upstream GeoJSON — `vite.config.js` (`server.proxy`) in dev, `vercel.json` on Vercel, `public/_redirects` on Netlify/Cloudflare Pages. If that path isn't proxied (e.g. GitHub Pages), it tries public CORS relays, then the bundled `public/data/live/buses.geojson` snapshot (refresh with `npm run fetch-live` at build time).

## Deploying — Cloudflare Pages + Function (no GitHub Actions needed)

The `/emt-live` proxy ships as a **Pages Function** (`functions/emt-live.js` — a Worker bundled with the Pages project, 30 s edge cache, browser UA for the upstream WAF). It deploys automatically with the site; no separate Worker project required.

**Option A — Cloudflare Git integration (automatic, recommended).** Cloudflare builds on its own infra, GitHub Actions is never involved:

1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → pick `mfarache/malaga-3d-city`.
2. Build settings: **Build command** `npm run build:cf`, **output dir** `dist`, env var `NODE_VERSION=22`.
3. Deploy — every push to `main` now rebuilds on Cloudflare. `https://<project>.pages.dev/emt-live` serves live EMT positions.

**Option B — manual from the laptop.** `npx wrangler login` once, then `npm run deploy:cf` (fetches a fresh bus snapshot, builds, `wrangler pages deploy dist`). For non-interactive use set `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID`.

`build:cf` runs `scripts/prune_dist.js` after the build: it strips pipeline intermediates (`buildings.json` is 33 MB — the app only fetches the `*_compact.json` derivatives) so no file hits Cloudflare's 25 MiB cap, and fails the build if anything oversized remains.

Verify after deploy: `curl https://<project>.pages.dev/emt-live` should return GeoJSON; the app's `EN VIVO` line should read `datos hace <60 s` and dev console logs `[live] EMT source: emt-live`.

## Project structure

```
index.html              entry page
vite.config.js          base './' so the build works under any subpath
src/
  main.js               bootstrap, data loading, pin projection, UI wiring
  geo/projection.js     d3-geo Mercator -> local metres (x=east, z=-north),
                        terrain sampling, facade/geometry generators
  core/
    scene_setup.js      terrain, buildings, roads, water, vegetation,
                        landmarks, river, waterfront, street & harbor life
    extra_landmarks.js  landmark builder kit (shared materials/helpers)
    camera_rig.js       orbit/cinematic/fly/walk camera modes
    pedestrians.js      animated pedestrians (GLB clips)
    vehicles.js         traffic on road lanes
    gull.js, dog.js     ambient life
  ui/ui.js              HUD, sidebar, tour cards, minimap, POI pins
public/
  data/                 geodata + terrain grid + orthophoto
  models/               GLB assets (humans, vehicles, gull, dog)
scripts/                data pipeline (fetch/optimize)
.github/workflows/      Pages deploy on push to main
```

## Coordinate convention

`projectToLocal(lon, lat)` uses a d3-geo Mercator centered on Málaga
(`36.7218, -4.4214`) and returns `[x, y]` directly: **x = east, z = −north**
(right-handed under Y-up). `getTerrainElevation(x, z)` samples the LiDAR
grid, which is stored indexed by northing (row 0 = south edge).

## Deployment

Every push to `main` runs `.github/workflows/pages.yml`: `npm ci` →
`vite build` → deploys `dist/` to GitHub Pages (Actions source).

## Data credits

- © OpenStreetMap contributors — buildings, roads, natural features, POIs, metro
- Ayuntamiento de Málaga — datos abiertos (buildings, taxi ranks, EMT stops)
- IGN / PNOA (CC-BY 4.0) — orthophoto, MDT LiDAR terrain, MDS building heights
- AWS Terrain Tiles — fallback elevation
