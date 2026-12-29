/**
 * Three.js scene setup, lighting, atmosphere, and city layer builders
 * for the Málaga 3D Digital Twin.
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { Water } from 'three/examples/jsm/objects/Water.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  projectToLocal,
  projectRing,
  calculateRingArea,
  calculateRingPerimeter,
  isClockwise,
  getTerrainElevation,
  createFacadeTexture,
  createRoofTexture,
  MALAGA_ORIGIN
} from '../geo/projection.js';

/**
 * mergeGeometries wrapper: returns null (instead of crashing downstream)
 * when the input list is empty or geometries are incompatible.
 */
function safeMergeGeometries(geometries, label = 'geometry') {
  if (!geometries || geometries.length === 0) return null;
  const merged = mergeGeometries(geometries, false);
  if (!merged) {
    console.warn(`mergeGeometries failed for ${label} (${geometries.length} inputs)`);
  }
  return merged;
}

/**
 * Creates the primary WebGL renderer, scene, and camera
 */
export function createCoreScene(container) {
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.45;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xbcd6e4, 0.00009);

  const camera = new THREE.PerspectiveCamera(55, width / height, 0.5, 30000);
  camera.position.set(400, 550, 800);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.maxPolarAngle = Math.PI * 0.49; // don't go below ground
  controls.minDistance = 25;
  controls.maxDistance = 9000;
  controls.target.set(0, 40, 100);

  // --- Physical sky & sun: Mediterranean afternoon, sun SW over the bay ---
  const sunDirection = new THREE.Vector3();
  const sunElevation = THREE.MathUtils.degToRad(38);
  const sunAzimuth = THREE.MathUtils.degToRad(252);
  sunDirection.setFromSphericalCoords(1, Math.PI / 2 - sunElevation, sunAzimuth);

  const sky = new Sky();
  sky.scale.setScalar(45000);
  const skyUniforms = sky.material.uniforms;
  skyUniforms.rayleigh.value = 2.2;
  skyUniforms.mieCoefficient.value = 0.002;
  skyUniforms.mieDirectionalG.value = 0.8;
  skyUniforms.cloudCoverage.value = 0.0;
  skyUniforms.cloudDensity.value = 0.3;
  skyUniforms.sunPosition.value.copy(sunDirection);
  // Scale the HDR sky radiance so it sits in range at our scene exposure
  // instead of clipping to white near the horizon.
  sky.material.fragmentShader = sky.material.fragmentShader.replace(
    'gl_FragColor = vec4( texColor, 1.0 );',
    'gl_FragColor = vec4( texColor * 0.22, 1.0 );'
  );
  sky.material.needsUpdate = true;
  scene.add(sky);

  // Image-based lighting (IBL) generated from the sky (no sun disc to avoid
  // blown-out specular; scaled down via environmentIntensity)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const envSky = new Sky();
  envSky.scale.setScalar(45000);
  const eu = envSky.material.uniforms;
  eu.rayleigh.value = skyUniforms.rayleigh.value;
  eu.mieCoefficient.value = skyUniforms.mieCoefficient.value;
  eu.mieDirectionalG.value = skyUniforms.mieDirectionalG.value;
  eu.cloudCoverage.value = skyUniforms.cloudCoverage.value;
  eu.cloudDensity.value = skyUniforms.cloudDensity.value;
  eu.sunPosition.value.copy(sunDirection);
  eu.showSunDisc.value = 0;
  envScene.add(envSky);
  const envRT = pmrem.fromScene(envScene, 0.02, 1, 100000);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.28;
  pmrem.dispose();

  // Sunlight
  const sunLight = new THREE.DirectionalLight(0xfff1dc, 2.0);
  sunLight.position.copy(sunDirection).multiplyScalar(2600);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 4096;
  sunLight.shadow.mapSize.height = 4096;
  sunLight.shadow.camera.near = 100;
  sunLight.shadow.camera.far = 6000;
  const d = 2600;
  sunLight.shadow.camera.left = -d;
  sunLight.shadow.camera.right = d;
  sunLight.shadow.camera.top = d;
  sunLight.shadow.camera.bottom = -d;
  sunLight.shadow.bias = -0.0004;
  sunLight.shadow.normalBias = 0.6;
  scene.add(sunLight);
  scene.add(sunLight.target);

  // Subtle warm ground bounce so shadowed facades keep detail
  const ambientLight = new THREE.HemisphereLight(0xbfd9ff, 0x8c7a5f, 0.12);
  scene.add(ambientLight);

  return { renderer, scene, camera, controls, sky, sunLight, sunDirection };
}

/**
 * Depth-based screen-space ambient occlusion (view-space hemisphere sampling
 * from the composer's depth texture, 16 samples with per-pixel rotation).
 */
