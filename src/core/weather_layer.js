/**
 * Live-weather FX layer — precipitation + lightning driven by a small target
 * state pushed from main.js (Open-Meteo or a forced mode). Rain renders as
 * LineSegments streaks, snow as drifting Points; both live in a focus-centred
 * volume and wrap/respawn so coverage follows what the user is looking at.
 * Storm mode adds a sheet-lightning DirectionalLight with random
 * double-strikes. All intensities ease toward their targets, so conditions
 * fade in and out over a few seconds.
 */
import * as THREE from 'three';

const RAIN_N = 11000; // base density at close range; active count scales with coverage area
const SNOW_N = 9000;
const RAIN_MAX = 40000;
const SNOW_MAX = 26000;
const R0 = 160;       // coverage half-extent at close range (m)
const R_MAX = 620;    // coverage cap — beyond this fog sells the weather, not drops
const TOP = 55;       // spawn band above the focus point (m)
const SEA_Y = 0.2;    // sea surface level

function flakeTexture() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 32;
  const c = cv.getContext('2d');
  const g = c.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.55, 'rgba(255,255,255,0.45)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, 32, 32);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function buildWeatherLayer(scene, { getGround = null } = {}) {
  const group = new THREE.Group();
  group.name = 'malaga_weather';
  scene.add(group);
  const ground = getGround || (() => 0);

  // ---------- rain streaks (2 verts per drop) ----------
  const rainGeo = new THREE.BufferGeometry();
  const rainArr = new Float32Array(RAIN_MAX * 6);
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainArr, 3));
  rainGeo.setDrawRange(0, 0);
  const drop = new Float32Array(RAIN_MAX * 5); // ux,y,uz (±1 box coords), speed, streakLen
  const rainMat = new THREE.LineBasicMaterial({
    color: 0xc6dcec, transparent: true, opacity: 0, depthWrite: false
  });
  const rain = new THREE.LineSegments(rainGeo, rainMat);
  rain.frustumCulled = false;
  rain.visible = false;
  group.add(rain);

  // ---------- snow flakes ----------
  const snowGeo = new THREE.BufferGeometry();
  const snowArr = new Float32Array(SNOW_MAX * 3);
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowArr, 3));
  snowGeo.setDrawRange(0, 0);
  const flake = new Float32Array(SNOW_MAX * 6); // fallSpeed, phase, driftAmp, spin, ux, uz
  const snowMat = new THREE.PointsMaterial({
    size: 0.9, map: flakeTexture(), transparent: true, opacity: 0,
    depthWrite: false, sizeAttenuation: true
  });
  const snow = new THREE.Points(snowGeo, snowMat);
  snow.frustumCulled = false;
  snow.visible = false;
  group.add(snow);

  for (let i = 0; i < RAIN_MAX; i++) {
    drop[i * 5] = Math.random() * 2 - 1;
    drop[i * 5 + 1] = Math.random() * TOP;
    drop[i * 5 + 2] = Math.random() * 2 - 1;
    drop[i * 5 + 3] = 9.5 + Math.random() * 5;     // fall speed m/s
    drop[i * 5 + 4] = 0.8 + Math.random() * 0.9;   // streak length
  }
  for (let i = 0; i < SNOW_MAX; i++) {
    snowArr[i * 3 + 1] = Math.random() * TOP; // band height; x,z written per-frame
    flake[i * 6] = 1.0 + Math.random() * 1.1;
    flake[i * 6 + 1] = Math.random() * Math.PI * 2;
    flake[i * 6 + 2] = 0.4 + Math.random() * 0.9;
    flake[i * 6 + 3] = 0.6 + Math.random() * 1.4;
    flake[i * 6 + 4] = Math.random() * 2 - 1;
    flake[i * 6 + 5] = Math.random() * 2 - 1;
  }

  // ---------- sheet lightning ----------
  const flash = new THREE.DirectionalLight(0xd8e8ff, 0);
  flash.position.set(400, 700, -300);
  group.add(flash, flash.target);
  let flashT = 0, nextFlash = 4 + Math.random() * 6;

  // ---------- state ----------
  const target = { kind: null, intensity: 0, windX: 0, windZ: 0, storm: 0 };
  const cur = { rain: 0, snow: 0 };
  let stormI = 0;

  function setPrecip(kind, intensity, windX = 0, windZ = 0, storm = 0) {
    target.kind = kind;
    target.intensity = intensity;
    target.windX = windX;
    target.windZ = windZ;
    target.storm = storm;
  }

  // focus = the point the camera is looking at (controls.target)
  function update(delta, camera, t, focus) {
    const k = Math.min(1, delta * 0.8); // ~3 s fades
    cur.rain += ((target.kind === 'rain' ? target.intensity : 0) - cur.rain) * k;
    cur.snow += ((target.kind === 'snow' ? target.intensity : 0) - cur.snow) * k;
    stormI += (target.storm - stormI) * Math.min(1, delta * 1.5);

    const cx = focus?.x ?? camera.position.x;
    const cz = focus?.z ?? camera.position.z;
    const fy = focus?.y ?? 0;
    const dist = focus ? camera.position.distanceTo(focus) : 80;
    // Coverage box matches the view footprint at focus distance, so the
    // precip field fills the frame instead of a visible patch around target
    const halfV = Math.tan(THREE.MathUtils.degToRad(camera.fov || 55) / 2);
    const cover = dist * Math.max(halfV, halfV * (camera.aspect || 1.5));
    const Rd = THREE.MathUtils.clamp(cover * 1.1, R0, R_MAX);
    const top = fy + TOP * THREE.MathUtils.clamp(dist / 250, 1, 2);
    const bot = fy - 10;
    const nearGround = fy + 6; // only sample terrain below this height
    // Streaks/flakes grow with distance to stay readable — capped so they
    // don't turn into blobs from the air (rain tolerates more: thin lines)
    const sizeK = THREE.MathUtils.clamp(dist / 80, 1, 4.5);
    const sizeKSnow = THREE.MathUtils.clamp(dist / 90, 1, 2.3);
    const areaK = (Rd / R0) * (Rd / R0); // keep density constant as box grows

    if (cur.rain > 0.015) {
      rain.visible = true;
      rainMat.opacity = Math.min(0.5, cur.rain * 0.55);
      const n = Math.min(RAIN_MAX, Math.floor(RAIN_N * Math.min(1, cur.rain * 1.6) * areaK));
      rainGeo.setDrawRange(0, n * 2);
      const wx = target.windX, wz = target.windZ;
      for (let i = 0; i < n; i++) {
        let ux = drop[i * 5], y = drop[i * 5 + 1], uz = drop[i * 5 + 2];
        const sp = drop[i * 5 + 3], len = drop[i * 5 + 4];
        y -= sp * delta;
        ux += wx * delta * 0.55 / Rd;
        uz += wz * delta * 0.55 / Rd;
        if (ux < -1) ux += 2; else if (ux > 1) ux -= 2;
        if (uz < -1) uz += 2; else if (uz > 1) uz -= 2;
        const x = cx + ux * Rd, z = cz + uz * Rd;
        if (y < bot || (y < nearGround && y < Math.max(ground(x, z), SEA_Y))) {
          y = top + Math.random() * 15;
          ux = Math.random() * 2 - 1;
          uz = Math.random() * 2 - 1;
        }
        drop[i * 5] = ux; drop[i * 5 + 1] = y; drop[i * 5 + 2] = uz;
        const o = i * 6;
        rainArr[o] = cx + ux * Rd;
        rainArr[o + 1] = y;
        rainArr[o + 2] = cz + uz * Rd;
        rainArr[o + 3] = cx + ux * Rd - wx * len * sizeK * 0.06; // slant the streak with wind
        rainArr[o + 4] = y + len * sizeK;
        rainArr[o + 5] = cz + uz * Rd - wz * len * 0.06;
      }
      rainGeo.attributes.position.needsUpdate = true;
    } else if (rain.visible) { rain.visible = false; rainGeo.setDrawRange(0, 0); }

    if (cur.snow > 0.015) {
      snow.visible = true;
      snowMat.opacity = Math.min(0.95, cur.snow * 1.1);
      snowMat.size = 1.2 * sizeKSnow;
      const n = Math.min(SNOW_MAX, Math.floor(SNOW_N * Math.min(1, cur.snow * 1.5) * areaK));
      snowGeo.setDrawRange(0, n);
      const wx = target.windX, wz = target.windZ;
      for (let i = 0; i < n; i++) {
        const fs = flake[i * 6], ph = flake[i * 6 + 1], da = flake[i * 6 + 2], sp = flake[i * 6 + 3];
        let ux = flake[i * 6 + 4], uz = flake[i * 6 + 5];
        let y = snowArr[i * 3 + 1];
        y -= fs * delta;
        ux += (Math.sin(t * sp + ph) * da + wx * 0.35) * delta / Rd;
        uz += (Math.cos(t * sp * 0.8 + ph) * da * 0.7 + wz * 0.35) * delta / Rd;
        if (ux < -1) ux += 2; else if (ux > 1) ux -= 2;
        if (uz < -1) uz += 2; else if (uz > 1) uz -= 2;
        const x = cx + ux * Rd, z = cz + uz * Rd;
        if (y < bot || (y < nearGround && y < Math.max(ground(x, z), SEA_Y))) {
          y = top + Math.random() * 10;
          ux = Math.random() * 2 - 1;
          uz = Math.random() * 2 - 1;
        }
        flake[i * 6 + 4] = ux; flake[i * 6 + 5] = uz;
        snowArr[i * 3] = x; snowArr[i * 3 + 1] = y; snowArr[i * 3 + 2] = z;
      }
      snowGeo.attributes.position.needsUpdate = true;
    } else if (snow.visible) { snow.visible = false; snowGeo.setDrawRange(0, 0); }

    // sheet lightning (storm only)
    if (stormI > 0.05) {
      nextFlash -= delta;
      if (nextFlash <= 0) {
        flashT = Math.random() < 0.35 ? 0.3 : 0.14; // occasional double strike
        flash.intensity = (1.6 + Math.random() * 2.2) * stormI;
        const az = Math.random() * Math.PI * 2;
        flash.position.set(cx + Math.cos(az) * 900, 500 + Math.random() * 400, cz + Math.sin(az) * 900);
        flash.target.position.set(cx, 0, cz);
        flash.target.updateMatrixWorld();
        nextFlash = 3 + Math.random() * 8;
      }
      if (flashT > 0) {
        flashT -= delta;
        if (flashT <= 0) flash.intensity = 0;
        else if (flashT < 0.07) flash.intensity *= Math.max(0, flashT / 0.07);
      }
    } else flash.intensity = 0;
  }

  return { group, update, setPrecip };
}
