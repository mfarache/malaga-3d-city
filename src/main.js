/**
 * Málaga 3D Digital Twin — Main Application Entry Point
 * Orchestrates scene setup, geospatial data loading, 3D city compilation,
 * interactive camera tours, UI controls, and the render loop.
 */

import * as THREE from 'three';
import { createCoreScene, createPostprocessing, updateSunShadow, SUN_PRESETS, buildTerrain, buildSea, buildCityBuildings, buildRoadNetwork, buildVegetation, buildParkGround, buildStreetLife, buildTraffic, buildWaterFeatures, buildLandmarks, buildHarborLife, buildWaterfrontPromenade, buildBirds, buildServiceLayers, buildBeachSand, buildQuaySurfaces, getGuadalmedinaLine, makeGroundSampler } from './core/scene_setup.js';
import { buildPedestrians } from './core/pedestrians.js';
import { CameraFlyTo, MALAGA_TOURS, createShowReel } from './core/camera_rig.js';
import { buildExtraLandmarks } from './core/extra_landmarks.js';
import { createGull } from './core/gull.js';
import { createDog } from './core/dog.js';
import { buildMoto } from './core/moto.js';
import { buildLiveLayer } from './core/live_layer.js';
import { buildWeatherLayer } from './core/weather_layer.js';
import { MalagaUI } from './ui/ui.js';
import { t } from './ui/i18n.js';
import { projectToLocal, localToLonLat, getTerrainElevation, calculateRingArea, setTerrainGrid } from './geo/projection.js';

// --- DOM Elements ---
const appContainer = document.getElementById('app');
const loadingOverlay = document.getElementById('loading-overlay');
const progressBar = document.getElementById('progress-bar');
const loaderStatus = document.getElementById('loader-status');
const landingProgressBar = document.getElementById('landing-progress-bar');
const landingStatus = document.getElementById('landing-status');

function setProgress(percent, status) {
  if (progressBar) progressBar.style.width = `${percent}%`;
  if (loaderStatus) loaderStatus.textContent = status;
  // Mirror into the landing page indicator while it's on screen
  if (landingProgressBar) {
    landingProgressBar.classList.remove('indeterminate');
    landingProgressBar.style.width = `${percent}%`;
  }
  if (landingStatus) landingStatus.textContent = status;
}

async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
  return res.json();
}

function pointInPoly(x, z, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i][0], zi = pts[i][1], xj = pts[j][0], zj = pts[j][1];
    if (((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / (zj - zi) + xi)) inside = !inside;
  }
  return inside;
}

/**
 * Spatial hash grid over building footprints (local x,z) for fast
 * point-in-polygon lookup from raycast hits.
 */
function buildBuildingIndex(buildingsData) {
  const CELL = 30;
  const cells = new Map();
  const items = [];
  for (const b of buildingsData.buildings || []) {
    const ring = b.ring;
    if (!ring || ring.length < 4) continue;
    const pts = ring.map(([lon, lat]) => projectToLocal(lon, lat));
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const [x, z] of pts) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    }
    const idx = items.length;
    items.push({ b, pts, minX, maxX, minZ, maxZ });
    for (let cx = Math.floor(minX / CELL); cx <= Math.floor(maxX / CELL); cx++) {
      for (let cz = Math.floor(minZ / CELL); cz <= Math.floor(maxZ / CELL); cz++) {
        const k = cx + ',' + cz;
        let arr = cells.get(k);
        if (!arr) { arr = []; cells.set(k, arr); }
        arr.push(idx);
      }
    }
  }
  return {
    findAt(x, z) {
      const arr = cells.get(Math.floor(x / CELL) + ',' + Math.floor(z / CELL));
      if (!arr) return null;
      for (const idx of arr) {
        const it = items[idx];
        if (x < it.minX || x > it.maxX || z < it.minZ || z > it.maxZ) continue;
        if (pointInPoly(x, z, it.pts)) return it;
      }
      return null;
    }
  };
}

const USO_LABELS = {
  '0': 'uso.0',
  '1': 'uso.1',
  '2': 'uso.2',
  '3': 'uso.3',
  '4': 'uso.4',
  '5': 'uso.5'
};

/**
 * Main initialization routine
 */