const SSAOShader = {
  uniforms: {
    tDiffuse: { value: null },
    tDepth: { value: null },
    uInverseProjectionMatrix: { value: new THREE.Matrix4() },
    uProjectionMatrix: { value: new THREE.Matrix4() },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uRadius: { value: 2.4 },
    uIntensity: { value: 0.85 },
    uBias: { value: 0.06 },
    uKernel: { value: Array.from({ length: 16 }, () => new THREE.Vector3()) }
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform sampler2D tDepth;
    uniform mat4 uInverseProjectionMatrix;
    uniform mat4 uProjectionMatrix;
    uniform vec2 uResolution;
    uniform float uRadius;
    uniform float uIntensity;
    uniform float uBias;
    uniform vec3 uKernel[16];
    varying vec2 vUv;

    vec3 getViewPos(vec2 uv) {
      float d = texture2D(tDepth, uv).x;
      vec4 clip = vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
      vec4 v = uInverseProjectionMatrix * clip;
      return v.xyz / v.w;
    }

    vec3 getViewNormal(vec2 uv) {
      vec2 px = vec2(1.0 / uResolution.x, 0.0);
      vec2 py = vec2(0.0, 1.0 / uResolution.y);
      vec3 p = getViewPos(uv);
      vec3 pxp = getViewPos(min(uv + px, vec2(0.999)));
      vec3 pyp = getViewPos(min(uv + py, vec2(0.999)));
      return normalize(cross(pxp - p, pyp - p));
    }

    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      float d = texture2D(tDepth, vUv).x;
      if (d >= 0.9999) {
        gl_FragColor = color;
        return;
      }

      vec3 p = getViewPos(vUv);
      vec3 n = getViewNormal(vUv);

      // Per-pixel random rotation to hide the low sample count
      float angle = fract(sin(dot(vUv * uResolution, vec2(12.9898, 78.233))) * 43758.5453) * 6.2831853;
      vec3 rnd = vec3(cos(angle), sin(angle), 0.0);
      vec3 t = normalize(rnd - n * dot(rnd, n));
      vec3 b = cross(n, t);
      mat3 tbn = mat3(t, b, n);

      float occ = 0.0;
      for (int i = 0; i < 16; i++) {
        vec3 s = p + tbn * uKernel[i] * uRadius;
        vec4 clip = uProjectionMatrix * vec4(s, 1.0);
        if (clip.w <= 0.0) continue;
        vec2 suv = clip.xy / clip.w * 0.5 + 0.5;
        if (suv.x < 0.0 || suv.x > 1.0 || suv.y < 0.0 || suv.y > 1.0) continue;
        vec3 sp = getViewPos(suv);
        float rangeCheck = smoothstep(0.0, 1.0, uRadius / max(abs(p.z - sp.z), 0.0001));
        occ += (sp.z >= s.z + uBias ? 1.0 : 0.0) * rangeCheck;
      }

      float ao = 1.0 - (occ / 16.0) * uIntensity;
      gl_FragColor = vec4(color.rgb * ao, color.a);
    }
  `
};

class SSAOPass extends ShaderPass {
  constructor(camera, width, height) {
    super(SSAOShader);
    this.camera = camera;
    this.uniforms.uResolution.value.set(width, height);

    // Seeded hemisphere kernel
    let seed = 1234567;
    const rand = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };
    const kernel = this.uniforms.uKernel.value;
    for (let i = 0; i < kernel.length; i++) {
      const v = new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, rand());
      v.normalize();
      let scale = i / kernel.length;
      scale = 0.1 + 0.9 * scale * scale;
      v.multiplyScalar(scale);
      kernel[i].copy(v);
    }
  }

  render(renderer, writeBuffer, readBuffer, deltaTime, maskActive) {
    this.uniforms.tDepth.value = readBuffer.depthTexture;
    this.uniforms.uInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse);
    this.uniforms.uProjectionMatrix.value.copy(this.camera.projectionMatrix);
    this.uniforms.uResolution.value.set(readBuffer.width, readBuffer.height);
    super.render(renderer, writeBuffer, readBuffer, deltaTime, maskActive);
  }
}

/**
 * Post-processing pipeline: linear render -> SSAO -> subtle bloom -> ACES tone mapping + sRGB
 */
export function createPostprocessing(renderer, scene, camera) {
  const size = renderer.getSize(new THREE.Vector2());
  const pr = renderer.getPixelRatio();
  const w = Math.max(1, Math.floor(size.x * pr));
  const h = Math.max(1, Math.floor(size.y * pr));

  const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType });
  rt.depthTexture = new THREE.DepthTexture(w, h);

  const composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(pr);
  composer.setSize(size.x, size.y);
  // RenderPass draws into readBuffer, which alternates between rt1/rt2
  if (!composer.renderTarget1.depthTexture) composer.renderTarget1.depthTexture = new THREE.DepthTexture(w, h);
  if (!composer.renderTarget2.depthTexture) composer.renderTarget2.depthTexture = new THREE.DepthTexture(w, h);

  composer.addPass(new RenderPass(scene, camera));
  const ssaoPass = new SSAOPass(camera, w, h);
  composer.addPass(ssaoPass);
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.16, 0.5, 0.92);
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  function resize(width, height) {
    const ratio = renderer.getPixelRatio();
    const pw = Math.max(1, Math.floor(width * ratio));
    const ph = Math.max(1, Math.floor(height * ratio));
    composer.setSize(width, height);
    for (const target of [composer.renderTarget1, composer.renderTarget2]) {
      if (target.depthTexture) {
        target.depthTexture.image.width = pw;
        target.depthTexture.image.height = ph;
        target.depthTexture.needsUpdate = true;
      }
    }
  }

  return { composer, bloomPass, ssaoPass, resize };
}

/**
 * Build a terrain grid mesh over a local XZ rectangle with real elevation.
 * When withUV is true the UVs map 1:1 to the orthophoto bounds; otherwise
 * vertex colors encode land cover by elevation.
 */
function createTerrainGeometry({ xMin, xMax, zMin, zMax, segX, segZ, elevOffset = 0, withUV = false }) {
  const cols = segX + 1;
  const rows = segZ + 1;
  const positions = new Float32Array(cols * rows * 3);
  const uvs = withUV ? new Float32Array(cols * rows * 2) : null;
  const colors = withUV ? null : new Float32Array(cols * rows * 3);

  const colorSand = new THREE.Color(0xdcc9a0);
  const colorGrass = new THREE.Color(0x6a8c4f);
  const colorUrban = new THREE.Color(0x9b8c7a);
  const colorRock = new THREE.Color(0x8a7d6b);
  const colorSeaFloor = new THREE.Color(0x3e5a6b);
  const cTemp = new THREE.Color();

  let p = 0, u = 0, c = 0;
  for (let j = 0; j < rows; j++) {
    const z = zMin + (zMax - zMin) * j / segZ;
    for (let i = 0; i < cols; i++) {
      const x = xMin + (xMax - xMin) * i / segX;
      const elev = getTerrainElevation(x, z);
      positions[p++] = x;
      positions[p++] = elev + elevOffset;
      positions[p++] = z;

      if (withUV) {
        uvs[u++] = (x - xMin) / (xMax - xMin);
        uvs[u++] = (z - zMin) / (zMax - zMin);
      } else {
        if (elev < 1.5) cTemp.copy(colorSeaFloor);
        else if (elev < 6) cTemp.lerpColors(colorSand, colorSeaFloor, (6 - elev) / 5);
        else if (elev > 95) cTemp.lerpColors(colorRock, colorUrban, THREE.MathUtils.clamp((elev - 95) / 60, 0, 1));
        else if (elev > 25) cTemp.lerpColors(colorGrass, colorRock, THREE.MathUtils.clamp((elev - 25) / 70, 0, 1));
        else cTemp.copy(colorUrban);
        colors[c++] = cTemp.r;
        colors[c++] = cTemp.g;
        colors[c++] = cTemp.b;
      }
    }
  }

  const indices = [];
  for (let j = 0; j < segZ; j++) {
    for (let i = 0; i < segX; i++) {
      const a = j * cols + i;
      const b = a + 1;
      const cc = a + cols;
      const dd = cc + 1;
      indices.push(a, cc, b, b, cc, dd);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  if (withUV) geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  else geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Terrain: coarse vertex-colored outer mesh over the full elevation grid,
 * plus the inner PNOA orthophoto-draped mesh over the city core.
 */
export function buildTerrain(scene, orthoMeta = null, orthoTexture = null) {
  const group = new THREE.Group();
  group.name = 'malaga_terrain';

  const outerGeo = createTerrainGeometry({
    xMin: -5000, xMax: 5000, zMin: -5000, zMax: 5000,
    segX: 110, segZ: 110, elevOffset: -0.25, withUV: false
  });
  const outerMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.95,
    metalness: 0.0
  });
  const outerMesh = new THREE.Mesh(outerGeo, outerMat);
  outerMesh.receiveShadow = true;
  outerMesh.name = 'malaga_terrain_outer';
  group.add(outerMesh);

  if (orthoMeta && orthoTexture) {
    const { xMin, xMax, zMin, zMax } = orthoMeta.local;
    const innerGeo = createTerrainGeometry({
      xMin, xMax, zMin, zMax,
      segX: 160, segZ: 150, elevOffset: 0.12, withUV: true
    });
    const innerMat = new THREE.MeshStandardMaterial({
      map: orthoTexture,
      roughness: 0.92,
      metalness: 0.0
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    innerMesh.receiveShadow = true;
    innerMesh.name = 'malaga_ortho_ground';
    group.add(innerMesh);
  }

  scene.add(group);
  return group;
}

/**
 * Procedural water normal map (tileable sum of wave sines)
 */
function createWaterNormalTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);

  const height = (x, y) => {
    const u = x / size * Math.PI * 2;
    const v = y / size * Math.PI * 2;
    return Math.sin(u * 3 + v * 2) * 0.5 +
           Math.sin(u * 5 - v * 4) * 0.3 +
           Math.sin(u * 2 + v * 7) * 0.2 +
           Math.sin(u * 9 + v * 9) * 0.12;
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const hL = height((x - 1 + size) % size, y);
      const hR = height((x + 1) % size, y);
      const hU = height(x, (y - 1 + size) % size);
      const hD = height(x, (y + 1) % size);
      const nx = (hL - hR) * 1.4;
      const ny = (hU - hD) * 1.4;
      const nz = 1.0;
      const len = Math.hypot(nx, ny, nz);
      const o = (y * size + x) * 4;
      img.data[o] = (nx / len * 0.5 + 0.5) * 255;
      img.data[o + 1] = (ny / len * 0.5 + 0.5) * 255;
      img.data[o + 2] = (nz / len * 0.5 + 0.5) * 255;
      img.data[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Mediterranean Sea with planar reflections, sun glint and animated waves
 * (three.js Water: renders a mirrored scene into a reflection target).
 */
export function buildSea(scene, sunDirection = new THREE.Vector3(0.5, 0.6, -0.5)) {
  const waterNormals = createWaterNormalTexture();
  const waterGeo = new THREE.PlaneGeometry(40000, 20000);

  const water = new Water(waterGeo, {
    textureWidth: 512,
    textureHeight: 512,
    waterNormals,
    sunDirection: sunDirection.clone().normalize(),
    sunColor: 0xfff2d8,
    waterColor: 0x0e4a63,
    distortionScale: 2.4,
    fog: true
  });
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, 0.2, -10000); // spans z -20000..0 (south to horizon)
  water.name = 'malaga_sea';
  scene.add(water);

  return water;
}

/**
 * High-performance batched building generator:
 * Merges thousands of building footprints into clean BufferGeometry with UV-mapped
 * procedural stucco facades and terracotta tiled gabled roofs.
 */
export function buildCityBuildings(buildingsData) {
  const facadeTex = createFacadeTexture();
  const roofTex = createRoofTexture();

  const TILE_SIZE = 800; // meters per spatial chunk (enables frustum culling)
  const wallTiles = new Map();
  const roofTiles = new Map();
  const flatTiles = new Map();
  const clutterGeos = [];
  const landmarkBuildings = [];

  // Special override heights for prominent landmarks in meters
  const landmarkHeights = {
    'Catedral': 42,
    'Alcazaba': 18,
    'Museo Picasso': 22,
    'Plaza de Toros': 16
  };

  // Málaga stucco palette (whitewashed, cream, ochre, terracotta, stone...)
  const facadePalette = [
    [0.96, 0.94, 0.89],
    [0.95, 0.90, 0.80],
    [0.91, 0.80, 0.58],
    [0.86, 0.68, 0.52],
    [0.89, 0.87, 0.82],
    [0.93, 0.82, 0.74],
    [0.82, 0.82, 0.80]
  ].map(c => new THREE.Color().setRGB(c[0], c[1], c[2], THREE.SRGBColorSpace));

  const defaultRoof = new THREE.Color().setRGB(0.70, 0.36, 0.25, THREE.SRGBColorSpace);
  const roofColor = new THREE.Color();

  // Roof clutter palette
  const AC_COLOR = new THREE.Color().setRGB(0.82, 0.83, 0.84, THREE.SRGBColorSpace);
  const CORE_COLOR = new THREE.Color().setRGB(0.72, 0.70, 0.66, THREE.SRGBColorSpace);
  const MAST_COLOR = new THREE.Color().setRGB(0.35, 0.36, 0.38, THREE.SRGBColorSpace);
  const CHIMNEY_COLOR = new THREE.Color().setRGB(0.62, 0.45, 0.36, THREE.SRGBColorSpace);

  const hash01 = (n) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };

  function pushColoredGeo(list, geo, color) {
    const g = toNonIndexedSafe(geo);
    const pos = g.attributes.position;
    const cols = new Float32Array(pos.count * 3);
    for (let v = 0; v < pos.count; v++) {
      cols[v * 3] = color.r;
      cols[v * 3 + 1] = color.g;
      cols[v * 3 + 2] = color.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    list.push(g);
  }

  // Deterministic rooftop clutter for flat-roofed modern blocks
  function addRoofClutter(b, cx, cz, roofTop, radius, area) {
    const rnd = (k) => hash01(b.id * 13.7 + k);
    const acCount = 1 + Math.floor(rnd(1) * 2.5);
    for (let i = 0; i < acCount; i++) {
      const box = new THREE.BoxGeometry(1.4, 0.8, 1.0);
      box.rotateY(rnd(2 + i) * Math.PI);
      box.translate(
        cx + (rnd(5 + i) - 0.5) * radius * 1.6,
        roofTop + 0.4,
        cz + (rnd(8 + i) - 0.5) * radius * 1.6
      );
      pushColoredGeo(clutterGeos, box, AC_COLOR);
    }
    if (area > 220 && rnd(11) < 0.55) {
      const core = new THREE.BoxGeometry(2.8, 2.2, 2.4);
      core.translate(cx + (rnd(12) - 0.5) * radius, roofTop + 1.1, cz + (rnd(13) - 0.5) * radius);
      pushColoredGeo(clutterGeos, core, CORE_COLOR);
    }
    if (rnd(14) < 0.35) {
      const mast = new THREE.CylinderGeometry(0.05, 0.05, 3.2, 4);
      mast.translate(cx + (rnd(15) - 0.5) * radius, roofTop + 1.6, cz + (rnd(16) - 0.5) * radius);
      pushColoredGeo(clutterGeos, mast, MAST_COLOR);
    }
  }

  // Málaga urban fabric: historic core (4-5 floors), Ensanche/Soho (5-8),
  // beachfront, and mid-rise periphery. Deterministic per-building jitter.
  function estimateHeight(b, area, cx, cy) {
    let base, range;
    const dCenter = Math.hypot(cx, cy);
    if (Math.hypot(cx + 500, cy - 50) < 420) { base = 12; range = 6; }      // Centro Histórico
    else if (dCenter < 1100) { base = 16; range = 9; }                      // Ensanche / Soho
    else if (cy < -700) { base = 14; range = 9; }                           // Malagueta / beachfront
    else { base = 8.5; range = 7; }                                         // periphery
    let h = base + hash01(b.id) * range;
    if (area > 900) h += 4;
    else if (area < 70) h = Math.min(h, 8.5);
    if (b.uso === '2' || b.uso === '3' || b.uso === '4') h = 6.5 + hash01(b.id) * 4; // industrial
    return THREE.MathUtils.clamp(h, 5.5, 34);
  }

  const buildings = buildingsData.buildings || [];
  console.log(`Compiling ${buildings.length} building footprints into 3D meshes...`);

  for (let i = 0; i < buildings.length; i++) {
    const b = buildings[i];
    const ring = b.ring;
    if (!ring || ring.length < 4) continue;

    // Project [lon, lat] -> local [x, y]
    const points2D = projectRing(ring);
    const area = calculateRingArea(points2D);
    if (area < 12) continue; // skip micro-sheds < 12m^2

    const perimeter = calculateRingPerimeter(points2D);
    const centroid = new THREE.Vector2();
    points2D.forEach(p => centroid.add(p));
    centroid.divideScalar(points2D.length);

    // Determine base terrain elevation at building center
    const groundElev = getTerrainElevation(centroid.x, centroid.y);

    // Determine building height in meters
    let height;
    if (b.osmHeight) {
      height = Math.min(b.osmHeight, 120);
    } else if (b.osmLevels) {
      height = b.osmLevels * 3.2;
    } else if (b.h) {
      // Real height from IGN PNOA-LiDAR normalized MDS
      height = THREE.MathUtils.clamp(b.h, 3.5, 90);
    } else {
      height = estimateHeight(b, area, centroid.x, centroid.y);
    }

    // Check if this is a historic landmark
    let isLandmark = false;
    if (b.osmName) {
      for (const key in landmarkHeights) {
        if (b.osmName.includes(key)) {
          height = landmarkHeights[key];
          isLandmark = true;
          break;
        }
      }
    }

    // ExtrudeGeometry + rotateX(-PI/2) maps shape-y to world -z, so negate y
    // to keep the footprint aligned with roads/terrain (z = north-positive).
    const footprint = points2D.map(p => new THREE.Vector2(p.x, -p.y));

    // Build Extruded Building Geometry
    const shape = new THREE.Shape();
    // Ensure counter-clockwise winding for Three.js Shape
    const orderedPoints = isClockwise(footprint) ? [...footprint].reverse() : footprint;
    shape.moveTo(orderedPoints[0].x, orderedPoints[0].y);
    for (let p = 1; p < orderedPoints.length - 1; p++) {
      shape.lineTo(orderedPoints[p].x, orderedPoints[p].y);
    }
    shape.closePath();

    const extrudeSettings = {
      depth: height,
      bevelEnabled: false
    };
    const buildingGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    buildingGeo.rotateX(-Math.PI / 2); // align extrusion upwards along +Y
    buildingGeo.translate(0, groundElev, 0);

    // Apply UV mapping for façade texture based on world coordinates
    const posAttr = buildingGeo.attributes.position;
    const uvAttr = buildingGeo.attributes.uv;
    if (uvAttr) {
      for (let v = 0; v < posAttr.count; v++) {
        const vx = posAttr.getX(v);
        const vy = posAttr.getY(v);
        // Scale UVs so texture repeats every ~12 meters horizontally and ~9 meters vertically
        uvAttr.setXY(v, vx / 12, (vy - groundElev) / 9);
      }
      uvAttr.needsUpdate = true;
    }

    // Per-building facade tint via vertex colors, with a contact AO gradient
    // (darker at the base where facades meet the street/terrain)
    const tint = facadePalette[Math.floor(hash01(b.id * 7.13) * facadePalette.length) % facadePalette.length];
    const wallColors = new Float32Array(posAttr.count * 3);
    for (let v = 0; v < posAttr.count; v++) {
      const above = posAttr.getY(v) - groundElev;
      const ao = 0.68 + 0.32 * THREE.MathUtils.smoothstep(above, 0, 4.0);
      wallColors[v * 3] = tint.r * ao;
      wallColors[v * 3 + 1] = tint.g * ao;
      wallColors[v * 3 + 2] = tint.b * ao;
    }
    buildingGeo.setAttribute('color', new THREE.BufferAttribute(wallColors, 3));
    buildingGeo.computeVertexNormals();

    const tileKey = `${Math.floor(centroid.x / TILE_SIZE)},${Math.floor(centroid.y / TILE_SIZE)}`;
    let wArr = wallTiles.get(tileKey);
    if (!wArr) { wArr = []; wallTiles.set(tileKey, wArr); }
    wArr.push(buildingGeo);

    // Roof color: sampled from the orthophoto (fallback terracotta)
    let rc = defaultRoof;
    if (b.rc) {
      const r = b.rc[0] / 255, g = b.rc[1] / 255, bl = b.rc[2] / 255;
      const lum = Math.max(0.08, 0.3 * r + 0.59 * g + 0.11 * bl);
      const boost = THREE.MathUtils.clamp(0.62 / lum, 0.75, 1.5);
      rc = roofColor.setRGB(Math.min(1, r * boost), Math.min(1, g * boost), Math.min(1, bl * boost), THREE.SRGBColorSpace);
    }

    const inHistoricCore = Math.hypot(centroid.x + 500, centroid.y - 50) < 420;
    // Modern blocks get flat roofs with parapets + rooftop clutter; low-rise
    // buildings keep tiled gabled roofs.
    const flatRoof = height >= 15.5
      ? !(inHistoricCore && height < 20)
      : (hash01(b.id * 5.7) < 0.2 && height >= 11 && !inHistoricCore);

    if (!isLandmark && height < 60) {
      if (flatRoof) {
        // Parapet slab (0.9 m above the roofline); its top is the flat roof
        const slab = new THREE.ExtrudeGeometry(shape, { depth: 0.9, bevelEnabled: false });
        slab.rotateX(-Math.PI / 2);
        slab.translate(0, groundElev + height, 0);
        const slabPos = slab.attributes.position;
        const slabCol = new Float32Array(slabPos.count * 3);
        for (let v = 0; v < slabPos.count; v++) {
          slabCol[v * 3] = rc.r;
          slabCol[v * 3 + 1] = rc.g;
          slabCol[v * 3 + 2] = rc.b;
        }
        slab.setAttribute('color', new THREE.BufferAttribute(slabCol, 3));
        slab.computeVertexNormals();
        let fArr = flatTiles.get(tileKey);
        if (!fArr) { fArr = []; flatTiles.set(tileKey, fArr); }
        fArr.push(slab);

        const footprintRadius = Math.max(1.2, Math.sqrt(area / Math.PI) * 0.42);
        addRoofClutter(b, centroid.x, centroid.y, groundElev + height + 0.9, footprintRadius, area);
      } else {
        // Procedural Gabled / Hip Roof
        const roofHeight = THREE.MathUtils.clamp(height * 0.2, 2.2, 5.5);
        // Roof builder maps Vector2.y directly to world z (north-positive)
        const roofGeo = createGabledRoofGeometry(points2D, groundElev + height, roofHeight);
        if (roofGeo) {
          const rPos = roofGeo.attributes.position;
          const roofColors = new Float32Array(rPos.count * 3);
          for (let v = 0; v < rPos.count; v++) {
            roofColors[v * 3] = rc.r;
            roofColors[v * 3 + 1] = rc.g;
            roofColors[v * 3 + 2] = rc.b;
          }
          roofGeo.setAttribute('color', new THREE.BufferAttribute(roofColors, 3));

          let rArr = roofTiles.get(tileKey);
          if (!rArr) { rArr = []; roofTiles.set(tileKey, rArr); }
          rArr.push(roofGeo);
        }
        // Occasional chimney on tiled roofs
        if (hash01(b.id * 9.1) < 0.35) {
          const chimney = new THREE.BoxGeometry(0.7, 1.8, 0.7);
          chimney.translate(
            centroid.x + (hash01(b.id * 2.3) - 0.5) * 2.5,
            groundElev + height + roofHeight * 0.55,
            centroid.y + (hash01(b.id * 4.1) - 0.5) * 2.5
          );
          pushColoredGeo(clutterGeos, chimney, CHIMNEY_COLOR);
        }
      }
    }

    if (isLandmark) {
      landmarkBuildings.push({
        id: b.id,
        name: b.osmName,
        centroid: { x: centroid.x, y: centroid.y, elev: groundElev },
        height: height,
        area: area
      });
    }
  }

  // Shared materials (vertex colors carry per-building palette / roof color)
  const wallMat = new THREE.MeshStandardMaterial({
    map: facadeTex,
    vertexColors: true,
    roughness: 0.88,
    metalness: 0.0,
    envMapIntensity: 0.7
  });

  const roofMat = new THREE.MeshStandardMaterial({
    map: roofTex,
    vertexColors: true,
    roughness: 0.8,
    metalness: 0.0,
    envMapIntensity: 0.6
  });

  const flatRoofMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.92,
    metalness: 0.0
  });

  const clutterMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.55,
    metalness: 0.35
  });

  // Merge per spatial tile so frustum culling can skip off-screen districts
  const wallsMeshes = [];
  const roofsMeshes = [];
  const flatRoofMeshes = [];
  let mergedBuildings = 0;
  let mergedRoofs = 0;
  let mergedFlat = 0;

  for (const [key, geos] of wallTiles) {
    const merged = safeMergeGeometries(geos, `walls tile ${key}`);
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, wallMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.name = `malaga_walls_${key}`;
    wallsMeshes.push(mesh);
    mergedBuildings += geos.length;
  }

  for (const [key, geos] of roofTiles) {
    const merged = safeMergeGeometries(geos, `roofs tile ${key}`);
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, roofMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.name = `malaga_roofs_${key}`;
    roofsMeshes.push(mesh);
    mergedRoofs += geos.length;
  }

  for (const [key, geos] of flatTiles) {
    const merged = safeMergeGeometries(geos, `flat roofs tile ${key}`);
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, flatRoofMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.name = `malaga_flatroofs_${key}`;
    flatRoofMeshes.push(mesh);
    mergedFlat += geos.length;
  }

  let clutterMesh = null;
  if (clutterGeos.length > 0) {
    const merged = safeMergeGeometries(clutterGeos, 'roof clutter');
    if (merged) {
      clutterMesh = new THREE.Mesh(merged, clutterMat);
      clutterMesh.castShadow = true;
      clutterMesh.receiveShadow = true;
      clutterMesh.name = 'malaga_roof_clutter';
    }
  }

  console.log(`Merged ${mergedBuildings} building bodies, ${mergedRoofs} gabled roofs, ${mergedFlat} flat roofs and ${clutterGeos.length} clutter pieces into ${wallsMeshes.length} spatial tiles.`);

  return {
    wallsMeshes,
    roofsMeshes,
    flatRoofMeshes,
    clutterMesh,
    landmarks: landmarkBuildings
  };
}

/**
 * Procedural Gabled Roof Geometry generator for a 2D polygon footprint
 */
export function createGabledRoofGeometry(points, baseY, roofHeight) {
  // Find longest edge to determine ridge orientation
  let maxDist = 0;
  let p1 = points[0];
  let p2 = points[1];

  for (let i = 0; i < points.length - 1; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = points[j].x - points[i].x;
      const dy = points[j].y - points[i].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d > maxDist) {
        maxDist = d;
        p1 = points[i];
        p2 = points[j];
      }
    }
  }

  // Ridge endpoints elevated by roofHeight
  const ridge1 = new THREE.Vector3(p1.x, baseY + roofHeight, p1.y);
  const ridge2 = new THREE.Vector3(p2.x, baseY + roofHeight, p2.y);

  const positions = [];
  const indices = [];
  let vertIdx = 0;

  // Triangulate roof faces between perimeter edges and ridge
  const n = points.length - 1;
  for (let i = 0; i < n; i++) {
    const curr = points[i];
    const next = points[i + 1];
    const cx = (curr.x + next.x) * 0.5;
    const cy = (curr.y + next.y) * 0.5;

    const baseCurr = new THREE.Vector3(curr.x, baseY, curr.y);
    const baseNext = new THREE.Vector3(next.x, baseY, next.y);
    const ridgeCurr = new THREE.Vector3(
      THREE.MathUtils.lerp(ridge1.x, ridge2.x, i / n),
      baseY + roofHeight,
      THREE.MathUtils.lerp(ridge1.z, ridge2.z, i / n)
    );
    const ridgeNext = new THREE.Vector3(
      THREE.MathUtils.lerp(ridge1.x, ridge2.x, (i + 1) / n),
      baseY + roofHeight,
      THREE.MathUtils.lerp(ridge1.z, ridge2.z, (i + 1) / n)
    );

    // Front slope triangle
    positions.push(
      baseCurr.x, baseCurr.y, baseCurr.z,
      baseNext.x, baseNext.y, baseNext.z,
      ridgeNext.x, ridgeNext.y, ridgeNext.z
    );
    indices.push(vertIdx, vertIdx + 1, vertIdx + 2);
    vertIdx += 3;

    // Back slope triangle
    positions.push(
      baseCurr.x, baseCurr.y, baseCurr.z,
      ridgeNext.x, ridgeNext.y, ridgeNext.z,
      ridgeCurr.x, ridgeCurr.y, ridgeCurr.z
    );
    indices.push(vertIdx, vertIdx + 1, vertIdx + 2);
    vertIdx += 3;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  // Simple UVs
  const uv = new Float32Array((positions.length / 3) * 2);
  for (let i = 0; i < uv.length; i += 2) {
    uv[i] = positions[i] * 0.1;
    uv[i + 1] = positions[i + 1] * 0.1;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));

  // Convert to non-indexed so it can merge with ExtrudeGeometry (which is non-indexed)
  const nonIndexed = geo.toNonIndexed();
  return nonIndexed;
}

/**
 * Mediterranean Road Network Renderer with lane markings and curbs
 */
export function buildRoadNetwork(scene, roadsData) {
  const roadGeometries = [];
  const lineGeometries = [];
  const roads = roadsData.roads || [];

  const asphaltMat = new THREE.MeshStandardMaterial({
    color: 0x3b3e44,
    roughness: 0.9,
    metalness: 0.05,
    transparent: true,
    opacity: 0.68
  });

  const lineMat = new THREE.MeshBasicMaterial({
    color: 0xf5f2e8
  });

  console.log(`Compiling ${roads.length} road segments...`);

  for (const road of roads) {
    if (!road.geometry || road.geometry.length < 2) continue;

    const hw = road.highway;
    // Width in meters based on road class
    let width = 6;
    if (hw === 'motorway' || hw === 'trunk') width = 14;
    else if (hw === 'primary') width = 10;
    else if (hw === 'secondary') width = 8;
    else if (hw === 'tertiary') width = 7;
    else if (hw === 'pedestrian' || hw === 'living_street') width = 7;
    else if (hw === 'footway' || hw === 'cycleway' || hw === 'path') width = 2.5;

    const halfW = width * 0.5;
    const points = road.geometry.map(([lon, lat]) => {
      const [x, y] = projectToLocal(lon, lat);
      const elev = getTerrainElevation(x, y) + 0.15; // slightly above terrain
      return new THREE.Vector3(x, elev, y);
    });

    // Build ribbon geometry along road path
    const vertices = [];
    const indices = [];
    const uvs = [];

    for (let i = 0; i < points.length; i++) {
      const curr = points[i];
      const prev = points[Math.max(0, i - 1)];
      const next = points[Math.min(points.length - 1, i + 1)];

      // Tangent vector
      const tangent = new THREE.Vector3().subVectors(next, prev).normalize();
      // Normal vector (perpendicular on XZ plane)
      const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

      const left = new THREE.Vector3().copy(curr).addScaledVector(normal, halfW);
      const right = new THREE.Vector3().copy(curr).addScaledVector(normal, -halfW);

      vertices.push(left.x, left.y, left.z);
      vertices.push(right.x, right.y, right.z);

      uvs.push(0, i * 0.2, 1, i * 0.2);

      if (i > 0) {
        const idx = i * 2;
        indices.push(idx - 2, idx - 1, idx, idx - 1, idx + 1, idx);
      }
    }

    const roadGeo = new THREE.BufferGeometry();
    roadGeo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    roadGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    roadGeo.setIndex(indices);
    roadGeo.computeVertexNormals();
    roadGeometries.push(roadGeo.toNonIndexed());

    // Center dashed lane line for larger roads
    if (width >= 7 && hw !== 'footway' && hw !== 'cycleway' && hw !== 'path') {
      const lineVertices = [];
      const lineIndices = [];
      const lineHalf = 0.15;

      for (let i = 0; i < points.length; i += 2) { // every 2nd point for dashed effect
        const curr = points[i];
        const prev = points[Math.max(0, i - 1)];
        const next = points[Math.min(points.length - 1, i + 1)];
        const tangent = new THREE.Vector3().subVectors(next, prev).normalize();
        const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

        const l = new THREE.Vector3().copy(curr).addScaledVector(normal, lineHalf);
        const r = new THREE.Vector3().copy(curr).addScaledVector(normal, -lineHalf);

        lineVertices.push(l.x, l.y + 0.05, l.z, r.x, r.y + 0.05, r.z);

        if (lineVertices.length >= 12) {
          const idx = (lineVertices.length / 3 - 4);
          lineIndices.push(idx, idx + 1, idx + 2, idx + 1, idx + 3, idx + 2);
        }
      }

      if (lineVertices.length >= 6) {
        const lineGeo = new THREE.BufferGeometry();
        lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVertices, 3));
        lineGeo.setIndex(lineIndices);
        lineGeometries.push(lineGeo.toNonIndexed());
      }
    }
  }

  const mergedRoads = safeMergeGeometries(roadGeometries, 'roads');
  const roadsMesh = mergedRoads ? new THREE.Mesh(mergedRoads, asphaltMat) : null;
  if (roadsMesh) {
    roadsMesh.receiveShadow = true;
    roadsMesh.name = 'malaga_roads';
    scene.add(roadsMesh);
  }

  const mergedLines = safeMergeGeometries(lineGeometries, 'road lines');
  const linesMesh = mergedLines ? new THREE.Mesh(mergedLines, lineMat) : null;
  if (linesMesh) scene.add(linesMesh);

  return { roadsMesh, linesMesh };
}

/**
 * Mediterranean Vegetation: Instanced Palm trees along Malagueta & parks, and green trees in hills
 */
export function buildVegetation(scene, parksData, landmarksList) {
  const palmPositions = [];
  const greenPositions = [];

  // 1. Palm trees along La Malagueta Beach & Paseo Marítimo Pablo Ruiz Picasso
  // Beach promenade runs along the southern coast around y = -1200
  for (let x = -1400; x <= 1200; x += 45) {
    // Add palms along the beachfront promenade
    const yBeach = -1200 + Math.sin(x * 0.005) * 40;
    palmPositions.push([x + (Math.random() - 0.5) * 15, yBeach + (Math.random() - 0.5) * 15]);
  }

  // Palms around Alcazaba & Cathedral gardens
  for (let i = 0; i < 60; i++) {
    const angle = (i / 60) * Math.PI * 2;
    const r = 180 + Math.random() * 120;
    const px = -550 + Math.cos(angle) * r;
    const py = 50 + Math.sin(angle) * r;
    palmPositions.push([px, py]);
  }

  // 2. Green trees in Gibralfaro Park and Sancha hill
  for (let i = 0; i < 180; i++) {
    const angle = Math.random() * Math.PI * 2;
    const r = Math.random() * 450;
    const gx = 1150 + Math.cos(angle) * r;
    const gy = 180 + Math.sin(angle) * r;
    greenPositions.push([gx, gy]);
  }

  // Trees in Parque de Málaga & other parks
  for (const park of (parksData.parks || [])) {
    if (park.center) {
      const [lon, lat] = park.center;
      const [px, py] = projectToLocal(lon, lat);
      for (let i = 0; i < 15; i++) {
        const ox = (Math.random() - 0.5) * 120;
        const oy = (Math.random() - 0.5) * 120;
        greenPositions.push([px + ox, py + oy]);
      }
    }
  }

  // Build Palm Tree geometry (trunk + 8 curved fronds)
  const palmGeo = createPalmTreeGeometry();
  const palmMat = new THREE.MeshStandardMaterial({
    color: 0x3e7c3a,
    roughness: 0.8,
    side: THREE.DoubleSide
  });

  let palmMesh = null;
  if (palmGeo && palmPositions.length > 0) {
    palmMesh = new THREE.InstancedMesh(palmGeo, palmMat, palmPositions.length);
    const dummy = new THREE.Object3D();

    palmPositions.forEach(([x, y], idx) => {
      const elev = getTerrainElevation(x, y);
      dummy.position.set(x, elev, y);
      dummy.rotation.y = Math.random() * Math.PI * 2;
      const scale = 0.85 + Math.random() * 0.35;
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      palmMesh.setMatrixAt(idx, dummy.matrix);
    });
    palmMesh.castShadow = true;
    palmMesh.name = 'malaga_palm_trees';
    scene.add(palmMesh);
  }

  // Build Green Broadleaf tree geometry (trunk + spherical canopy)
  const greenGeo = createGreenTreeGeometry();
  const greenMat = new THREE.MeshStandardMaterial({
    color: 0x3f6b33,
    roughness: 0.85
  });

  let greenMesh = null;
  if (greenGeo && greenPositions.length > 0) {
    greenMesh = new THREE.InstancedMesh(greenGeo, greenMat, greenPositions.length);
    const dummy = new THREE.Object3D();
    greenPositions.forEach(([x, y], idx) => {
      const elev = getTerrainElevation(x, y);
      dummy.position.set(x, elev, y);
      dummy.rotation.y = Math.random() * Math.PI * 2;
      const scale = 0.9 + Math.random() * 0.6;
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      greenMesh.setMatrixAt(idx, dummy.matrix);
    });
    greenMesh.castShadow = true;
    greenMesh.name = 'malaga_green_trees';
    scene.add(greenMesh);
  }

  return { palmMesh, greenMesh };
}

function createPalmTreeGeometry() {
  const group = new THREE.Group();

  // Curved trunk
  const trunkGeo = new THREE.CylinderGeometry(0.25, 0.4, 7.5, 6);
  trunkGeo.translate(0, 3.75, 0);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8a6742, roughness: 0.9 });
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  group.add(trunk);

  // Crown of 8 palm fronds
  const frondGeo = new THREE.ConeGeometry(0.35, 4.2, 4);
  frondGeo.translate(0, 2.1, 0);
  frondGeo.rotateX(Math.PI / 3); // droop downwards
  const frondMat = new THREE.MeshStandardMaterial({ color: 0x2d6a32, roughness: 0.7, side: THREE.DoubleSide });

  for (let i = 0; i < 8; i++) {
    const frond = new THREE.Mesh(frondGeo, frondMat);
    frond.position.set(0, 7.5, 0);
    frond.rotation.y = (i / 8) * Math.PI * 2;
    group.add(frond);
  }

  return mergeGeometries(group.children.map(c => toNonIndexedSafe(c.geometry)), false);
}

function createGreenTreeGeometry() {
  const geos = [];

  // Trunk (indexed) and canopy (PolyhedronGeometry is non-indexed): normalize
  // both to non-indexed or mergeGeometries returns null.
  const trunkGeo = new THREE.CylinderGeometry(0.25, 0.4, 3.2, 5);
  trunkGeo.translate(0, 1.6, 0);
  geos.push(toNonIndexedSafe(trunkGeo));

  // Canopy
  const canopyGeo = new THREE.IcosahedronGeometry(2.8, 1);
  canopyGeo.translate(0, 5.2, 0);
  geos.push(toNonIndexedSafe(canopyGeo));

  return mergeGeometries(geos, false);
}

function toNonIndexedSafe(geo) {
  return geo.index ? geo.toNonIndexed() : geo;
}

/**
 * Water features: Sea, Port, Guadalmedina River, and Marina piers
 */
export function buildWaterFeatures(scene, naturalData) {
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x1b6b8a,
    roughness: 0.12,
    metalness: 0.2,
    transparent: true,
    opacity: 0.9,
    clearcoat: 1.0
  });

  const waterGeometries = [];

  for (const item of (naturalData.waterAndCoast || [])) {
    if (!item.geometry || item.geometry.length < 3) continue;

    const isWater = item.tags?.natural === 'water' ||
                     item.tags?.waterway === 'river' ||
                     item.tags?.natural === 'coastline';

    if (!isWater) continue;

    const points2D = projectRing(item.geometry);
    const shape = new THREE.Shape();
    // ShapeGeometry + rotateX(-PI/2) maps shape-y to world -z; negate y so the
    // water aligns with the rest of the city (z = north-positive).
    shape.moveTo(points2D[0].x, -points2D[0].y);
    for (let i = 1; i < points2D.length; i++) {
      shape.lineTo(points2D[i].x, -points2D[i].y);
    }
    shape.closePath();

    const geo = new THREE.ShapeGeometry(shape);
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, 0.8, 0); // sea level
    waterGeometries.push(geo);
  }

  const mergedWater = safeMergeGeometries(waterGeometries, 'water');
  if (mergedWater) {
    const waterMesh = new THREE.Mesh(mergedWater, waterMat);
    scene.add(waterMesh);
  }

  // Port breakwaters and pier docks
  const pierMat = new THREE.MeshStandardMaterial({
    color: 0x7d7468,
    roughness: 0.85
  });

  const pierGeometries = [];
  for (const item of (naturalData.waterAndCoast || [])) {
    if (item.tags?.man_made === 'pier' || item.tags?.man_made === 'breakwater' || item.tags?.man_made === 'quay') {
      if (item.geometry && item.geometry.length >= 2) {
        const points = item.geometry.map(([lon, lat]) => {
          const [x, y] = projectToLocal(lon, lat);
          return new THREE.Vector3(x, 2.5, y);
        });
        // Create pier box
        for (let i = 0; i < points.length - 1; i++) {
          const p1 = points[i];
          const p2 = points[i + 1];
          const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
          const len = p1.distanceTo(p2);
          const boxGeo = new THREE.BoxGeometry(12, 3, len + 4);
          const angle = Math.atan2(p2.x - p1.x, p2.z - p1.z);
          boxGeo.rotateY(angle);
          boxGeo.translate(mid.x, mid.y, mid.z);
          pierGeometries.push(boxGeo);
        }
      }
    }
  }

  const mergedPiers = safeMergeGeometries(pierGeometries, 'piers');
  if (mergedPiers) {
    const piersMesh = new THREE.Mesh(mergedPiers, pierMat);
    piersMesh.castShadow = true;
    piersMesh.receiveShadow = true;
    scene.add(piersMesh);
  }
}

/**
 * Key Málaga Landmarks: Procedural 3D models of Alcazaba, Gibralfaro Castle,
 * Cathedral Towers, Roman Theatre columns, and La Farola Lighthouse
 */
export function buildLandmarks(scene, landmarksList) {
  const landmarksGroup = new THREE.Group();
  landmarksGroup.name = 'malaga_landmarks';

  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xb59a78,
    roughness: 0.85
  });

  const darkStoneMat = new THREE.MeshStandardMaterial({
    color: 0x7d6b52,
    roughness: 0.9
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.8,
    roughness: 0.2
  });

  // 1. La Farola Lighthouse (Iconic 42m red & white tower)
  const farola = landmarksList.find(l => l.id === 'la_farola');
  if (farola) {
    const [lx, ly] = projectToLocal(farola.lon, farola.lat);
    const elev = getTerrainElevation(lx, ly);

    const towerGroup = new THREE.Group();
    towerGroup.position.set(lx, elev, ly);

    // Striped cylinder body
    const towerGeo = new THREE.CylinderGeometry(2.2, 3.2, 36, 16);
    const towerMat = new THREE.MeshStandardMaterial({
      color: 0xe8e4da,
      roughness: 0.6
    });
    const tower = new THREE.Mesh(towerGeo, towerMat);
    tower.position.y = 18;
    tower.castShadow = true;
    towerGroup.add(tower);

    // Red horizontal bands
    for (let i = 0; i < 3; i++) {
      const bandGeo = new THREE.CylinderGeometry(2.45 - i * 0.15, 2.65 - i * 0.15, 3.5, 16);
      const bandMat = new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.6 });
      const band = new THREE.Mesh(bandGeo, bandMat);
      band.position.y = 8 + i * 10;
      towerGroup.add(band);
    }

    // Lamp room & dome
    const lampRoomGeo = new THREE.CylinderGeometry(2.0, 2.0, 4, 12);
    const lampMat = new THREE.MeshStandardMaterial({
      color: 0x2c3e50,
      emissive: 0xfff2a8,
      emissiveIntensity: 1.2
    });
    const lampRoom = new THREE.Mesh(lampRoomGeo, lampMat);
    lampRoom.position.y = 38;
    towerGroup.add(lampRoom);

    const domeGeo = new THREE.SphereGeometry(2.2, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2);
    const dome = new THREE.Mesh(domeGeo, darkStoneMat);
    dome.position.y = 40;
    towerGroup.add(dome);

    landmarksGroup.add(towerGroup);
  }

  // 2. Alcazaba Double Walls & Garden Courtyard
  const alcazaba = landmarksList.find(l => l.id === 'alcazaba');
  if (alcazaba) {
    const [ax, ay] = projectToLocal(alcazaba.lon, alcazaba.lat);
    const elev = getTerrainElevation(ax, ay);

    const fortGroup = new THREE.Group();
    fortGroup.position.set(ax, elev, ay);

    // Main fortress walls (irregular polygon enclosure)
    const wallShape = new THREE.Shape();
    const r = 140;
    for (let i = 0; i <= 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const px = Math.cos(angle) * (r * (0.85 + Math.sin(i * 2) * 0.15));
      const py = Math.sin(angle) * (r * (0.85 + Math.cos(i * 3) * 0.15));
      if (i === 0) wallShape.moveTo(px, py);
      else wallShape.lineTo(px, py);
    }

    const wallGeo = new THREE.ExtrudeGeometry(wallShape, {
      depth: 12,
      bevelEnabled: false
    });
    wallGeo.rotateX(-Math.PI / 2);
    const wallMesh = new THREE.Mesh(wallGeo, stoneMat);
    wallMesh.castShadow = true;
    wallMesh.receiveShadow = true;
    fortGroup.add(wallMesh);

    // Interior courtyard garden pool
    const poolGeo = new THREE.CylinderGeometry(18, 18, 1.2, 24);
    const poolMat = new THREE.MeshPhysicalMaterial({
      color: 0x2b86b8,
      roughness: 0.1
    });
    const pool = new THREE.Mesh(poolGeo, poolMat);
    pool.position.y = 12.5;
    fortGroup.add(pool);

    landmarksGroup.add(fortGroup);
  }

  // 3. Gibralfaro Castle Keep & Battlements
  const gibralfaro = landmarksList.find(l => l.id === 'gibralfaro');
  if (gibralfaro) {
    const [gx, gy] = projectToLocal(gibralfaro.lon, gibralfaro.lat);
    const elev = getTerrainElevation(gx, gy);

    const castleGroup = new THREE.Group();
    castleGroup.position.set(gx, elev, gy);

    // Main Keep Tower
    const keepGeo = new THREE.BoxGeometry(28, 22, 28);
    const keep = new THREE.Mesh(keepGeo, darkStoneMat);
    keep.position.y = 11;
    keep.castShadow = true;
    castleGroup.add(keep);

    // Battlements (Crenellations)
    const crenelGeo = new THREE.BoxGeometry(4, 3, 2);
    for (let i = 0; i < 8; i++) {
      const c = new THREE.Mesh(crenelGeo, stoneMat);
      c.position.set(-14 + i * 4, 23.5, 14);
      castleGroup.add(c);
      const c2 = new THREE.Mesh(crenelGeo, stoneMat);
      c2.position.set(-14 + i * 4, 23.5, -14);
      castleGroup.add(c2);
    }

    landmarksGroup.add(castleGroup);
  }

  // 4. Cathedral Twin Bell Towers ("La Manquita" unfinished tower)
  const cathedral = landmarksList.find(l => l.id === 'cathedral');
  if (cathedral) {
    const [cx, cy] = projectToLocal(cathedral.lon, cathedral.lat);
    const elev = getTerrainElevation(cx, cy);

    const cathGroup = new THREE.Group();
    cathGroup.position.set(cx, elev, cy);

    // Tower 1 (Completed North Tower ~85m)
    const tower1Geo = new THREE.BoxGeometry(10, 75, 10);
    const tower1 = new THREE.Mesh(tower1Geo, stoneMat);
    tower1.position.set(-14, 37.5, 0);
    tower1.castShadow = true;
    cathGroup.add(tower1);

    // Tower 2 (Unfinished South Tower "La Manquita" ~45m)
    const tower2Geo = new THREE.BoxGeometry(10, 40, 10);
    const tower2 = new THREE.Mesh(tower2Geo, stoneMat);
    tower2.position.set(14, 20, 0);
    tower2.castShadow = true;
    cathGroup.add(tower2);

    // Central Nave & Transept
    const naveGeo = new THREE.BoxGeometry(36, 32, 22);
    const nave = new THREE.Mesh(naveGeo, stoneMat);
    nave.position.set(0, 16, 0);
    nave.castShadow = true;
    cathGroup.add(nave);

    landmarksGroup.add(cathGroup);
  }

  // 5. Roman Theatre Stone Arches & Columns
  const theatre = landmarksList.find(l => l.id === 'roman_theatre');
  if (theatre) {
    const [tx, ty] = projectToLocal(theatre.lon, theatre.lat);
    const elev = getTerrainElevation(tx, ty);

    const theatreGroup = new THREE.Group();
    theatreGroup.position.set(tx, elev, ty);

    // Semi-circular cavea seating
    const seatingGeo = new THREE.CylinderGeometry(35, 42, 12, 16, 1, false, 0, Math.PI);
    const seating = new THREE.Mesh(seatingGeo, darkStoneMat);
    seating.position.y = 6;
    seating.rotation.y = Math.PI;
    theatreGroup.add(seating);

    // Stage columns (Scaenae Frons)
    const colGeo = new THREE.CylinderGeometry(1.2, 1.4, 14, 8);
    for (let i = 0; i < 5; i++) {
      const col = new THREE.Mesh(colGeo, stoneMat);
      col.position.set(-12 + i * 6, 7, -15);
      theatreGroup.add(col);
    }

    landmarksGroup.add(theatreGroup);
  }

  scene.add(landmarksGroup);
  return landmarksGroup;
}
