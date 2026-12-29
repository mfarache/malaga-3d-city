/**
 * Málaga 3D Digital Twin — Main Application Entry Point
 * Orchestrates scene setup, geospatial data loading, 3D city compilation,
 * interactive camera tours, UI controls, and the render loop.
 */

import * as THREE from 'three';
import { createCoreScene, createPostprocessing, updateSunShadow, SUN_PRESETS, buildTerrain, buildSea, buildCityBuildings, buildRoadNetwork, buildVegetation, buildParkGround, buildStreetLife, buildTraffic, buildWaterFeatures, buildLandmarks, buildHarborLife, buildBirds } from './core/scene_setup.js';
import { CameraFlyTo, MALAGA_TOURS, createShowReel } from './core/camera_rig.js';
import { MalagaUI } from './ui/ui.js';
import { projectToLocal, setTerrainGrid } from './geo/projection.js';

// --- DOM Elements ---
const appContainer = document.getElementById('app');
const loadingOverlay = document.getElementById('loading-overlay');
const progressBar = document.getElementById('progress-bar');
const loaderStatus = document.getElementById('loader-status');

function setProgress(percent, status) {
  if (progressBar) progressBar.style.width = `${percent}%`;
  if (loaderStatus) loaderStatus.textContent = status;
}

async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
  return res.json();
}

/**
 * Main initialization routine
 */