async function init() {
  setProgress(10, t('load.init'));

  // 1. Core Three.js scene, camera, renderer, lights (Sky + IBL + sun)
  const { renderer, scene, camera, controls, sunDirection, sunLight, setSun, sky } = createCoreScene(appContainer);
  renderer.info.autoReset = false; // accumulate calls/tris across the whole composer chain
  const flyTo = new CameraFlyTo(camera, controls);
  const { composer, ssrPass, heightFogPass, sunRaysPass, cinematicPass, resize: resizePostprocessing, setPostRatio } = createPostprocessing(renderer, scene, camera);

  // Set initial camera to a beautiful establishing aerial shot
  camera.position.set(600, 700, -1400);
  controls.target.set(0, 30, 200);
  controls.update();

  // 2. Load Geospatial Datasets + real elevation + orthophoto metadata.
  // Roads and the EMT line geometries stream in the background — they're
  // only needed by layers that build after the city is already visible.
  setProgress(25, t('load.data'));

  const [buildingsData, naturalData, poisData, terrainData, orthoMeta, terrainGrid, servicesData] = await Promise.all([
    fetchJSON('data/malaga_buildings_compact.json'),
    fetchJSON('data/malaga_natural_compact.json'),
    fetchJSON('data/pois.json'),
    fetchJSON('data/terrain.json'),
    fetchJSON('data/ortho_meta.json').catch(() => null),
    fetchJSON('data/terrain_grid.json').catch(() => null),
    fetchJSON('data/services.json').catch(() => null)
  ]);
  const roadsPromise = fetchJSON('data/malaga_roads_compact.json');
  const emtPromise = fetchJSON('data/live/emt_lines.json').catch(() => null);
  let roadsData = null;
  let emtLines = null;

  if (terrainGrid) setTerrainGrid(terrainGrid);

  const landmarks = poisData.landmarks || [];

  // 3. Build Terrain (real elevation + PNOA orthophoto) & Sea
  setProgress(40, t('load.terrain'));
  let orthoTexture = null;
  if (orthoMeta) {
    try {
      orthoTexture = await new THREE.TextureLoader().loadAsync(orthoMeta.file);
      orthoTexture.colorSpace = THREE.SRGBColorSpace;
      orthoTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    } catch (err) {
      console.warn('Orthophoto texture failed to load, using vertex-colored terrain:', err);
      orthoTexture = null;
    }
  }
  buildTerrain(scene, orthoMeta, orthoTexture, buildingsData);
  const seaMesh = buildSea(scene, sunDirection);

  // --- Progressive subsystem slots ----------------------------------------
  // The render loop starts right after the terrain: every layer below fills
  // in asynchronously, one slice per frame, so the city materializes while
  // the user is already orbiting.
  let cityResult = null;
  let cityTiles = [];
  let roadResult = null;
  let vegResult = null;
  let parkGround = null;
  let streetLife = null;
  let traffic = null;
  let beachSand = null;
  let landmarksGroup = null;
  let harborLife = null;
  let birds = null;
  let serviceLayers = {};
  let pedestrians = null;
  let liveLayer = null;
  let buildingIndex = null;
  let totalVertices = 0;

  const riverGuide = getGuadalmedinaLine(naturalData);

  // Layer visibility is recorded rather than applied directly — toggles the
  // user hits while a subsystem is still building take effect when it lands.
  const wantedLayers = {
    buildings: true, roads: true, trees: true, landmarks: true,
    people: true, hospitals: true, metro: true, taxi: true, bus: true, emtLive: true
  };
  let buildingsVisible = true;
  let treesVisible = true;

  // Distance-based LOD: near tiles render full detail, far tiles render the
  // merged LOD1 boxes (with hysteresis to avoid flicker at the threshold)
  const LOD_NEAR = 1250;
  const LOD_FAR = 1450;
  function updateBuildingLod() {
    for (const tile of cityTiles) {
      const dx = camera.position.x - tile.cx;
      const dz = camera.position.z - tile.cz;
      const dist = Math.hypot(dx, dz);
      const showDetail = tile.__detail !== undefined
        ? (dist < (tile.__detail ? LOD_FAR : LOD_NEAR))
        : dist < LOD_NEAR;
      tile.__detail = showDetail;
      for (const m of tile.detail) m.visible = buildingsVisible && showDetail;
      if (tile.lod) tile.lod.visible = buildingsVisible && !showDetail;
    }
    const focusDist = camera.position.distanceTo(controls.target);
    if (cityResult?.streetDetail) {
      cityResult.streetDetail.visible = buildingsVisible && focusDist < 950;
    }
    // Tree LOD: detailed species meshes when close, crossed billboards far away
    const farTrees = focusDist > 480;
    if (streetLife) {
      if (streetLife.streetTrees) streetLife.streetTrees.visible = treesVisible && !farTrees;
      if (streetLife.treeBillboards) streetLife.treeBillboards.visible = treesVisible && farTrees;
      if (streetLife.parkedCells) {
        const fx = controls.target.x, fz = controls.target.z;
        for (const cell of streetLife.parkedCells) {
          const dx = cell.x - fx, dz = cell.z - fz;
          cell.group.visible = dx * dx + dz * dz < 700 * 700;
        }
      }
    }
    if (parkGround) {
      if (parkGround.parkTrees) parkGround.parkTrees.visible = treesVisible && !farTrees;
      if (parkGround.parkTreeBillboards) parkGround.parkTreeBillboards.visible = treesVisible && farTrees;
    }
  }

  // Applies the recorded layer toggles to whatever exists right now — runs
  // after every progressive build step and from the layer checkboxes.
  function applyWantedLayers() {
    buildingsVisible = wantedLayers.buildings;
    treesVisible = wantedLayers.trees;
    updateBuildingLod();
    const r = wantedLayers.roads;
    if (roadResult) {
      if (roadResult.roadsMesh) roadResult.roadsMesh.visible = r;
      if (roadResult.pavingMesh) roadResult.pavingMesh.visible = r;
      if (roadResult.dirtMesh) roadResult.dirtMesh.visible = r;
      if (roadResult.markingsMesh) roadResult.markingsMesh.visible = r;
    }
    if (streetLife) {
      if (streetLife.sidewalksMesh) streetLife.sidewalksMesh.visible = r;
      if (streetLife.lampPoles) streetLife.lampPoles.visible = r;
      if (streetLife.lampHeads) streetLife.lampHeads.visible = r;
      if (streetLife.lampPools) streetLife.lampPools.visible = r;
      if (streetLife.cars) streetLife.cars.visible = r;
      if (streetLife.carDetails) streetLife.carDetails.visible = r;
      if (streetLife.carBlobs) streetLife.carBlobs.visible = r;
      if (streetLife.treeBlobs) streetLife.treeBlobs.visible = treesVisible;
      if (streetLife.treePits) streetLife.treePits.visible = treesVisible;
    }
    if (traffic) {
      traffic.mesh.visible = r;
      if (traffic.details) traffic.details.visible = r;
      traffic.heads.visible = r;
      traffic.tails.visible = r;
      if (traffic.blobs) traffic.blobs.visible = r;
    }
    if (parkGround) {
      if (parkGround.parkTreeBlobs) parkGround.parkTreeBlobs.visible = treesVisible;
      if (parkGround.parkFurniture) parkGround.parkFurniture.visible = treesVisible;
    }
    if (vegResult) {
      if (vegResult.palmMesh) vegResult.palmMesh.visible = treesVisible;
      if (vegResult.greenMesh) vegResult.greenMesh.visible = treesVisible;
    }
    if (landmarksGroup) landmarksGroup.visible = wantedLayers.landmarks;
    if (pedestrians) pedestrians.setVisible(wantedLayers.people);
    for (const k of ['hospitals', 'metro', 'taxi', 'bus']) {
      if (serviceLayers[k]) serviceLayers[k].visible = wantedLayers[k];
    }
    if (liveLayer) liveLayer.setVisible('buses', wantedLayers.emtLive);
    // Freshly landed materials need the current night-lighting state
    applyAuxLighting({ emissiveIntensity: currentEmissive });
    _shadowForce = true;
  }

  // 9. Initialize Interactive UI
  setProgress(98, t('load.ui'));

  let photoMode = false;
  let showReel = null; // { shots, index, t }

  function setCinematicVisuals(on) {
    cinematicPass.enabled = on;
    ui.setCinematicMode(on);
  }

  function togglePhotoMode(on) {
    photoMode = on;
    if (on) showReel = null;
    controls.autoRotate = on;
    controls.autoRotateSpeed = 0.45;
    setCinematicVisuals(on || !!showReel);
  }

  function startShowReel() {
    showReel = { shots: createShowReel(), index: 0, t: 0 };
    photoMode = false;
    controls.autoRotate = false;
    setCinematicVisuals(true);
  }

  function stopCinematic() {
    photoMode = false;
    showReel = null;
    controls.autoRotate = false;
    setCinematicVisuals(false);
  }

  // --- Gaviota fly mode: steer a seagull with a chase camera ---
  let gullMode = false;
  let gullRig = null;
  let gullPrevFov = 55;
  let gullDrag = null;
  const gullKeys = new Set();
  const gullState = {
    pos: new THREE.Vector3(),
    yaw: 0,
    pitch: 0,
    roll: 0,
    speed: 16,
    flapPhase: 0
  };
  const GULL_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight']);
  const _gFwd = new THREE.Vector3();
  const _gUp = new THREE.Vector3();
  const _gDesired = new THREE.Vector3();
  const _gLook = new THREE.Vector3();

  function toggleGull(on) {
    if (on === gullMode) return;
    gullMode = on;
    if (on) {
      stopCinematic();
      closeGuide();
      if (walkMode) toggleWalk(false);
      if (motoMode) toggleMoto(false);
      if (rideMode) endRide();
      if (!gullRig) {
        gullRig = createGull();
        scene.add(gullRig.group);
      }
      gullRig.group.visible = true;
      controls.enabled = false;
      camera.getWorldDirection(_camDir);
      // Spawn in the air above the area the user is browsing
      gullState.pos.copy(controls.target);
      const gElev = Math.max(getTerrainElevation(gullState.pos.x, gullState.pos.z), 0);
      gullState.pos.y = Math.max(gElev + 45, controls.target.y + 25);
      gullState.yaw = Math.atan2(_camDir.x, _camDir.z);
      gullState.pitch = THREE.MathUtils.clamp(Math.asin(THREE.MathUtils.clamp(_camDir.y, -1, 1)), -0.5, 0.5);
      gullState.roll = 0;
      gullState.speed = 16;
      gullPrevFov = camera.fov;
      camera.fov = 64;
      camera.updateProjectionMatrix();
      ui.setGullMode(true);
      if (renderer.domElement.requestPointerLock) {
        try { renderer.domElement.requestPointerLock(); } catch (err) { /* ignore */ }
      }
    } else {
      gullKeys.clear();
      gullDrag = null;
      if (document.pointerLockElement) document.exitPointerLock();
      if (gullRig) gullRig.group.visible = false;
      camera.fov = gullPrevFov;
      camera.updateProjectionMatrix();
      controls.enabled = true;
      camera.getWorldDirection(_camDir);
      controls.target.copy(camera.position).addScaledVector(_camDir, 60);
      controls.update();
      ui.setGullMode(false);
    }
  }

  function updateGullMode(delta) {
    const turn = (gullKeys.has('KeyA') || gullKeys.has('ArrowLeft') ? 1 : 0) - (gullKeys.has('KeyD') || gullKeys.has('ArrowRight') ? 1 : 0);
    const climb = (gullKeys.has('KeyW') || gullKeys.has('ArrowUp') ? 1 : 0) - (gullKeys.has('KeyS') || gullKeys.has('ArrowDown') ? 1 : 0);
    const boosting = gullKeys.has('ShiftLeft') || gullKeys.has('ShiftRight');
    const flapping = gullKeys.has('Space');
    gullState.yaw += turn * 1.35 * delta;
    gullState.pitch = THREE.MathUtils.clamp(gullState.pitch + climb * 1.1 * delta, -1.0, 1.0);
    if (climb === 0) gullState.pitch *= Math.max(0, 1 - delta * 0.9);
    const targetSpeed = (16 + (gullState.pitch < 0 ? -gullState.pitch * 10 : -gullState.pitch * 6)) * (boosting ? 1.9 : 1);
    gullState.speed += (targetSpeed - gullState.speed) * Math.min(1, delta * 2.2);
    const targetRoll = -turn * 0.6; // bank into the (now left-positive) turn
    gullState.roll += (targetRoll - gullState.roll) * Math.min(1, delta * 5);

    const cp = Math.cos(gullState.pitch);
    _gFwd.set(Math.sin(gullState.yaw) * cp, Math.sin(gullState.pitch), Math.cos(gullState.yaw) * cp);
    gullState.pos.addScaledVector(_gFwd, gullState.speed * delta);
    if (flapping) gullState.pos.y += 2.2 * delta;
    gullState.pos.x = THREE.MathUtils.clamp(gullState.pos.x, -2300, 2300);
    gullState.pos.z = THREE.MathUtils.clamp(gullState.pos.z, -2300, 2300);
    const ground = Math.max(getTerrainElevation(gullState.pos.x, gullState.pos.z), 0.5);
    const minY = ground + 3.2;
    if (gullState.pos.y < minY) {
      gullState.pos.y += (minY - gullState.pos.y) * Math.min(1, delta * 8);
      gullState.pitch = Math.max(gullState.pitch, 0.06);
    }
    if (gullState.pos.y > 900) gullState.pos.y = 900;

    const flappingNow = flapping || climb > 0 || gullState.pos.y < minY + 6;
    gullState.flapPhase += delta * (flappingNow ? 9.5 : 3.0);
    gullRig.group.position.copy(gullState.pos);
    gullRig.group.rotation.set(-gullState.pitch, gullState.yaw, gullState.roll, 'YXZ');
    gullRig.update(delta, gullState.flapPhase, flappingNow);

    // chase camera behind & above the gull
    _gUp.set(0, 1, 0);
    _gDesired.copy(gullState.pos)
      .addScaledVector(_gFwd, -6.5)
      .addScaledVector(_gUp, 2.1);
    const k = 1 - Math.exp(-delta * 5.5);
    camera.position.lerp(_gDesired, k);
    _gLook.copy(gullState.pos).addScaledVector(_gFwd, 6).addScaledVector(_gUp, 0.6);
    camera.lookAt(_gLook);
    controls.target.copy(gullState.pos).addScaledVector(_gFwd, 12);
  }

  // --- Paseo walk mode: steer a dog on the ground with a chase camera ---
  let walkMode = false;
  let walkRig = null;
  let walkDrag = null;
  const walkKeys = new Set();
  const walkState = {
    pos: new THREE.Vector3(),
    yaw: 0,
    speed: 0,
    phase: 0
  };
  const WALK_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight']);
  const _wFwd = new THREE.Vector3();
  const _wUp = new THREE.Vector3();
  const _wDesired = new THREE.Vector3();
  const _wLook = new THREE.Vector3();

  function toggleWalk(on) {
    if (on === walkMode) return;
    walkMode = on;
    if (on) {
      stopCinematic();
      closeGuide();
      if (gullMode) toggleGull(false);
      if (motoMode) toggleMoto(false);
      if (rideMode) endRide();
      if (!walkRig) {
        walkRig = createDog();
        scene.add(walkRig.group);
      }
      walkRig.group.visible = true;
      controls.enabled = false;
      // Spawn on the ground at the point the user is browsing
      const bp = controls.target;
      walkState.pos.set(
        THREE.MathUtils.clamp(bp.x, -2300, 2300),
        0,
        THREE.MathUtils.clamp(bp.z, -2300, 2300)
      );
      // If the browse point is over the sea, pull back toward the camera until land
      let elev = getTerrainElevation(walkState.pos.x, walkState.pos.z);
      let t = 0;
      while (elev < 0.3 && t < 0.9) {
        t += 0.05;
        walkState.pos.x = bp.x + (camera.position.x - bp.x) * t;
        walkState.pos.z = bp.z + (camera.position.z - bp.z) * t;
        elev = getTerrainElevation(walkState.pos.x, walkState.pos.z);
      }
      walkState.pos.y = Math.max(elev, 0.4);
      camera.getWorldDirection(_camDir);
      walkState.yaw = Math.atan2(_camDir.x, _camDir.z);
      walkState.speed = 0;
      walkState.phase = 0;
      // put the camera behind the dog straight away
      camera.position.set(
        walkState.pos.x - Math.sin(walkState.yaw) * 4.5,
        walkState.pos.y + 1.8,
        walkState.pos.z - Math.cos(walkState.yaw) * 4.5
      );
      ui.setWalkMode(true);
      if (renderer.domElement.requestPointerLock) {
        try { renderer.domElement.requestPointerLock(); } catch (err) { /* ignore */ }
      }
    } else {
      walkKeys.clear();
      walkDrag = null;
      if (document.pointerLockElement) document.exitPointerLock();
      if (walkRig) walkRig.group.visible = false;
      controls.enabled = true;
      camera.getWorldDirection(_camDir);
      controls.target.copy(camera.position).addScaledVector(_camDir, 30);
      controls.update();
      ui.setWalkMode(false);
    }
  }

  function updateWalkMode(delta) {
    const turn = (walkKeys.has('KeyA') || walkKeys.has('ArrowLeft') ? 1 : 0) - (walkKeys.has('KeyD') || walkKeys.has('ArrowRight') ? 1 : 0);
    const move = (walkKeys.has('KeyW') || walkKeys.has('ArrowUp') ? 1 : 0) - (walkKeys.has('KeyS') || walkKeys.has('ArrowDown') ? 1 : 0);
    const running = walkKeys.has('ShiftLeft') || walkKeys.has('ShiftRight');
    walkState.yaw += turn * 2.0 * delta;
    const targetSpeed = move > 0 ? (running ? 4.4 : 1.8) : move < 0 ? -0.9 : 0;
    walkState.speed += (targetSpeed - walkState.speed) * Math.min(1, delta * 6);

    if (Math.abs(walkState.speed) > 0.01) {
      const nx = walkState.pos.x + Math.sin(walkState.yaw) * walkState.speed * delta;
      const nz = walkState.pos.z + Math.cos(walkState.yaw) * walkState.speed * delta;
      if (getTerrainElevation(nx, nz) > 0.15) { // don't walk into the sea
        walkState.pos.x = THREE.MathUtils.clamp(nx, -2300, 2300);
        walkState.pos.z = THREE.MathUtils.clamp(nz, -2300, 2300);
      } else {
        walkState.speed = 0;
      }
    }
    const elev = Math.max(getTerrainElevation(walkState.pos.x, walkState.pos.z), 0.3);
    walkState.pos.y += (elev - walkState.pos.y) * Math.min(1, delta * 12);

    // pitch to the slope ahead
    const eAhead = getTerrainElevation(walkState.pos.x + Math.sin(walkState.yaw) * 0.6, walkState.pos.z + Math.cos(walkState.yaw) * 0.6);
    const eBehind = getTerrainElevation(walkState.pos.x - Math.sin(walkState.yaw) * 0.6, walkState.pos.z - Math.cos(walkState.yaw) * 0.6);
    const slopePitch = Math.atan2(eAhead - eBehind, 1.2);

    walkState.phase += delta * Math.abs(walkState.speed) * 7;
    walkRig.group.position.copy(walkState.pos);
    walkRig.group.rotation.set(-slopePitch * 0.6, walkState.yaw, 0, 'YXZ');
    walkRig.update(delta, walkState.phase, Math.abs(walkState.speed) / 4.4, Math.abs(walkState.speed));

    // chase camera behind & slightly above the dog
    _wFwd.set(Math.sin(walkState.yaw), 0, Math.cos(walkState.yaw));
    _wDesired.copy(walkState.pos)
      .addScaledVector(_wFwd, -4.2)
      .add(_wUp.set(0, 1.7, 0));
    const k = 1 - Math.exp(-delta * 5.5);
    camera.position.lerp(_wDesired, k);
    _wLook.copy(walkState.pos).addScaledVector(_wFwd, 1.6);
    _wLook.y += 0.55;
    camera.lookAt(_wLook);
    controls.target.copy(walkState.pos).addScaledVector(_wFwd, 6);
  }

  // --- Moto ride mode: throttle/brake/lean scooter across the streets ---
  let motoMode = false;
  let motoRig = null;
  let motoDrag = null;
  let motoPrevFov = 55;
  const motoKeys = new Set();
  const motoState = {
    pos: new THREE.Vector3(),
    yaw: 0, speed: 0, steer: 0, lean: 0, pitchK: 0, loaded: false
  };
  const MOTO_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight', 'Space']);
  const _mFwd = new THREE.Vector3();
  const _mUp = new THREE.Vector3();
  const _mDesired = new THREE.Vector3();
  const _mLook = new THREE.Vector3();

  function toggleMoto(on) {
    if (on === motoMode) return;
    motoMode = on;
    if (on) {
      stopCinematic();
      closeGuide();
      if (gullMode) toggleGull(false);
      if (walkMode) toggleWalk(false);
      if (rideMode) endRide();
      if (!motoRig) motoRig = buildMoto(scene);
      motoRig.group.visible = true;
      controls.enabled = false;
      // Spawn at the browsed point, marching back if it's over the sea
      const bp = controls.target;
      motoState.pos.set(
        THREE.MathUtils.clamp(bp.x, -2300, 2300),
        0,
        THREE.MathUtils.clamp(bp.z, -2300, 2300)
      );
      let elev = getTerrainElevation(motoState.pos.x, motoState.pos.z);
      let t = 0;
      while (elev < 0.3 && t < 0.9) {
        t += 0.05;
        motoState.pos.x = bp.x + (camera.position.x - bp.x) * t;
        motoState.pos.z = bp.z + (camera.position.z - bp.z) * t;
        elev = getTerrainElevation(motoState.pos.x, motoState.pos.z);
      }
      // Prefer snapping onto the nearest traffic lane — a real street,
      // aligned with the driving direction
      const freeSpot = (x, z) => getTerrainElevation(x, z) > 0.15 && !(buildingIndex && buildingIndex.findAt(x, z));
      let snapped = false;
      if (traffic && traffic.lanes && traffic.lanes.length) {
        let best = null, bestD2 = 200 * 200;
        for (const lane of traffic.lanes) {
          const pts = lane.pts;
          for (let i = 0; i < pts.length - 1; i++) {
            const a = pts[i], b = pts[i + 1];
            const abx = b.x - a.x, abz = b.z - a.z;
            const tt = Math.max(0, Math.min(1, ((bp.x - a.x) * abx + (bp.z - a.z) * abz) / (abx * abx + abz * abz || 1)));
            const px = a.x + abx * tt, pz = a.z + abz * tt;
            const d2 = (px - bp.x) * (px - bp.x) + (pz - bp.z) * (pz - bp.z);
            if (d2 < bestD2) { bestD2 = d2; best = { x: px, z: pz, tx: abx, tz: abz, off: lane.off }; }
          }
        }
        if (best) {
          const tl = Math.hypot(best.tx, best.tz) || 1;
          const rx = -best.tz / tl, rz = best.tx / tl; // right-hand traffic side
          motoState.pos.x = best.x + rx * best.off * 0.7;
          motoState.pos.z = best.z + rz * best.off * 0.7;
          motoState.yaw = Math.atan2(best.tx / tl, best.tz / tl);
          snapped = true;
        }
      }
      if (!snapped) {
        camera.getWorldDirection(_camDir);
        motoState.yaw = Math.atan2(_camDir.x, _camDir.z);
        // If the browsed point sits inside a building, spiral out to the
        // nearest drivable cell so M works from anywhere on the map
        if (!freeSpot(motoState.pos.x, motoState.pos.z)) {
          outer:
          for (let r = 3; r <= 60; r += 3) {
            for (let a = 0; a < Math.PI * 2; a += Math.PI / 8) {
              const sx = motoState.pos.x + Math.cos(a) * r;
              const sz = motoState.pos.z + Math.sin(a) * r;
              if (freeSpot(sx, sz)) { motoState.pos.x = sx; motoState.pos.z = sz; break outer; }
            }
          }
        }
        // Face the most open heading — spawn pointed down the street, not at a wall
        let bestClear = 0, bestYaw = motoState.yaw;
        for (let a = 0; a < Math.PI * 2; a += Math.PI / 10) {
          const fx = Math.sin(a), fz = Math.cos(a);
          let clear = 0;
          while (clear < 25 && freeSpot(motoState.pos.x + fx * (clear + 2), motoState.pos.z + fz * (clear + 2))) clear += 2;
          if (clear > bestClear) { bestClear = clear; bestYaw = a; }
        }
        motoState.yaw = bestYaw;
      }
      motoState.pos.y = Math.max(getTerrainElevation(motoState.pos.x, motoState.pos.z), 0.4);
      motoState.loaded = false;
      motoRig.ready.then(() => { motoState.loaded = true; });
      motoState.speed = 0;
      motoState.steer = 0;
      motoState.lean = 0;
      motoState.pitchK = 0;
      motoPrevFov = camera.fov;
      camera.position.set(
        motoState.pos.x - Math.sin(motoState.yaw) * 5,
        motoState.pos.y + 2.1,
        motoState.pos.z - Math.cos(motoState.yaw) * 5
      );
      ui.setMotoMode(true);
      if (renderer.domElement.requestPointerLock) {
        try { renderer.domElement.requestPointerLock(); } catch (err) { /* ignore */ }
      }
    } else {
      motoKeys.clear();
      motoDrag = null;
      if (document.pointerLockElement) document.exitPointerLock();
      if (motoRig) motoRig.group.visible = false;
      camera.fov = motoPrevFov;
      camera.updateProjectionMatrix();
      controls.enabled = true;
      camera.getWorldDirection(_camDir);
      controls.target.copy(camera.position).addScaledVector(_camDir, 30);
      controls.update();
      ui.setMotoMode(false);
    }
  }

  function updateMotoMode(delta) {
    const throttle = (motoKeys.has('KeyW') || motoKeys.has('ArrowUp')) ? 1 : 0;
    const hardBrake = motoKeys.has('Space');
    const brake = (motoKeys.has('KeyS') || motoKeys.has('ArrowDown') || hardBrake) ? 1 : 0;
    const steerIn = (motoKeys.has('KeyA') || motoKeys.has('ArrowLeft') ? 1 : 0) - (motoKeys.has('KeyD') || motoKeys.has('ArrowRight') ? 1 : 0);
    const sport = motoKeys.has('ShiftLeft') || motoKeys.has('ShiftRight');
    motoState.steer += (steerIn - motoState.steer) * Math.min(1, delta * 7);

    // --- speed model: incremental throttle, cruise persistence — speed is
    // held unless you brake; 150 km/h limiter, aero drag under it ---
    const sp = Math.abs(motoState.speed);
    const vmax = 150 / 3.6; // 41.7 m/s hard limiter
    let acc = 0;
    if (throttle) acc += sport ? 11 : 8.5;
    if (brake) acc += motoState.speed > 0.4 ? -(hardBrake ? 18 : 13) : -3.5; // brakes then slow reverse crawl
    acc -= 0.002 * motoState.speed * Math.abs(motoState.speed); // light aero drag
    if (!throttle && !brake) acc -= Math.sign(motoState.speed) * Math.min(sp, 0.25); // whisper rolling drag
    motoState.speed += acc * delta;
    if (motoState.speed > vmax) motoState.speed = vmax;
    if (motoState.speed < -2.2) motoState.speed = -2.2;
    if (!throttle && !brake && Math.abs(motoState.speed) < 0.08) motoState.speed = 0;

    // --- steering: low-speed paddling authority, calmer the faster you go ---
    const dirSign = motoState.speed >= 0 ? 1 : -1;
    const yawPrev = motoState.yaw;
    const turnRate = 2.9 * (0.18 + 0.82 * Math.min(sp / 5, 1)) / (1 + sp * 0.045);
    motoState.yaw += motoState.steer * turnRate * delta * dirSign;

    // --- lean: driven by the actual yaw rate, so mouse steering leans too ---
    const yawRate = (motoState.yaw - yawPrev) / Math.max(delta, 1e-4);
    const leanT = THREE.MathUtils.clamp(-yawRate * Math.min(sp / 9, 1) * 0.32, -0.5, 0.5);
    motoState.lean += (leanT - motoState.lean) * Math.min(1, delta * 9);
    const pitchKT = (brake && sp > 3 ? 0.5 : 0) - (throttle ? 0.3 * Math.min(sp / 8, 1) : 0);
    motoState.pitchK += (pitchKT - motoState.pitchK) * Math.min(1, delta * 5);

    // --- move with axis-separated collision (walls slide, sea/buildings block)
    if (sp > 0.01) {
      const fx = Math.sin(motoState.yaw), fz = Math.cos(motoState.yaw);
      const nx = motoState.pos.x + fx * motoState.speed * delta;
      const nz = motoState.pos.z + fz * motoState.speed * delta;
      const free = (x, z) => getTerrainElevation(x, z) > 0.15 && !(buildingIndex && buildingIndex.findAt(x, z));
      if (free(nx, nz)) {
        motoState.pos.x = THREE.MathUtils.clamp(nx, -2300, 2300);
        motoState.pos.z = THREE.MathUtils.clamp(nz, -2300, 2300);
      } else if (free(nx, motoState.pos.z)) {
        motoState.pos.x = nx;
        motoState.speed *= Math.max(0, 1 - delta * 6); // wall scrape — gentle drag, not a wall-stop
      } else if (free(motoState.pos.x, nz)) {
        motoState.pos.z = nz;
        motoState.speed *= Math.max(0, 1 - delta * 6);
      } else {
        motoState.speed = 0;
      }
    }
    const elev = Math.max(getTerrainElevation(motoState.pos.x, motoState.pos.z), 0.3);
    motoState.pos.y += (elev - motoState.pos.y) * Math.min(1, delta * 14);
    const eAhead = getTerrainElevation(motoState.pos.x + Math.sin(motoState.yaw) * 0.8, motoState.pos.z + Math.cos(motoState.yaw) * 0.8);
    const eBehind = getTerrainElevation(motoState.pos.x - Math.sin(motoState.yaw) * 0.8, motoState.pos.z - Math.cos(motoState.yaw) * 0.8);
    const slopePitch = Math.atan2(eAhead - eBehind, 1.6);

    motoRig.group.position.copy(motoState.pos);
    motoRig.group.rotation.set(0, motoState.yaw, 0);
    motoRig.lean.rotation.set(-slopePitch * 0.75 + motoState.pitchK * 0.09, 0, motoState.lean);
    motoRig.setGlow(currentEmissive);

    // --- chase cam: speed-reach, FOV kick, faint shake at pace ---
    const spK = THREE.MathUtils.clamp(sp / 26, 0, 1);
    _mFwd.set(Math.sin(motoState.yaw), 0, Math.cos(motoState.yaw));
    _mDesired.copy(motoState.pos)
      .addScaledVector(_mFwd, -(4.4 + sp * 0.09))
      .add(_mUp.set(0, 1.75 + sp * 0.02, 0));
    camera.position.lerp(_mDesired, 1 - Math.exp(-delta * 7));
    const tt = performance.now() * 0.001;
    camera.position.y += (Math.sin(tt * 37) + Math.sin(tt * 53 + 1.7)) * 0.004 * spK;
    _mLook.copy(motoState.pos).addScaledVector(_mFwd, 6 + sp * 0.25);
    _mLook.y += 0.8;
    camera.lookAt(_mLook);
    camera.fov = motoPrevFov + 13 * spK * spK;
    camera.updateProjectionMatrix();
    controls.target.copy(_mLook);
    ui.setMotoSpeed(sp * 3.6);
  }

  // --- A bordo ride mode: first-person camera riding a live EMT bus or an
  // AIS vessel. Entered from the vehicle's inspection card; the camera sits
  // at the windshield / bow deck and the vehicle's own sim drives the view.
  let rideMode = false;
  let rideDrag = null;
  const ride = {
    kind: null, id: null,
    yaw: 0, lookYaw: 0, lookPitch: 0
  };
  const SEA_Y = 0.2; // buildSea water level (same constant as live_layer)
  const _rEye = new THREE.Vector3();
  const _rLook = new THREE.Vector3();

  function startRide(kind, id) {
    if (!liveLayer) return;
    const rec = kind === 'bus' ? liveLayer.buses.get(String(id)) : liveLayer.ships.get(String(id));
    if (!rec) return;
    stopCinematic();
    closeGuide();
    if (gullMode) toggleGull(false);
    if (walkMode) toggleWalk(false);
    if (motoMode) toggleMoto(false);
    flyTo.isFlying = false;
    ui.hideBusHud();
    ui.hideShipHud();
    ui.hideServiceHud();
    rideMode = true;
    ride.kind = kind;
    ride.id = String(id);
    ride.yaw = rec.yaw || 0;
    ride.lookYaw = 0;
    ride.lookPitch = 0;
    rideDrag = null;
    if (kind === 'bus') liveLayer.rideBus.id = ride.id; // hide own instance
    controls.enabled = false;
    const label = kind === 'bus'
      ? t('ride.bus', { line: rec.line || '—', id: ride.id })
      : `⛴ ${rec.name || t('ships.unnamed', { id: ride.id })}`;
    ui.setRideMode(true, label);
  }

  function endRide() {
    if (!rideMode) return;
    rideMode = false;
    if (liveLayer) liveLayer.rideBus.id = null;
    ride.kind = null;
    ride.id = null;
    rideDrag = null;
    controls.enabled = true;
    camera.getWorldDirection(_camDir);
    controls.target.copy(camera.position).addScaledVector(_camDir, 60);
    controls.update();
    ui.setRideMode(false);
  }

  function updateRide(delta) {
    const rec = ride.kind === 'bus' ? liveLayer.buses.get(ride.id) : liveLayer.ships.get(ride.id);
    if (!rec) { endRide(); return; } // vehicle went out of service / stale

    // Ease camera heading onto the vehicle's own yaw (shortest arc)
    let dy = (rec.yaw - ride.yaw) % (Math.PI * 2);
    if (dy > Math.PI) dy -= Math.PI * 2; else if (dy < -Math.PI) dy += Math.PI * 2;
    ride.yaw += dy * Math.min(1, delta * (ride.kind === 'bus' ? 5 : 3.5));
    const fx = Math.cos(ride.yaw), fz = -Math.sin(ride.yaw);

    let lookDist, basePitch, k;
    if (ride.kind === 'bus') {
      // Driver windshield seat — own instance is hidden, eye sits where the
      // windshield is on the ~10.6 m model (nose at ~+5.3)
      _rEye.set(rec.cx + fx * 4.1, rec.y + 2.55, rec.cz + fz * 4.1);
      lookDist = 32; basePitch = -0.09; k = 1 - Math.exp(-delta * 12);
    } else {
      // Aft upper deck, looking forward over the vessel — keeps the ship
      // itself in frame (bow-rail view leaves small craft as empty sea)
      const deck = SEA_Y + (rec.topY != null ? (rec.topY - SEA_Y) * 0.55 : 6);
      const aft = Math.min(50, Math.max(2.5, (rec.len || 15) * (rec.sc || 1) * 0.18));
      _rEye.set(rec.cx - fx * aft, deck, rec.cz - fz * aft);
      lookDist = 140; basePitch = -0.02; k = 1 - Math.exp(-delta * 6);
    }
    camera.position.lerp(_rEye, k);

    const ly = ride.yaw + ride.lookYaw;
    const lp = THREE.MathUtils.clamp(basePitch + ride.lookPitch, -1.1, 0.85);
    const cp = Math.cos(lp);
    _rLook.set(
      camera.position.x + Math.cos(ly) * cp * lookDist,
      camera.position.y + Math.sin(lp) * lookDist,
      camera.position.z - Math.sin(ly) * cp * lookDist
    );
    camera.lookAt(_rLook);
    controls.target.copy(_rLook);
  }

  document.addEventListener('mousemove', (e) => {
    if (walkMode && document.pointerLockElement === renderer.domElement) {
      walkState.yaw -= e.movementX * 0.0028;
      return;
    }
    if (motoMode && document.pointerLockElement === renderer.domElement) {
      // mouse steers — sensitivity fades in once rolling so parking-lot
      // maneuvers aren't twitchy
      motoState.yaw -= e.movementX * 0.0024 * Math.min(Math.abs(motoState.speed) / 4, 1);
      return;
    }
    if (!gullMode) return;
    if (document.pointerLockElement === renderer.domElement) {
      gullState.yaw -= e.movementX * 0.0022;
      gullState.pitch = THREE.MathUtils.clamp(gullState.pitch - e.movementY * 0.0022, -1.0, 1.0);
    }
  });
  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (gullMode && !document.pointerLockElement) gullDrag = { x: e.clientX, y: e.clientY };
    if (walkMode && !document.pointerLockElement) walkDrag = { x: e.clientX, y: e.clientY };
    if (motoMode && !document.pointerLockElement) motoDrag = { x: e.clientX, y: e.clientY };
    if (rideMode) rideDrag = { x: e.clientX, y: e.clientY };
  });
  window.addEventListener('pointermove', (e) => {
    if (rideMode && rideDrag) {
      // Look around from your seat — drag right to look right
      ride.lookYaw -= (e.clientX - rideDrag.x) * 0.0045;
      ride.lookYaw = THREE.MathUtils.clamp(ride.lookYaw, -1.65, 1.65);
      ride.lookPitch = THREE.MathUtils.clamp(ride.lookPitch - (e.clientY - rideDrag.y) * 0.0045, -0.9, 0.75);
      rideDrag.x = e.clientX;
      rideDrag.y = e.clientY;
      return;
    }
    if (walkMode && walkDrag) {
      walkState.yaw -= (e.clientX - walkDrag.x) * 0.004;
      walkDrag.x = e.clientX;
      walkDrag.y = e.clientY;
      return;
    }
    if (motoMode && motoDrag) {
      motoState.yaw -= (e.clientX - motoDrag.x) * 0.0036 * Math.min(Math.abs(motoState.speed) / 4, 1);
      motoDrag.x = e.clientX;
      motoDrag.y = e.clientY;
      return;
    }
    if (!gullMode || !gullDrag) return;
    gullState.yaw -= (e.clientX - gullDrag.x) * 0.004;
    gullState.pitch = THREE.MathUtils.clamp(gullState.pitch - (e.clientY - gullDrag.y) * 0.004, -1.0, 1.0);
    gullDrag.x = e.clientX;
    gullDrag.y = e.clientY;
  });
  window.addEventListener('pointerup', () => { gullDrag = null; walkDrag = null; motoDrag = null; rideDrag = null; });
  window.addEventListener('keyup', (e) => { gullKeys.delete(e.code); walkKeys.delete(e.code); motoKeys.delete(e.code); });
  // Don't leave keys latched when the window loses focus mid-mode
  window.addEventListener('blur', () => { gullKeys.clear(); walkKeys.clear(); motoKeys.clear(); });

  // --- Day/night cycle: interpolates between sun states, with throttled IBL ---
  const CYCLE_FRAMES = [
    {
      preset: {
        elevation: 5, azimuth: 92, sunColor: 0xff9d5c, sunIntensity: 1.7, exposure: 1.0,
        fogColor: 0xe8b98f, fogDensity: 0.00012, rayleigh: 3.0, mieCoefficient: 0.008,
        cloudCoverage: 0.3, envIntensity: 0.4, skyScale: 0.5, emissiveIntensity: 0.5, haze: 0.0014
      },
      duration: 10
    },
    { preset: SUN_PRESETS.midday, duration: 12 },
    { preset: SUN_PRESETS.afternoon, duration: 12 },
    { preset: SUN_PRESETS.sunset, duration: 12 },
    { preset: SUN_PRESETS.night, duration: 12 }
  ];
  const CYCLE_TOTAL = CYCLE_FRAMES.reduce((s, f) => s + f.duration, 0);
  let cycleActive = false;
  let cycleTime = 0;
  let envRebuildTimer = 0;
  let lastSunKey = 'afternoon';

  const NUMERIC_KEYS = ['elevation', 'azimuth', 'sunIntensity', 'exposure', 'fogDensity', 'rayleigh', 'mieCoefficient', 'cloudCoverage', 'envIntensity', 'skyScale', 'emissiveIntensity', 'haze'];
  const _cA = new THREE.Color();
  const _cB = new THREE.Color();
  function lerpPreset(a, b, t) {
    const out = {};
    for (const k of NUMERIC_KEYS) {
      out[k] = (a[k] ?? 0) + ((b[k] ?? 0) - (a[k] ?? 0)) * t;
    }
    out.sunColor = _cA.set(a.sunColor ?? 0xffffff).lerp(_cB.set(b.sunColor ?? 0xffffff), t).getHex();
    out.fogColor = _cA.set(a.fogColor ?? 0xbcd6e4).lerp(_cB.set(b.fogColor ?? 0xbcd6e4), t).getHex();
    return out;
  }

  let currentEmissive = 0;
  function applyAuxLighting(preset) {
    const em = preset.emissiveIntensity ?? 0;
    currentEmissive = em;
    const wet = Math.max(THREE.MathUtils.clamp(em * 0.9, 0, 1), wx.wet);
    if (cityResult?.wallMats) {
      for (const m of cityResult.wallMats) m.emissiveIntensity = em;
    }
    if (streetLife?.lampHeadMat) {
      streetLife.lampHeadMat.emissiveIntensity = Math.min(1, em * 1.3) * 2.4;
    }
    if (streetLife?.lampPoolMat) {
      streetLife.lampPoolMat.opacity = Math.min(1, em * 1.25) * 0.55;
    }
    if (parkGround?.parkLampMat) {
      parkGround.parkLampMat.emissiveIntensity = Math.min(1, em * 1.3) * 2.0;
    }
    if (landmarksGroup?.userData?.glassMat) {
      landmarksGroup.userData.glassMat.emissiveIntensity = Math.min(1, em * 1.2) * 0.9;
    }
    const glassMats = landmarksGroup?.userData?.glassMats;
    if (glassMats) {
      for (const gm of glassMats) gm.emissiveIntensity = Math.min(1, em * 1.2) * 0.9;
    }
    // Wet streets (SSR) at dusk/night + height fog (dawn/haze)
    if (ssrPass) ssrPass.uniforms.uWet.value = wet;
    if (heightFogPass) {
      heightFogPass.uniforms.uFogColor.value.copy(scene.fog.color);
      heightFogPass.uniforms.uFogDensity.value = preset.haze ?? 0.0003;
    }
    const k = Math.min(1, em * 1.5);
    if (traffic) {
      traffic.headMat.emissiveIntensity = k * 3.0;
      traffic.tailMat.emissiveIntensity = k * 2.2;
    }
    if (liveLayer) {
      liveLayer.headMat.emissiveIntensity = k * 3.0;
      liveLayer.tailMat.emissiveIntensity = k * 2.2;
    }
  }

  function updateCycle(delta) {
    cycleTime = (cycleTime + delta) % CYCLE_TOTAL;
    let t = cycleTime;
    let i = 0;
    while (i < CYCLE_FRAMES.length - 1 && t > CYCLE_FRAMES[i].duration) {
      t -= CYCLE_FRAMES[i].duration;
      i++;
    }
    const cur = CYCLE_FRAMES[i];
    const next = CYCLE_FRAMES[(i + 1) % CYCLE_FRAMES.length];
    const f = THREE.MathUtils.smoothstep(t / cur.duration, 0, 1);
    const preset = lerpPreset(cur.preset, next.preset, f);
    basePreset = preset;
    setSun(weatherize(preset), false);
    applyAuxLighting(preset);
    envRebuildTimer += delta;
    if (envRebuildTimer > 0.4) {
      envRebuildTimer = 0;
      setSun(weatherize(preset), true);
    }
  }

  // --- Live weather (Open-Meteo, keyless + CORS-open like the EMT/AIS
  // feeds) + manual force modes. `wx` is the smoothed applied state, `wxT`
  // the target — every setSun goes through weatherize() so conditions layer
  // on top of the active time-of-day preset.
  const WX_URL = 'https://api.open-meteo.com/v1/forecast?latitude=36.7213&longitude=-4.4213&current=weather_code,temperature_2m,precipitation,cloud_cover,wind_speed_10m,wind_direction_10m&wind_speed_unit=ms&timezone=Europe%2FMadrid';
  const WX_SOURCES = [WX_URL, 'data/live/weather.json']; // snapshot via fetch-live
  const WX_MODES = ['live', 'clear', 'clouds', 'rain', 'snow', 'storm'];
  const WX_ICON = { clear: '☀️', clouds: '⛅', fog: '🌫️', rain: '🌧️', snow: '❄️', storm: '⛈️' };
  let weatherLayer = null;
  let weatherMode = 'live';
  let wxLive = null;
  let wxLastPoll = -Infinity;
  let wxEnvTimer = 0;
  let windPhase = 0;
  const wx = { cloud: 0, dim: 1, hazeAdd: 0, fogK: 1, wet: 0, wind: 3, precip: null, precipI: 0, storm: 0 };
  const wxT = { ...wx };
  let basePreset = SUN_PRESETS.afternoon; // latest un-weatherized preset

  // WMO weather code → target scene state
  function wxFromCode(code, cloudCover = 50, wind = 3, precipMm = 0) {
    const w = { cloud: 0, dim: 1, hazeAdd: 0, fogK: 1, wet: 0, wind, precip: null, precipI: 0, storm: 0 };
    if (code == null) return w;
    if (code >= 95) {
      Object.assign(w, { cloud: 0.75, dim: 0.3, hazeAdd: 0.0007, fogK: 2.4, wet: 0.8, precip: 'rain', precipI: 1, storm: 1 });
    } else if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
      Object.assign(w, { cloud: 0.65, dim: 0.55, hazeAdd: 0.0007, fogK: 2, wet: 0.25, precip: 'snow', precipI: 0.85 });
    } else if (code >= 80 || (code >= 61 && code <= 67) || (code >= 51 && code <= 57)) {
      const i = code >= 80 || code >= 63 ? 0.9 : 0.55;
      Object.assign(w, { cloud: 0.6, dim: 0.38, hazeAdd: 0.0005, fogK: 2, wet: 0.6, precip: 'rain', precipI: i });
    } else if (code === 45 || code === 48) {
      Object.assign(w, { cloud: 0.55, dim: 0.45, hazeAdd: 0.0013, fogK: 6, wet: 0.15 });
    } else if (code >= 2) {
      Object.assign(w, { cloud: Math.min(0.7, 0.15 + cloudCover / 140), dim: 0.62, hazeAdd: 0.00018, fogK: 1.3 });
    }
    if (w.precip === 'rain' && precipMm > 0) w.precipI = Math.min(1, 0.45 + precipMm * 0.35);
    return w;
  }

  const WX_FORCE = {
    clear:  { cloud: 0, dim: 1, hazeAdd: 0, fogK: 1, wet: 0, wind: 2, precip: null, precipI: 0, storm: 0 },
    clouds: { cloud: 0.55, dim: 0.6, hazeAdd: 0.0002, fogK: 1.4, wet: 0, wind: 4, precip: null, precipI: 0, storm: 0 },
    rain:   { cloud: 0.65, dim: 0.38, hazeAdd: 0.0006, fogK: 2.1, wet: 0.65, wind: 6, precip: 'rain', precipI: 0.9, storm: 0 },
    snow:   { cloud: 0.65, dim: 0.55, hazeAdd: 0.0007, fogK: 2, wet: 0.25, wind: 3, precip: 'snow', precipI: 0.9, storm: 0 },
    storm:  { cloud: 0.75, dim: 0.28, hazeAdd: 0.0008, fogK: 2.5, wet: 0.85, wind: 9, precip: 'rain', precipI: 1, storm: 1 }
  };

  function recomputeWxT() {
    Object.assign(wxT, weatherMode === 'live'
      ? wxFromCode(wxLive?.code, wxLive?.cloud, wxLive?.wind, wxLive?.precip)
      : WX_FORCE[weatherMode]);
  }

  // Layers current weather on top of a time-of-day preset
  function weatherize(p) {
    return {
      ...p,
      cloudCoverage: Math.min(1, Math.max(p.cloudCoverage ?? 0.2, wx.cloud)),
      sunIntensity: (p.sunIntensity ?? 1) * wx.dim,
      haze: (p.haze ?? 0.0003) + wx.hazeAdd,
      fogDensity: (p.fogDensity ?? 0.00012) * wx.fogK,
      envIntensity: (p.envIntensity ?? 0.3) * (0.55 + 0.45 * wx.dim)
    };
  }

  function applySun(p, rebuild) {
    const wp = weatherize(p);
    setSun(wp, rebuild);
    applyAuxLighting(wp);
  }

  async function pollWeather() {
    wxLastPoll = Date.now();
    for (const src of WX_SOURCES) {
      try {
        const res = await fetch(src, { cache: 'no-store' });
        const json = res.ok ? await res.json() : null;
        const c = json?.current;
        if (!c) continue;
        wxLive = {
          code: +c.weather_code, temp: +c.temperature_2m,
          cloud: +c.cloud_cover || 0, wind: +c.wind_speed_10m || 0,
          windDir: +c.wind_direction_10m || 0, precip: +c.precipitation || 0
        };
        if (weatherMode === 'live') recomputeWxT();
        return;
      } catch { /* try next source */ }
    }
  }

  function wxChipText() {
    if (weatherMode !== 'live') return `${WX_ICON[weatherMode]} ${t('wx.' + weatherMode)}`;
    if (!wxLive) return '🛰️ …';
    const kind = wx.storm > 0.4 ? 'storm' : (wxT.precip || (wxT.fogK > 3 ? 'fog' : (wxT.cloud > 0.3 ? 'clouds' : 'clear')));
    return `● LIVE · ${WX_ICON[kind]} ${wxLive.temp != null ? Math.round(wxLive.temp) + '°' : ''}`;
  }

  // Per-frame: ease wx → wxT, drive the FX layer + wind/sea coupling, and
  // re-apply the base preset while a transition is still converging so the
  // lighting fades with the weather instead of snapping on preset changes.
  function updateWeatherFx(delta, elapsed) {
    const k = Math.min(1, delta * 0.7);
    wx.cloud += (wxT.cloud - wx.cloud) * k;
    wx.dim += (wxT.dim - wx.dim) * k;
    wx.hazeAdd += (wxT.hazeAdd - wx.hazeAdd) * k;
    wx.fogK += (wxT.fogK - wx.fogK) * k;
    wx.wet += (wxT.wet - wx.wet) * k;
    wx.wind += (wxT.wind - wx.wind) * k;
    wx.storm += (wxT.storm - wx.storm) * k;
    if (wxT.precip !== wx.precip) {
      wx.precipI += (0 - wx.precipI) * k;
      if (wx.precipI < 0.05) wx.precip = wxT.precip;
    } else {
      wx.precipI += (wxT.precipI - wx.precipI) * k;
    }
    const rad = (wxLive?.windDir ?? 180) * Math.PI / 180; // wind FROM → TO
    const wxv = -Math.sin(rad) * wx.wind, wzv = Math.cos(rad) * wx.wind;
    weatherLayer?.setPrecip(wx.precip, wx.precipI, wxv, wzv, wx.storm);
    weatherLayer?.update(delta, camera, elapsed, controls.target);

    // wind → tree sway speed + sea chop
    windPhase += delta * (0.7 + wx.wind * 0.1);
    if (vegResult?.windTime) vegResult.windTime.value = windPhase;
    if (seaMesh?.material?.uniforms?.distortionScale) {
      seaMesh.material.uniforms.distortionScale.value = 3.0 + wx.wind * 0.08 + wx.storm * 1.6;
    }

    // While a transition is still converging, keep re-applying the preset
    // (uniform writes only; throttled env rebuild like the day cycle)
    const moving = Math.abs(wxT.dim - wx.dim) > 0.004 || Math.abs(wxT.cloud - wx.cloud) > 0.004 ||
      Math.abs(wxT.hazeAdd - wx.hazeAdd) > 0.00002 || Math.abs(wxT.wet - wx.wet) > 0.004 ||
      Math.abs(wxT.fogK - wx.fogK) > 0.01;
    if ((moving || wx.storm > 0.02) && !cycleActive) {
      applySun(basePreset, false);
      wxEnvTimer += delta;
      if (wxEnvTimer > 0.6) {
        wxEnvTimer = 0;
        applySun(basePreset, true);
      }
    }
    if (weatherMode === 'live' && Date.now() - wxLastPoll > 600_000) pollWeather();
  }

  // Flat view of a vessel record for the overlay map, detail card and 3D HUD
  const toShipView = (id, s) => ({
    id, name: s.name || null, cls: s.cls, x: s.cx, z: s.cz, yaw: s.yaw,
    len: s.len || null, beam: s.beam, sog: s.sog, cog: s.cog, head: s.head,
    status: s.status, type: s.typeCode, dest: s.dest, eta: s.eta,
    flag: s.flag, imo: s.imo, callsign: s.callsign, draught: s.draught,
    age: s.tPos ? Math.max(0, (Date.now() - s.tPos) / 1000) : null,
    moving: Math.hypot(s.vx || 0, s.vz || 0) > 0.15
  });

  // OSM coastline/pier polylines (lon/lat → local) for the AIS vessel map
  let _shipCoast = null;
  function shipCoast() {
    if (!_shipCoast) {
      _shipCoast = (naturalData?.waterAndCoast || [])
        .filter((w) => w.tags?.natural === 'coastline' || w.tags?.man_made === 'pier' || w.tags?.man_made === 'quay')
        .map((w) => (w.geometry || []).map(([lon, lat]) => {
          const [x, z] = projectToLocal(lon, lat);
          return { x, z };
        })).filter((l) => l.length > 1);
    }
    return _shipCoast;
  }

  // Focus a live bus in-scene: route tube + floating label + ping ring +
  // the inspection card (shared by the EMT map selection and 3D picking).
  function inspectLiveBus(id) {
    const b = liveLayer?.buses.get(String(id));
    if (!b) return;
    const L = emtLines?.lines?.[b.line];
    const stops = (L?.['r' + b.dir] || []).map(([lon, lat, name]) => {
      const [x, z] = projectToLocal(lon, lat);
      return { x, z, name };
    });
    liveLayer.focusBus({ id: String(id), line: b.line, dir: b.dir, dest: L?.['s' + b.dir], stops });
    ui.hideShipHud();
    ui.hideServiceHud();
    ui.showBusHud({ id: String(id), line: b.line, dest: L?.['s' + b.dir] });
  }

  const ui = new MalagaUI(appContainer, {
    onResetView: () => {
      stopCinematic();
      closeGuide();
      flyTo.flyTo(MALAGA_TOURS.overview.pos, MALAGA_TOURS.overview.target, 2.0);
      ui.setActiveTour('overview');
    },
    onSelectLandmark: (lm) => {
      stopCinematic();
      closeGuide();
      flyToLandmark(lm);
    },
    onClearSelection: () => clearSelection(),
    onStartGuidedTour: () => startGuidedTour(),
    onGuideNext: () => nextGuide(),
    onGuidePrev: () => prevGuide(),
    onGuideClose: () => closeGuide(),
    onToggleCinematic: (active) => {
      togglePhotoMode(active);
    },
    onToggleGull: (active) => toggleGull(active),
    onToggleWalk: (active) => toggleWalk(active),
    onToggleMoto: (active) => toggleMoto(active),
    onSelectTour: (tourKey) => {
      stopCinematic();
      closeGuide();
      const tour = MALAGA_TOURS[tourKey];
      if (tour) {
        flyTo.flyTo(tour.pos, tour.target, tour.duration || 2.5);
        ui.setActiveTour(tourKey);
      }
    },
    onSelectSun: (sunKey) => {
      if (sunKey === 'cycle') {
        cycleActive = !cycleActive;
        if (cycleActive) {
          cycleTime = 0;
          envRebuildTimer = 0;
          ui.setActiveSun('cycle');
        } else {
          const p = SUN_PRESETS[lastSunKey] || SUN_PRESETS.afternoon;
          basePreset = p;
          applySun(p, true);
          ui.setActiveSun(lastSunKey);
        }
        return;
      }
      cycleActive = false;
      lastSunKey = sunKey;
      const preset = SUN_PRESETS[sunKey];
      if (!preset) return;
      basePreset = preset;
      applySun(preset, true);
    },
    onToggleLayer: (layerName, visible) => {
      if (!(layerName in wantedLayers)) return;
      wantedLayers[layerName] = visible;
      if (!visible) ui.hideServiceHud(layerName); // hides only if that layer's card is up
      _shadowForce = true;
      applyWantedLayers();
      // Checking a service layer (☰ menu on phones, bottom bar on desktop)
      // surfaces its POI list — same as tapping the sidebar chip
      if (visible && (layerName === 'hospitals' || layerName === 'metro' || layerName === 'taxi' || layerName === 'bus')) {
        ui.selectService(layerName);
      }
    },
    onServiceLayerChange: (key) => {
      if (!key) return;
      wantedLayers[key] = true;
      const needsCheck = serviceLayers[key] && !serviceLayers[key].visible;
      applyWantedLayers();
      if (needsCheck) {
        const cb = appContainer.querySelector(`#toggle-${key}`);
        if (cb) cb.checked = true;
      }
    },
    onSelectService: (item, key) => {
      stopCinematic();
      closeGuide();
      const [x, z] = projectToLocal(item.coordinates[0], item.coordinates[1]);
      const elev = getTerrainElevation(x, z);
      const dist = 140;
      const camPos = new THREE.Vector3(x + dist * 0.6, elev + 80, z + dist * 0.6);
      flyTo.flyTo(camPos, new THREE.Vector3(x, elev + 8, z), 2.0);
      ui.showServiceHud(key, item);
    },
    getLiveFrame: (filter) => {
      const st = liveLayer ? liveLayer.status() : { busAge: null };
      const L = filter?.line && emtLines?.lines?.[filter.line];
      return {
        img: orthoTexture?.image,
        bounds: mmBounds,
        age: st.busAge,
        lines: emtLines?.lines || null,
        routes: L ? [1, 2]
          .filter((s) => !filter.dir || +filter.dir === s)
          .map((s) => ({
            dir: s,
            terminus: L['s' + s],
            geom: (L['g' + s] || []).map(([lon, lat]) => {
              const [x, z] = projectToLocal(lon, lat);
              return { x, z };
            }),
            stops: (L['r' + s] || []).map(([lon, lat, name]) => {
              const [x, z] = projectToLocal(lon, lat);
              return { x, z, name };
            })
          }))
          .filter((r) => r.stops.length > 1) : null,
        buses: liveLayer ? [...liveLayer.buses.entries()]
          .filter(([, b]) => b.cx != null)
          .map(([id, b]) => ({ id: String(id), line: b.line, dir: b.dir, x: b.cx, z: b.cz })) : []
      };
    },
    onSelectLiveBus: (bus) => {
      if (!liveLayer) return;
      stopCinematic();
      closeGuide();
      ui.toggleLiveMap(false);
      const elev = getTerrainElevation(bus.x, bus.z);
      const dist = 80;
      const camPos = new THREE.Vector3(bus.x + dist * 0.6, elev + 140, bus.z + dist * 0.6);
      flyTo.flyTo(camPos, new THREE.Vector3(bus.x, elev + 3, bus.z), 1.8);
      inspectLiveBus(bus.id);
    },
    onRideBus: (bus) => startRide('bus', bus.id),
    getShipFrame: () => ({
      img: orthoTexture?.image,
      ortho: mmBounds,
      coast: shipCoast(),
      ships: liveLayer ? [...liveLayer.ships.entries()].map(([id, s]) => toShipView(id, s)) : []
    }),
    onSelectLiveShip: (ship) => {
      if (!liveLayer) return;
      stopCinematic();
      closeGuide();
      ui.toggleShipMap(false);
      const len = ship.len || 20;
      const dist = Math.max(150, len * 2.4);
      const camPos = new THREE.Vector3(ship.x + dist * 0.55, Math.max(70, len * 0.8), ship.z + dist * 0.8);
      flyTo.flyTo(camPos, new THREE.Vector3(ship.x, 5, ship.z), 2.0);
      liveLayer.focusShip(ship.id);
      ui.hideBusHud();
      ui.hideServiceHud();
      ui.showShipHud(ship);
    },
    onRideShip: (ship) => startRide('ship', ship.id),
    onEndRide: () => endRide(),
    onWeatherCycle: () => {
      weatherMode = WX_MODES[(WX_MODES.indexOf(weatherMode) + 1) % WX_MODES.length];
      recomputeWxT();
      if (weatherMode === 'live' && !wxLive) wxLastPoll = -Infinity;
      ui.updateWeather(wxChipText());
    }
  });

  // Configure POI click selection to fly camera to landmark
  const flyToLandmark = (landmark) => {
    const [lx, ly] = projectToLocal(landmark.lon, landmark.lat);
    const dist = 220;
    const camPos = new THREE.Vector3(lx + dist * 0.6, landmark.elevation + 120, ly + dist * 0.6);
    const targetPos = new THREE.Vector3(lx, landmark.elevation + 15, ly);
    flyTo.flyTo(camPos, targetPos, 2.2);
  };
  ui.setLandmarks(landmarks, flyToLandmark);
  ui.setServices(servicesData);

  // --- Landmark pins (floating labels projected to screen) ---
  // Pins are tiered: marquee landmarks always keep their label, secondary POIs
  // only get one at mid zoom, minor ones at street level. When two labels would
  // overlap, the lower-priority one is demoted to a bare dot for that frame
  // (hovering the dot still reveals the label).
  const PIN_MARQUEE = new Set(['alcazaba', 'cathedral', 'gibralfaro', 'malagueta_beach', 'la_farola', 'rosaleda', 'plaza_toros', 'muelle_uno', 'pompidou', 'atarazanas']);
  const PIN_MINOR = new Set(['victoria', 'santiago', 'concepcion', 'san_felipe_neri', 'san_juan', 'esperanza', 'cementerio_ingles', 'fuerte_san_lorenzo']);
  // camera->target distance below which each tier's labels appear
  const PIN_LABEL_DIST = { 1: Infinity, 2: 1300, 3: 650 };
  ui.initPins(landmarks, flyToLandmark);
  for (const pin of ui.pins || []) {
    const lm = pin.landmark;
    const [x, z] = projectToLocal(lm.lon, lm.lat);
    pin.worldPos = new THREE.Vector3(x, (lm.elevation ?? 0) + 28, z);
    pin.tier = PIN_MARQUEE.has(lm.id) ? 1 : PIN_MINOR.has(lm.id) ? 3 : 2;
  }
  const _pinV = new THREE.Vector3();
  function updatePins() {
    if (!ui.pins) return;
    const w = appContainer.clientWidth, h = appContainer.clientHeight;
    const focusDist = camera.position.distanceTo(controls.target);
    const vis = [];
    for (const pin of ui.pins) {
      _pinV.copy(pin.worldPos).project(camera);
      const inView = _pinV.z < 1 && _pinV.x > -1.05 && _pinV.x < 1.05 && _pinV.y > -1.05 && _pinV.y < 1.05;
      if (!inView) { pin.el.style.display = 'none'; continue; }
      pin.el.style.display = '';
      const sx = (_pinV.x * 0.5 + 0.5) * w;
      const sy = (-_pinV.y * 0.5 + 0.5) * h;
      pin.el.style.left = sx.toFixed(1) + 'px';
      pin.el.style.top = sy.toFixed(1) + 'px';
      const lbl = pin.labelEl || (pin.labelEl = pin.el.querySelector('.poi-pin-label'));
      if (!pin._lw) {
        pin._lw = (lbl && lbl.offsetWidth) || 80;
        pin._lh = (lbl && lbl.offsetHeight) || 18;
      }
      vis.push({ pin, x: sx, y: sy - 14 - pin._lh * 0.5 });
    }
    // Greedy placement in tier order (stable sort: landmark order within a tier):
    // a label is dropped if it would overlap one already placed this frame.
    vis.sort((a, b) => a.pin.tier - b.pin.tier);
    const placed = [];
    for (const v of vis) {
      let show = focusDist < PIN_LABEL_DIST[v.pin.tier];
      if (show) {
        for (const p of placed) {
          if (Math.abs(v.x - p.x) < (v.pin._lw + p.w) * 0.5 + 6 &&
              Math.abs(v.y - p.y) < (v.pin._lh + p.h) * 0.5 + 4) { show = false; break; }
        }
        if (show) placed.push({ x: v.x, y: v.y, w: v.pin._lw, h: v.pin._lh });
      }
      v.pin.el.classList.toggle('pin-dim', !show);
    }
  }

  // --- Guided tour with narration ---
  let guideIndex = -1;
  let guideTimer = null;
  function showGuideStop() {
    if (guideIndex < 0 || guideIndex >= landmarks.length) return;
    const lm = landmarks[guideIndex];
    const [lx, lz] = projectToLocal(lm.lon, lm.lat);
    const elev = lm.elevation ?? 0;
    const dist = 250;
    flyTo.flyTo(
      new THREE.Vector3(lx + dist * 0.62, elev + 115, lz + dist * 0.62),
      new THREE.Vector3(lx, elev + 12, lz),
      2.4
    );
    ui.showGuide(lm, guideIndex, landmarks.length);
    clearTimeout(guideTimer);
    guideTimer = setTimeout(() => {
      if (guideIndex >= 0) {
        guideIndex = (guideIndex + 1) % landmarks.length;
        showGuideStop();
      }
    }, 10000);
  }
  function startGuidedTour() {
    stopCinematic();
    guideIndex = 0;
    showGuideStop();
  }
  function nextGuide() {
    if (guideIndex < 0) return;
    guideIndex = (guideIndex + 1) % landmarks.length;
    showGuideStop();
  }
  function prevGuide() {
    if (guideIndex < 0) return;
    guideIndex = (guideIndex - 1 + landmarks.length) % landmarks.length;
    showGuideStop();
  }
  function closeGuide() {
    if (guideIndex < 0) return;
    guideIndex = -1;
    clearTimeout(guideTimer);
    ui.hideGuide();
  }

  // --- Click-to-inspect buildings (index built in the progressive queue) ---
  const raycaster = new THREE.Raycaster();
  const _ndc = new THREE.Vector2();
  const highlightGroup = new THREE.Group();
  highlightGroup.name = 'malaga_selection_highlight';
  scene.add(highlightGroup);
  const highlightLineMat = new THREE.LineBasicMaterial({ color: 0x38e8ff, depthTest: false, transparent: true, opacity: 0.95 });
  const highlightFillMat = new THREE.MeshBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.14, depthWrite: false, side: THREE.DoubleSide });
  let selectedBuilding = null;

  function clearHighlight() {
    while (highlightGroup.children.length) {
      const c = highlightGroup.children.pop();
      if (c.geometry) c.geometry.dispose();
    }
  }

  function clearSelection() {
    selectedBuilding = null;
    clearHighlight();
    ui.hideBuildingInfo();
    ui.hideShipHud();
    ui.hideBusHud();
    ui.hideServiceHud();
  }

  function selectBuilding(item) {
    clearHighlight();
    ui.hideShipHud();
    ui.hideBusHud();
    ui.hideServiceHud();
    selectedBuilding = item;
    const b = item.b;
    const height = THREE.MathUtils.clamp(b.h ?? b.osmHeight ?? 12, 3, 120);
    const area = calculateRingArea(item.pts.map(([x, z]) => new THREE.Vector2(x, z)));
    let gx = 0, gz = 0;
    for (const [x, z] of item.pts) { gx += x; gz += z; }
    gx /= item.pts.length;
    gz /= item.pts.length;
    const groundElev = getTerrainElevation(gx, gz);

    // Emissive outlines at roof and ground level
    const addLoop = (y) => {
      const pts = item.pts.map(([x, z]) => new THREE.Vector3(x, y, z));
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const line = new THREE.Line(geo, highlightLineMat);
      line.renderOrder = 999;
      highlightGroup.add(line);
    };
    addLoop(groundElev + height + 0.6);
    addLoop(groundElev + 0.5);

    // Translucent bounding prism
    const w = Math.max(1, item.maxX - item.minX);
    const d = Math.max(1, item.maxZ - item.minZ);
    const prism = new THREE.Mesh(new THREE.BoxGeometry(w, height, d), highlightFillMat);
    prism.position.set((item.minX + item.maxX) / 2, groundElev + height / 2, (item.minZ + item.maxZ) / 2);
    prism.renderOrder = 5;
    highlightGroup.add(prism);

    const [lon, lat] = localToLonLat(gx, gz);
    ui.showBuildingInfo({
      title: b.osmName || t('info.building', { id: b.id }),
      subtitle: t('info.footprint', { n: item.pts.length - 1 }),
      height,
      area,
      vertices: item.pts.length - 1,
      usoLabel: t(USO_LABELS[b.uso] || 'uso.unknown'),
      roof: b.rc || null,
      lat,
      lon
    });
  }

  function handleSceneClick(clientX, clientY) {
    if (cinematicPass.enabled || rideMode) return;
    const rect = renderer.domElement.getBoundingClientRect();
    _ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    _ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(_ndc, camera);
    // One sorted raycast over everything pickable — the closest hit wins, so
    // a stop or vehicle occluded by a facade no longer picks through it.
    const pickables = [];
    if (liveLayer) {
      for (const m of [...liveLayer.getShipMeshes(), ...liveLayer.getBusMeshes()]) {
        if (m.visible && m.count > 0) pickables.push(m);
      }
    }
    for (const g of Object.values(serviceLayers)) {
      if (g?.visible) pickables.push(...g.children);
    }
    if (cityResult && buildingIndex) {
      for (const m of cityResult.wallsMeshes) if (m.visible) pickables.push(m);
      for (const m of cityResult.lodMeshes) if (m.visible) pickables.push(m);
    }
    const hit = pickables.length ? raycaster.intersectObjects(pickables, false)[0] : null;
    if (!hit) { clearSelection(); return; }
    const svcKey = hit.object.userData?.serviceKey;
    if (svcKey) {
      const item = hit.instanceId != null ? hit.object.userData.items?.[hit.instanceId] : null;
      clearSelection();
      if (item) ui.showServiceHud(svcKey, item);
      return;
    }
    if (hit.instanceId != null) {
      const busHit = liveLayer?.getBusAt(hit.object, hit.instanceId);
      if (busHit?.bus) {
        clearSelection();
        inspectLiveBus(busHit.id);
        return;
      }
      const found = liveLayer?.getShipAt(hit.object, hit.instanceId);
      if (found?.ship) {
        clearSelection();
        liveLayer.pingShip(found.id);
        ui.hideBusHud();
        ui.showShipHud(toShipView(found.id, found.ship));
        return;
      }
      clearSelection();
      return;
    }
    const found = buildingIndex.findAt(hit.point.x, hit.point.z);
    if (found) selectBuilding(found); else clearSelection();
  }

  let pointerDown = null;
  renderer.domElement.addEventListener('pointerdown', (e) => {
    pointerDown = { x: e.clientX, y: e.clientY, t: performance.now() };
  });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!pointerDown) return;
    const dx = e.clientX - pointerDown.x, dy = e.clientY - pointerDown.y;
    const dt = performance.now() - pointerDown.t;
    pointerDown = null;
    if (Math.hypot(dx, dy) > 6 || dt > 600) return;
    handleSceneClick(e.clientX, e.clientY);
  });

  // --- Minimap, compass & coordinate readout ---
  const minimapCanvas = document.getElementById('minimap');
  const mmCtx = minimapCanvas ? minimapCanvas.getContext('2d') : null;
  const MM_SIZE = 180;
  const mmBase = document.createElement('canvas');
  mmBase.width = mmBase.height = 256;
  {
    const bctx = mmBase.getContext('2d');
    bctx.fillStyle = '#0d2a33';
    bctx.fillRect(0, 0, 256, 256);
    const img = orthoTexture?.image;
    if (img && img.width) {
      try { bctx.drawImage(img, 0, 0, 256, 256); } catch (err) { /* ignore */ }
    }
  }
  const mmBounds = orthoMeta ? orthoMeta.local : { xMin: -2500, xMax: 2500, zMin: -2500, zMax: 2500 };
  const compassRose = document.getElementById('compass-rose');
  const coordEl = document.getElementById('coord-readout');
  const _camDir = new THREE.Vector3();
  const _shadowFocus = new THREE.Vector3();
  const _shadowFocusApplied = new THREE.Vector3(NaN, NaN, NaN);
  const _shadowSunDir = new THREE.Vector3(NaN, NaN, NaN);
  let _shadowRadiusApplied = -1;
  let _shadowLastT = -1;
  let _shadowForce = true;

  function mmPoint(x, z) {
    return [
      (x - mmBounds.xMin) / (mmBounds.xMax - mmBounds.xMin) * MM_SIZE,
      (z - mmBounds.zMin) / (mmBounds.zMax - mmBounds.zMin) * MM_SIZE
    ];
  }
  function drawMinimap() {
    if (!mmCtx || minimapCanvas.clientWidth === 0) return;
    mmCtx.clearRect(0, 0, MM_SIZE, MM_SIZE);
    mmCtx.drawImage(mmBase, 0, 0, MM_SIZE, MM_SIZE);
    // Landmark dots
    mmCtx.fillStyle = '#ffd15c';
    for (const lm of landmarks) {
      const [lx, lz] = projectToLocal(lm.lon, lm.lat);
      const [px, py] = mmPoint(lx, lz);
      mmCtx.fillRect(px - 1.5, py - 1.5, 3, 3);
    }
    // Selected building marker
    if (selectedBuilding) {
      const cx = (selectedBuilding.minX + selectedBuilding.maxX) / 2;
      const cz = (selectedBuilding.minZ + selectedBuilding.maxZ) / 2;
      const [px, py] = mmPoint(cx, cz);
      mmCtx.strokeStyle = '#38e8ff';
      mmCtx.lineWidth = 2;
      mmCtx.beginPath();
      mmCtx.arc(px, py, 5, 0, Math.PI * 2);
      mmCtx.stroke();
    }
    // Camera position + view cone
    camera.getWorldDirection(_camDir);
    const heading = Math.atan2(_camDir.x, -_camDir.z); // 0 = north (-z), +90 = east
    const [cx, cy] = mmPoint(camera.position.x, camera.position.z);
    const hfov = Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
    const len = 26;
    const a1 = heading - hfov, a2 = heading + hfov;
    mmCtx.fillStyle = 'rgba(56, 232, 255, 0.3)';
    mmCtx.beginPath();
    mmCtx.moveTo(cx, cy);
    mmCtx.lineTo(cx + Math.sin(a1) * len, cy - Math.cos(a1) * len);
    mmCtx.lineTo(cx + Math.sin(a2) * len, cy - Math.cos(a2) * len);
    mmCtx.closePath();
    mmCtx.fill();
    mmCtx.fillStyle = '#38e8ff';
    mmCtx.beginPath();
    mmCtx.arc(cx, cy, 3, 0, Math.PI * 2);
    mmCtx.fill();
    // Compass rose
    if (compassRose) {
      compassRose.style.transform = `rotate(${(-THREE.MathUtils.radToDeg(heading)).toFixed(1)}deg)`;
    }
  }

  // Coordinate readout under the cursor (lat/lon + LiDAR elevation)
  let pointerPos = null;
  let coordTimer = 0;
  renderer.domElement.addEventListener('pointermove', (e) => { pointerPos = { x: e.clientX, y: e.clientY }; });
  renderer.domElement.addEventListener('pointerleave', () => { pointerPos = null; });
  const terrainGround = scene.getObjectByName('malaga_ortho_ground');
  function updateCoords() {
    if (!coordEl) return;
    if (!pointerPos || !terrainGround) { coordEl.textContent = '—'; return; }
    const rect = renderer.domElement.getBoundingClientRect();
    _ndc.x = ((pointerPos.x - rect.left) / rect.width) * 2 - 1;
    _ndc.y = -((pointerPos.y - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(_ndc, camera);
    const hit = raycaster.intersectObject(terrainGround, false)[0];
    if (!hit) { coordEl.textContent = '—'; return; }
    const [lon, lat] = localToLonLat(hit.point.x, hit.point.z);
    const elev = getTerrainElevation(hit.point.x, hit.point.z);
    coordEl.textContent = `${lat.toFixed(5)}° N · ${Math.abs(lon).toFixed(5)}° O · ${Math.round(elev)} m`;
  }

  window.addEventListener('keydown', (e) => {
    if (gullMode) {
      if (GULL_KEYS.has(e.code)) {
        gullKeys.add(e.code);
        e.preventDefault();
        return;
      }
      if (e.key === 'Escape' || e.key === 'g' || e.key === 'G') {
        toggleGull(false);
        return;
      }
      if (e.key === 'c' || e.key === 'C') {
        toggleGull(false);
        toggleWalk(true);
        return;
      }
      if (e.key === 'm' || e.key === 'M') {
        toggleGull(false);
        toggleMoto(true);
        return;
      }
    }
    if (walkMode) {
      if (WALK_KEYS.has(e.code)) {
        walkKeys.add(e.code);
        e.preventDefault();
        return;
      }
      if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        toggleWalk(false);
        return;
      }
      if (e.key === 'g' || e.key === 'G') {
        toggleWalk(false);
        toggleGull(true);
        return;
      }
      if (e.key === 'm' || e.key === 'M') {
        toggleWalk(false);
        toggleMoto(true);
        return;
      }
    }
    if (motoMode) {
      if (MOTO_KEYS.has(e.code)) {
        motoKeys.add(e.code);
        e.preventDefault();
        return;
      }
      if (e.key === 'Escape' || e.key === 'm' || e.key === 'M') {
        toggleMoto(false);
        return;
      }
      if (e.key === 'g' || e.key === 'G') {
        toggleMoto(false);
        toggleGull(true);
        return;
      }
      if (e.key === 'c' || e.key === 'C') {
        toggleMoto(false);
        toggleWalk(true);
        return;
      }
    }
    if (rideMode) {
      if (e.key === 'Escape') { endRide(); return; }
    }
    if (e.key === 't' || e.key === 'T') {
      startShowReel();
    } else if (e.key === 'p' || e.key === 'P') {
      togglePhotoMode(!photoMode);
    } else if (e.key === 'g' || e.key === 'G') {
      toggleGull(true);
    } else if (e.key === 'c' || e.key === 'C') {
      toggleWalk(true);
    } else if (e.key === 'm' || e.key === 'M') {
      toggleMoto(true);
    } else if (e.key === 'Escape') {
      if (guideIndex >= 0) closeGuide();
      else stopCinematic();
    }
  });

  // Double click on canvas starts the show reel
  renderer.domElement.addEventListener('dblclick', () => {
    startShowReel();
  });

  // Handle window resize
  window.addEventListener('resize', () => {
    const w = appContainer.clientWidth;
    const h = appContainer.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    resizePostprocessing(w, h);
  });

  const waterTime = seaMesh.material.uniforms?.time;

  // Sun screen position for god rays / lens flare
  const _sunWorld = new THREE.Vector3();
  const _camFwd = new THREE.Vector3();
  const _sunNdc = new THREE.Vector3();
  function updateSunRays() {
    if (!sunRaysPass) return;
    camera.getWorldDirection(_camFwd);
    _sunWorld.copy(camera.position).addScaledVector(sunDirection, 8000);
    _sunNdc.copy(_sunWorld).project(camera);
    const u = _sunNdc.x * 0.5 + 0.5;
    const v = _sunNdc.y * 0.5 + 0.5;
    const horizon = THREE.MathUtils.smoothstep(sunDirection.y, 0.0, 0.08);
    const inFront = _camFwd.dot(sunDirection) > 0.08;
    const onScreen = u > -0.4 && u < 1.4 && v > -0.4 && v < 1.4;
    const day = THREE.MathUtils.clamp(1 - currentEmissive * 1.4, 0, 1);
    sunRaysPass.uniforms.uSunUv.value.set(u, v);
    sunRaysPass.uniforms.uSunVisible.value = (inFront && onScreen) ? horizon * day : 0;
    sunRaysPass.uniforms.uAspect.value = camera.aspect;
  }

  // Animation Loop
  const clock = new THREE.Clock();
  let frameCount = 0;
  let fpsTime = 0;
  const POST_RATIOS = [1.0, 1.25, 1.5, 1.75, 2.0];
  const prIdx = POST_RATIOS.findIndex(r => r >= renderer.getPixelRatio());
  const maxQualityIdx = prIdx < 0 ? POST_RATIOS.length - 1 : prIdx;
  let postQualityIdx = maxQualityIdx;

  function animate() {
    requestAnimationFrame(animate);
    renderer.info.reset(); // frame totals include shadow + reflection passes

    const delta = Math.min(clock.getDelta(), 0.1);
    const elapsed = clock.getElapsedTime();

    // 1. Camera flight tween
    const isFlying = flyTo.update(delta);

    // 2. Gaviota fly mode / show reel / free orbit or photo mode
    if (rideMode && (isFlying || showReel || photoMode || gullMode || walkMode || motoMode || guideIndex >= 0)) endRide();
    if (motoMode && (isFlying || showReel || photoMode || gullMode || walkMode || guideIndex >= 0)) toggleMoto(false);
    if (gullMode) {
      updateGullMode(delta);
    } else if (walkMode) {
      updateWalkMode(delta);
    } else if (motoMode) {
      updateMotoMode(delta);
    } else if (rideMode) {
      updateRide(delta);
    } else if (showReel) {
      showReel.t += delta;
      const shot = showReel.shots[showReel.index];
      const k = Math.min(1, showReel.t / shot.duration);
      const e = k * k * (3 - 2 * k);
      camera.position.lerpVectors(shot.fromPos, shot.toPos, e);
      controls.target.lerpVectors(shot.fromTarget, shot.toTarget, e);
      controls.update();
      if (showReel.t >= shot.duration) {
        showReel.index = (showReel.index + 1) % showReel.shots.length;
        showReel.t = 0;
      }
    } else if (!isFlying) {
      controls.update();
    }

    // 3. Ocean wave animation (Water shader time uniform)
    if (waterTime) waterTime.value += delta * 0.55;

    // 3b. Shadow frustum follows the focus — but the 4096^2 shadow map is
    // only re-rendered when the sun moves, the snapped focus (16 m grid)
    // changes, the radius shifts, or a layer toggled its geometry
    const focusDist = camera.position.distanceTo(controls.target);
    const shadowRadius = THREE.MathUtils.clamp(focusDist * 0.85, 420, 2600);
    _shadowFocus.set(
      Math.round(controls.target.x / 16) * 16,
      Math.round(controls.target.y / 16) * 16,
      Math.round(controls.target.z / 16) * 16
    );
    const shadowDirty = _shadowForce ||
      _shadowSunDir.distanceToSquared(sunDirection) > 1e-6 ||
      !_shadowFocus.equals(_shadowFocusApplied) ||
      Math.abs(shadowRadius - _shadowRadiusApplied) > 16;
    if (shadowDirty && elapsed - _shadowLastT > 0.08) {
      updateSunShadow(sunLight, sunDirection, _shadowFocus, shadowRadius);
      renderer.shadowMap.needsUpdate = true;
      _shadowForce = false;
      _shadowFocusApplied.copy(_shadowFocus);
      _shadowSunDir.copy(sunDirection);
      _shadowRadiusApplied = shadowRadius;
      _shadowLastT = elapsed;
    }

    // 3c. Vegetation wind sway (phase accumulated with live wind speed)
    if (vegResult?.windTime) vegResult.windTime.value = windPhase;

    // 3d. Distance-based LOD for building tiles
    updateBuildingLod();

    // 3e. Day/night cycle
    if (cycleActive) updateCycle(delta);
    updateWeatherFx(delta, elapsed);

    // 3f. Living city: traffic, birds, shoreline foam, drifting clouds
    if (traffic) traffic.update(delta);
    if (liveLayer) liveLayer.update(delta);
    if (pedestrians) pedestrians.update(delta, camera, controls.target);
    if (birds) birds.update(elapsed);
    if (harborLife?.foamMat?.map) harborLife.foamMat.map.offset.x -= delta * 0.035;
    if (sky?.material?.uniforms?.time) sky.material.uniforms.time.value += delta * 30;

    // 3g. God rays / lens flare toward the sun
    updateSunRays();

    // 3h. Cinematic pass (DOF focus on the look-at target, grain time)
    if (cinematicPass.enabled) {
      cinematicPass.uniforms.uFocus.value = camera.position.distanceTo(controls.target);
      cinematicPass.uniforms.uTime.value = elapsed;
    }

    // 3i. Digital-twin UI: landmark pins, minimap/compass, cursor coordinates
    updatePins();
    drawMinimap();
    coordTimer += delta;
    if (coordTimer > 0.1) {
      coordTimer = 0;
      updateCoords();
    }

    composer.render();

    // 4. FPS counter + adaptive post-processing resolution
    frameCount++;
    fpsTime += delta;
    if (fpsTime >= 1.0) {
      const fps = frameCount / fpsTime;
      const ri = renderer.info.render;
      ui.updateStats(t('stats.text', { fps: Math.round(fps), calls: ri.calls, tris: (ri.triangles / 1e6).toFixed(1) + 'M' }));
      const ls = liveLayer ? liveLayer.status() : { buses: 0, busAge: null, pollAge: null, ships: 0 };
      if (ls.busAge != null) {
        const age = t('live.age', { age: ls.busAge < 90 ? Math.max(1, Math.round(ls.busAge)) + ' s' : Math.round(ls.busAge / 60) + ' min' });
        const retry = ls.pollAge != null && ls.pollAge > 160 ? t('live.retry') : '';
        ui.updateLive(t('live.status', { n: ls.buses, age, retry, ships: '' }));
        ui.updateShips(ls.ships ? t('live.ships', { n: ls.ships }) : '');
      } else {
        ui.updateLive('');
        ui.updateShips(ls.ships ? t('live.ships', { n: ls.ships }) : '');
      }
      ui.updateWeather(wxChipText());
      // Dynamic resolution for the post chain: drop a step when struggling,
      // recover when there is headroom (hysteresis avoids oscillation)
      if (fps < 47 && postQualityIdx > 0) {
        setPostRatio(POST_RATIOS[--postQualityIdx]);
      } else if (fps > 57 && postQualityIdx < maxQualityIdx) {
        setPostRatio(POST_RATIOS[++postQualityIdx]);
      }
      frameCount = 0;
      fpsTime = 0;
    }
  }

  animate();

  // First interactive frame reached — fade the loader and stream the rest
  // of the city in live, one slice per rendered frame.
  setTimeout(() => loadingOverlay.classList.add('hidden'), 250);
  streamCity();

  // Each build step yields at least one rendered frame so orbiting, tours
  // and buttons stay responsive while districts materialize.
  async function streamCity() {
    const frame = () => new Promise((r) => requestAnimationFrame(r));
    try {
      // Buildings: chunked accumulation, then per-tile merges streamed
      // near-camera-first so the opening district appears first.
      setProgress(55, t('load.buildings'));
      const task = buildCityBuildings(buildingsData, landmarks, { x: controls.target.x, z: controls.target.z });
      while (!task.step(24)) await frame();
      for (;;) {
        const res = task.merge(16);
        for (const m of res.meshes) {
          scene.add(m);
          totalVertices += m.geometry.attributes.position?.count || 0;
        }
        cityTiles = task.tiles;
        updateBuildingLod();
        if (res.done) break;
        await frame();
      }
      cityResult = task.finish();
      cityTiles = cityResult.tiles;
      if (cityResult.streetDetail) scene.add(cityResult.streetDetail);
      applyWantedLayers();

      setProgress(70, t('load.roads'));
      await frame();
      roadsData = await roadsPromise.catch(() => null);
      if (roadsData) {
        roadResult = buildRoadNetwork(scene, roadsData, riverGuide);
        applyWantedLayers();
      }

      setProgress(80, t('load.trees'));
      await frame();
      vegResult = buildVegetation(scene, naturalData, landmarks);
      if (roadsData) parkGround = buildParkGround(scene, naturalData, vegResult.windTime, roadsData);
      applyWantedLayers();

      setProgress(84, t('load.street'));
      await frame();
      if (roadsData) {
        streetLife = buildStreetLife(scene, roadsData, poisData, vegResult.windTime, riverGuide);
        traffic = buildTraffic(scene, roadsData, riverGuide);
        applyWantedLayers();
      }

      setProgress(88, t('load.port'));
      await frame();
      buildWaterFeatures(scene, naturalData, roadsData);
      beachSand = buildBeachSand(scene, naturalData);
      buildQuaySurfaces(scene, naturalData);
      weatherLayer = buildWeatherLayer(scene, { getGround: getTerrainElevation });
      pollWeather();

      setProgress(94, t('load.landmarks'));
      await frame();
      landmarksGroup = buildLandmarks(scene, landmarks);
      buildExtraLandmarks(landmarks, landmarksGroup);
      harborLife = buildHarborLife(scene, landmarks, beachSand.userData.sandSpots);
      buildWaterfrontPromenade(scene);
      birds = buildBirds(scene);
      applyWantedLayers();

      await frame();
      serviceLayers = buildServiceLayers(scene, servicesData);
      if (roadsData) pedestrians = buildPedestrians(scene, roadsData, servicesData, poisData);
      emtLines = await emtPromise;
      liveLayer = buildLiveLayer(scene, { groundY: makeGroundSampler(scene) });
      liveLayer.setRoutes(emtLines?.lines);
      applyWantedLayers();

      await frame();
      buildingIndex = buildBuildingIndex(buildingsData);

      // Static merged/instanced meshes never move — freeze their local
      // matrices so the per-frame scene-graph pass skips recomposing them.
      scene.traverse((o) => {
        if ((o.isMesh || o.isInstancedMesh) && !o.isSkinnedMesh && o.name.startsWith('malaga_')) o.matrixAutoUpdate = false;
      });

      setProgress(100, t('load.done'));
      // Debug handle for inspection / tooling
      window.__malaga = { scene, camera, controls, renderer, cityResult, composer, traffic, liveLayer, pedestrians, harborLife, birds, streetLife, serviceLayers, sunRaysPass, ssrPass, heightFogPass, cinematicPass, buildingIndex, selectBuilding, clearSelection, ui, toggleGull, isGull: () => gullMode, gullState, toggleWalk, isWalk: () => walkMode, walkState, toggleMoto, isMoto: () => motoMode, motoState, startRide, endRide, isRide: () => rideMode, getTerrainElevation, projectToLocal, startGuidedTour, wxState: () => ({ mode: weatherMode, live: wxLive, applied: { ...wx } }), setWeather: (m) => { if (WX_MODES.includes(m)) { weatherMode = m; recomputeWxT(); ui.updateWeather(wxChipText()); } } };
      // Queued from the landing's "Recorrido guiado" CTA during loading
      if (window.__malagaPendingTour) { window.__malagaPendingTour = false; startGuidedTour(); }
    } catch (err) {
      console.error('Progressive build failed:', err);
    }
  }
}

// Boot the application
init().catch(err => {
  console.error('Failed to initialize Málaga 3D:', err);
  if (loaderStatus) {
    loaderStatus.textContent = `Error: ${err.message}`;
    loaderStatus.style.color = '#f87171';
  }
});
