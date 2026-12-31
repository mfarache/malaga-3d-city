/**
 * Live city layer — real EMT Málaga bus positions from datosabiertos.malaga.eu
 * (~60 s refresh, no key needed), rendered as bus GLB instances interpolated
 * between polls.
 *
 * The feed sends no CORS headers, so the client tries in order:
 *   1. `emt-live` — same-origin path; the dev server (vite.config.js proxy)
 *      and static hosts with rewrites (vercel.json, public/_redirects) proxy
 *      it to the upstream feed
 *   2. the upstream URL directly (works if CORS is ever enabled)
 *   3. public CORS relays (allorigins / codetabs) — best-effort fallback
 *   4. the bundled public/data/live snapshot (npm run fetch-live)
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

export function buildLiveLayer(scene, opts = {}) {
  const group = new THREE.Group();
  group.name = 'malaga_live';
  scene.add(group);

  // ---------- buses ----------
  const buses = new Map(); // codBus -> {x0,z0,x1,z1,y,yaw,line,missing}
  let busMesh = null, busHeads = null, busTails = null;
  let busFetchedAt = 0, busLastPoll = -Infinity, busLastOk = 0, busLerp = 1e9, busPollMs = BUS_POLL_MS;
  let busCount = 0;
  const headMat = new THREE.MeshStandardMaterial({ color: 0x2a2a28, emissive: 0xfff0c8, emissiveIntensity: 0 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x220000, emissive: 0xff2a1a, emissiveIntensity: 0 });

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
    // shift snapshots: current -> previous, fresh -> current
    for (const b of buses.values()) {
      b.x0 = b.x1; b.z0 = b.z1;
      b.missing = (b.missing || 0) + 1;
    }
    for (const r of data.buses) {
      const [x, z] = projectToLocal(r.lon, r.lat);
      const y = getTerrainElevation(x, z) + 0.16;
      let b = buses.get(r.bus);
      if (!b) {
        b = { x0: x, z0: z, x1: x, z1: z, cx: x, cz: z, y, yaw: 0, line: r.line, dir: r.dir, at: r.at, missing: 0 };
        buses.set(r.bus, b);
      } else {
        const dx = x - b.x1, dz = z - b.z1;
        if (dx * dx + dz * dz > 4) b.yaw = Math.atan2(-dz, dx); // yaw = atan2(-t.z, t.x)
        b.x1 = x; b.z1 = z; b.y = y; b.line = r.line; b.dir = r.dir; b.at = r.at; b.missing = 0;
      }
    }
    // drop buses absent for several polls (out of service)
    for (const [id, b] of buses) if (b.missing > 6) buses.delete(id);
    busLerp = 0;
    busCount = data.buses.length;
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
  const ping = { id: null, until: 0 };
  function pingBus(id) {
    for (const k of buses.keys()) { if (String(k) === String(id)) { ping.id = k; ping.until = Date.now() + 9000; return; } }
  }

  // Focused bus: 3D route tube + floating label, until the next selection
  let routeMesh = null, labelSprite = null, focusId = null;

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
    focusId = null;
  }

  function focusBus(f) {
    clearBusFocus();
    if (f.stops?.length > 1) {
      const pts = f.stops.map((s) => new THREE.Vector3(s.x, getTerrainElevation(s.x, s.z) + 13, s.z));
      const curve = new THREE.CatmullRomCurve3(pts);
      const geo = new THREE.TubeGeometry(curve, Math.max(24, pts.length * 2), 1.4, 6, false);
      const col = f.dir === 1 ? 0x38e8ff : 0xffb43c;
      routeMesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.8, depthTest: false }));
      routeMesh.renderOrder = 59;
      group.add(routeMesh);
    }
    labelSprite = makeLabel(`Línea ${f.line}${f.dest ? ` → ${f.dest}` : ''}`);
    group.add(labelSprite);
    focusId = String(f.id);
    pingBus(f.id);
  }

  // ---------- frame update ----------
  const dummy = new THREE.Object3D();
  function update(delta) {
    const now = Date.now();
    if (now - busLastPoll > busPollMs) pollBuses();
    if (buses.size) {
      busLerp += delta * 1000;
      const t = Math.min(1, busLerp / busPollMs);
      const e = t * t * (3 - 2 * t); // smoothstep, same feel as camera tween
      for (const b of buses.values()) {
        b.cx = b.x0 + (b.x1 - b.x0) * e;
        b.cz = b.z0 + (b.z1 - b.z0) * e;
      }
    }
    if (busMesh && buses.size) {
      let n = 0;
      for (const b of buses.values()) {
        if (n >= MAX_BUSES) break;
        const x = b.cx;
        const z = b.cz;
        dummy.position.set(x, b.y, z);
        dummy.rotation.set(0, b.yaw, 0);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        busMesh.setMatrixAt(n, dummy.matrix);
        const ls = 10.6 / 4.24, ws = 2.5 / 1.74; // head/tail light scaling like traffic
        dummy.scale.set(ls, 1, ws);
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
    if (ping.id != null) {
      const b = buses.get(ping.id);
      if (!b || Date.now() > ping.until) { ping.id = null; pingRing.visible = false; }
      else {
        const s = 1 + 0.35 * Math.sin(Date.now() / 140);
        pingRing.visible = true;
        pingRing.position.set(b.cx, b.y + 2.5, b.cz);
        pingRing.scale.setScalar(s);
        pingRing.material.opacity = 0.85 - 0.35 * Math.sin(Date.now() / 140);
      }
    }
    if (focusId != null && labelSprite) {
      const b = buses.get(focusId);
      if (b) labelSprite.position.set(b.cx, b.y + 9, b.cz);
    }
  }

  function setVisible(part, v) {
    if (part === 'buses') {
      if (busMesh) { busMesh.visible = v; busHeads.visible = v; busTails.visible = v; }
      pingRing.visible = v && ping.id != null;
      if (routeMesh) routeMesh.visible = v;
      if (labelSprite) labelSprite.visible = v;
    }
  }

  function status() {
    return {
      buses: busCount,
      busAge: busFetchedAt ? Math.max(0, (Date.now() - busFetchedAt) / 1000) : null,
      pollAge: busLastOk ? Math.max(0, (Date.now() - busLastOk) / 1000) : null,
      source: busSrcLogged >= 0 ? BUS_SOURCES[busSrcLogged] : null
    };
  }

  return { group, update, status, setVisible, pingBus, focusBus, clearBusFocus, headMat, tailMat, buses };
}