async function init() {
  setProgress(10, 'Inicializando motor WebGL y escena...');

  // 1. Core Three.js scene, camera, renderer, lights (Sky + IBL + sun)
  const { renderer, scene, camera, controls, sunDirection, sunLight, setSun, sky } = createCoreScene(appContainer);
  const flyTo = new CameraFlyTo(camera, controls);
  const { composer, sunRaysPass, cinematicPass, resize: resizePostprocessing } = createPostprocessing(renderer, scene, camera);

  // Set initial camera to a beautiful establishing aerial shot
  camera.position.set(600, 700, 1400);
  controls.target.set(0, 30, -200);
  controls.update();

  // 2. Load Geospatial Datasets + real elevation + orthophoto metadata
  setProgress(25, 'Descargando datos geoespaciales de Málaga...');

  const [buildingsData, roadsData, naturalData, poisData, terrainData, orthoMeta, terrainGrid] = await Promise.all([
    fetchJSON('/data/malaga_buildings_compact.json'),
    fetchJSON('/data/malaga_roads_compact.json'),
    fetchJSON('/data/malaga_natural_compact.json'),
    fetchJSON('/data/pois.json'),
    fetchJSON('/data/terrain.json'),
    fetchJSON('/data/ortho_meta.json').catch(() => null),
    fetchJSON('/data/terrain_grid.json').catch(() => null)
  ]);

  if (terrainGrid) setTerrainGrid(terrainGrid);

  const landmarks = poisData.landmarks || [];

  // 3. Build Terrain (real elevation + PNOA orthophoto) & Sea
  setProgress(40, 'Generando relieve topográfico (Gibralfaro, Victoria, Costa)...');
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

  // 4. Build City Buildings (12,130 footprints, LiDAR heights, chunked tiles)
  setProgress(55, 'Compilando 12,130 edificios y tejados de teja árabe...');
  const cityResult = buildCityBuildings(buildingsData);
  cityResult.wallsMeshes.forEach(m => scene.add(m));
  cityResult.roofsMeshes.forEach(m => scene.add(m));
  cityResult.flatRoofMeshes.forEach(m => scene.add(m));
  cityResult.clutterMeshes.forEach(m => scene.add(m));
  cityResult.lodMeshes.forEach(m => scene.add(m));
  if (cityResult.streetDetail) scene.add(cityResult.streetDetail);

  // Distance-based LOD: near tiles render full detail, far tiles render the
  // merged LOD1 boxes (with hysteresis to avoid flicker at the threshold)
  let buildingsVisible = true;
  const LOD_NEAR = 1250;
  const LOD_FAR = 1450;
  function updateBuildingLod() {
    for (const tile of cityResult.tiles) {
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
    if (cityResult.streetDetail) {
      const focusDist = camera.position.distanceTo(controls.target);
      cityResult.streetDetail.visible = buildingsVisible && focusDist < 950;
    }
  }

  // 5. Build Road Network (13,298 calles, avenidas y paseos)
  setProgress(70, 'Trazando red viaria, carriles y aceras...');
  const roadResult = buildRoadNetwork(scene, roadsData);

  // 6. Build Vegetation (Palmeras de la Malagueta, parques y arbolado)
  setProgress(80, 'Plantando palmeras y vegetación mediterránea...');
  const vegResult = buildVegetation(scene, naturalData, landmarks);

  // 6a. Park ground cover (grass patches + extra trees from OSM parks)
  const parkGround = buildParkGround(scene, naturalData, vegResult.windTime);

  // 6b. Street life (sidewalks, OSM trees & lamps, parked cars)
  setProgress(84, 'Añadiendo aceras, farolas, árboles y tráfico aparcado...');
  const streetLife = buildStreetLife(scene, roadsData, poisData, vegResult.windTime);

  // 6c. Living traffic along the road network
  const traffic = buildTraffic(scene, roadsData);

  // 7. Build Water Features (Puerto, Guadalmedina, dársenas y espigones)
  setProgress(88, 'Modelando el puerto de Málaga y zonas portuarias...');
  buildWaterFeatures(scene, naturalData);

  // 8. Build Iconic Landmarks (Alcazaba, Gibralfaro, Catedral, La Farola)
  setProgress(94, 'Erigiendo monumentos: Alcazaba, Gibralfaro, Catedral y La Farola...');
  const landmarksGroup = buildLandmarks(scene, landmarks);

  // 8b. Harbor & beach life (boats, cruise ship, cranes, parasols, foam) + birds
  const harborLife = buildHarborLife(scene, landmarks);
  const birds = buildBirds(scene);

  // 9. Initialize Interactive UI
  setProgress(98, 'Activando interfaz de usuario y controles de vuelo...');

  let isWireframe = false;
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

  // --- Day/night cycle: interpolates between sun states, with throttled IBL ---
  const CYCLE_FRAMES = [
    {
      preset: {
        elevation: 5, azimuth: 88, sunColor: 0xff9d5c, sunIntensity: 1.7, exposure: 1.0,
        fogColor: 0xe8b98f, fogDensity: 0.00012, rayleigh: 3.0, mieCoefficient: 0.008,
        cloudCoverage: 0.2, envIntensity: 0.4, skyScale: 0.45, emissiveIntensity: 0.5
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

  const NUMERIC_KEYS = ['elevation', 'azimuth', 'sunIntensity', 'exposure', 'fogDensity', 'rayleigh', 'mieCoefficient', 'cloudCoverage', 'envIntensity', 'skyScale', 'emissiveIntensity'];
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
    if (cityResult.wallMats) {
      for (const m of cityResult.wallMats) m.emissiveIntensity = em;
    }
    if (streetLife.lampHeadMat) {
      streetLife.lampHeadMat.emissiveIntensity = Math.min(1, em * 1.3) * 2.4;
    }
    if (streetLife.lampPoolMat) {
      streetLife.lampPoolMat.opacity = Math.min(1, em * 1.25) * 0.55;
    }
    if (traffic) {
      const k = Math.min(1, em * 1.5);
      traffic.headMat.emissiveIntensity = k * 3.0;
      traffic.tailMat.emissiveIntensity = k * 2.2;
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
    setSun(preset, false);
    applyAuxLighting(preset);
    envRebuildTimer += delta;
    if (envRebuildTimer > 0.4) {
      envRebuildTimer = 0;
      setSun(preset, true);
    }
  }

  const ui = new MalagaUI(appContainer, {
    onResetView: () => {
      stopCinematic();
      flyTo.flyTo(MALAGA_TOURS.overview.pos, MALAGA_TOURS.overview.target, 2.0);
      ui.setActiveTour('overview');
    },
    onToggleCinematic: (active) => {
      togglePhotoMode(active);
    },
    onToggleWireframe: (active) => {
      isWireframe = active;
      cityResult.wallsMeshes.forEach(m => { m.material.wireframe = active; });
      cityResult.roofsMeshes.forEach(m => { m.material.wireframe = active; });
      cityResult.flatRoofMeshes.forEach(m => { m.material.wireframe = active; });
    },
    onSelectTour: (tourKey) => {
      stopCinematic();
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
          setSun(p, true);
          applyAuxLighting(p);
          ui.setActiveSun(lastSunKey);
        }
        return;
      }
      cycleActive = false;
      lastSunKey = sunKey;
      const preset = SUN_PRESETS[sunKey];
      if (!preset) return;
      setSun(preset, true);
      applyAuxLighting(preset);
    },
    onToggleLayer: (layerName, visible) => {
      if (layerName === 'buildings') {
        buildingsVisible = visible;
        updateBuildingLod();
      } else if (layerName === 'roads') {
        if (roadResult.roadsMesh) roadResult.roadsMesh.visible = visible;
        if (streetLife.sidewalksMesh) streetLife.sidewalksMesh.visible = visible;
        if (streetLife.lampPoles) streetLife.lampPoles.visible = visible;
        if (streetLife.lampHeads) streetLife.lampHeads.visible = visible;
        if (streetLife.lampPools) streetLife.lampPools.visible = visible;
        if (streetLife.cars) streetLife.cars.visible = visible;
        if (traffic) {
          traffic.mesh.visible = visible;
          traffic.heads.visible = visible;
          traffic.tails.visible = visible;
        }
      } else if (layerName === 'trees') {
        if (vegResult.palmMesh) vegResult.palmMesh.visible = visible;
        if (vegResult.greenMesh) vegResult.greenMesh.visible = visible;
        if (streetLife.streetTrees) streetLife.streetTrees.visible = visible;
        if (parkGround.parkTrees) parkGround.parkTrees.visible = visible;
      } else if (layerName === 'landmarks') {
        landmarksGroup.visible = visible;
      }
    }
  });

  // Configure POI click selection to fly camera to landmark
  ui.setLandmarks(landmarks, (landmark) => {
    const [lx, ly] = projectToLocal(landmark.lon, landmark.lat);
    // Compute camera position relative to landmark
    const dist = 220;
    const camPos = new THREE.Vector3(lx + dist * 0.6, landmark.elevation + 120, ly + dist * 0.6);
    const targetPos = new THREE.Vector3(lx, landmark.elevation + 15, ly);

    flyTo.flyTo(camPos, targetPos, 2.2);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 't' || e.key === 'T') {
      startShowReel();
    } else if (e.key === 'p' || e.key === 'P') {
      togglePhotoMode(!photoMode);
    } else if (e.key === 'Escape') {
      stopCinematic();
    }
  });

  // Double click on canvas starts the show reel
  renderer.domElement.addEventListener('dblclick', () => {
    startShowReel();
  });

  // Debug handle for inspection / tooling
  window.__malaga = { scene, camera, renderer, cityResult, composer, traffic, harborLife, birds, streetLife, sunRaysPass, cinematicPass };

  // Hide loading overlay
  setProgress(100, '¡Málaga 3D listo!');
  setTimeout(() => {
    loadingOverlay.classList.add('hidden');
  }, 400);

  // Handle window resize
  window.addEventListener('resize', () => {
    const w = appContainer.clientWidth;
    const h = appContainer.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    resizePostprocessing(w, h);
  });

  const totalVertices = cityResult.wallsMeshes.reduce(
    (sum, m) => sum + m.geometry.attributes.position.count, 0
  );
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

  function animate() {
    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.1);
    const elapsed = clock.getElapsedTime();

    // 1. Camera flight tween
    const isFlying = flyTo.update(delta);

    // 2. Show reel (hard cuts between eased shots) or free orbit / photo mode
    if (showReel) {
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

    // 3b. Keep the shadow frustum centred on the focus, tighter when zoomed in
    const focusDist = camera.position.distanceTo(controls.target);
    const shadowRadius = THREE.MathUtils.clamp(focusDist * 0.85, 420, 2600);
    updateSunShadow(sunLight, sunDirection, controls.target, shadowRadius);

    // 3c. Vegetation wind sway
    if (vegResult.windTime) vegResult.windTime.value = elapsed;

    // 3d. Distance-based LOD for building tiles
    updateBuildingLod();

    // 3e. Day/night cycle
    if (cycleActive) updateCycle(delta);

    // 3f. Living city: traffic, birds, shoreline foam, drifting clouds
    if (traffic) traffic.update(delta);
    if (birds) birds.update(elapsed);
    if (harborLife.foamMat?.map) harborLife.foamMat.map.offset.x -= delta * 0.035;
    if (sky?.material?.uniforms?.time) sky.material.uniforms.time.value += delta * 30;

    // 3g. God rays / lens flare toward the sun
    updateSunRays();

    // 3h. Cinematic pass (DOF focus on the look-at target, grain time)
    if (cinematicPass.enabled) {
      cinematicPass.uniforms.uFocus.value = camera.position.distanceTo(controls.target);
      cinematicPass.uniforms.uTime.value = elapsed;
    }

    composer.render();

    // 4. FPS counter
    frameCount++;
    fpsTime += delta;
    if (fpsTime >= 1.0) {
      const fps = Math.round(frameCount / fpsTime);
      ui.updateStats(`WebGL • ${fps} FPS • Málaga, España (${totalVertices} vértices)`);
      frameCount = 0;
      fpsTime = 0;
    }
  }

  animate();
}

// Boot the application
init().catch(err => {
  console.error('Failed to initialize Málaga 3D:', err);
  if (loaderStatus) {
    loaderStatus.textContent = `Error: ${err.message}`;
    loaderStatus.style.color = '#f87171';
  }
});
