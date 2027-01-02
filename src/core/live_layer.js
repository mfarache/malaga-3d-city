/**
 * Live city layer — real EMT Málaga bus positions from datosabiertos.malaga.eu
 * (~60 s refresh, no key needed), rendered as bus GLB instances. Each bus is
 * snapped onto its line/direction route (the same curve focusBus draws) and
 * creeps forward along it between polls, eased back to each fresh fix; buses
 * without route data keep the straight-line lerp between fixes.
 *
 * The feed sends no CORS headers, so the client tries in order:
 *   1. `emt-live` — same-origin path; the dev server (vite.config.js proxy)
 *      and static hosts with rewrites (vercel.json, public/_redirects) proxy
 *      it to the upstream feed
 *   2. the upstream URL directly (works if CORS is ever enabled)
 *   3. public CORS relays (allorigins / codetabs) — best-effort fallback
 *   4. the bundled public/data/live snapshot (npm run fetch-live)
 *
 * Also live vessels from Open Waters AIS (aisstream-compatible REST, keyless,
 * open CORS) — dead-reckoned along COG at SOG, classed yacht/cruise/cargo by
 * AIS ship type. Attribution: Open Waters AIS + AISHub.
 */
import * as THREE from 'three';
import { loadVehicles } from './vehicles.js';
import { projectToLocal, getTerrainElevation } from '../geo/projection.js';

const EMT_URL = 'https://datosabiertos.malaga.eu/recursos/transporte/EMT/EMTlineasUbicaciones/lineasyubicaciones.geojson';
const BUS_SOURCES = [
  'emt-live',
  EMT_URL,
  `https://api.allorigins.win/raw?url=${encodeURIComponent(EMT_URL)}`,
  `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(EMT_URL)}`,
  'data/live/buses.geojson'
];
const BUS_POLL_MS = 75_000;
const MAX_BUSES = 240;
// Live vessels — Open Waters AIS (aisstream-compatible), keyless + CORS-open
const AIS_URL = 'https://ais.openwaters.io/v1/vessels?bbox=36.45,-4.75,36.75,-4.10&limit=400';
const SHIP_POLL_MS = 60_000;
const SHIP_PREDICT_MS = 15 * 60_000; // dead-reckon cap past the last fix
const SHIP_STALE_MS = 45 * 60_000;
const SEA_Y = 0.2;                   // sea surface (buildSea water.position.y)
const SHIP_CLASSES = ['yacht', 'cruise-ship', 'cargo-ship'];
const MAX_SHIPS = 160;
const SNAP_MAX_M = 150;        // fixes further than this from the route = detour → lerp
const BUS_SPEED = 4.5;         // m/s crawl along the route between polls (~16 km/h)
const PREDICT_CAP_MS = 90_000; // cap dead reckoning past the last fix

