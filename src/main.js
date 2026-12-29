/**
 * Málaga 3D Digital Twin — Main Application Entry Point
 * Orchestrates scene setup, geospatial data loading, 3D city compilation,
 * interactive camera tours, UI controls, and the render loop.
 */

import * as THREE from 'three';
import { createCoreScene, createPostprocessing, updateSunShadow, SUN_PRESETS, buildTerrain, buildSea, buildCityBuildings, buildRoadNetwork, buildVegetation, buildStreetLife, buildWaterFeatures, buildLandmarks } from './core/scene_setup.js';
import { CameraFlyTo, MALAGA_TOURS, createCinematicTourPath } from './core/camera_rig.js';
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
  const { renderer, scene, camera, controls, sunDirection, sunLight, setSun } = createCoreScene(appContainer);
  const flyTo = new CameraFlyTo(camera, controls);
  const { composer, resize: resizePostprocessing } = createPostprocessing(renderer, scene, camera);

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
  }

  // 5. Build Road Network (13,298 calles, avenidas y paseos)
  setProgress(70, 'Trazando red viaria, carriles y aceras...');
  const roadResult = buildRoadNetwork(scene, roadsData);

  // 6. Build Vegetation (Palmeras de la Malagueta, parques y arbolado)
  setProgress(80, 'Plantando palmeras y vegetación mediterránea...');
  const vegResult = buildVegetation(scene, naturalData, landmarks);

  // 6b. Street life (sidewalks, OSM trees & lamps, parked cars)
  setProgress(84, 'Añadiendo aceras, farolas, árboles y tráfico aparcado...');
  const streetLife = buildStreetLife(scene, roadsData, poisData, vegResult.windTime);

  // 7. Build Water Features (Puerto, Guadalmedina, dársenas y espigones)
  setProgress(88, 'Modelando el puerto de Málaga y zonas portuarias...');
  buildWaterFeatures(scene, naturalData);

  // 8. Build Iconic Landmarks (Alcazaba, Gibralfaro, Catedral, La Farola)
  setProgress(94, 'Erigiendo monumentos: Alcazaba, Gibralfaro, Catedral y La Farola...');
  const landmarksGroup = buildLandmarks(scene, landmarks);

  // 9. Initialize Interactive UI
  setProgress(98, 'Activando interfaz de usuario y controles de vuelo...');

  let isWireframe = false;
  let cinematicCurve = null;
  let cinematicT = 0;
  let isCinematicPlaying = false;

  const ui = new MalagaUI(appContainer, {
    onResetView: () => {
      isCinematicPlaying = false;
      flyTo.flyTo(MALAGA_TOURS.overview.pos, MALAGA_TOURS.overview.target, 2.0);
      ui.setActiveTour('overview');
    },
    onToggleWireframe: (active) => {
      isWireframe = active;
      cityResult.wallsMeshes.forEach(m => { m.material.wireframe = active; });
      cityResult.roofsMeshes.forEach(m => { m.material.wireframe = active; });
      cityResult.flatRoofMeshes.forEach(m => { m.material.wireframe = active; });
    },
    onSelectTour: (tourKey) => {
      isCinematicPlaying = false;
      const tour = MALAGA_TOURS[tourKey];
      if (tour) {
        flyTo.flyTo(tour.pos, tour.target, tour.duration || 2.5);
        ui.setActiveTour(tourKey);
      }
    },
    onSelectSun: (sunKey) => {
      const preset = SUN_PRESETS[sunKey];
      if (!preset) return;
      setSun(preset);
      if (cityResult.wallMats) {
        for (const m of cityResult.wallMats) m.emissiveIntensity = preset.emissiveIntensity ?? 0;
      }
      if (streetLife.lampHeadMat) {
        streetLife.lampHeadMat.emissiveIntensity = (preset.emissiveIntensity ?? 0) > 0 ? 2.4 : 0;
      }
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
        if (streetLife.cars) streetLife.cars.visible = visible;
      } else if (layerName === 'trees') {
        if (vegResult.palmMesh) vegResult.palmMesh.visible = visible;
        if (vegResult.greenMesh) vegResult.greenMesh.visible = visible;
        if (streetLife.streetTrees) streetLife.streetTrees.visible = visible;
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

  // Cinematic Flythrough trigger (press 'T' or double-click empty space)
  function startCinematicTour() {
    cinematicCurve = createCinematicTourPath();
    cinematicT = 0;
    isCinematicPlaying = true;
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 't' || e.key === 'T') {
      startCinematicTour();
    } else if (e.key === 'Escape') {
      isCinematicPlaying = false;
    }
  });

  // Double click on canvas to start tour
  renderer.domElement.addEventListener('dblclick', () => {
    startCinematicTour();
  });

  // Debug handle for inspection / tooling
  window.__malaga = { scene, camera, renderer, cityResult, composer };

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

    // 2. Cinematic Flythrough along Catmull-Rom curve
    if (isCinematicPlaying && cinematicCurve) {
      cinematicT = (cinematicT + delta * 0.035) % 1.0;
      const pos = cinematicCurve.getPointAt(cinematicT);
      const lookAhead = cinematicCurve.getPointAt((cinematicT + 0.03) % 1.0);

      camera.position.lerp(pos, 0.08);
      controls.target.lerp(lookAhead, 0.12);
      controls.update();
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
