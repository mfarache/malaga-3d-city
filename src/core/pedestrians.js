/**
 * Animated street life: rigged human pedestrians on the real road network.
 *
 * Models: vinish.dev "Base Bodies" pack (six bodies, shared 65-bone skeleton,
 * CC BY 4.0) + stripped clip packs from their Animation Library (same
 * skeleton → clips retarget by bone name). See public/models/README.md.
 *
 * Personas: walkers on footway/pedestrian lanes, joggers on the seafront,
 * idlers at bus/metro stops, conversation pairs on pedestrian streets,
 * people sitting / sunbathing on La Malagueta sand, and a few dog walkers
 * reusing the border-collie GLB. All movers follow arc-length lanes exactly
 * like buildTraffic, distance-culled per person.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as cloneRig } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { projectToLocal, getTerrainElevation } from '../geo/projection.js';

const BODY_FILES = ['man-average', 'man-athletic', 'man-short', 'man-heavy', 'woman-slim', 'woman-tall'];
const CLIP_FILES = ['clips-locomotion', 'clips-idles', 'clips-sitting'];

const WALKER_ROADS = new Set(['footway', 'pedestrian', 'living_street', 'path', 'residential']);
const JOGGER_ROADS = new Set(['footway', 'path', 'pedestrian']);

const CULL_DIST2 = 400 * 400;   // hidden + mixer frozen beyond this
const MAX_VISIBLE = 24;         // hard cap: nearest N people render/animate
const JOIN_DIST2 = 480 * 480;   // re-attach to scene inside this
const LEAVE_DIST2 = 540 * 540;  // detach beyond this (hysteresis, kills bone-matrix cost)

// Clip nominal speeds (m/s) for timeScale = speed / nominal
const NOMINAL = { 'Walk': 1.35, 'Slow Walk': 0.9, 'Brisk Walk': 1.7, 'Jog': 2.7, 'Run': 4.2 };

const IDLE_CLIPS = ['Phone Idle', 'Arms Crossed', 'Look Around', 'Weight Shift', 'Bored', 'Hands On Hips', 'Nervous'];
const TALK_CLIPS = ['Look Around', 'Weight Shift', 'Arms Crossed', 'Hands On Hips'];
const BEACH_CLIPS = ['Sitting On Ground', 'Sitting On Ground', 'Sitting On Ground', 'Sleeping'];

const COUNTS = { walkers: 170, joggers: 22, stopIdlers: 20, metroIdlers: 6, pairs: 12, beach: 16, dogWalkers: 6, touristsPerSite: 4, touristSites: 12 };
const LANDMARK_LANE_BIAS = 0.65;  // fraction of movers spawned on lanes near landmarks
const LANDMARK_RADIUS = 520;      // lanes whose midpoint is within this of a landmark

export function buildPedestrians(scene, roadsData, servicesData, poisData) {
  const group = new THREE.Group();
  group.name = 'pedestrians';
  scene.add(group);

  const people = [];
  let visible = true;

  // Deterministic RNG (same scheme as traffic)
  let seed = 246813579;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // ---------- lanes -------------------------------------------------------
  const lanes = [];
  let totalLen = 0;
  for (const road of roadsData.roads || []) {
    if (!WALKER_ROADS.has(road.highway) || !road.geometry || road.geometry.length < 2) continue;
    const pts = road.geometry.map(([lon, lat]) => {
      const [x, z] = projectToLocal(lon, lat);
      return { x, z };
    });
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z));
    const len = cum[cum.length - 1];
    if (len < 20) continue;
    // skip lanes outside the modeled city (bare terrain)
    const mid = pts[pts.length >> 1];
    if (Math.abs(mid.x) > 2500 || Math.abs(mid.z) > 2500) continue;
    const side = road.highway === 'residential' ? 2.2 : 0;
    lanes.push({ pts, cum, len, highway: road.highway, side, mid: pts[pts.length >> 1] });
    totalLen += len;
  }

  // ---------- landmarks: crowds cluster where tourists actually go -----------
  const landmarks = (poisData && poisData.landmarks || [])
    .map(l => { const [x, z] = projectToLocal(l.lon, l.lat); return { x, z, name: l.name }; })
    .filter(l => Math.abs(l.x) < 2500 && Math.abs(l.z) < 2500);
  const nearLandmark = (x, z, r) => landmarks.some(l => (l.x - x) * (l.x - x) + (l.z - z) * (l.z - z) < r * r);
  const lanesNearLandmarks = lanes.filter(l => nearLandmark(l.mid.x, l.mid.z, LANDMARK_RADIUS));

  const pickLane = (set, nearOnly) => {
    const base = nearOnly && lanesNearLandmarks.length ? lanesNearLandmarks : lanes;
    const pool = set ? base.filter(l => set.has(l.highway)) : base;
    if (!pool.length) return null;
    let r = rand() * pool.reduce((a, l) => a + l.len, 0);
    for (const l of pool) { r -= l.len; if (r <= 0) return l; }
    return pool[pool.length - 1];
  };

  // Position + yaw along a lane at arc-length s, facing travel direction.
  const _pos = new THREE.Vector3();
  function laneAt(lane, s, sideOff) {
    s = Math.max(0, Math.min(lane.len, s));
    let lo = 0, hi = lane.cum.length - 1;
    while (lo < hi - 1) { const mid = (lo + hi) >> 1; if (lane.cum[mid] <= s) lo = mid; else hi = mid; }
    const a = lane.pts[lo], b = lane.pts[lo + 1];
    const seg = lane.cum[lo + 1] - lane.cum[lo] || 1;
    const t = (s - lane.cum[lo]) / seg;
    const tx = (b.x - a.x) / seg, tz = (b.z - a.z) / seg;
    const x = a.x + (b.x - a.x) * t - tz * sideOff;
    const z = a.z + (b.z - a.z) * t + tx * sideOff;
    return { x, z, tx, tz };
  }

  // ---------- async assets ------------------------------------------------
  const loader = new GLTFLoader();
  const base = '/models/humans/';
  const load = (f) => loader.loadAsync(base + f + '.glb').catch(() => null);
  const ready = Promise.all([
    ...BODY_FILES.map(load),
    ...CLIP_FILES.map(load),
    loader.loadAsync('/models/border-collie.glb').catch(() => null)
  ]).then((results) => {
    const bodyGltfs = results.slice(0, BODY_FILES.length).filter(Boolean);
    const clipGltfs = results.slice(BODY_FILES.length, BODY_FILES.length + CLIP_FILES.length).filter(Boolean);
    const dogGltf = results[results.length - 1];
    if (!bodyGltfs.length) { console.warn('Pedestrians: no body models loaded'); return; }

    const clipMap = new Map();
    for (const g of clipGltfs) for (const c of g.animations) clipMap.set(c.name, c);
    spawnAll(bodyGltfs, clipMap, dogGltf);
    console.log(`Pedestrians: ${people.length} people (${people.filter(p => p.lane).length} moving) on ${lanes.length} walk lanes`);
  });

  const blobGeo = new THREE.CircleGeometry(0.55, 20);
  blobGeo.rotateX(-Math.PI / 2);
  const blobMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false });

  function makePerson(bodyScene, clip, opts = {}) {
    const holder = new THREE.Group();
    const rig = cloneRig(bodyScene);
    rig.traverse((o) => { if (o.isMesh || o.isSkinnedMesh) { o.frustumCulled = false; o.castShadow = false; } });
    // Normalize feet to y=0 (defensive; bodies are authored that way)
    const box = new THREE.Box3().setFromObject(rig);
    if (isFinite(box.min.y) && Math.abs(box.min.y) > 0.01) rig.position.y = -box.min.y;
    holder.add(rig);
    const blob = new THREE.Mesh(blobGeo, blobMat);
    blob.position.y = 0.03;
    blob.renderOrder = 2;
    holder.add(blob);
    group.add(holder);

    const mixer = clip ? new THREE.AnimationMixer(rig) : null;
    if (mixer && clip) {
      const action = mixer.clipAction(clip);
      action.timeScale = opts.timeScale || 1;
      action.time = rand() * clip.duration;   // desynchronise
      action.play();
    }
    const p = { obj: holder, mixer, lane: opts.lane || null, s: opts.s || 0, sideOff: opts.sideOff || 0, speed: opts.speed || 0, dir: opts.dir || 1, inScene: true };
    people.push(p);
    return p;
  }

  function placeWalker(bodyScene, clipMap, clipName, lane, speed, withDog, dogStuff) {
    const clip = clipMap.get(clipName);
    const nominal = NOMINAL[clipName] || 1.35;
    const sideOff = lane.side ? (rand() < 0.5 ? -1 : 1) * lane.side : (rand() - 0.5) * 1.2;
    const dir = rand() < 0.5 ? 1 : -1;
    const p = makePerson(bodyScene, clip, {
      lane, s: rand() * lane.len, sideOff, dir, speed,
      timeScale: speed / nominal
    });
    if (withDog && dogStuff) {
      const { scene: dogScene, clips: dogClips } = dogStuff;
      const walk = dogClips.find(c => c.name === 'Walk') || dogClips[0];
      const rig = cloneRig(dogScene);
      rig.traverse((o) => { if (o.isMesh || o.isSkinnedMesh) { o.frustumCulled = false; o.castShadow = false; } });
      rig.scale.setScalar(1.7);
      const holder = new THREE.Group();
      holder.add(rig);
      group.add(holder);
      const mixer = new THREE.AnimationMixer(rig);
      if (walk) { const a = mixer.clipAction(walk); a.timeScale = speed / 1.5; a.play(); }
      // dog trots beside the walker, slightly ahead
      people.push({ obj: holder, mixer, lane, s: p.s + 1.2, sideOff: sideOff + 1.1, speed, dir });
    }
    return p;
  }

  function spawnAll(bodyGltfs, clipMap, dogGltf) {
    const body = () => bodyGltfs[Math.floor(rand() * bodyGltfs.length)].scene;
    const dogStuff = dogGltf ? { scene: dogGltf.scene, clips: dogGltf.animations } : null;

    // --- walkers (biased toward landmark streets) ---
    for (let i = 0; i < COUNTS.walkers; i++) {
      const lane = pickLane(null, rand() < LANDMARK_LANE_BIAS);
      if (!lane) break;
      const speed = 0.9 + rand() * 0.8;
      const clipName = speed < 1.15 ? 'Slow Walk' : speed < 1.5 ? 'Walk' : 'Brisk Walk';
      placeWalker(body(), clipMap, clipName, lane, speed, i < COUNTS.dogWalkers, dogStuff);
    }
    // --- joggers ---
    for (let i = 0; i < COUNTS.joggers; i++) {
      const lane = pickLane(JOGGER_ROADS, rand() < 0.3);
      if (!lane) break;
      placeWalker(body(), clipMap, 'Jog', lane, 2.4 + rand() * 0.9, false, null);
    }
    // --- idlers at bus stops + metro entrances ---
    const stops = [];
    for (const s of servicesData.busStops || []) stops.push(s.coordinates);
    const metro = (servicesData.metroEntrances || []).map(s => s.coordinates);
    const spotOk = (arr, x, z, d) => arr.every(([ax, az]) => Math.hypot(ax - x, az - z) > d);
    const placed = [];
    const addIdler = (coords) => {
      const [x0, z0] = projectToLocal(coords[0], coords[1]);
      const x = x0 + (rand() - 0.5) * 4, z = z0 + (rand() - 0.5) * 4;
      // stops outside the modeled city stand on bare terrain — skip them
      if (Math.abs(x) > 2500 || Math.abs(z) > 2500) return;
      const e = getTerrainElevation(x, z);
      if (e < 0.15) return;
      const clip = clipMap.get(IDLE_CLIPS[Math.floor(rand() * IDLE_CLIPS.length)]);
      const p = makePerson(body(), clip, {});
      p.obj.position.set(x, e, z);
      p.obj.rotation.y = rand() * Math.PI * 2;
      placed.push([x, z]);
    };
    let tries = 0;
    while (placed.length < COUNTS.stopIdlers && tries++ < 200) {
      const c = stops[Math.floor(rand() * stops.length)];
      if (!c) break;
      const [x, z] = projectToLocal(c[0], c[1]);
      if (spotOk(placed, x, z, 130)) addIdler(c);
    }
    tries = 0;
    const before = placed.length;
    while (placed.length - before < COUNTS.metroIdlers && tries++ < 80) {
      const c = metro[Math.floor(rand() * metro.length)];
      if (!c) break;
      const [x, z] = projectToLocal(c[0], c[1]);
      if (spotOk(placed, x, z, 60)) addIdler(c);
    }
    // --- conversation pairs on pedestrian streets ---
    const pedLanes = lanes.filter(l => (l.highway === 'pedestrian' || l.highway === 'living_street') && l.len > 40);
    for (let i = 0; i < COUNTS.pairs && pedLanes.length; i++) {
      const lane = pedLanes[Math.floor(rand() * pedLanes.length)];
      const s = 10 + rand() * (lane.len - 20);
      const { x, z, tx, tz } = laneAt(lane, s, 0);
      const e = getTerrainElevation(x, z);
      if (e < 0.15) continue;
      const yaw = Math.atan2(tx, tz);
      for (const side of [-0.75, 0.75]) {
        const clip = clipMap.get(TALK_CLIPS[Math.floor(rand() * TALK_CLIPS.length)]);
        const p = makePerson(body(), clip, {});
        p.obj.position.set(x - tz * side, e, z + tx * side);
        p.obj.rotation.y = yaw + (side < 0 ? Math.PI / 2 : -Math.PI / 2);
      }
    }
    // --- tourist clusters at landmarks ---
    // small groups standing in a loose arc facing the monument:
    // Look Around / Phone Idle / Wave reads as sightseeing
    const TOURIST_CLIPS = ['Look Around', 'Look Around', 'Phone Idle', 'Weight Shift', 'Arms Crossed', 'Hands On Hips'];
    const waveClip = clipMap.get('Wave') || null;
    const sites = [...landmarks].sort(() => rand() - 0.5).slice(0, COUNTS.touristSites);
    for (const site of sites) {
      const ang0 = rand() * Math.PI * 2;
      const n = 2 + Math.floor(rand() * (COUNTS.touristsPerSite - 1));
      for (let k = 0; k < n; k++) {
        const ang = ang0 + (k / n) * Math.PI * 0.9 + (rand() - 0.5) * 0.3;
        const d = 14 + rand() * 12;
        const x = site.x + Math.sin(ang) * d, z = site.z + Math.cos(ang) * d;
        const e = getTerrainElevation(x, z);
        if (e < 0.15) continue;
        const clip = (rand() < 0.15 && waveClip) ? waveClip : clipMap.get(TOURIST_CLIPS[Math.floor(rand() * TOURIST_CLIPS.length)]);
        const p = makePerson(body(), clip, {});
        p.obj.position.set(x, e, z);
        p.obj.rotation.y = Math.atan2(site.x - x, site.z - z);  // face the landmark
        placed.push([x, z]);
      }
    }
    // --- beach sitters / sunbathers on La Malagueta ---
    let placedB = 0, triesB = 0;
    while (placedB < COUNTS.beach && triesB++ < 400) {
      const x = 800 + rand() * 580, z = -1290 + rand() * 780;
      const e = getTerrainElevation(x, z);
      if (e < 0.35 || e > 3.0) continue;
      // find seaward direction: a point 35 m away that is underwater
      let yaw = null;
      for (let a = 0; a < 8; a++) {
        const ang = a * Math.PI / 4;
        if (getTerrainElevation(x + Math.sin(ang) * 35, z + Math.cos(ang) * 35) < 0.1) { yaw = ang; break; }
      }
      if (yaw === null) continue;
      const clip = clipMap.get(BEACH_CLIPS[Math.floor(rand() * BEACH_CLIPS.length)]);
      const p = makePerson(body(), clip, {});
      p.obj.position.set(x, e - 0.15, z);   // slightly sunk = sits on the sand
      p.obj.rotation.y = yaw;
      placedB++;
    }
  }

  // ---------- per-frame ----------------------------------------------------
  function update(dt, camera, focus) {
    if (!visible) return;
    const cx = camera.position.x, cz = camera.position.z;
    const fx = focus ? focus.x : cx, fz = focus ? focus.z : cz;
    const near = [];
    for (const p of people) {
      if (p.lane) {
        p.s += p.speed * p.dir * dt;
        if (p.s >= p.lane.len) { p.s = p.lane.len; p.dir = -1; }
        else if (p.s <= 0) { p.s = 0; p.dir = 1; }
        const { x, z, tx, tz } = laneAt(p.lane, p.s, p.sideOff);
        p.obj.position.set(x, getTerrainElevation(x, z), z);
        const targetYaw = Math.atan2(tx * p.dir, tz * p.dir);
        let d = targetYaw - p.obj.rotation.y;
        while (d > Math.PI) d -= Math.PI * 2;
        while (d < -Math.PI) d += Math.PI * 2;
        p.obj.rotation.y += d * Math.min(1, dt * 6);
      }
      const dx = p.obj.position.x - cx, dz = p.obj.position.z - cz;
      const dxf = p.obj.position.x - fx, dzf = p.obj.position.z - fz;
      const d2 = Math.min(dx * dx + dz * dz, dxf * dxf + dzf * dzf);
      // detach far people from the scene graph: a detached rig costs zero
      // matrix updates — this is what lets the pool scale past ~200
      if (d2 > LEAVE_DIST2) {
        if (p.inScene) { group.remove(p.obj); p.obj.visible = false; p.inScene = false; }
        continue;
      }
      if (!p.inScene) {
        if (d2 < JOIN_DIST2) { group.add(p.obj); p.inScene = true; }
        else continue;
      }
      if (d2 < CULL_DIST2) near.push([d2, p]);
      else if (p.obj.visible) p.obj.visible = false;
    }
    near.sort((a, b) => a[0] - b[0]);
    for (let i = 0; i < near.length; i++) {
      const p = near[i][1], vis = i < MAX_VISIBLE;
      if (p.obj.visible !== vis) p.obj.visible = vis;
      if (vis && p.mixer) p.mixer.update(dt);
    }
  }

  return {
    group,
    ready,
    people,
    update,
    setVisible(v) { visible = v; group.visible = v; },
    stats() {
      return { total: people.length, moving: people.filter(p => p.lane).length, lanes: lanes.length };
    }
  };
}