export function buildLiveLayer(scene, opts = {}) {
  const group = new THREE.Group();
  group.name = 'malaga_live';
  scene.add(group);

  // Buses ride on the *rendered* ground (ortho inner / outer skirt), the same
  // datum road decks and traffic use — raw getTerrainElevation deviates ~1 m
  // from the drawn surface and leaves vehicles half-buried.
  const groundAt = opts.groundY || ((x, z) => getTerrainElevation(x, z));

  // ---------- buses ----------
  const buses = new Map(); // codBus -> {x0,z0,x1,z1,y,yaw,line,missing}
  const busInstanceIds = []; // codBus per instance-matrix index (for 3D picking)
  let busMesh = null, busHeads = null, busTails = null;
  let busFetchedAt = 0, busLastPoll = -Infinity, busLastOk = 0, busLerp = 1e9, busPollMs = BUS_POLL_MS;
  let busCount = 0;
  const headMat = new THREE.MeshStandardMaterial({ color: 0x2a2a28, emissive: 0xfff0c8, emissiveIntensity: 0 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x220000, emissive: 0xff2a1a, emissiveIntensity: 0 });

  // ---------- ships ----------
  const ships = new Map(); // mmsi -> {x,z,cx,cz,vx,vz,yaw,yawT,y,sc,len,cls,missing,tPos,name}
  const shipMeshes = {};   // cls -> InstancedMesh
  const shipDefs = {};     // cls -> vehicle def (len, geo height)
  const shipInstanceIds = new Map(); // cls -> [mmsi,...] matching instance-matrix order (for 3D picking)
  let shipLastPoll = -Infinity, shipLastOk = 0;

  // 3D picking support: which InstancedMeshes to raycast, and resolve a
  // raycast hit's instanceId back to its vessel record.
  function getShipMeshes() { return Object.values(shipMeshes); }
  function getShipAt(mesh, instanceId) {
    for (const [cls, m] of Object.entries(shipMeshes)) {
      if (m === mesh) {
        const id = shipInstanceIds.get(cls)?.[instanceId];
        const ship = id != null ? ships.get(id) : null;
        return ship ? { id, ship } : null;
      }
    }
    return null;
  }

  // Bus body InstancedMesh for raycast picking; resolve a hit's instanceId
  // back to its bus record (mirrors getShipMeshes/getShipAt).
  function getBusMeshes() { return busMesh ? [busMesh] : []; }
  function getBusAt(mesh, instanceId) {
    if (mesh !== busMesh) return null;
    const id = busInstanceIds[instanceId];
    const bus = id != null ? buses.get(id) : null;
    return bus ? { id, bus } : null;
  }

  loadVehicles().then((models) => {
    for (const cls of SHIP_CLASSES) {
      const def = models[cls];
      if (!def) continue;
      const mat = new THREE.MeshStandardMaterial({
        vertexColors: true, map: def.map || null,
        roughness: 0.45, metalness: 0.35, envMapIntensity: 0.9
      });
      const m = new THREE.InstancedMesh(def.geo, mat, MAX_SHIPS);
      m.name = `malaga_live_ships_${cls}`;
      m.castShadow = true;
      m.count = 0;
      shipMeshes[cls] = m;
      shipDefs[cls] = def;
      group.add(m);
    }
  });

  loadVehicles().then((models) => {
    const def = models.bus;
    if (!def) return;
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true, map: def.map || null,
      roughness: 0.32, metalness: 0.45, envMapIntensity: 1.0
    });
    busMesh = new THREE.InstancedMesh(def.geo, mat, MAX_BUSES);
    busMesh.name = 'malaga_live_buses';
    busMesh.castShadow = true;
    busMesh.count = 0;
    const headGeo = new THREE.BoxGeometry(0.12, 0.16, 1.4);
    headGeo.translate(2.06, 0.72, 0);
    const tailGeo = new THREE.BoxGeometry(0.1, 0.14, 1.4);
    tailGeo.translate(-2.06, 0.74, 0);
    busHeads = new THREE.InstancedMesh(headGeo, headMat, MAX_BUSES);
    busTails = new THREE.InstancedMesh(tailGeo, tailMat, MAX_BUSES);
    busHeads.name = 'malaga_live_bus_heads';
    busTails.name = 'malaga_live_bus_tails';
    group.add(busMesh, busHeads, busTails);
  });

  // ---------- route index (line|dir → densified route polyline) ----------
  // Sampled from the same CatmullRomCurve3 through the stops that focusBus
  // renders, so simulated buses follow the route tube exactly.
  const routeIndex = new Map(); // "line|dir" -> { p: Float32Array xz pairs, n, ds, total }
  const rp = { x: 0, z: 0, tx: 0, tz: 0 }; // scratch for routePoint

  // GTFS shape [[lon,lat],...] → uniform ~15 m arc-length resample.
  function resampleGeom(geom) {
    const xs = [], zs = [];
    for (const [lon, lat] of geom) {
      const [x, z] = projectToLocal(lon, lat);
      xs.push(x); zs.push(z);
    }
    let total = 0;
    const cum = [0];
    for (let i = 1; i < xs.length; i++) { total += Math.hypot(xs[i] - xs[i - 1], zs[i] - zs[i - 1]); cum.push(total); }
    if (!(total > 0)) return null;
    const n = Math.max(2, Math.round(total / 15) + 1), ds = total / (n - 1);
    const p = new Float32Array(n * 2);
    let j = 0;
    for (let i = 0; i < n; i++) {
      const s = Math.min(total, i * ds);
      while (j < xs.length - 2 && cum[j + 1] < s) j++;
      const t = cum[j + 1] > cum[j] ? (s - cum[j]) / (cum[j + 1] - cum[j]) : 0;
      p[i * 2] = xs[j] + (xs[j + 1] - xs[j]) * t;
      p[i * 2 + 1] = zs[j] + (zs[j + 1] - zs[j]) * t;
    }
    return { p, n, ds, total };
  }

  // Stop sequence → CatmullRom resample (fallback when no GTFS shape).
  function curveFromStops(stops) {
    const curve = new THREE.CatmullRomCurve3(
      stops.map(([lon, lat]) => {
        const [x, z] = projectToLocal(lon, lat);
        return new THREE.Vector3(x, 0, z);
      })
    );
    const total = curve.getLength();
    if (!(total > 0)) return null;
    const div = Math.max(48, Math.min(4000, Math.round(total / 15))); // ~15 m spacing
    const sp = curve.getSpacedPoints(div); // div+1 points, uniform arc spacing
    const p = new Float32Array((div + 1) * 2);
    sp.forEach((v, i) => { p[i * 2] = v.x; p[i * 2 + 1] = v.z; });
    return { p, n: div + 1, ds: total / div, total };
  }

  function setRoutes(lines) {
    routeIndex.clear();
    if (!lines) return;
    for (const [line, L] of Object.entries(lines)) {
      for (const dir of [1, 2]) {
        const geom = L['g' + dir], stops = L['r' + dir];
        const route =
          (Array.isArray(geom) && geom.length > 1 && resampleGeom(geom)) ||
          (Array.isArray(stops) && stops.length > 1 && curveFromStops(stops));
        if (route) routeIndex.set(`${line}|${dir}`, route);
      }
    }
  }

  // Arc-length position of (x,z) projected on a route polyline: closest
  // sample, refined by projecting onto its two adjacent segments.
  function projectOnRoute(route, x, z) {
    let bi = 0, bd2 = Infinity;
    for (let i = 0; i < route.n; i++) {
      const dx = x - route.p[i * 2], dz = z - route.p[i * 2 + 1];
      const d2 = dx * dx + dz * dz;
      if (d2 < bd2) { bd2 = d2; bi = i; }
    }
    let bs = bi * route.ds, bd = Math.sqrt(bd2);
    for (const j of [bi - 1, bi]) {
      if (j < 0 || j >= route.n - 1) continue;
      const ax = route.p[j * 2], az = route.p[j * 2 + 1];
      const ex = route.p[j * 2 + 2] - ax, ez = route.p[j * 2 + 3] - az;
      const ee = ex * ex + ez * ez;
      const t = ee > 0 ? Math.min(1, Math.max(0, ((x - ax) * ex + (z - az) * ez) / ee)) : 0;
      const dx = x - (ax + ex * t), dz = z - (az + ez * t);
      const d = Math.hypot(dx, dz);
      if (d < bd) { bd = d; bs = (j + t) * route.ds; }
    }
    return { s: bs, dist: bd };
  }

  // Position + forward tangent at arc-length s on a route polyline.
  function routePoint(route, s, out) {
    const f = Math.min(route.n - 1, Math.max(0, s / route.ds));
    const i = Math.min(route.n - 2, Math.floor(f));
    const t = f - i;
    out.x = route.p[i * 2] + (route.p[i * 2 + 2] - route.p[i * 2]) * t;
    out.z = route.p[i * 2 + 1] + (route.p[i * 2 + 3] - route.p[i * 2 + 1]) * t;
    const a = Math.max(0, i - 1), c = Math.min(route.n - 1, i + 2); // central difference
    out.tx = route.p[c * 2] - route.p[a * 2];
    out.tz = route.p[c * 2 + 1] - route.p[a * 2 + 1];
    return out;
  }

  // Anchor a bus fix onto its route as arc-length d at time t0. Between polls
  // update() dead-reckons the anchor forward at BUS_SPEED while the bus is
  // believed moving, so motion is continuous and each fix quietly re-anchors.
  function updateBusRoute(b, r, x, z, now) {
    const key = r.line && r.dir ? `${r.line}|${r.dir}` : null;
    const route = key ? routeIndex.get(key) : null;
    const p = route ? projectOnRoute(route, x, z) : null;
    if (!p || p.dist > SNAP_MAX_M) {
      if (b.route) { b.x0 = b.cx; b.z0 = b.cz; } // hand lerp off from the rendered spot
      b.route = null; b.routeKey = null;
      return;
    }
    if (b.routeKey !== key || b.dRender == null) {
      b.dRender = p.s;
      routePoint(route, p.s, rp);
      b.cx = rp.x; b.cz = rp.z;
      b.moving = true; // assume rolling until a fix proves otherwise
    } else {
      b.moving = p.s - b.d > 5; // fix advanced >5 m since last poll
    }
    b.d = p.s; b.t0 = now;
    b.route = route; b.routeKey = key;
  }

  async function fetchJson(url, timeoutMs = 12_000) {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: ctl.signal, cache: 'no-store' });
      return res.ok ? await res.json() : null;
    } catch { return null; } finally { clearTimeout(t); }
  }

  function madridOffset() {
    const tz = new Intl.DateTimeFormat('en', { timeZone: 'Europe/Madrid', timeZoneName: 'longOffset' })
      .formatToParts().find((p) => p.type === 'timeZoneName').value; // e.g. "GMT+1"
    const m = /GMT([+-])(\d+)/.exec(tz);
    return m ? `${m[1]}${String(+m[2]).padStart(2, '0')}:00` : '+01:00';
  }

  // Accepts the raw feed (array of GeoJSON features) or a snapshot
  // { fetchedAt, buses:[{bus,line,dir,stop,at,lon,lat}] }.
  function normalizeBuses(json) {
    const arr = Array.isArray(json) ? json : json?.buses;
    if (!Array.isArray(arr)) return null;
    const buses = arr.map((f) => ({
      bus: String(f.bus ?? f.codBus ?? f.properties?.codBus ?? ''),
      line: String(f.line ?? f.codLinea ?? f.properties?.codLinea ?? '').replace(/\.0$/, ''),
      dir: String(f.dir ?? f.sentido ?? f.properties?.sentido ?? ''),
      stop: String(f.stop ?? f.codParIni ?? f.properties?.codParIni ?? ''),
      at: String(f.at ?? f.properties?.last_update ?? ''),
      lon: +(f.lon ?? f.geometry?.coordinates?.[0]),
      lat: +(f.lat ?? f.geometry?.coordinates?.[1])
    })).filter((b) => b.bus && Number.isFinite(b.lon) && Number.isFinite(b.lat));
    if (!buses.length) return null;
    let fetchedAt = Date.parse(json?.fetchedAt);
    if (!Number.isFinite(fetchedAt)) {
      // freshest last_update (naive Madrid local time) or "now" for live fetches
      const off = madridOffset();
      fetchedAt = Math.max(...buses.map((b) => Date.parse(b.at.replace(' ', 'T') + off) || 0)) || Date.now();
    }
    return { fetchedAt, buses };
  }

  let busSrc = 0, busSrcLogged = -1; // start from the source that last worked
  async function fetchBuses() {
    for (let k = 0; k < BUS_SOURCES.length; k++) {
      const i = (busSrc + k) % BUS_SOURCES.length;
      const data = normalizeBuses(await fetchJson(BUS_SOURCES[i]));
      if (data) {
        if (i !== busSrcLogged) { console.info(`[live] EMT source: ${BUS_SOURCES[i]}`); busSrcLogged = i; }
        busSrc = i;
        return data;
      }
    }
    return null;
  }

  async function pollBuses() {
    busLastPoll = Date.now();
    const data = await fetchBuses();
    if (!data) return;
    busLastOk = Date.now();
    busFetchedAt = data.fetchedAt;
    const now = Date.now();
    // shift snapshots: current -> previous, fresh -> current
    for (const b of buses.values()) {
      b.x0 = b.x1; b.z0 = b.z1;
      b.missing = (b.missing || 0) + 1;
    }
    for (const r of data.buses) {
      const [x, z] = projectToLocal(r.lon, r.lat);
      const y = groundAt(x, z) + 0.16;
      let b = buses.get(r.bus);
      if (!b) {
        b = { x0: x, z0: z, x1: x, z1: z, cx: x, cz: z, y, yaw: 0, line: r.line, dir: r.dir, at: r.at, missing: 0 };
        buses.set(r.bus, b);
      } else {
        const dx = x - b.x1, dz = z - b.z1;
        if (dx * dx + dz * dz > 4) b.yaw = Math.atan2(-dz, dx); // yaw = atan2(-t.z, t.x)
        b.x1 = x; b.z1 = z; b.y = y; b.line = r.line; b.dir = r.dir; b.at = r.at; b.missing = 0;
      }
      updateBusRoute(b, r, x, z, now);
    }
    // drop buses absent for several polls (out of service)
    for (const [id, b] of buses) if (b.missing > 6) buses.delete(id);
    busLerp = 0;
    busCount = data.buses.length;
  }

  // AIS ship type → model class: big passenger → cruise, big cargo/tanker →
  // cargo; anything under ~50 m (tour boats, fishing, sail, workboats) → yacht.
  function shipClass(type, len) {
    const t = +type;
    if (len < 50 && t > 0) return 'yacht';
    if (t >= 60 && t <= 69) return 'cruise-ship';
    if ((t >= 70 && t <= 89) || len > 60) return 'cargo-ship';
    return 'yacht';
  }

  // Vessels dead-reckon along COG at SOG — no route constraint; moored,
  // anchored and aground (nav_status 1/5/6) or drifting (<0.3 kn) hold still.
  async function pollShips() {
    shipLastPoll = Date.now();
    const json = await fetchJson(AIS_URL);
    const feats = json?.features;
    if (!Array.isArray(feats)) return;
    shipLastOk = Date.now();
    const now = Date.now();
    for (const s of ships.values()) s.missing = (s.missing || 0) + 1;
    for (const f of feats) {
      const p = f.properties || {};
      const lon = f.geometry?.coordinates?.[0], lat = f.geometry?.coordinates?.[1];
      if (!Number.isFinite(lon) || !Number.isFinite(lat)) continue;
      const id = String(p.mmsi ?? '');
      if (!id || /^(00|99)/.test(id)) continue; // base stations & aids-to-nav, not vessels
      const [x, z] = projectToLocal(lon, lat);
      const st = +p.nav_status;
      const v = Math.max(0, +p.sog || 0) * 0.5144; // kn → m/s
      const still = (Number.isFinite(st) && (st === 1 || st === 5 || st === 6)) || v < 0.15;
      const cog = +p.cog, head = +p.heading;
      const dirDeg = cog >= 0 && cog < 360 ? cog : (head >= 0 && head < 360 ? head : null);
      const rad = dirDeg == null ? 0 : dirDeg * Math.PI / 180;
      let s = ships.get(id);
      if (!s) {
        s = { cx: x, cz: z, yaw: 0, yawT: null, newYaw: true, missing: 0 };
        ships.set(id, s);
      }
      s.x = x; s.z = z; s.missing = 0;
      s.vx = still ? 0 : v * Math.sin(rad);
      s.vz = still ? 0 : -v * Math.cos(rad);
      s.tPos = Date.parse(p.position_at || '') || now;
      s.name = (p.shipname || p.name || '').trim() || s.name;
      s.len = +p.length || 0;
      s.cls = shipClass(p.type, s.len);
      // feed fields for the vessel card (vary by AIS message type)
      s.sog = +p.sog || 0;
      s.cog = cog >= 0 && cog < 360 ? cog : null;
      s.head = head >= 0 && head < 360 ? head : null;
      s.status = Number.isFinite(+p.nav_status) ? +p.nav_status : null;
      s.typeCode = +p.type || null;
      s.beam = +p.beam || null;
      s.draught = +p.draught || null;
      s.flag = p.flag || null;
      s.imo = p.imo || null;
      s.callsign = p.callsign || null;
      s.dest = p.destination || null;
      s.eta = p.eta || null;
      // true heading beats COG for yaw when reported (511 = n/a)
      const yawDeg = head >= 0 && head < 360 ? head : (still ? null : dirDeg);
      if (yawDeg != null) {
        const r = yawDeg * Math.PI / 180;
        s.yawT = Math.atan2(Math.cos(r), Math.sin(r)); // heading-from-north → +X model yaw
      }
      if (s.yawT == null) s.yawT = s.yaw;
      if (s.newYaw) { s.yaw = s.yawT; s.newYaw = false; }
    }
    for (const [id, s] of ships) {
      if (s.missing > 8 || now - s.tPos > SHIP_STALE_MS) ships.delete(id);
    }
  }

  // Beacon ring that pings a clicked bus (follows it for a few seconds)
  const pingRing = new THREE.Mesh(
    new THREE.RingGeometry(5, 6.5, 40),
    new THREE.MeshBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthTest: false })
  );
  pingRing.rotation.x = -Math.PI / 2;
  pingRing.renderOrder = 60;
  pingRing.visible = false;
  group.add(pingRing);
  const ping = { id: null, until: 0, kind: 'bus' };
  function pingBus(id) {
    for (const k of buses.keys()) { if (String(k) === String(id)) { ping.id = k; ping.kind = 'bus'; ping.until = Date.now() + 9000; return; } }
  }
  function pingShip(id) {
    for (const k of ships.keys()) { if (String(k) === String(id)) { ping.id = k; ping.kind = 'ship'; ping.until = Date.now() + 9000; return; } }
  }

  // Focused bus/ship: route tube (buses) + floating label, until the next selection
  let routeMesh = null, labelSprite = null, focusId = null, focusKind = 'bus';

  function makeLabel(text) {
    const cv = document.createElement('canvas');
    cv.width = 512; cv.height = 112;
    const c = cv.getContext('2d');
    const r = 26;
    c.fillStyle = 'rgba(8, 24, 34, 0.92)';
    c.beginPath(); c.roundRect(4, 4, 504, 104, r); c.fill();
    c.strokeStyle = '#38e8ff'; c.lineWidth = 4; c.stroke();
    c.fillStyle = '#fff';
    c.font = 'bold 46px system-ui, sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(text, 256, 58);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    sp.scale.set(34, 7.5, 1);
    sp.renderOrder = 61;
    return sp;
  }

  function clearBusFocus() {
    if (routeMesh) { routeMesh.geometry.dispose(); routeMesh.material.dispose(); group.remove(routeMesh); routeMesh = null; }
    if (labelSprite) { labelSprite.material.map.dispose(); labelSprite.material.dispose(); group.remove(labelSprite); labelSprite = null; }
    focusId = null; focusKind = 'bus';
  }

  function focusBus(f) {
    clearBusFocus();
    const route = routeIndex.get(`${f.line}|${f.dir}`);
    let curve = null, segs = 0;
    if (route) {
      // exact tube over the simulated polyline so the drawn route is the
      // very path buses drive on (subsampled ~60 m, elevated above terrain)
      const path = new THREE.CurvePath();
      let prev = null;
      for (let i = 0; i < route.n; i += 4) {
        const x = route.p[i * 2], z = route.p[i * 2 + 1];
        const v = new THREE.Vector3(x, getTerrainElevation(x, z) + 13, z);
        if (prev) path.add(new THREE.LineCurve3(prev, v));
        prev = v;
      }
      const x = route.p[(route.n - 1) * 2], z = route.p[(route.n - 1) * 2 + 1];
      const last = new THREE.Vector3(x, getTerrainElevation(x, z) + 13, z);
      if (prev && (prev.x !== x || prev.z !== z)) path.add(new THREE.LineCurve3(prev, last));
      if (path.curves.length) { curve = path; segs = Math.max(24, path.curves.length * 2); }
    } else if (f.stops?.length > 1) {
      const pts = f.stops.map((s) => new THREE.Vector3(s.x, getTerrainElevation(s.x, s.z) + 13, s.z));
      curve = new THREE.CatmullRomCurve3(pts);
      segs = Math.max(24, pts.length * 2);
    }
    if (curve) {
      const geo = new THREE.TubeGeometry(curve, segs, 1.4, 6, false);
      const col = +f.dir === 1 ? 0x38e8ff : 0xffb43c;
      routeMesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.8, depthTest: false }));
      routeMesh.renderOrder = 59;
      group.add(routeMesh);
    }
    labelSprite = makeLabel(`Línea ${f.line}${f.dest ? ` → ${f.dest}` : ''}`);
    group.add(labelSprite);
    focusId = String(f.id); focusKind = 'bus';
    pingBus(f.id);
  }

  function focusShip(id) {
    clearBusFocus();
    const s = ships.get(String(id));
    if (!s) return;
    labelSprite = makeLabel(s.name || `MMSI ${id}`);
    group.add(labelSprite);
    focusId = String(id); focusKind = 'ship';
    pingShip(id);
  }

  // ---------- frame update ----------
  const dummy = new THREE.Object3D();
  const rideBus = { id: null }; // ridden bus renders with scale 0 (windshield POV)
  function update(delta) {
    const now = Date.now();
    if (now - busLastPoll > busPollMs) pollBuses();
    if (buses.size) {
      busLerp += delta * 1000;
      const t = Math.min(1, busLerp / busPollMs);
      const e = t * t * (3 - 2 * t); // smoothstep, same feel as camera tween
      const chase = 1 - Math.exp(-delta / 4); // ~4 s constant easing fixes in smoothly
      for (const b of buses.values()) {
        if (b.route) {
          // dead-reckon the anchor forward along the route polyline (already
          // ordered in travel direction); dRender trails it, so corrections
          // from each fresh fix land smoothly instead of snapping
          const age = Math.min(now - b.t0, PREDICT_CAP_MS);
          const dPred = b.moving ? Math.min(b.route.total, b.d + BUS_SPEED * age / 1000) : b.d;
          b.dRender += (dPred - b.dRender) * chase;
          routePoint(b.route, b.dRender, rp);
          b.cx = rp.x; b.cz = rp.z;
          b.y = groundAt(rp.x, rp.z) + 0.16;
          if (rp.tx * rp.tx + rp.tz * rp.tz > 1e-4) b.yaw = Math.atan2(-rp.tz, rp.tx);
        } else {
          b.cx = b.x0 + (b.x1 - b.x0) * e;
          b.cz = b.z0 + (b.z1 - b.z0) * e;
        }
      }
    }
    if (busMesh && buses.size) {
      let n = 0;
      busInstanceIds.length = 0;
      for (const [id, b] of buses) {
        if (n >= MAX_BUSES) break;
        const riding = rideBus.id != null && String(id) === rideBus.id;
        busInstanceIds[n] = id;
        const x = b.cx;
        const z = b.cz;
        dummy.position.set(x, b.y, z);
        dummy.rotation.set(0, b.yaw, 0);
        dummy.scale.setScalar(riding ? 0 : 1);
        dummy.updateMatrix();
        busMesh.setMatrixAt(n, dummy.matrix);
        const ls = 10.6 / 4.24, ws = 2.5 / 1.74; // head/tail light scaling like traffic
        dummy.scale.set(riding ? 0 : ls, riding ? 0 : 1, riding ? 0 : ws);
        dummy.updateMatrix();
        busHeads.setMatrixAt(n, dummy.matrix);
        busTails.setMatrixAt(n, dummy.matrix);
        n++;
      }
      busMesh.count = n;
      busHeads.count = n;
      busTails.count = n;
      busMesh.instanceMatrix.needsUpdate = true;
      busHeads.instanceMatrix.needsUpdate = true;
      busTails.instanceMatrix.needsUpdate = true;
    }
    if (now - shipLastPoll > SHIP_POLL_MS) pollShips();
    if (ships.size) {
      const chase = 1 - Math.exp(-delta / 6); // slower water easing than buses
      for (const s of ships.values()) {
        const def = shipDefs[s.cls];
        if (!s.sized && def) {
          s.sc = s.len > 4 ? Math.min(2.5, Math.max(0.4, s.len / def.len)) : 1;
          const hgt = (def.geo.boundingBox?.max.y || 8) * s.sc;
          s.y = SEA_Y - 0.3 * hgt;
          s.topY = SEA_Y + 0.78 * hgt; // above the funnel/mast for the label
          s.sized = true;
        }
        const age = Math.min(Math.max(0, now - s.tPos), SHIP_PREDICT_MS);
        const px = s.x + s.vx * age / 1000, pz = s.z + s.vz * age / 1000;
        s.cx += (px - s.cx) * chase;
        s.cz += (pz - s.cz) * chase;
        let dy = (s.yawT - s.yaw) % (Math.PI * 2);
        if (dy > Math.PI) dy -= Math.PI * 2; else if (dy < -Math.PI) dy += Math.PI * 2;
        s.yaw += dy * chase;
      }
      for (const m of Object.values(shipMeshes)) m.count = 0;
      for (const cls of shipInstanceIds.keys()) shipInstanceIds.set(cls, []);
      for (const [id, s] of ships) {
        const m = shipMeshes[s.cls];
        if (!m || m.count >= MAX_SHIPS) continue;
        dummy.position.set(s.cx, s.sized ? s.y : SEA_Y - 2, s.cz);
        dummy.rotation.set(0, s.yaw, 0);
        dummy.scale.setScalar(s.sized ? s.sc : 1);
        dummy.updateMatrix();
        m.setMatrixAt(m.count++, dummy.matrix);
        if (!shipInstanceIds.has(s.cls)) shipInstanceIds.set(s.cls, []);
        shipInstanceIds.get(s.cls).push(id);
      }
      for (const m of Object.values(shipMeshes)) m.instanceMatrix.needsUpdate = true;
    }
    if (ping.id != null) {
      const isShip = ping.kind === 'ship';
      const t = isShip ? ships.get(ping.id) : buses.get(ping.id);
      if (!t || Date.now() > ping.until) { ping.id = null; pingRing.visible = false; }
      else {
        const s = 1 + 0.35 * Math.sin(Date.now() / 140);
        const ringScale = isShip ? Math.min(40, Math.max(5, (t.len || 15) / 9)) : 1;
        pingRing.visible = true;
        pingRing.position.set(t.cx, (isShip ? SEA_Y + 0.8 : t.y + 2.5), t.cz);
        pingRing.scale.setScalar(s * ringScale);
        pingRing.material.opacity = 0.85 - 0.35 * Math.sin(Date.now() / 140);
      }
    }
    if (focusId != null && labelSprite) {
      const t = focusKind === 'ship' ? ships.get(focusId) : buses.get(focusId);
      if (t) labelSprite.position.set(t.cx, (focusKind === 'ship' ? (t.topY ?? SEA_Y + 10) + 4 : t.y + 9), t.cz);
    }
  }

  function setVisible(part, v) {
    if (part === 'buses') {
      if (busMesh) { busMesh.visible = v; busHeads.visible = v; busTails.visible = v; }
      pingRing.visible = v && ping.id != null;
      if (routeMesh) routeMesh.visible = v;
      if (labelSprite) labelSprite.visible = v;
    } else if (part === 'ships') {
      for (const m of Object.values(shipMeshes)) m.visible = v;
    }
  }

  function status() {
    return {
      buses: busCount,
      busAge: busFetchedAt ? Math.max(0, (Date.now() - busFetchedAt) / 1000) : null,
      pollAge: busLastOk ? Math.max(0, (Date.now() - busLastOk) / 1000) : null,
      source: busSrcLogged >= 0 ? BUS_SOURCES[busSrcLogged] : null,
      ships: ships.size,
      shipPollAge: shipLastOk ? Math.max(0, (Date.now() - shipLastOk) / 1000) : null
    };
  }

  return { group, update, status, setVisible, pingBus, pingShip, focusBus, focusShip, clearBusFocus, headMat, tailMat, buses, ships, getShipMeshes, getShipAt, getBusMeshes, getBusAt, setRoutes, rideBus };
}
