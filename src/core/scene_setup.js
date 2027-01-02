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
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { loadVehicles, pickCarModel, VEHICLE_DEFS } from './vehicles.js';
import {
  projectToLocal,
  projectRing,
  calculateRingArea,
  calculateRingPerimeter,
  isClockwise,
  getTerrainElevation,
  createTerrainNormalTexture,
  createFacadeTextureSet,
  createRoofTexture,
  heightCanvasToNormalTexture,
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

const PROP_TILE = 800; // same grid as the building tiles: splitting city-wide
                       // InstancedMeshes per tile gives each one a real bounding
                       // sphere, so frustum culling skips off-screen districts
function bucketByTile(items, tileSize = PROP_TILE) {
  const map = new Map();
  for (const it of items) {
    const k = `${Math.floor(it.x / tileSize)},${Math.floor(it.z / tileSize)}`;
    let arr = map.get(k);
    if (!arr) { arr = []; map.set(k, arr); }
    arr.push(it);
  }
  return map;
}

/**
 * Creates the primary WebGL renderer, scene, and camera
 */
export function createCoreScene(container) {
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const renderer = new THREE.WebGLRenderer({
    antialias: false, // AA is handled by the composer (MSAA on the render target)
    powerPreference: 'high-performance'
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false; // shadow map re-rendered only on demand
  renderer.shadowMap.needsUpdate = true; // draw it once for the first frame
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 0.8;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xbcd6e4, 0.00009);

  const camera = new THREE.PerspectiveCamera(55, width / height, 0.5, 30000);
  camera.position.set(400, 550, -800);
  // Layer 1 = detail the mirror/shadow cameras don't need (pedestrians):
  // the Water reflection's internal camera only sees layer 0.
  camera.layers.enable(1);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.maxPolarAngle = Math.PI * 0.49; // don't go below ground
  controls.minDistance = 25;
  controls.maxDistance = 9000;
  controls.target.set(0, 40, -100);

  // --- Physical sky, sun & IBL rig (time-of-day aware) ---
  const sunDirection = new THREE.Vector3();

  const sky = new Sky();
  sky.scale.setScalar(45000);
  const skyUniforms = sky.material.uniforms;
  skyUniforms.mieDirectionalG.value = 0.8;
  skyUniforms.cloudDensity.value = 0.3;
  // Scale the HDR sky radiance via a uniform so presets can tune it instead
  // of clipping to white near the horizon. uCityGlow adds a warm light
  // pollution band above the horizon at night/dusk.
  sky.material.fragmentShader = sky.material.fragmentShader
    .replace('void main() {', 'uniform float uSkyScale;\nuniform float uCityGlow;\nvoid main() {')
    .replace(
      'gl_FragColor = vec4( texColor, 1.0 );',
      'gl_FragColor = vec4( texColor * uSkyScale + uCityGlow * vec3(1.0, 0.52, 0.22) * 0.045 * smoothstep(0.3, 0.0, max(direction.y, 0.0)), 1.0 );'
    );
  skyUniforms.uSkyScale = { value: 0.22 };
  skyUniforms.uCityGlow = { value: 0 };
  sky.material.needsUpdate = true;
  scene.add(sky);

  // Environment sky used to generate the PMREM image-based lighting
  // (no sun disc to avoid blown-out specular)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const envSky = new Sky();
  envSky.scale.setScalar(45000);
  const eu = envSky.material.uniforms;
  eu.mieDirectionalG.value = 0.8;
  eu.cloudDensity.value = 0.3;
  eu.showSunDisc.value = 0;
  envScene.add(envSky);
  let envRT = null;

  // Sunlight
  const sunLight = new THREE.DirectionalLight(0xfff1dc, 2.0);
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

  function setSun(preset, rebuildEnv = true) {
    const elev = THREE.MathUtils.degToRad(preset.elevation);
    const az = THREE.MathUtils.degToRad(preset.azimuth);
    sunDirection.setFromSphericalCoords(1, Math.PI / 2 - elev, az);

    for (const u of [skyUniforms, eu]) {
      u.sunPosition.value.copy(sunDirection);
      if (preset.rayleigh !== undefined) u.rayleigh.value = preset.rayleigh;
      if (preset.mieCoefficient !== undefined) u.mieCoefficient.value = preset.mieCoefficient;
      if (preset.cloudCoverage !== undefined) u.cloudCoverage.value = preset.cloudCoverage;
    }
    skyUniforms.uSkyScale.value = preset.skyScale ?? 0.22;
    skyUniforms.uCityGlow.value = Math.min(1, (preset.emissiveIntensity ?? 0) * 0.6);

    // Rebuild the image-based lighting from the updated sky (skippable while
    // the day-cycle interpolates every frame; it rebuilds on a throttle)
    if (rebuildEnv) {
      if (envRT) envRT.dispose();
      envRT = pmrem.fromScene(envScene, 0.02, 1, 100000);
      scene.environment = envRT.texture;
    }
    scene.environmentIntensity = preset.envIntensity ?? 0.28;

    sunLight.color.set(preset.sunColor ?? 0xfff1dc);
    sunLight.intensity = preset.sunIntensity ?? 2.0;

    scene.fog.color.set(preset.fogColor ?? 0xbcd6e4);
    scene.fog.density = preset.fogDensity ?? 0.00009;

    renderer.toneMappingExposure = preset.exposure ?? 0.8;
  }

  setSun(SUN_PRESETS.afternoon);

  return { renderer, scene, camera, controls, sky, sunLight, sunDirection, setSun };
}

/**
 * Time-of-day lighting presets (Málaga, late spring / summer sun paths).
 */
export const SUN_PRESETS = {
  midday: {
    elevation: 58, azimuth: 345,
    sunColor: 0xfff6e8, sunIntensity: 2.9, exposure: 0.72,
    fogColor: 0xbdd7e6, fogDensity: 0.00008,
    rayleigh: 2.1, mieCoefficient: 0.0025, cloudCoverage: 0.2,
    envIntensity: 0.34, skyScale: 0.19, emissiveIntensity: 0, haze: 0.00022
  },
  afternoon: {
    elevation: 38, azimuth: 288,
    sunColor: 0xfff1dc, sunIntensity: 2.3, exposure: 0.82,
    fogColor: 0xbcd6e4, fogDensity: 0.00009,
    rayleigh: 2.8, mieCoefficient: 0.002, cloudCoverage: 0.22,
    envIntensity: 0.32, skyScale: 0.19, emissiveIntensity: 0, haze: 0.00032
  },
  sunset: {
    elevation: 8, azimuth: 278,
    sunColor: 0xffa25a, sunIntensity: 2.4, exposure: 1.18,
    fogColor: 0xe8c2a0, fogDensity: 0.00011,
    rayleigh: 3.4, mieCoefficient: 0.006, cloudCoverage: 0.36,
    envIntensity: 0.45, skyScale: 0.55, emissiveIntensity: 0.45, haze: 0.00095
  },
  night: {
    elevation: 14, azimuth: 300,
    sunColor: 0x9fb4ff, sunIntensity: 0.22, exposure: 1.15,
    fogColor: 0x0d1622, fogDensity: 0.00012,
    rayleigh: 0.6, mieCoefficient: 0.001, cloudCoverage: 0.22,
    envIntensity: 0.06, skyScale: 0.018, emissiveIntensity: 1.8, haze: 0.0006
  }
};

/**
 * Keeps the sun's shadow frustum centred on the camera's focus point and
 * shrinks the coverage radius when zoomed in, giving much crisper shadows.
 */
export function updateSunShadow(sunLight, sunDirection, focus, radius) {
  sunLight.target.position.copy(focus);
  sunLight.target.updateMatrixWorld();
  sunLight.position.copy(focus).addScaledVector(sunDirection, 2200);
  const cam = sunLight.shadow.camera;
  if (Math.abs(cam.right - radius) > 0.5) {
    cam.left = -radius;
    cam.right = radius;
    cam.top = radius;
    cam.bottom = -radius;
    cam.updateProjectionMatrix();
  }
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
      float d = texture2D(tDepth, vUv).x;
      if (d >= 0.9999) {
        gl_FragColor = vec4(1.0, 1.0, 1.0, d);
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
      // Pack AO in rgb, raw depth in alpha for the bilateral blur pass
      gl_FragColor = vec4(ao, ao, ao, d);
    }
  `
};

class SSAOPass extends ShaderPass {
  constructor(camera, width, height) {
    super(SSAOShader);
    this.camera = camera;
    this.needsSwap = false; // renders AO into its own target, not the composer chain
    // Half-resolution AO: 16 samples is pure fragment cost; the bilateral blur
    // pass smooths it back to full res with depth-aware weights
    this.aoTarget = new THREE.WebGLRenderTarget(Math.max(1, width >> 1), Math.max(1, height >> 1), {
      type: THREE.HalfFloatType,
      depthBuffer: false
    });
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

  setSize(width, height) {
    this.aoTarget.setSize(Math.max(1, width >> 1), Math.max(1, height >> 1));
  }

  render(renderer, writeBuffer, readBuffer) {
    this.uniforms.tDepth.value = readBuffer.depthTexture;
    this.uniforms.uInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse);
    this.uniforms.uProjectionMatrix.value.copy(this.camera.projectionMatrix);
    this.uniforms.uResolution.value.set(readBuffer.width, readBuffer.height);

    const prevTarget = renderer.getRenderTarget();
    this._fsQuad.material = this.material;
    renderer.setRenderTarget(this.aoTarget);
    renderer.clear();
    this._fsQuad.render(renderer);
    renderer.setRenderTarget(prevTarget);
  }
}

/**
 * Bilateral blur + composite for SSAO: 5x5 depth-aware blur of the AO packed
 * in the SSAO target (alpha holds raw depth), multiplied over the scene color.
 */
const SSAOBlurShader = {
  uniforms: {
    tDiffuse: { value: null },
    tAO: { value: null },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uNear: { value: 0.5 },
    uFar: { value: 30000 }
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
    uniform sampler2D tAO;
    uniform vec2 uResolution;
    uniform float uNear;
    uniform float uFar;
    varying vec2 vUv;

    float linearDepth(float d) {
      float z = d * 2.0 - 1.0;
      return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
    }

    void main() {
      vec4 center = texture2D(tAO, vUv);
      float centerD = linearDepth(center.a);
      vec2 px = 1.0 / uResolution;

      float aoSum = 0.0;
      float wSum = 0.0;
      for (int i = -2; i <= 2; i++) {
        for (int j = -2; j <= 2; j++) {
          vec4 s = texture2D(tAO, vUv + vec2(float(i), float(j)) * px);
          float sd = linearDepth(s.a);
          float depthW = exp(-abs(sd - centerD) / 1.5);
          float spatialW = exp(-float(i * i + j * j) / 4.5);
          float w = depthW * spatialW;
          aoSum += s.r * w;
          wSum += w;
        }
      }
      float ao = aoSum / max(wSum, 1e-4);

      vec4 color = texture2D(tDiffuse, vUv);
      gl_FragColor = vec4(color.rgb * ao, 1.0);
    }
  `
};

class SSAOBlurPass extends ShaderPass {
  constructor(ssaoPass, camera, width, height) {
    super(SSAOBlurShader);
    this.ssaoPass = ssaoPass;
    this.camera = camera;
    this.uniforms.uResolution.value.set(width, height);
  }

  render(renderer, writeBuffer, readBuffer, deltaTime, maskActive) {
    this.uniforms.tAO.value = this.ssaoPass.aoTarget.texture;
    this.uniforms.uResolution.value.set(this.ssaoPass.aoTarget.width, this.ssaoPass.aoTarget.height);
    this.uniforms.uNear.value = this.camera.near;
    this.uniforms.uFar.value = this.camera.far;
    super.render(renderer, writeBuffer, readBuffer, deltaTime, maskActive);
  }
}

/**
 * Screen-space god rays (radial bright-pixel blur toward the sun) plus a
 * procedural lens flare (core glow, anamorphic streak, halo, ghosts).
 */
const SunRaysFlareShader = {
  uniforms: {
    tDiffuse: { value: null },
    uSunUv: { value: new THREE.Vector2(0.5, 0.5) },
    uSunVisible: { value: 0 },
    uAspect: { value: 1 },
    uRaysIntensity: { value: 0.55 },
    uFlareIntensity: { value: 0.85 },
    uThreshold: { value: 0.85 }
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
    uniform vec2 uSunUv;
    uniform float uSunVisible;
    uniform float uAspect;
    uniform float uRaysIntensity;
    uniform float uFlareIntensity;
    uniform float uThreshold;
    varying vec2 vUv;

    float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      if (uSunVisible <= 0.001) {
        gl_FragColor = color;
        return;
      }

      // --- God rays: march from the pixel toward the sun ---
      const int STEPS = 24;
      vec2 dir = (uSunUv - vUv) * 0.55;
      vec2 coord = vUv;
      float illum = 0.0;
      float weight = 1.0;
      for (int i = 0; i < STEPS; i++) {
        coord += dir / float(STEPS);
        vec2 c = clamp(coord, 0.0, 1.0);
        float l = luma(texture2D(tDiffuse, c).rgb);
        illum += max(0.0, min(l, 8.0) - uThreshold) * weight;
        weight *= 0.94;
      }
      illum /= float(STEPS);
      vec3 rays = vec3(1.0, 0.82, 0.58) * illum * uRaysIntensity;

      // --- Procedural lens flare ---
      // Occlusion test: is the sun pixel actually bright (not behind a building)?
      float sunLum = luma(texture2D(tDiffuse, clamp(uSunUv, 0.0, 1.0)).rgb);
      float occ = smoothstep(0.35, 0.9, sunLum);

      vec2 d = vUv - uSunUv;
      d.x *= uAspect;
      float r = length(d);

      float glow = exp(-r * 8.0) * 0.5 + exp(-r * 26.0) * 1.0;
      float streak = exp(-abs(d.y) * 110.0) * exp(-abs(d.x) * 2.2) * 0.5;
      float ring = smoothstep(0.018, 0.0, abs(r - 0.24)) * 0.12;

      // Ghosts along the sun -> screen-center axis
      vec2 axis = vec2(0.5) - uSunUv;
      vec3 ghosts = vec3(0.0);
      for (int i = 0; i < 4; i++) {
        float t = 1.25 + float(i) * 0.55;
        vec2 gp = uSunUv + axis * t;
        vec2 gd = vUv - gp;
        gd.x *= uAspect;
        float gr = length(gd);
        float gsize = 0.055 + float(i) * 0.025;
        float g = smoothstep(gsize, 0.0, gr) * (0.16 - float(i) * 0.025);
        vec3 tint = mix(vec3(1.0, 0.6, 0.35), vec3(0.45, 0.7, 1.0), float(i) / 4.0);
        ghosts += tint * g;
      }

      vec3 flare = vec3(1.0, 0.85, 0.62) * (glow + streak + ring) + ghosts;
      color.rgb += (rays + flare * uFlareIntensity * occ) * uSunVisible;
      gl_FragColor = color;
    }
  `
};

class SunRaysFlarePass extends ShaderPass {
  constructor() {
    super(SunRaysFlareShader);
  }
}

/**
 * Cinematic pass: depth-of-field (circle-of-confusion blur using the scene
 * depth packed in the SSAO target), warm color grade, vignette and film grain.
 * Disabled unless cinematic/photo mode is active.
 */
const CinematicShader = {
  uniforms: {
    tDiffuse: { value: null },
    tDepth: { value: null },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uNear: { value: 0.5 },
    uFar: { value: 30000 },
    uFocus: { value: 500 },
    uDofStrength: { value: 1.0 },
    uVignette: { value: 0.4 },
    uGrain: { value: 0.018 },
    uWarmth: { value: 0.12 },
    uTime: { value: 0 }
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
    uniform vec2 uResolution;
    uniform float uNear;
    uniform float uFar;
    uniform float uFocus;
    uniform float uDofStrength;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uWarmth;
    uniform float uTime;
    varying vec2 vUv;

    float linearDepth(float d) {
      float z = d * 2.0 - 1.0;
      return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
    }

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      vec3 rgb = color.rgb;

      // --- Depth of field ---
      float raw = texture2D(tDepth, vUv).a;
      if (raw < 0.9999) {
        float lin = linearDepth(raw);
        // relative depth gap with a free in-focus zone; far field blurs gently
        float rel = abs(lin - uFocus) / max(lin, uFocus);
        float coc = clamp((rel - 0.18) * uDofStrength, 0.0, 1.0);
        float radius = coc * 6.0 * (uResolution.y / 800.0);
        if (radius > 0.6) {
          vec3 sum = rgb;
          float wsum = 1.0;
          for (int i = 0; i < 16; i++) {
            float fi = float(i);
            float ang = fi * 2.39996323;
            float rad = sqrt((fi + 0.5) / 16.0) * radius;
            vec2 off = vec2(cos(ang), sin(ang)) * rad / uResolution;
            sum += texture2D(tDiffuse, clamp(vUv + off, 0.0, 1.0)).rgb;
            wsum += 1.0;
          }
          rgb = sum / wsum;
        }
      }

      // --- Warm cinematic grade ---
      rgb *= vec3(1.0 + uWarmth * 0.5, 1.0 + uWarmth * 0.12, 1.0 - uWarmth * 0.55);

      // --- Vignette ---
      vec2 q = vUv - 0.5;
      float aspect = uResolution.x / uResolution.y;
      q.x *= aspect;
      float vig = smoothstep(0.95, 0.28, length(q));
      rgb *= mix(1.0, vig, uVignette);

      // --- Film grain ---
      float n = hash(vUv * uResolution + fract(uTime) * 97.0);
      rgb += (n - 0.5) * uGrain;

      gl_FragColor = vec4(rgb, color.a);
    }
  `
};

class CinematicPass extends ShaderPass {
  constructor(ssaoPass, camera, width, height) {
    super(CinematicShader);
    this.ssaoPass = ssaoPass;
    this.camera = camera;
    this.uniforms.uResolution.value.set(width, height);
    this.needsSwap = true;
  }

  render(renderer, writeBuffer, readBuffer, deltaTime, maskActive) {
    // Depth packed in the SSAO target's alpha (composer depth is clobbered)
    this.uniforms.tDepth.value = this.ssaoPass.aoTarget.texture;
    this.uniforms.uResolution.value.set(readBuffer.width, readBuffer.height);
    this.uniforms.uNear.value = this.camera.near;
    this.uniforms.uFar.value = this.camera.far;
    super.render(renderer, writeBuffer, readBuffer, deltaTime, maskActive);
  }
}

/**
 * Screen-space reflections for wet streets at night: reflects the scene on
 * horizontal surfaces (roads, plazas, flat roofs) with a Fresnel-weighted mix.
 */
const SSRShader = {
  uniforms: {
    tDiffuse: { value: null },
    tDepth: { value: null },
    uInverseProjectionMatrix: { value: new THREE.Matrix4() },
    uProjectionMatrix: { value: new THREE.Matrix4() },
    uUpView: { value: new THREE.Vector3(0, 1, 0) },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uWet: { value: 0 }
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
    uniform vec3 uUpView;
    uniform vec2 uResolution;
    uniform float uWet;
    varying vec2 vUv;

    vec3 getViewPos(vec2 uv) {
      float d = texture2D(tDepth, uv).a;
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
      if (uWet <= 0.01) { gl_FragColor = color; return; }
      float d = texture2D(tDepth, vUv).a;
      if (d >= 0.9999) { gl_FragColor = color; return; }
      vec3 P = getViewPos(vUv);
      vec3 N = getViewNormal(vUv);
      float flatness = smoothstep(0.76, 0.95, dot(N, uUpView));
      if (flatness <= 0.01) { gl_FragColor = color; return; }

      vec3 V = normalize(P);
      vec3 R = reflect(V, N);
      float t = 0.35;
      vec3 hitColor = vec3(0.0);
      float hitMask = 0.0;
      for (int i = 0; i < 24; i++) {
        t += 0.3 + t * 0.13;
        vec3 pos = P + R * t;
        vec4 clip = uProjectionMatrix * vec4(pos, 1.0);
        if (clip.w <= 0.0) break;
        vec2 uv = clip.xy / clip.w * 0.5 + 0.5;
        if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) break;
        vec3 sp = getViewPos(uv);
        float diff = sp.z - pos.z;
        if (diff > 0.15 && diff < 4.0) {
          hitColor = texture2D(tDiffuse, uv).rgb;
          hitMask = 1.0 - float(i) / 24.0;
          break;
        }
      }
      float fres = pow(1.0 - clamp(dot(-V, N), 0.0, 1.0), 2.4);
      float strength = clamp(uWet * flatness * (0.18 + 0.82 * fres) * hitMask, 0.0, 0.88);
      color.rgb = mix(color.rgb, hitColor, strength);
      color.rgb *= 1.0 - 0.16 * uWet * flatness;
      gl_FragColor = color;
    }
  `
};

class SSRPass extends ShaderPass {
  constructor(ssaoPass, camera, width, height) {
    super(SSRShader);
    this.ssaoPass = ssaoPass;
    this.camera = camera;
    this.uniforms.uResolution.value.set(width, height);
  }

  render(renderer, writeBuffer, readBuffer, deltaTime, maskActive) {
    // Scene depth survives only in the SSAO target's alpha — the composer
    // depth attachments get overwritten by every fullscreen-quad pass
    this.uniforms.tDepth.value = this.ssaoPass.aoTarget.texture;
    this.uniforms.uInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse);
    this.uniforms.uProjectionMatrix.value.copy(this.camera.projectionMatrix);
    this.uniforms.uUpView.value.set(0, 1, 0).transformDirection(this.camera.matrixWorldInverse);
    this.uniforms.uResolution.value.set(this.ssaoPass.aoTarget.width, this.ssaoPass.aoTarget.height);
    super.render(renderer, writeBuffer, readBuffer, deltaTime, maskActive);
  }
}

/**
 * Raymarched exponential height fog (dawn / haze): denser near the ground,
 * thinning with altitude, composited with transmittance from scene depth.
 */
const HeightFogShader = {
  uniforms: {
    tDiffuse: { value: null },
    tDepth: { value: null },
    uInverseProjectionMatrix: { value: new THREE.Matrix4() },
    uCameraWorldMatrix: { value: new THREE.Matrix4() },
    uFogColor: { value: new THREE.Color(0xbcd6e4) },
    uFogDensity: { value: 0.0003 },
    uFogFalloff: { value: 0.012 },
    uFogBase: { value: 0.0 },
    uMaxDist: { value: 2600.0 }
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
    uniform mat4 uCameraWorldMatrix;
    uniform vec3 uFogColor;
    uniform float uFogDensity;
    uniform float uFogFalloff;
    uniform float uFogBase;
    uniform float uMaxDist;
    varying vec2 vUv;

    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      if (uFogDensity <= 0.000001) { gl_FragColor = color; return; }
      float d = texture2D(tDepth, vUv).a;
      vec4 clip = vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
      vec4 v = uInverseProjectionMatrix * clip;
      vec3 viewPos = v.xyz / v.w;
      vec3 worldPos = (uCameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
      vec3 camPos = (uCameraWorldMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      vec3 ray = worldPos - camPos;
      float dist = length(ray);
      float maxDist = (d >= 0.9999) ? uMaxDist * 0.55 : min(dist, uMaxDist);
      if (maxDist < 1.0) { gl_FragColor = color; return; }
      vec3 dir = ray / max(dist, 0.0001);

      const int STEPS = 14;
      float stepLen = maxDist / float(STEPS);
      float transmittance = 1.0;
      vec3 scatter = vec3(0.0);
      float t = 0.0;
      for (int i = 0; i < STEPS; i++) {
        vec3 p = camPos + dir * (t + stepLen * 0.5);
        float h = max(p.y - uFogBase, 0.0);
        float dens = uFogDensity * exp(-h * uFogFalloff);
        float a = 1.0 - exp(-dens * stepLen);
        scatter += transmittance * a * uFogColor;
        transmittance *= 1.0 - a;
        t += stepLen;
      }
      color.rgb = color.rgb * transmittance + scatter;
      gl_FragColor = color;
    }
  `
};

class HeightFogPass extends ShaderPass {
  constructor(ssaoPass, camera, width, height) {
    super(HeightFogShader);
    this.ssaoPass = ssaoPass;
    this.camera = camera;
  }

  render(renderer, writeBuffer, readBuffer, deltaTime, maskActive) {
    // Depth packed in the SSAO target's alpha (composer depth is clobbered)
    this.uniforms.tDepth.value = this.ssaoPass.aoTarget.texture;
    this.uniforms.uInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse);
    this.uniforms.uCameraWorldMatrix.value.copy(this.camera.matrixWorld);
    super.render(renderer, writeBuffer, readBuffer, deltaTime, maskActive);
  }
}

/**
 * Filmic grade applied to every frame (in linear HDR, before tone mapping):
 * gentle S-curve contrast, richer saturation, warm highlights / cool shadows,
 * and a soft vignette — the "photographic" finish.
 */
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uAspect: { value: 1 },
    uContrast: { value: 1.07 },
    uSaturation: { value: 1.14 },
    uVignette: { value: 0.22 }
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
    uniform float uAspect;
    uniform float uContrast;
    uniform float uSaturation;
    uniform float uVignette;
    varying vec2 vUv;

    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      vec3 c = max(color.rgb, vec3(0.0));
      float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
      // S-curve contrast around mid-grey (soft, HDR-safe)
      vec3 curved = c / (c + vec3(0.42));
      c = mix(c, curved * (0.42 + 0.5), clamp((uContrast - 1.0) * 2.2, 0.0, 0.35));
      // Saturation
      c = mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, uSaturation);
      // Split tone: warm highlights, cool shadows
      float l2 = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c += vec3(0.018, 0.007, -0.012) * smoothstep(0.55, 1.6, l2);
      c += vec3(-0.008, 0.002, 0.016) * (1.0 - smoothstep(0.02, 0.45, l2));
      // Soft vignette
      vec2 q = vUv - 0.5;
      q.x *= uAspect;
      float vig = 1.0 - uVignette * smoothstep(0.38, 0.95, length(q));
      c *= vig;
      gl_FragColor = vec4(max(c, vec3(0.0)), color.a);
    }
  `
};

class GradePass extends ShaderPass {
  constructor(camera, width, height) {
    super(GradeShader);
    this.camera = camera;
    this.uniforms.uAspect.value = width / Math.max(1, height);
  }

  render(renderer, writeBuffer, readBuffer, deltaTime, maskActive) {
    this.uniforms.uAspect.value = readBuffer.width / Math.max(1, readBuffer.height);
    super.render(renderer, writeBuffer, readBuffer, deltaTime, maskActive);
  }
}

/**
 * Post-processing pipeline: linear render -> SSAO + bilateral blur -> wet SSR
 * -> height fog -> bloom -> god rays + lens flare -> filmic grade
 * -> (cinematic DOF/grade) -> tone mapping + sRGB -> SMAA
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
  const ssaoBlurPass = new SSAOBlurPass(ssaoPass, camera, w, h);
  composer.addPass(ssaoBlurPass);
  const ssrPass = new SSRPass(ssaoPass, camera, w, h);
  composer.addPass(ssrPass);
  const heightFogPass = new HeightFogPass(ssaoPass, camera, w, h);
  composer.addPass(heightFogPass);
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.16, 0.5, 0.92);
  composer.addPass(bloomPass);
  const sunRaysPass = new SunRaysFlarePass();
  composer.addPass(sunRaysPass);
  const gradePass = new GradePass(camera, w, h);
  composer.addPass(gradePass);
  const cinematicPass = new CinematicPass(ssaoPass, camera, w, h);
  cinematicPass.enabled = false;
  composer.addPass(cinematicPass);
  composer.addPass(new OutputPass());
  const smaaPass = new SMAAPass();
  smaaPass.setSize(w, h);
  composer.addPass(smaaPass);

  // Adaptive post-processing resolution: the whole post chain renders at
  // postRatio x CSS size; main.js steps it down under load and back up when
  // there is headroom (covers AO/SSR/fog/bloom/SMAA in one knob)
  let postRatio = pr;
  function applyPostSize() {
    const css = renderer.getSize(new THREE.Vector2());
    const pw = Math.max(1, Math.floor(css.x * postRatio));
    const ph = Math.max(1, Math.floor(css.y * postRatio));
    composer.setPixelRatio(postRatio);
    composer.setSize(css.x, css.y);
    ssaoPass.setSize(pw, ph);
    smaaPass.setSize(pw, ph);
    for (const target of [composer.renderTarget1, composer.renderTarget2]) {
      if (target.depthTexture) {
        target.depthTexture.image.width = pw;
        target.depthTexture.image.height = ph;
        target.depthTexture.needsUpdate = true;
      }
    }
  }
  function resize(width, height) { applyPostSize(); }
  function setPostRatio(r) {
    if (r === postRatio) return;
    postRatio = r;
    applyPostSize();
  }

  return { composer, bloomPass, ssaoPass, ssaoBlurPass, ssrPass, heightFogPass, sunRaysPass, gradePass, cinematicPass, smaaPass, resize, setPostRatio };
}

/**
 * Build a terrain grid mesh over a local XZ rectangle with real elevation.
 * When withUV is true the UVs map 1:1 to the orthophoto bounds; otherwise
 * vertex colors encode land cover by elevation.
 */
function createTerrainGeometry({ xMin, xMax, zMin, zMax, segX, segZ, elevOffset = 0, withUV = false, hole = null, yOverride = null }) {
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
      const y = elev + elevOffset;
      positions[p++] = yOverride ? yOverride(x, z, y) : y;
      positions[p++] = z;

      if (withUV) {
        uvs[u++] = (x - xMin) / (xMax - xMin);
        uvs[u++] = 1 - (z - zMin) / (zMax - zMin); // v=1 at north edge (z=-north)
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
  const cellW = (xMax - xMin) / segX, cellH = (zMax - zMin) / segZ;
  for (let j = 0; j < segZ; j++) {
    for (let i = 0; i < segX; i++) {
      // skip quads overlapping the hole rect (used to keep the coarse outer
      // shell out of the ortho-covered city core, where its ~90 m chords
      // bridge above the fine mesh and swallow roads/props)
      if (hole) {
        const qx0 = xMin + i * cellW, qx1 = qx0 + cellW;
        const qz0 = zMin + j * cellH, qz1 = qz0 + cellH;
        if (qx0 < hole.xMax && qx1 > hole.xMin && qz0 < hole.zMax && qz1 > hole.zMin) continue;
      }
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
 * Soft ground ambient-occlusion texture: building footprints rasterized on
 * white and blurred, used as an aoMap on the ortho terrain to ground the
 * buildings (dark halo around each footprint, strongest at the walls).
 */
function createGroundAO(orthoMeta, buildingsData, size = 2048) {
  const { xMin, xMax, zMin, zMax } = orthoMeta.local;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);

  const sx = size / (xMax - xMin);
  const sz = size / (zMax - zMin);
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  for (const b of buildingsData.buildings || []) {
    const ring = b.ring;
    if (!ring || ring.length < 4) continue;
    const pts = projectRing(ring);
    ctx.moveTo((pts[0].x - xMin) * sx, (pts[0].y - zMin) * sz);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo((pts[i].x - xMin) * sx, (pts[i].y - zMin) * sz);
    }
    ctx.closePath();
  }
  ctx.fill();

  // Blur to turn hard footprints into soft contact occlusion
  const blurred = document.createElement('canvas');
  blurred.width = size;
  blurred.height = size;
  const bctx = blurred.getContext('2d');
  bctx.fillStyle = '#ffffff';
  bctx.fillRect(0, 0, size, size);
  if (typeof bctx.filter === 'string') {
    bctx.filter = 'blur(4px)';
    bctx.drawImage(canvas, 0, 0);
    bctx.filter = 'none';
  } else {
    bctx.drawImage(canvas, 0, 0);
  }

  const tex = new THREE.CanvasTexture(blurred);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Terrain: coarse vertex-colored outer mesh over the full elevation grid,
 * plus the inner PNOA orthophoto-draped mesh over the city core.
 */
export function buildTerrain(scene, orthoMeta = null, orthoTexture = null, buildingsData = null) {
  const group = new THREE.Group();
  group.name = 'malaga_terrain';

  const outerGeo = createTerrainGeometry({
    xMin: -5000, xMax: 5000, zMin: -5000, zMax: 5000,
    segX: 110, segZ: 110, elevOffset: -0.25, withUV: false,
    // The coarse ~90 m chords of the outer shell bridge above the fine inner
    // mesh on sloped ground (up to ~20 m at the Gibralfaro / northern hill
    // foot), showing as bare brown terrain swallowing roads and vehicles —
    // keep it strictly outside the ortho-covered city core.
    hole: orthoMeta ? orthoMeta.local : null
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

    // Hillshade normal map derived from the LiDAR elevation grid
    const terrainNormal = createTerrainNormalTexture(xMin, xMax, zMin, zMax, 1024);
    innerMat.normalMap = terrainNormal;
    innerMat.normalScale = new THREE.Vector2(1.1, 1.1);

    // Contact AO baked from building footprints
    if (buildingsData) {
      innerMat.aoMap = createGroundAO(orthoMeta, buildingsData, 2048);
      innerMat.aoMapIntensity = 0.85;
    }

    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    innerMesh.receiveShadow = true;
    innerMesh.name = 'malaga_ortho_ground';
    group.add(innerMesh);

    // Underlay floor: the outer hole leaves a jagged gap ring around the
    // ortho rect; this fine grid backstops it. Inside the rect it tracks the
    // inner surface at -2 m (identical resolution, so it can never bulge
    // through); outside it rides near the outer shell level, under the hole
    // edge, so no see-through seam can appear around the city.
    const iCols = 160 + 1, iRows = 150 + 1;
    const iPos = innerGeo.attributes.position;
    const innerSurf = (qx, qz) => {
      const gx = (qx - xMin) / (xMax - xMin) * 160;
      const gz = (qz - zMin) / (zMax - zMin) * 150;
      const i0 = Math.min(159, Math.max(0, Math.floor(gx)));
      const j0 = Math.min(149, Math.max(0, Math.floor(gz)));
      const fx = gx - i0, fz = gz - j0, a = j0 * iCols + i0;
      const y0 = iPos.getY(a) * (1 - fx) + iPos.getY(a + 1) * fx;
      const y1 = iPos.getY(a + iCols) * (1 - fx) + iPos.getY(a + iCols + 1) * fx;
      return y0 * (1 - fz) + y1 * fz;
    };
    const UM = 170; // > the ~91 m jagged edge of the outer hole
    const underGeo = createTerrainGeometry({
      xMin: xMin - UM, xMax: xMax + UM, zMin: zMin - UM, zMax: zMax + UM,
      segX: Math.ceil((xMax - xMin + 2 * UM) / 25),
      segZ: Math.ceil((zMax - zMin + 2 * UM) / 25),
      elevOffset: -0.3, withUV: false,
      yOverride: (x, z, y) => {
        if (x < xMin - 30 || x > xMax + 30 || z < zMin - 30 || z > zMax + 30) return y;
        const cx = Math.min(xMax, Math.max(xMin, x));
        const cz = Math.min(zMax, Math.max(zMin, z));
        return Math.min(y, innerSurf(cx, cz) - 2.0);
      }
    });
    const underMesh = new THREE.Mesh(underGeo, outerMat);
    underMesh.receiveShadow = true;
    underMesh.name = 'malaga_terrain_underlay';
    group.add(underMesh);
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

  // Tileable value-noise fbm — irregular chop instead of a regular sine quilt
  const lat = (ix, iy) => {
    const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453;
    return n - Math.floor(n);
  };
  const sm = (t) => t * t * (3 - 2 * t);
  const vnoise = (x, y, period) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const u = sm(xf), v = sm(yf);
    const a = lat(((xi % period) + period) % period, ((yi % period) + period) % period);
    const b = lat((xi + 1) % period, ((yi % period) + period) % period);
    const c = lat(((xi % period) + period) % period, (yi + 1) % period);
    const d = lat((xi + 1) % period, (yi + 1) % period);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  const height = (x, y) => {
    const u = x / size * 8, v = y / size * 8; // 8 lattice periods — tiles exactly
    let h = 0, amp = 0.55, f = 1;
    for (let o = 0; o < 4; o++) { h += vnoise(u * f, v * f, 8 * f) * amp; amp *= 0.55; f *= 2; }
    return h;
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
    waterColor: 0x0f5a74,
    distortionScale: 3.0,
    fog: true
  });
  if (water.material.uniforms && water.material.uniforms.size) {
    water.material.uniforms.size.value = 8; // ~2.5 km of wave detail per tile → fine chop
  }
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, 0.2, 10000); // spans z 0..20000 (south to horizon; z=-north)
  water.name = 'malaga_sea';
  // The mirror pass re-renders the whole scene into the reflection target
  // every frame the (huge) sea plane grazes the frustum. Wave distortion
  // blurs the result anyway, so updating it every other frame is invisible
  // and halves the cost.
  const mirrorRender = water.onBeforeRender.bind(water);
  let mirrorTick = false;
  water.onBeforeRender = (renderer, scn, cam, geometry, material, group) => {
    mirrorTick = !mirrorTick;
    if (mirrorTick) mirrorRender(renderer, scn, cam, geometry, material, group);
  };
  scene.add(water);

  return water;
}

/**
 * High-performance batched building generator:
 * Merges thousands of building footprints into clean BufferGeometry with UV-mapped
 * procedural stucco facades and terracotta tiled gabled roofs.
 */
export function buildCityBuildings(buildingsData, landmarksList = [], focus = null) {
  const FACADE_VARIANT_COUNT = 6;
  const facadeSets = [];
  for (let i = 0; i < FACADE_VARIANT_COUNT; i++) facadeSets.push(createFacadeTextureSet(i));
  const roofTex = createRoofTexture();

  const TILE_SIZE = 800; // meters per spatial chunk (enables frustum culling)
  const wallTiles = new Map();
  const roofTiles = new Map();
  const flatTiles = new Map();
  const clutterTiles = new Map();
  const lodTiles = new Map();
  const tileCenters = new Map();
  const landmarkBuildings = [];

  // Street-level details (balconies, awnings, shop signs) collected as
  // instanced unit boxes for the city core.
  const streetDetailInstances = [];
  const DETAIL_COLORS = {
    slab: new THREE.Color().setRGB(0.88, 0.86, 0.82, THREE.SRGBColorSpace),
    rail: new THREE.Color().setRGB(0.14, 0.14, 0.15, THREE.SRGBColorSpace),
    awnings: [
      new THREE.Color().setRGB(0.72, 0.16, 0.12, THREE.SRGBColorSpace),
      new THREE.Color().setRGB(0.9, 0.86, 0.74, THREE.SRGBColorSpace),
      new THREE.Color().setRGB(0.16, 0.4, 0.26, THREE.SRGBColorSpace),
      new THREE.Color().setRGB(0.16, 0.3, 0.55, THREE.SRGBColorSpace),
      new THREE.Color().setRGB(0.82, 0.62, 0.24, THREE.SRGBColorSpace)
    ],
    signs: [
      new THREE.Color().setRGB(0.95, 0.85, 0.35, THREE.SRGBColorSpace),
      new THREE.Color().setRGB(0.93, 0.92, 0.88, THREE.SRGBColorSpace),
      new THREE.Color().setRGB(0.82, 0.25, 0.2, THREE.SRGBColorSpace),
      new THREE.Color().setRGB(0.25, 0.65, 0.7, THREE.SRGBColorSpace)
    ]
  };

  function collectStreetDetail(b, points2D, groundElev, height, variant, inHistoricCore, centroid) {
    if (variant === 3 || variant === 4 || variant === 5 || height > 45 || height < 8) return;
    if (Math.abs(centroid.x) > 1300 || centroid.y < -950 || centroid.y > 950) return;
    const n = points2D.length - 1;
    if (n < 3) return;

    // Polygon winding -> outward normal
    let area2 = 0;
    for (let i = 0; i < n; i++) {
      const a = points2D[i], c = points2D[(i + 1) % n];
      area2 += a.x * c.y - c.x * a.y;
    }
    const ccw = area2 > 0;

    let eligible = 0;
    for (let i = 0; i < n && eligible < 3; i++) {
      const a = points2D[i], c = points2D[(i + 1) % n];
      const dx = c.x - a.x, dz = c.y - a.y;
      const len = Math.hypot(dx, dz);
      if (len < 3.5) continue;
      eligible++;
      const ex = dx / len, ez = dz / len;
      const nx = ccw ? ez : -ez;
      const nz = ccw ? -ex : ex;
      const mx = (a.x + c.x) * 0.5, mz = (a.y + c.y) * 0.5;
      const yaw = Math.atan2(-ez, ex);
      const r = (k) => hash01(b.id * 3.17 + i * 11.3 + k);

      // Balcony on floor 1
      if (r(1) < 0.55) {
        const w = Math.min(len * 0.5, 3.0);
        const by = groundElev + 3.9;
        const c0 = mx + nx * 0.5, cz0 = mz + nz * 0.5;
        // slab
        streetDetailInstances.push({ x: c0, y: by, z: cz0, sx: w, sy: 0.14, sz: 1.0, yaw, tilt: 0, color: DETAIL_COLORS.slab });
        // front rail
        streetDetailInstances.push({
          x: mx + nx * 0.96, y: by + 0.52, z: mz + nz * 0.96,
          sx: w, sy: 0.86, sz: 0.06, yaw, tilt: 0, color: DETAIL_COLORS.rail
        });
        // side rails
        for (const s of [-1, 1]) {
          streetDetailInstances.push({
            x: c0 + ex * s * (w / 2 - 0.03), y: by + 0.52, z: cz0 + ez * s * (w / 2 - 0.03),
            sx: 0.06, sy: 0.86, sz: 1.0, yaw, tilt: 0, color: DETAIL_COLORS.rail
          });
        }
      }

      // Awning over the ground-floor shopfront
      if (r(2) < 0.6) {
        const w = Math.min(len * 0.55, 3.4);
        const aw = DETAIL_COLORS.awnings[Math.floor(r(3) * DETAIL_COLORS.awnings.length)];
        streetDetailInstances.push({
          x: mx + nx * 0.78, y: groundElev + 3.15, z: mz + nz * 0.78,
          sx: w, sy: 0.06, sz: 1.55, yaw, tilt: -0.3, color: aw
        });
      }

      // Hanging shop sign
      if (r(4) < 0.4) {
        const sc = DETAIL_COLORS.signs[Math.floor(r(5) * DETAIL_COLORS.signs.length)];
        streetDetailInstances.push({
          x: mx + nx * 0.42, y: groundElev + 3.65, z: mz + nz * 0.42,
          sx: 0.08, sy: 0.5, sz: 0.75, yaw, tilt: 0, color: sc
        });
      }
    }
  }

  function getList(map, key) {
    let arr = map.get(key);
    if (!arr) { arr = []; map.set(key, arr); }
    return arr;
  }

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
  const SOLAR_COLOR = new THREE.Color().setRGB(0.10, 0.16, 0.34, THREE.SRGBColorSpace);
  const TANK_COLOR = new THREE.Color().setRGB(0.78, 0.76, 0.70, THREE.SRGBColorSpace);
  const DISH_COLOR = new THREE.Color().setRGB(0.82, 0.82, 0.80, THREE.SRGBColorSpace);
  const PLANT_COLOR = new THREE.Color().setRGB(0.24, 0.45, 0.19, THREE.SRGBColorSpace);
  const TRUNK_COLOR = new THREE.Color().setRGB(0.42, 0.32, 0.22, THREE.SRGBColorSpace);
  const PERGOLA_COLOR = new THREE.Color().setRGB(0.55, 0.42, 0.30, THREE.SRGBColorSpace);
  const POOL_RIM_COLOR = new THREE.Color().setRGB(0.90, 0.90, 0.88, THREE.SRGBColorSpace);
  const POOL_WATER_COLOR = new THREE.Color().setRGB(0.22, 0.58, 0.70, THREE.SRGBColorSpace);
  const SKYLIGHT_COLOR = new THREE.Color().setRGB(0.52, 0.64, 0.72, THREE.SRGBColorSpace);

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
  function addRoofClutter(b, cx, cz, roofTop, radius, area, tileKey) {
    const list = getList(clutterTiles, tileKey);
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
      pushColoredGeo(list, box, AC_COLOR);
    }
    if (area > 220 && rnd(11) < 0.55) {
      const core = new THREE.BoxGeometry(2.8, 2.2, 2.4);
      core.translate(cx + (rnd(12) - 0.5) * radius, roofTop + 1.1, cz + (rnd(13) - 0.5) * radius);
      pushColoredGeo(list, core, CORE_COLOR);
    }
    if (rnd(14) < 0.35) {
      const mast = new THREE.CylinderGeometry(0.05, 0.05, 3.2, 4);
      mast.translate(cx + (rnd(15) - 0.5) * radius, roofTop + 1.6, cz + (rnd(16) - 0.5) * radius);
      pushColoredGeo(list, mast, MAST_COLOR);
    }

    // --- Rooftop variety ---

    // TV antenna with cross bars
    if (rnd(17) < 0.3) {
      const px = cx + (rnd(18) - 0.5) * radius * 1.3;
      const pz = cz + (rnd(19) - 0.5) * radius * 1.3;
      const pole = new THREE.CylinderGeometry(0.035, 0.035, 2.6, 4);
      pole.translate(px, roofTop + 1.3, pz);
      pushColoredGeo(list, pole, MAST_COLOR);
      for (let k = 0; k < 3; k++) {
        const bar = new THREE.BoxGeometry(1.1 - k * 0.25, 0.04, 0.04);
        bar.translate(px, roofTop + 2.0 + k * 0.22, pz);
        pushColoredGeo(list, bar, MAST_COLOR);
      }
    }

    // Solar panels (tilted blue arrays)
    if (rnd(20) < 0.32 && radius > 2.2) {
      const panelCount = 1 + Math.floor(rnd(21) * 3);
      const yaw = rnd(22) * Math.PI;
      const bx = cx + (rnd(23) - 0.5) * radius * 1.2;
      const bz = cz + (rnd(24) - 0.5) * radius * 1.2;
      for (let i = 0; i < panelCount; i++) {
        const panel = new THREE.BoxGeometry(1.7, 0.06, 1.05);
        panel.rotateX(-0.42);
        panel.rotateY(yaw);
        panel.translate(
          bx + Math.cos(yaw) * (i - (panelCount - 1) / 2) * 1.9,
          roofTop + 0.45,
          bz - Math.sin(yaw) * (i - (panelCount - 1) / 2) * 1.9
        );
        pushColoredGeo(list, panel, SOLAR_COLOR);
      }
    }

    // Water tank on legs
    if (rnd(25) < 0.22) {
      const tank = new THREE.CylinderGeometry(0.75, 0.75, 1.5, 8);
      tank.translate(cx + (rnd(26) - 0.5) * radius * 1.4, roofTop + 1.25, cz + (rnd(27) - 0.5) * radius * 1.4);
      pushColoredGeo(list, tank, TANK_COLOR);
    }

    // Satellite dish (tilted shallow cylinder)
    if (rnd(28) < 0.34) {
      const dish = new THREE.CylinderGeometry(0.42, 0.32, 0.12, 10);
      dish.rotateX(0.9);
      dish.rotateY(rnd(29) * Math.PI * 2);
      dish.translate(cx + (rnd(30) - 0.5) * radius * 1.5, roofTop + 0.55, cz + (rnd(31) - 0.5) * radius * 1.5);
      pushColoredGeo(list, dish, DISH_COLOR);
    }

    // Terraced roof garden (planters + small trees) on larger roofs
    if (area > 160 && rnd(32) < 0.3) {
      const planters = 2 + Math.floor(rnd(33) * 2);
      for (let i = 0; i < planters; i++) {
        const px = cx + (rnd(34 + i) - 0.5) * radius * 1.3;
        const pz = cz + (rnd(38 + i) - 0.5) * radius * 1.3;
        const planter = new THREE.BoxGeometry(1.6, 0.45, 0.9);
        planter.translate(px, roofTop + 0.22, pz);
        pushColoredGeo(list, planter, PLANT_COLOR);
        if (i === 0) {
          const trunk = new THREE.CylinderGeometry(0.07, 0.09, 1.2, 4);
          trunk.translate(px, roofTop + 0.9, pz);
          pushColoredGeo(list, trunk, TRUNK_COLOR);
          const crown = new THREE.IcosahedronGeometry(0.85, 0);
          crown.translate(px, roofTop + 1.9, pz);
          pushColoredGeo(list, crown, PLANT_COLOR);
        }
      }
    }

    // Pergola (wooden slatted shade structure) on larger terraces
    if (area > 170 && rnd(40) < 0.16) {
      const px = cx + (rnd(41) - 0.5) * radius * 0.9;
      const pz = cz + (rnd(42) - 0.5) * radius * 0.9;
      const yaw = rnd(43) * Math.PI;
      const w = 3.2, d = 2.2;
      for (const [ox, oz] of [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]]) {
        const post = new THREE.BoxGeometry(0.12, 2.2, 0.12);
        post.translate(px + ox * Math.cos(yaw) - oz * Math.sin(yaw), roofTop + 1.1, pz + ox * Math.sin(yaw) + oz * Math.cos(yaw));
        pushColoredGeo(list, post, PERGOLA_COLOR);
      }
      for (let k = 0; k < 5; k++) {
        const slat = new THREE.BoxGeometry(w + 0.3, 0.07, 0.16);
        slat.rotateY(yaw);
        const off = (k - 2) * (d / 4);
        slat.translate(px - Math.sin(yaw) * off, roofTop + 2.25, pz + Math.cos(yaw) * off);
        pushColoredGeo(list, slat, PERGOLA_COLOR);
      }
    }

    // Small rooftop pool on big terraces (hotels / apartment blocks)
    if (area > 260 && rnd(44) < 0.1) {
      const px = cx + (rnd(45) - 0.5) * radius * 0.8;
      const pz = cz + (rnd(46) - 0.5) * radius * 0.8;
      const rim = new THREE.BoxGeometry(3.4, 0.22, 2.2);
      rim.translate(px, roofTop + 0.11, pz);
      pushColoredGeo(list, rim, POOL_RIM_COLOR);
      const water = new THREE.BoxGeometry(3.0, 0.06, 1.8);
      water.translate(px, roofTop + 0.24, pz);
      pushColoredGeo(list, water, POOL_WATER_COLOR);
    }

    // Skylight
    if (rnd(47) < 0.22) {
      const sk = new THREE.BoxGeometry(1.1, 0.5, 0.8);
      sk.translate(cx + (rnd(48) - 0.5) * radius * 1.4, roofTop + 0.25, cz + (rnd(49) - 0.5) * radius * 1.4);
      pushColoredGeo(list, sk, SKYLIGHT_COLOR);
    }
  }

  // LOD1 proxy: footprint bounding box extruded to the building height, with
  // wall tint on the sides and roof color on top (5 quads, 30 verts).
  function createLodBox(points2D, groundElev, height, wallTint, roofTint) {
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const p of points2D) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minZ) minZ = p.y;
      if (p.y > maxZ) maxZ = p.y;
    }
    const y0 = groundElev;
    const y1 = groundElev + height;
    const positions = [];
    const colors = [];
    const quad = (a, b, c, d, color) => {
      for (const p of [a, b, c, a, c, d]) {
        positions.push(p[0], p[1], p[2]);
        colors.push(color.r, color.g, color.b);
      }
    };
    // sides (CCW seen from outside)
    quad([minX, y0, maxZ], [maxX, y0, maxZ], [maxX, y1, maxZ], [minX, y1, maxZ], wallTint); // north
    quad([maxX, y0, minZ], [minX, y0, minZ], [minX, y1, minZ], [maxX, y1, minZ], wallTint); // south
    quad([maxX, y0, maxZ], [maxX, y0, minZ], [maxX, y1, minZ], [maxX, y1, maxZ], wallTint); // east
    quad([minX, y0, minZ], [minX, y0, maxZ], [minX, y1, maxZ], [minX, y1, minZ], wallTint); // west
    quad([minX, y1, maxZ], [maxX, y1, maxZ], [maxX, y1, minZ], [minX, y1, minZ], roofTint); // top
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }

  // Málaga urban fabric: historic core (4-5 floors), Ensanche/Soho (5-8),
  // beachfront, and mid-rise periphery. Deterministic per-building jitter.
  function estimateHeight(b, area, cx, cy) {
    let base, range;
    const dCenter = Math.hypot(cx, cy);
    if (Math.hypot(cx + 500, cy + 50) < 420) { base = 12; range = 6; }      // Centro Histórico
    else if (dCenter < 1100) { base = 16; range = 9; }                      // Ensanche / Soho
    else if (cy > 700) { base = 14; range = 9; }                           // Malagueta / beachfront
    else { base = 8.5; range = 7; }                                         // periphery
    let h = base + hash01(b.id) * range;
    if (area > 900) h += 4;
    else if (area < 70) h = Math.min(h, 8.5);
    if (b.uso === '2' || b.uso === '3' || b.uso === '4') h = 6.5 + hash01(b.id) * 4; // industrial
    return THREE.MathUtils.clamp(h, 5.5, 34);
  }

  const buildings = buildingsData.buildings || [];
  console.log(`Compiling ${buildings.length} building footprints into 3D meshes...`);

  // Footprints that belong to modeled landmarks (Cathedral, Alcazaba, …) are
  // skipped here — the detailed procedural landmark model replaces them.
  const LANDMARK_SUPPRESS = {
    cathedral: { r: 55, minArea: 2500 },
    // Alcazaba uses its real wall footprint — suppress any footprint inside it
    alcazaba: { r: 30, minArea: 400, poly: [
      [-95, 15], [-108, -8], [-72, -44], [-12, -52], [72, -36], [115, -12],
      [92, 28], [12, 48], [-48, 38]
    ] },
    gibralfaro: { r: 30, minArea: 400, poly: [
      [-62, 8], [-58, -14], [-38, -24], [-8, -26], [22, -24], [48, -18],
      [64, -4], [58, 14], [34, 22], [4, 26], [-28, 22], [-52, 16]
    ] },
    la_farola: { r: 18, minArea: 150 },
    roman_theatre: { r: 30, minArea: 400 },
    plaza_toros: { r: 42, minArea: 1200 },
    atarazanas: { r: 32, minArea: 800 },
    ayuntamiento: { r: 32, minArea: 700 },
    aduana: { r: 40, minArea: 1500 },
    victoria: { r: 34, minArea: 700 },
    santiago: { r: 26, minArea: 400 },
    cervantes: { r: 26, minArea: 400 },
    concepcion: { r: 24, minArea: 350 },
    episcopal: { r: 26, minArea: 500 },
    pompidou: { r: 24, minArea: 250 },
    rosaleda: { r: 70, minArea: 2000 },
    san_felipe_neri: { r: 26, minArea: 450 },
    san_juan: { r: 24, minArea: 400 },
    esperanza: { r: 30, minArea: 450 },
    merced: { r: 14, minArea: 1500 },
    casa_picasso: { r: 14, minArea: 150 },
    thyssen: { r: 24, minArea: 400 },
    cac: { r: 26, minArea: 400 },
    cementerio_ingles: { r: 32, minArea: 600 },
    fuerte_san_lorenzo: { r: 18, minArea: 150 },
    picasso_museum: { r: 24, minArea: 500 }
  };
  const suppressZones = [];
  for (const lm of landmarksList || []) {
    const z = LANDMARK_SUPPRESS[lm.id];
    if (!z) continue;
    const [lx, lz] = projectToLocal(lm.lon, lm.lat);
    suppressZones.push({ x: lx, z: lz, r: z.r, minArea: z.minArea, poly: z.poly || null });
  }
  const inPoly = (poly, cx, cz, px, pz) => {
    // point-in-polygon vs poly offsets around (cx,cz), plus 15 m buffer
    let inside = false;
    const x = px - cx, z = pz - cz;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, zi] = poly[i], [xj, zj] = poly[j];
      if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
    }
    if (inside) return true;
    // buffer: distance to each edge < 15
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [x1, z1] = poly[i], [x2, z2] = poly[j];
      const dx = x2 - x1, dz = z2 - z1;
      const t = Math.max(0, Math.min(1, ((x - x1) * dx + (z - z1) * dz) / (dx * dx + dz * dz || 1)));
      if (Math.hypot(x - (x1 + dx * t), z - (z1 + dz * t)) < 15) return true;
    }
    return false;
  };

  // Accumulation phase — extrudes footprints within a millisecond budget per
  // call so the boot can stream districts in instead of blocking on one pass.
  let cursor = 0;
  function step(budgetMs = 24) {
    if (!buildings.length) return true;
    const deadline = performance.now() + budgetMs;
    do {
      const i = cursor++;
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

    // Suppress generic extrusion under modeled landmarks
    if (suppressZones.some(s =>
      (s.poly && inPoly(s.poly, s.x, s.z, centroid.x, centroid.y)) ||
      (area > s.minArea && Math.hypot(centroid.x - s.x, centroid.y - s.z) < s.r))) continue;

    // Base elevation: the lowest ring point, so buildings cut into slopes
    // instead of floating on their downhill face. Sample the ring (≤16 pts).
    let minE = Infinity, maxE = -Infinity;
    let dimX = 0, dimY = 0, bMinX = Infinity, bMinY = Infinity, bMaxX = -Infinity, bMaxY = -Infinity;
    const stride = Math.max(1, Math.floor(points2D.length / 16));
    for (let vi = 0; vi < points2D.length; vi += stride) {
      const p = points2D[vi];
      const e = getTerrainElevation(p.x, p.y);
      if (e < minE) minE = e;
      if (e > maxE) maxE = e;
      if (p.x < bMinX) bMinX = p.x;
      if (p.x > bMaxX) bMaxX = p.x;
      if (p.y < bMinY) bMinY = p.y;
      if (p.y > bMaxY) bMaxY = p.y;
    }
    dimX = bMaxX - bMinX;
    dimY = bMaxY - bMinY;
    // Giant footprint on steep terrain = hillside land parcel (monte, parks),
    // not a building — extruding it makes floating slabs on the slope.
    if (maxE - minE > 18 && Math.max(dimX, dimY) > 110) continue;
    const centerE = getTerrainElevation(centroid.x, centroid.y);
    const groundElev = Math.max(minE, centerE - 6) - 0.6;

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

    // Apply façade UVs: arc-length along the footprint perimeter so every wall
    // (including east/west faces) gets properly windowed texture, with a
    // per-building offset so bays differ between neighbours.
    const posAttr = buildingGeo.attributes.position;
    const uvAttr = buildingGeo.attributes.uv;
    if (uvAttr) {
      const edges = [];
      let total = 0;
      for (let e = 0; e < orderedPoints.length - 1; e++) {
        const a = orderedPoints[e], c = orderedPoints[e + 1];
        const ax = a.x, az = -a.y, bx = c.x, bz = -c.y;
        const len = Math.hypot(bx - ax, bz - az);
        if (len < 1e-4) continue;
        edges.push({ ax, az, dx: (bx - ax) / len, dz: (bz - az) / len, len, start: total });
        total += len;
      }
      const uOffset = hash01(b.id * 2.71) * 12;
      for (let v = 0; v < posAttr.count; v++) {
        const px = posAttr.getX(v);
        const py = posAttr.getY(v);
        const pz = posAttr.getZ(v);
        let bestD = Infinity, bestU = 0;
        for (let e = 0; e < edges.length; e++) {
          const ed = edges[e];
          const t = Math.max(0, Math.min(ed.len, (px - ed.ax) * ed.dx + (pz - ed.az) * ed.dz));
          const cx2 = ed.ax + ed.dx * t, cz2 = ed.az + ed.dz * t;
          const d = (px - cx2) * (px - cx2) + (pz - cz2) * (pz - cz2);
          if (d < bestD) { bestD = d; bestU = ed.start + t; }
        }
        uvAttr.setXY(v, (bestU + uOffset) / 12, (py - groundElev) / 9);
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
      const aoTop = 1.0 - 0.22 * THREE.MathUtils.smoothstep(above, Math.max(0, height - 1.6), height);
      const aoAll = ao * aoTop;
      wallColors[v * 3] = tint.r * aoAll;
      wallColors[v * 3 + 1] = tint.g * aoAll;
      wallColors[v * 3 + 2] = tint.b * aoAll;
    }
    buildingGeo.setAttribute('color', new THREE.BufferAttribute(wallColors, 3));

    // Height above ground per vertex — used by the facade shader to place the
    // ground-floor band (shopfronts) once at street level and tile only the
    // upper floors above it.
    const groundElevAttr = new Float32Array(posAttr.count);
    groundElevAttr.fill(groundElev);
    buildingGeo.setAttribute('aGroundElev', new THREE.BufferAttribute(groundElevAttr, 1));

    buildingGeo.computeVertexNormals();

    const tileKey = `${Math.floor(centroid.x / TILE_SIZE)},${Math.floor(centroid.y / TILE_SIZE)}`;

    // Facade variant: whitewash / ochre / brick / modern concrete / glass
    // curtain-wall tower / industrial brick. Historic core is checked first so
    // tall old buildings (churches, palaces) never become glass towers.
    const inHistoricCore = Math.hypot(centroid.x + 50, centroid.y - 80) < 520;
    const vRand = hash01(b.id * 3.31);
    let variant;
    if (inHistoricCore) variant = vRand < 0.55 ? 0 : (vRand < 0.85 ? 1 : 2);
    else if (height >= 34 && vRand < 0.55) variant = 4;
    else if (height >= 24) variant = vRand < 0.25 ? 4 : 3;
    else if (vRand < 0.34) variant = 0;
    else if (vRand < 0.56) variant = 1;
    else if (vRand < 0.74) variant = 2;
    else if (vRand < 0.86) variant = 3;
    else variant = 5;

    const wallKey = `${variant}|${tileKey}`;
    let wArr = wallTiles.get(wallKey);
    if (!wArr) { wArr = []; wallTiles.set(wallKey, wArr); }
    wArr.push(buildingGeo);

    // Roof color: sampled from the orthophoto (fallback terracotta)
    let rc = defaultRoof;
    if (b.rc) {
      const r = b.rc[0] / 255, g = b.rc[1] / 255, bl = b.rc[2] / 255;
      const lum = Math.max(0.08, 0.3 * r + 0.59 * g + 0.11 * bl);
      const boost = THREE.MathUtils.clamp(0.62 / lum, 0.75, 1.5);
      rc = roofColor.setRGB(Math.min(1, r * boost), Math.min(1, g * boost), Math.min(1, bl * boost), THREE.SRGBColorSpace);
    }

    // LOD1 proxy box + tile centre accumulation for distance LOD
    getList(lodTiles, tileKey).push(createLodBox(points2D, groundElev, height, tint, rc));
    let tc = tileCenters.get(tileKey);
    if (!tc) { tc = { x: 0, z: 0, n: 0 }; tileCenters.set(tileKey, tc); }
    tc.x += centroid.x;
    tc.z += centroid.y;
    tc.n++;

    // Street-level details (balconies, awnings, signs) for the core area
    if (!isLandmark) {
      collectStreetDetail(b, points2D, groundElev, height, variant, inHistoricCore, centroid);
    }

    // Modern blocks get flat roofs with parapets + rooftop clutter; low-rise
    // buildings keep tiled gabled roofs.
    const flatRoof = height >= 15.5
      ? !(inHistoricCore && height < 20)
      : (hash01(b.id * 5.7) < 0.2 && height >= 11 && !inHistoricCore);

    if (!isLandmark && height < 60) {
      if (flatRoof) {
        // Recessed roof deck (0.55 m) + parapet ring (to 0.9 m): the deck top
        // is visible inside the parapet lip, giving flat roofs real depth.
        let fArr = flatTiles.get(tileKey);
        if (!fArr) { fArr = []; flatTiles.set(tileKey, fArr); }

        const deck = new THREE.ExtrudeGeometry(shape, { depth: 0.55, bevelEnabled: false });
        deck.rotateX(-Math.PI / 2);
        deck.translate(0, groundElev + height, 0);
        const deckPos = deck.attributes.position;
        const deckCol = new Float32Array(deckPos.count * 3);
        for (let v = 0; v < deckPos.count; v++) {
          deckCol[v * 3] = rc.r;
          deckCol[v * 3 + 1] = rc.g;
          deckCol[v * 3 + 2] = rc.b;
        }
        deck.setAttribute('color', new THREE.BufferAttribute(deckCol, 3));
        deck.computeVertexNormals();
        fArr.push(deck);

        const insetPts = insetPolygon(orderedPoints, 0.45);
        if (insetPts) {
          const ringShape = new THREE.Shape();
          ringShape.moveTo(orderedPoints[0].x, orderedPoints[0].y);
          for (let i = 1; i < orderedPoints.length - 1; i++) ringShape.lineTo(orderedPoints[i].x, orderedPoints[i].y);
          ringShape.closePath();
          const hole = new THREE.Path();
          hole.moveTo(insetPts[0].x, insetPts[0].y);
          for (let i = 1; i < insetPts.length; i++) hole.lineTo(insetPts[i].x, insetPts[i].y);
          hole.closePath();
          ringShape.holes.push(hole);
          const ring = new THREE.ExtrudeGeometry(ringShape, { depth: 0.35, bevelEnabled: false });
          ring.rotateX(-Math.PI / 2);
          ring.translate(0, groundElev + height + 0.55, 0);
          const rPos = ring.attributes.position;
          const rCol = new Float32Array(rPos.count * 3);
          const cr = Math.min(1, rc.r * 1.16 + 0.06), cg = Math.min(1, rc.g * 1.16 + 0.06), cb = Math.min(1, rc.b * 1.16 + 0.06);
          for (let v = 0; v < rPos.count; v++) {
            rCol[v * 3] = cr;
            rCol[v * 3 + 1] = cg;
            rCol[v * 3 + 2] = cb;
          }
          ring.setAttribute('color', new THREE.BufferAttribute(rCol, 3));
          ring.computeVertexNormals();
          fArr.push(ring);
        }

        const footprintRadius = Math.max(1.2, Math.sqrt(area / Math.PI) * 0.42);
        addRoofClutter(b, centroid.x, centroid.y, groundElev + height + 0.55, footprintRadius, area, tileKey);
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
          pushColoredGeo(getList(clutterTiles, tileKey), chimney, CHIMNEY_COLOR);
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
    } while (cursor < buildings.length && performance.now() < deadline);
    return cursor >= buildings.length;
  }

  // Shared wall materials per facade variant (vertex colors carry per-building
  // tint + contact AO; emissive map holds randomly lit windows for night/dusk;
  // heightMap drives parallax occlusion mapping near the camera)
  const facadePatch = (shader, heightTex) => {
    shader.uniforms.uHeightMap = { value: heightTex };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aGroundElev;\nvarying float vAboveGround;\nvarying vec3 vWorldPos;\nvarying vec3 vWorldNormal;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAboveGround = position.y - aGroundElev;\nvWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;\nvWorldNormal = normalize(mat3(modelMatrix) * normal);');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vAboveGround;\nvarying vec3 vWorldPos;\nvarying vec3 vWorldNormal;\nuniform sampler2D uHeightMap;')
      .replace('#include <map_fragment>', `
        float hAbove = max(vAboveGround, 0.0);
        float texV = hAbove < 3.2
          ? (hAbove / 3.2) * 0.332
          : 0.332 + fract((hAbove - 3.2) / 6.4) * 0.668;
        vec2 facadeUv = vec2(vMapUv.x, texV);

        // Parallax occlusion mapping: ray-march the height map near the camera
        vec2 pomUv = facadeUv;
        float pomDist = length(vViewPosition);
        if (pomDist < 170.0) {
          vec3 Nw = normalize(vWorldNormal);
          vec3 Tw = cross(vec3(0.0, 1.0, 0.0), Nw);
          float twLen = length(Tw);
          Tw = twLen > 0.05 ? Tw / twLen : vec3(1.0, 0.0, 0.0);
          vec3 Bw = cross(Nw, Tw);
          if (Bw.y < 0.0) Bw = -Bw;
          vec3 Vw = normalize(cameraPosition - vWorldPos);
          vec3 vTS = vec3(dot(Vw, Tw), dot(Vw, Bw), dot(Vw, Nw));
          float vz = max(vTS.z, 0.3);
          vec2 deltaUv = (vTS.xy / vz) * (0.055 / 12.0);
          float layerDepth = 1.0 / 12.0;
          float curDepth = 0.0;
          float mapDepth = 1.0 - texture2D(uHeightMap, pomUv).r;
          for (int i = 0; i < 12; i++) {
            if (curDepth >= mapDepth) break;
            pomUv -= deltaUv;
            mapDepth = 1.0 - texture2D(uHeightMap, pomUv).r;
            curDepth += layerDepth;
          }
          pomUv = mix(facadeUv, pomUv, smoothstep(170.0, 110.0, pomDist));
        }
        #ifdef USE_MAP
          diffuseColor *= texture2D(map, pomUv);
        #endif
      `)
      .replace('#include <roughnessmap_fragment>', `
        float roughnessFactor = roughness;
        #ifdef USE_ROUGHNESSMAP
          vec4 texelRoughness = texture2D(roughnessMap, pomUv);
          roughnessFactor *= texelRoughness.g;
        #endif
      `)
      .replace('#include <metalnessmap_fragment>', `
        float metalnessFactor = metalness;
        #ifdef USE_METALNESSMAP
          vec4 texelMetalness = texture2D(metalnessMap, pomUv);
          metalnessFactor *= texelMetalness.b;
        #endif
      `)
      .replace('#include <normal_fragment_maps>', `
        #ifdef USE_NORMALMAP_TANGENTSPACE
          vec3 mapN = texture2D(normalMap, pomUv).xyz * 2.0 - 1.0;
          mapN.xy *= normalScale;
          normal = normalize(tbn * mapN);
        #endif
      `)
      .replace('#include <emissivemap_fragment>', `
        #ifdef USE_EMISSIVEMAP
          vec4 emissiveColor = texture2D(emissiveMap, pomUv);
          totalEmissiveRadiance *= emissiveColor.rgb;
        #endif
      `);
  };

  const wallMats = facadeSets.map((set, i) => {
    const mat = new THREE.MeshStandardMaterial({
      map: set.map,
      normalMap: set.normalMap,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughnessMap: set.roughnessMap,
      roughness: 1.0,
      metalnessMap: set.metalnessMap,
      metalness: 1.0,
      vertexColors: true,
      envMapIntensity: 0.9,
      emissive: new THREE.Color(0xffc98a),
      emissiveMap: set.emissiveMap,
      emissiveIntensity: 0
    });
    mat.onBeforeCompile = (shader) => facadePatch(shader, set.heightMap);
    mat.customProgramCacheKey = () => `facade-ground-band-v5-${i}`;
    return mat;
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

  const lodMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.9,
    metalness: 0.0
  });

  // Merge per spatial tile so frustum culling can skip off-screen districts
  const wallsMeshes = [];
  const roofsMeshes = [];
  const flatRoofMeshes = [];
  const clutterMeshes = [];
  const lodMeshes = [];
  const tileMap = new Map(); // tileKey -> { cx, cz, detail: [], lod }
  function tileEntry(tileKey) {
    let t = tileMap.get(tileKey);
    if (!t) {
      const tc = tileCenters.get(tileKey);
      t = { key: tileKey, cx: tc ? tc.x / tc.n : 0, cz: tc ? tc.z / tc.n : 0, detail: [], lod: null };
      tileMap.set(tileKey, t);
    }
    return t;
  }

  let mergedBuildings = 0;
  let mergedRoofs = 0;
  let mergedFlat = 0;
  let mergedClutter = 0;
  let mergedLod = 0;

  // Merge phase — one job per tile so merged meshes can stream into the
  // scene over several frames instead of a single blocking pass. The job
  // list is built lazily on the first merge() call, once step() has filled
  // the tile maps.
  let mergeJobs = null;
  function buildMergeJobs() {
    const mergeJobs = [];
    for (const [key, geos] of wallTiles) {
    mergeJobs.push({ key: key.split('|')[1], run: () => {
      const merged = safeMergeGeometries(geos, `walls tile ${key}`);
      if (!merged) return null;
      const variant = parseInt(key.split('|')[0], 10);
      const mesh = new THREE.Mesh(merged, wallMats[variant] || wallMats[0]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.name = `malaga_walls_${key}`;
      wallsMeshes.push(mesh);
      tileEntry(key.split('|')[1]).detail.push(mesh);
      mergedBuildings += geos.length;
      return mesh;
    }});
  }

  for (const [key, geos] of roofTiles) {
    mergeJobs.push({ key, run: () => {
      const merged = safeMergeGeometries(geos, `roofs tile ${key}`);
      if (!merged) return null;
      const mesh = new THREE.Mesh(merged, roofMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.name = `malaga_roofs_${key}`;
      roofsMeshes.push(mesh);
      tileEntry(key).detail.push(mesh);
      mergedRoofs += geos.length;
      return mesh;
    }});
  }

  for (const [key, geos] of flatTiles) {
    mergeJobs.push({ key, run: () => {
      const merged = safeMergeGeometries(geos, `flat roofs tile ${key}`);
      if (!merged) return null;
      const mesh = new THREE.Mesh(merged, flatRoofMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.name = `malaga_flatroofs_${key}`;
      flatRoofMeshes.push(mesh);
      tileEntry(key).detail.push(mesh);
      mergedFlat += geos.length;
      return mesh;
    }});
  }

  for (const [key, geos] of clutterTiles) {
    mergeJobs.push({ key, run: () => {
      const merged = safeMergeGeometries(geos, `roof clutter tile ${key}`);
      if (!merged) return null;
      const mesh = new THREE.Mesh(merged, clutterMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.name = `malaga_clutter_${key}`;
      clutterMeshes.push(mesh);
      tileEntry(key).detail.push(mesh);
      mergedClutter += geos.length;
      return mesh;
    }});
  }

  for (const [key, geos] of lodTiles) {
    mergeJobs.push({ key, run: () => {
      const merged = safeMergeGeometries(geos, `LOD tile ${key}`);
      if (!merged) return null;
      const mesh = new THREE.Mesh(merged, lodMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.name = `malaga_lod_${key}`;
      mesh.visible = false;
      lodMeshes.push(mesh);
      tileEntry(key).lod = mesh;
      mergedLod += geos.length;
      return mesh;
    }});
  }

    // Near-camera tiles merge first so the district under the opening shot
    // materializes before the outskirts.
    if (focus) {
      for (const job of mergeJobs) {
        const tc = tileCenters.get(job.key);
        const cx = tc ? tc.x / tc.n : 0;
        const cz = tc ? tc.z / tc.n : 0;
        job.d = (cx - focus.x) * (cx - focus.x) + (cz - focus.z) * (cz - focus.z);
      }
      mergeJobs.sort((a, b) => a.d - b.d);
    }
    return mergeJobs;
  }

  let mergeCursor = 0;
  function merge(budgetMs = 16) {
    if (mergeJobs === null) mergeJobs = buildMergeJobs();
    const meshes = [];
    if (!mergeJobs.length) return { done: true, meshes };
    const deadline = performance.now() + budgetMs;
    do {
      const mesh = mergeJobs[mergeCursor++].run();
      if (mesh) meshes.push(mesh);
    } while (mergeCursor < mergeJobs.length && performance.now() < deadline);
    return { done: mergeCursor >= mergeJobs.length, meshes };
  }

  function finish() {
    // Instanced street-level details (unit box scaled per instance), one
    // InstancedMesh per spatial tile so frustum culling can skip them —
    // a single city-wide mesh would always intersect the view.
    let streetDetail = null;
    if (streetDetailInstances.length > 0) {
      const unitBox = new THREE.BoxGeometry(1, 1, 1);
      const detailMat = new THREE.MeshStandardMaterial({
        roughness: 0.72,
        metalness: 0.12,
        envMapIntensity: 0.6
      });
      streetDetail = new THREE.Group();
      streetDetail.name = 'malaga_street_detail';
      const dummy = new THREE.Object3D();
      dummy.rotation.order = 'YXZ';
      const col = new THREE.Color();
      for (const [key, list] of bucketByTile(streetDetailInstances)) {
        const im = new THREE.InstancedMesh(unitBox, detailMat, list.length);
        list.forEach((d, i) => {
          dummy.position.set(d.x, d.y, d.z);
          dummy.rotation.set(d.tilt || 0, d.yaw || 0, 0);
          dummy.scale.set(d.sx, d.sy, d.sz);
          dummy.updateMatrix();
          im.setMatrixAt(i, dummy.matrix);
          col.copy(d.color);
          im.setColorAt(i, col);
        });
        im.castShadow = true;
        im.receiveShadow = true;
        im.name = `malaga_street_detail_${key}`;
        im.computeBoundingSphere();
        streetDetail.add(im);
      }
    }

    console.log(`Merged ${mergedBuildings} building bodies, ${mergedRoofs} gabled roofs, ${mergedFlat} flat roofs, ${mergedClutter} clutter pieces, ${streetDetailInstances.length} street details and ${mergedLod} LOD boxes into ${wallsMeshes.length} spatial tiles.`);

    return {
      wallsMeshes,
      roofsMeshes,
      flatRoofMeshes,
      clutterMeshes,
      lodMeshes,
      streetDetail,
      tiles: Array.from(tileMap.values()),
      wallMats,
      landmarks: landmarkBuildings
    };
  }

  return {
    total: buildings.length,
    step,
    merge,
    finish,
    get tiles() { return Array.from(tileMap.values()); }
  };
}

/**
 * Procedural gabled/hipped roof generator for a 2D polygon footprint.
 * The ridge runs along the footprint's principal (longest) axis, with
 * sloped hip ends — like real Andalusian tiled roofs.
 */
export function createGabledRoofGeometry(points, baseY, roofHeight) {
  const n = points.length - 1;
  if (n < 3) return null;

  // Centroid
  let cx = 0, cz = 0;
  for (let i = 0; i < n; i++) { cx += points[i].x; cz += points[i].y; }
  cx /= n; cz /= n;

  // Principal axis via 2×2 covariance (PCA) → ridge direction
  let sxx = 0, sxz = 0, szz = 0;
  for (let i = 0; i < n; i++) {
    const dx = points[i].x - cx, dz = points[i].y - cz;
    sxx += dx * dx; sxz += dx * dz; szz += dz * dz;
  }
  const theta = 0.5 * Math.atan2(2 * sxz, sxx - szz);
  const ux = Math.cos(theta), uz = Math.sin(theta);
  const vx = -uz, vz = ux;

  let umin = Infinity, umax = -Infinity, vmin = Infinity, vmax = -Infinity;
  for (let i = 0; i < n; i++) {
    const dx = points[i].x - cx, dz = points[i].y - cz;
    const pu = dx * ux + dz * uz;
    const pv = dx * vx + dz * vz;
    if (pu < umin) umin = pu;
    if (pu > umax) umax = pu;
    if (pv < vmin) vmin = pv;
    if (pv > vmax) vmax = pv;
  }
  const width = vmax - vmin;
  const vMid = (vmin + vmax) * 0.5;
  const inset = Math.min(width * 0.42, (umax - umin) * 0.3);
  const rStart = umin + inset;
  const rEnd = Math.max(rStart, umax - inset);
  const ridgeY = baseY + roofHeight;

  const ridgeAt = (u) => {
    const cu = Math.max(rStart, Math.min(rEnd, u));
    return new THREE.Vector3(cx + ux * cu + vx * vMid, ridgeY, cz + uz * cu + vz * vMid);
  };

  const positions = [];
  const pushTri = (a, b, c) => {
    const ny = (b.z - a.z) * (c.x - a.x) - (b.x - a.x) * (c.z - a.z);
    if (ny < 0) { const t = b; b = c; c = t; }
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  };

  for (let i = 0; i < n; i++) {
    const p = points[i];
    const q = points[i + 1];
    const a = new THREE.Vector3(p.x, baseY, p.y);
    const b = new THREE.Vector3(q.x, baseY, q.y);
    const pu = (p.x - cx) * ux + (p.y - cz) * uz;
    const qu = (q.x - cx) * ux + (q.y - cz) * uz;
    const ra = ridgeAt(pu);
    const rb = ridgeAt(qu);
    pushTri(a, b, rb);
    pushTri(a, rb, ra);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();

  // Planar UVs for the roof-tile texture (tiles every ~8–10 m)
  const count = positions.length / 3;
  const uv = new Float32Array(count * 2);
  for (let k = 0; k < count; k++) {
    uv[k * 2] = (positions[k * 3] + positions[k * 3 + 2] * 0.6) * 0.12;
    uv[k * 2 + 1] = (positions[k * 3 + 2] - positions[k * 3] * 0.4) * 0.12;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}

/**
 * Inset a closed 2D polygon ring by `dist` (simple miter offset along edge
 * bisectors). Returns an open array of Vector2 (no duplicate closing point)
 * or null if the result degenerates.
 */
function insetPolygon(ring, dist) {
  const pts = [];
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    if (a.distanceToSquared(b) > 1e-8) pts.push(a);
  }
  const n = pts.length;
  if (n < 3) return null;
  let area = 0;
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    area += a.x * b.y - b.x * a.y;
  }
  const ccw = area > 0;
  const out = [];
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n], cur = pts[i], next = pts[(i + 1) % n];
    let e1x = cur.x - prev.x, e1y = cur.y - prev.y;
    let e2x = next.x - cur.x, e2y = next.y - cur.y;
    const l1 = Math.hypot(e1x, e1y) || 1, l2 = Math.hypot(e2x, e2y) || 1;
    e1x /= l1; e1y /= l1; e2x /= l2; e2y /= l2;
    const n1x = ccw ? -e1y : e1y, n1y = ccw ? e1x : -e1x;
    const n2x = ccw ? -e2y : e2y, n2y = ccw ? e2x : -e2x;
    let bx = n1x + n2x, by = n1y + n2y;
    const bl = Math.hypot(bx, by) || 1;
    bx /= bl; by /= bl;
    const cosHalf = Math.max(0.4, bx * n1x + by * n1y);
    const d = Math.min(dist / cosHalf, dist * 2.2);
    out.push(new THREE.Vector2(cur.x + bx * d, cur.y + by * d));
  }
  // Reject degenerate results (tiny or self-overlapping on narrow footprints)
  let outArea = 0;
  for (let i = 0; i < out.length; i++) {
    const a = out[i], b = out[(i + 1) % out.length];
    outArea += a.x * b.y - b.x * a.y;
  }
  if (!isFinite(outArea) || Math.abs(outArea) < Math.abs(area) * 0.15) return null;
  return out;
}

/**
 * Procedural road-surface texture sets (albedo + normal).
 * Maps are near-white luminance patterns — the real surface colour comes
 * from per-vertex tints so asphalt, stone paving and dirt share one shader path.
 */
function createRoadTextureSets() {
  const size = 256;
  let s = 777001;
  const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const mk = () => {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    return [c, c.getContext('2d')];
  };
  const finish = (colorC, heightC, strength) => {
    const map = new THREE.CanvasTexture(colorC);
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    const normalMap = heightCanvasToNormalTexture(heightC, strength);
    normalMap.wrapS = normalMap.wrapT = THREE.RepeatWrapping;
    return { map, normalMap };
  };

  // ---------- Asphalt: dark aggregate, tar seams, repair patches ----------
  const [aC, a] = mk();
  a.fillStyle = '#e6e6e8';
  a.fillRect(0, 0, size, size);
  for (let i = 0; i < 30; i++) { // soft tonal patches (wear / repairs)
    const x = r() * size, y = r() * size, rad = 14 + r() * 42;
    const v = 205 + Math.floor(r() * 45);
    const g = a.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, `rgba(${v},${v},${v + 4},${0.25 + r() * 0.3})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    a.fillStyle = g;
    a.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  for (let i = 0; i < 12; i++) { // tar seams / cracks
    a.strokeStyle = `rgba(120,120,124,${0.3 + r() * 0.25})`;
    a.lineWidth = 0.7 + r() * 0.9;
    a.beginPath();
    let x = r() * size, y = r() * size;
    a.moveTo(x, y);
    for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 70; y += (r() - 0.5) * 70; a.lineTo(x, y); }
    a.stroke();
  }
  const [aH, ah] = mk();
  ah.fillStyle = '#808080';
  ah.fillRect(0, 0, size, size);
  for (let i = 0; i < 5600; i++) { // aggregate speckle (albedo + height)
    const x = r() * size, y = r() * size;
    const dark = r() < 0.55;
    const v = dark ? 165 + Math.floor(r() * 50) : 235;
    a.fillStyle = `rgba(${v},${v},${v + 3},${0.3 + r() * 0.45})`;
    a.fillRect(x, y, 0.8 + r() * 1.5, 0.8 + r() * 1.5);
    const hv = dark ? 60 + Math.floor(r() * 60) : 150 + Math.floor(r() * 60);
    ah.fillStyle = `rgb(${hv},${hv},${hv})`;
    ah.fillRect(x, y, 0.8 + r() * 1.4, 0.8 + r() * 1.4);
  }
  const asphalt = finish(aC, aH, 1.15);

  // ---------- Stone paving: large slabs, warm joints (Calle Larios marble) ----------
  const [pC, p] = mk();
  p.fillStyle = '#efede8';
  p.fillRect(0, 0, size, size);
  const slabW = size / 4, slabH = size / 6; // ~1.5 x 1.0 m slabs at a 6 m tile
  for (let row = 0; row < 7; row++) {
    const off = (row % 2) * slabW * 0.5;
    for (let col = -1; col < 5; col++) {
      const x = col * slabW + off, y = row * slabH;
      const v = 222 + Math.floor(r() * 26);
      p.fillStyle = `rgb(${v},${v - 2},${v - 8})`;
      p.fillRect(x + 1.2, y + 1.2, slabW - 2.4, slabH - 2.4);
    }
  }
  for (let i = 0; i < 26; i++) { // faint veining
    p.strokeStyle = `rgba(150,148,140,${0.12 + r() * 0.15})`;
    p.lineWidth = 0.6 + r() * 0.7;
    p.beginPath();
    let x = r() * size, y = r() * size;
    p.moveTo(x, y);
    p.bezierCurveTo(x + (r() - 0.5) * 80, y + (r() - 0.5) * 40, x + (r() - 0.5) * 80, y + (r() - 0.5) * 40, x + (r() - 0.5) * 120, y + (r() - 0.5) * 60);
    p.stroke();
  }
  const [pH, ph] = mk();
  ph.fillStyle = '#9a9a9a';
  ph.fillRect(0, 0, size, size);
  ph.strokeStyle = '#4a4a4a';
  ph.lineWidth = 2.2;
  for (let row = 0; row <= 7; row++) { ph.beginPath(); ph.moveTo(0, row * slabH); ph.lineTo(size, row * slabH); ph.stroke(); }
  for (let row = 0; row < 7; row++) {
    const off = (row % 2) * slabW * 0.5;
    for (let col = -1; col < 5; col++) { const x = col * slabW + off; ph.beginPath(); ph.moveTo(x, row * slabH); ph.lineTo(x, (row + 1) * slabH); ph.stroke(); }
  }
  const paving = finish(pC, pH, 1.6);

  // ---------- Compacted dirt / gravel: warm earth, stones ----------
  const [dC, d] = mk();
  d.fillStyle = '#e2dcd0';
  d.fillRect(0, 0, size, size);
  for (let i = 0; i < 40; i++) {
    const x = r() * size, y = r() * size, rad = 10 + r() * 30;
    const v = 200 + Math.floor(r() * 40);
    const g = d.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, `rgba(${v},${v - 6},${v - 14},${0.25 + r() * 0.3})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    d.fillStyle = g;
    d.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  const [dH, dh] = mk();
  dh.fillStyle = '#8a8a8a';
  dh.fillRect(0, 0, size, size);
  for (let i = 0; i < 4200; i++) {
    const x = r() * size, y = r() * size;
    const v = 190 + Math.floor(r() * 60);
    d.fillStyle = `rgba(${v},${v - 8},${v - 18},${0.35 + r() * 0.4})`;
    d.fillRect(x, y, 0.7 + r() * 1.6, 0.7 + r() * 1.6);
    const hv = 70 + Math.floor(r() * 120);
    dh.fillStyle = `rgb(${hv},${hv},${hv})`;
    dh.fillRect(x, y, 0.7 + r() * 1.5, 0.7 + r() * 1.5);
  }
  const dirt = finish(dC, dH, 1.4);

  return { asphalt, paving, dirt };
}

/**
 * Mediterranean Road Network Renderer.
 * Classed decks (asphalt / stone paving / dirt) with world-mapped procedural
 * textures, metric lane markings, edge lines and zebra crossings at junctions.
 */
// Guadalmedina bridge clamp: inside the river corridor, anything that drapes
// terrain (roads, traffic lanes, sidewalks, parked cars) is lifted to bank
// level so crossings read as bridge decks instead of dipping into the bed.
function makeRiverElev(riverGuide) {
  if (!riverGuide || !riverGuide.length) return null;
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const p of riverGuide) {
    minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
    minZ = Math.min(minZ, p.z); maxZ = Math.max(maxZ, p.z);
  }
  const bb = { minX: minX - 40, maxX: maxX + 40, minZ: minZ - 40, maxZ: maxZ + 40 };
  return (x, z, fallback) => {
    if (x < bb.minX || x > bb.maxX || z < bb.minZ || z > bb.maxZ) return fallback;
    let best = null, bestD = Infinity;
    for (const p of riverGuide) {
      const d = (p.x - x) * (p.x - x) + (p.z - z) * (p.z - z);
      if (d < bestD) { bestD = d; best = p; }
    }
    return best && bestD < 34 * 34 ? Math.max(fallback, best.bankY + 0.15) : fallback;
  };
}

/**
 * Bilinear sampler over the *rendered* ground meshes (ortho inner first, then
 * the outer skirt). Draped layers must hug the drawn surface: the render grids
 * deviate up to ~1 m from raw getTerrainElevation, so a fixed +0.15 lift
 * leaves half the city buried under the orthophoto.
 */
export function makeGroundSampler(scene) {
  const samplers = [];
  for (const name of ['malaga_ortho_ground', 'malaga_terrain_outer']) {
    const mesh = scene.getObjectByName(name);
    const pos = mesh && mesh.geometry && mesh.geometry.attributes.position;
    if (!pos || pos.count < 4) continue;
    const count = pos.count;
    let cols = 1; // rows are x-major: find the first wrap in x
    while (cols < count && pos.getX(cols) > pos.getX(cols - 1)) cols++;
    const rows = count / cols;
    if (cols < 2 || !Number.isInteger(rows)) continue;
    const ys = new Float32Array(count);
    for (let i = 0; i < count; i++) ys[i] = pos.getY(i);
    samplers.push({
      xMin: pos.getX(0), xMax: pos.getX(cols - 1),
      zMin: pos.getZ(0), zMax: pos.getZ(count - 1),
      cols, rows, ys
    });
  }
  return (x, z) => {
    for (const s of samplers) {
      if (x < s.xMin || x > s.xMax || z < s.zMin || z > s.zMax) continue;
      const gx = (x - s.xMin) / (s.xMax - s.xMin) * (s.cols - 1);
      const gz = (z - s.zMin) / (s.zMax - s.zMin) * (s.rows - 1);
      const i0 = Math.min(s.cols - 2, Math.max(0, Math.floor(gx)));
      const j0 = Math.min(s.rows - 2, Math.max(0, Math.floor(gz)));
      const fx = gx - i0, fz = gz - j0;
      const a = j0 * s.cols + i0;
      const y0 = s.ys[a] * (1 - fx) + s.ys[a + 1] * fx;
      const y1 = s.ys[a + s.cols] * (1 - fx) + s.ys[a + s.cols + 1] * fx;
      return y0 * (1 - fz) + y1 * fz;
    }
    return null;
  };
}

export function buildRoadNetwork(scene, roadsData, riverGuide = null) {
  const roads = roadsData.roads || [];
  const bridgeElev = makeRiverElev(riverGuide) || ((x, z, f) => f);
  const groundY = makeGroundSampler(scene);
  const baseElev = (x, z) => {
    const g = groundY(x, z);
    return g === null ? getTerrainElevation(x, z) : g;
  };
  const UV_TILE = 1 / 6; // world-mapped UVs: one texture tile every 6 m

  // Road class table: deck width, paint style, surface family and layer rank
  // (higher-rank decks overlap lower ones at junctions instead of z-fighting).
  const CLASS = {
    motorway:      { w: 13.5, rank: 6, surf: 'asphalt', tint: 0x2e3136, marks: 'full' },
    trunk:         { w: 12.0, rank: 6, surf: 'asphalt', tint: 0x2e3136, marks: 'full' },
    primary:       { w: 10.6, rank: 5, surf: 'asphalt', tint: 0x34383e, marks: 'full' },
    secondary:     { w: 8.6,  rank: 4, surf: 'asphalt', tint: 0x383c42, marks: 'full' },
    tertiary:      { w: 7.6,  rank: 3, surf: 'asphalt', tint: 0x3d4147, marks: 'dashed' },
    residential:   { w: 6.6,  rank: 2, surf: 'asphalt', tint: 0x42464c, marks: 'none' },
    unclassified:  { w: 6.0,  rank: 2, surf: 'asphalt', tint: 0x42464c, marks: 'none' },
    service:       { w: 4.8,  rank: 2, surf: 'asphalt', tint: 0x4a4d52, marks: 'none' },
    living_street: { w: 7.0,  rank: 1, surf: 'paving',  tint: 0xbdb5a2, marks: 'none' },
    pedestrian:    { w: 7.4,  rank: 1, surf: 'paving',  tint: 0xc4bcaa, marks: 'none' },
    steps:         { w: 2.4,  rank: 1, surf: 'paving',  tint: 0xb3ab9a, marks: 'none' },
    cycleway:      { w: 2.8,  rank: 1, surf: 'asphalt', tint: 0x51403c, marks: 'none' }, // reddish bike lane
    footway:       { w: 2.2,  rank: 0, surf: 'dirt',    tint: 0x9c8e76, marks: 'none' },
    path:          { w: 2.0,  rank: 0, surf: 'dirt',    tint: 0x9c8e76, marks: 'none' },
    track:         { w: 3.4,  rank: 0, surf: 'dirt',    tint: 0x94866e, marks: 'none' },
    construction:  { w: 5.0,  rank: 0, surf: 'dirt',    tint: 0x94866e, marks: 'none' }
  };
  const DEFAULT = { w: 5.5, rank: 2, surf: 'asphalt', tint: 0x42464c, marks: 'none' };

  const surfVerts = { asphalt: [], paving: [], dirt: [] };
  const surfCols = { asphalt: [], paving: [], dirt: [] };
  const surfUVs = { asphalt: [], paving: [], dirt: [] };
  const markVerts = [], markCols = [];

  const cTint = new THREE.Color();
  const junctionCells = new Map(); // 2m-bucket -> Set<roadIdx> (asphalt roads w/ paint)

  // Emit a flat quad (2 tris) between two points offset ±nOff across `hw`.
  const pushMarkQuad = (ax, ay, az, bx, by, bz, tx, tz, half, col) => {
    const nx = -tz, nz = tx;
    markVerts.push(
      ax + nx * half, ay, az + nz * half,
      bx + nx * half, by, bz + nz * half,
      ax - nx * half, ay, az - nz * half,
      ax - nx * half, ay, az - nz * half,
      bx + nx * half, by, bz + nz * half,
      bx - nx * half, by, bz - nz * half
    );
    for (let k = 0; k < 6; k++) markCols.push(col[0], col[1], col[2]);
  };
  // A straight marking strip parallel to the road at lateral offset `nOff`.
  const pushStrip = (ax, ay, az, bx, by, bz, nx, nz, nOff, halfLine, col) => {
    const ox = nx * nOff, oz = nz * nOff;
    markVerts.push(
      ax + ox + nx * halfLine, ay, az + oz + nz * halfLine,
      bx + ox + nx * halfLine, by, bz + oz + nz * halfLine,
      ax + ox - nx * halfLine, ay, az + oz - nz * halfLine,
      ax + ox - nx * halfLine, ay, az + oz - nz * halfLine,
      bx + ox + nx * halfLine, by, bz + oz + nz * halfLine,
      bx + ox - nx * halfLine, by, bz + oz - nz * halfLine
    );
    for (let k = 0; k < 6; k++) markCols.push(col[0], col[1], col[2]);
  };

  const PAINT = [0.82, 0.81, 0.75]; // aged white paint
  const PAINT_EDGE = [0.78, 0.77, 0.71];

  console.log(`Compiling ${roads.length} road segments...`);

  for (let ri = 0; ri < roads.length; ri++) {
    const road = roads[ri];
    if (!road.geometry || road.geometry.length < 2) continue;
    const cls = CLASS[road.highway] || DEFAULT;
    const halfW = cls.w * 0.5;

    // Deck height: rendered ground + base + rank step + per-road jitter
    // (kills same-class z-fighting where two ribbons overlap at junctions).
    const jitter = ((road.id % 89) / 89) * 0.005;
    const deckBase = 0.055 + cls.rank * 0.006 + jitter;
    const points = road.geometry.map(([lon, lat]) => {
      const [x, z] = projectToLocal(lon, lat);
      return new THREE.Vector3(x, bridgeElev(x, z, baseElev(x, z) + deckBase), z);
    });

    // Per-vertex tangents/normals (averaged chord → mitered corners)
    const n = points.length;
    const nxArr = new Float32Array(n), nzArr = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const a = points[Math.max(0, i - 1)], b = points[Math.min(n - 1, i + 1)];
      let tx = b.x - a.x, tz = b.z - a.z;
      const tl = Math.hypot(tx, tz) || 1;
      nxArr[i] = -tz / tl; nzArr[i] = tx / tl;
    }

    // Junction detection: bucket paint-worthy road nodes on a 2 m grid
    if (cls.marks !== 'none' || cls.rank >= 2) {
      for (let i = 0; i < n; i++) {
        const key = `${Math.round(points[i].x / 2)},${Math.round(points[i].z / 2)}`;
        let set = junctionCells.get(key);
        if (!set) { set = new Set(); junctionCells.set(key, set); }
        set.add(ri);
      }
    }

    // --- Ribbon deck (non-indexed quads, world UVs, per-vertex tint) ---
    const P = surfVerts[cls.surf], C = surfCols[cls.surf], U = surfUVs[cls.surf];
    cTint.set(cls.tint);
    for (let i = 1; i < n; i++) {
      const a = points[i - 1], b = points[i];
      const nax = nxArr[i - 1], naz = nzArr[i - 1], nbx = nxArr[i], nbz = nzArr[i];
      const axL = a.x + nax * halfW, azL = a.z + naz * halfW;
      const axR = a.x - nax * halfW, azR = a.z - naz * halfW;
      const bxL = b.x + nbx * halfW, bzL = b.z + nbz * halfW;
      const bxR = b.x - nbx * halfW, bzR = b.z - nbz * halfW;
      P.push(
        axL, a.y, azL, bxL, b.y, bzL, axR, a.y, azR,
        axR, a.y, azR, bxL, b.y, bzL, bxR, b.y, bzR
      );
      // subtle per-vertex wear variation around the class tint
      const w1 = 0.94 + ((road.id * 7 + i * 13) % 11) * 0.012;
      const w2 = 0.94 + ((road.id * 5 + i * 17) % 11) * 0.012;
      C.push(
        cTint.r * w1, cTint.g * w1, cTint.b * w1,
        cTint.r * w1, cTint.g * w1, cTint.b * w1,
        cTint.r * w2, cTint.g * w2, cTint.b * w2,
        cTint.r * w1, cTint.g * w1, cTint.b * w1,
        cTint.r * w2, cTint.g * w2, cTint.b * w2,
        cTint.r * w2, cTint.g * w2, cTint.b * w2
      );
      U.push(
        axL * UV_TILE, azL * UV_TILE, axR * UV_TILE, azR * UV_TILE, bxL * UV_TILE, bzL * UV_TILE,
        axR * UV_TILE, azR * UV_TILE, bxR * UV_TILE, bzR * UV_TILE, bxL * UV_TILE, bzL * UV_TILE
      );
    }

    // --- Lane paint ---
    if (cls.marks === 'none') continue;
    const markY = 0.055;
    // Solid edge lines on major roads
    if (cls.marks === 'full') {
      const eOff = halfW - 0.4, hw2 = 0.075;
      for (let i = 1; i < n; i++) {
        const a = points[i - 1], b = points[i];
        pushStrip(a.x, a.y + markY, a.z, b.x, b.y + markY, b.z, nxArr[i - 1], nzArr[i - 1], eOff, hw2, PAINT_EDGE);
        pushStrip(a.x, a.y + markY, a.z, b.x, b.y + markY, b.z, nxArr[i - 1], nzArr[i - 1], -eOff, hw2, PAINT_EDGE);
      }
    }
    // Dashed centreline (+ extra lane dashes on 3+ lane roads)
    const dashOffsets = [0];
    const lanes = parseInt(road.lanes, 10) || 0;
    if (lanes >= 3 || (cls.marks === 'full' && halfW >= 4.5)) dashOffsets.push(-halfW * 0.5, halfW * 0.5);
    const DASH = 3.0, GAP = 4.5;
    for (const nOff of dashOffsets) {
      let s = 0, nextDash = (road.id % 7) * 0.8; // de-phase dashes between segments
      for (let i = 1; i < n; i++) {
        const a = points[i - 1], b = points[i];
        const dx = b.x - a.x, dz = b.z - a.z;
        const L = Math.hypot(dx, dz);
        if (L < 0.01) continue;
        const tx = dx / L, tz = dz / L;
        const nx = -tz, nz = tx;
        while (nextDash < s + L) {
          const t0 = Math.max(0, nextDash - s);
          const t1 = Math.min(L, nextDash - s + DASH);
          if (t1 - t0 > 0.05) {
            const sx = a.x + dx * (t0 / L) + nx * nOff, sz = a.z + dz * (t0 / L) + nz * nOff;
            const ex = a.x + dx * (t1 / L) + nx * nOff, ez = a.z + dz * (t1 / L) + nz * nOff;
            const sy = a.y + (b.y - a.y) * (t0 / L) + markY;
            const ey = a.y + (b.y - a.y) * (t1 / L) + markY;
            pushMarkQuad(sx, sy, sz, ex, ey, ez, tx, tz, 0.085, PAINT);
          }
          nextDash += DASH + GAP;
        }
        s += L;
      }
    }
  }

  // --- Zebra crossings at junctions (>= 3 roads sharing a node cluster) ---
  {
    const visited = new Set();
    const keys = [...junctionCells.keys()];
    const near = (kx, kz) => {
      const out = [];
      for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++) {
        const k = `${kx + dx},${kz + dz}`;
        if (junctionCells.has(k)) out.push(k);
      }
      return out;
    };
    let zebraCount = 0;
    for (const key of keys) {
      if (visited.has(key)) continue;
      if (junctionCells.get(key).size < 3) continue;
      // flood-fill the cluster
      const queue = [key], cluster = [], incident = new Set();
      visited.add(key);
      while (queue.length) {
        const cellKey = queue.pop();
        const [kx, kz] = cellKey.split(',').map(Number);
        cluster.push([kx * 2, kz * 2]);
        for (const ri of junctionCells.get(cellKey)) incident.add(ri);
        for (const nk of near(kx, kz)) {
          if (!visited.has(nk) && junctionCells.get(nk).size >= 2) {
            visited.add(nk);
            queue.push(nk);
          }
        }
      }
      if (incident.size < 3 || cluster.length > 60) continue;
      let jx = 0, jz = 0;
      for (const [px, pz] of cluster) { jx += px; jz += pz; }
      jx /= cluster.length; jz /= cluster.length;

      // Require a significant road in the junction
      let maxW = 0;
      for (const ri of incident) maxW = Math.max(maxW, (CLASS[roads[ri].highway] || DEFAULT).w);
      if (maxW < 7) continue;

      for (const ri of incident) {
        if (zebraCount > 1400) break;
        const road = roads[ri];
        const cls = (CLASS[road.highway] || DEFAULT);
        if (cls.surf !== 'asphalt' || cls.w < 5) continue;
        // closest vertex of this arm to the junction centre
        let bi = -1, bd = Infinity;
        const pts = road.geometry.map(([lon, lat]) => projectToLocal(lon, lat));
        for (let i = 0; i < pts.length; i++) {
          const d = (pts[i][0] - jx) ** 2 + (pts[i][1] - jz) ** 2;
          if (d < bd) { bd = d; bi = i; }
        }
        if (bi < 0 || bd > 20 * 20) continue;
        const pa = pts[Math.max(0, bi - 1)], pb = pts[Math.min(pts.length - 1, bi + 1)];
        let tx = pb[0] - pa[0], tz = pb[1] - pa[1];
        const tl = Math.hypot(tx, tz) || 1;
        tx /= tl; tz /= tl;
        // arm direction away from the junction
        let ox = pts[bi][0] - jx, oz = pts[bi][1] - jz;
        const ol = Math.hypot(ox, oz) || 1;
        ox /= ol; oz /= ol;
        if (tx * ox + tz * oz < 0) { tx = -tx; tz = -tz; }
        const nx = -tz, nz = tx;
        // crossing centre ~4.2 m out along the arm
        const cxp = pts[bi][0] + tx * 4.2, czp = pts[bi][1] + tx * 4.2;
        const cy = bridgeElev(cxp, czp, getTerrainElevation(cxp, czp) + 0.15 + cls.rank * 0.008) + 0.062;
        const stripes = Math.max(3, Math.floor((cls.w - 1.2) / 1.05));
        for (let k = 0; k < stripes; k++) {
          const o = (k - (stripes - 1) / 2) * 1.05;
          const sx = cxp + nx * o, sz = czp + nz * o;
          pushMarkQuad(
            sx - tx * 1.3, cy, sz - tz * 1.3,
            sx + tx * 1.3, cy, sz + tz * 1.3,
            tx, tz, 0.24, PAINT
          );
        }
        zebraCount++;
      }
    }
  }

  // --- Meshes ---
  const tex = createRoadTextureSets();
  const out = { roadsMesh: null, pavingMesh: null, dirtMesh: null, markingsMesh: null };
  const mkSurf = (verts, cols, uvs, textures, rough, name) => {
    if (!verts.length) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({
      map: textures.map,
      normalMap: textures.normalMap,
      normalScale: new THREE.Vector2(0.55, 0.55),
      vertexColors: true,
      roughness: rough,
      metalness: 0.0,
      polygonOffset: true,
      polygonOffsetFactor: -1.5,
      polygonOffsetUnits: -1.5
    });
    const mesh = new THREE.Mesh(g, mat);
    mesh.receiveShadow = true;
    mesh.name = name;
    scene.add(mesh);
    return mesh;
  };

  out.roadsMesh = mkSurf(surfVerts.asphalt, surfCols.asphalt, surfUVs.asphalt, tex.asphalt, 0.93, 'malaga_roads');
  out.pavingMesh = mkSurf(surfVerts.paving, surfCols.paving, surfUVs.paving, tex.paving, 0.85, 'malaga_roads_paving');
  out.dirtMesh = mkSurf(surfVerts.dirt, surfCols.dirt, surfUVs.dirt, tex.dirt, 0.97, 'malaga_roads_dirt');

  if (markVerts.length) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(markVerts, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(markCols, 3));
    g.computeVertexNormals();
    const markMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.75,
      metalness: 0.0,
      emissive: 0x2a2820,
      emissiveIntensity: 0.35,
      polygonOffset: true,
      polygonOffsetFactor: -2.5,
      polygonOffsetUnits: -2.5
    });
    out.markingsMesh = new THREE.Mesh(g, markMat);
    out.markingsMesh.receiveShadow = true;
    out.markingsMesh.name = 'malaga_road_markings';
    scene.add(out.markingsMesh);
  }

  return out;
}

/**
 * Beach sand: OSM beach polygons (La Misericordia, San Andrés) draped on the
 * terrain, plus a procedural shoreline band for beaches OSM doesn't model
 * (La Malagueta, La Caleta). A cell counts as sand when it is low, close to
 * open water and reaches it along a gentle slope — quay walls and port
 * aprons drop vertically and are rejected.
 */
function createSandTextureSet() {
  const size = 256;
  let s = 90210;
  const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const cC = document.createElement('canvas');
  cC.width = cC.height = size;
  const c = cC.getContext('2d');
  c.fillStyle = '#efe7d4';
  c.fillRect(0, 0, size, size);
  // broad tonal swirls (damp patches, raked areas)
  for (let i = 0; i < 42; i++) {
    const x = r() * size, y = r() * size, rad = 16 + r() * 46;
    const v = 215 + Math.floor(r() * 32);
    const g = c.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, `rgba(${v},${v - 8},${v - 26},${0.22 + r() * 0.25})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g;
    c.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  // height canvas: grain + faint wind ripples
  const hC = document.createElement('canvas');
  hC.width = hC.height = size;
  const h = hC.getContext('2d');
  h.fillStyle = '#808080';
  h.fillRect(0, 0, size, size);
  h.globalAlpha = 0.16;
  for (let y = 0; y < size; y += 5) { // ripples running roughly E-W with wobble
    const v = 110 + Math.floor(60 * Math.sin(y * 0.55));
    h.fillStyle = `rgb(${v},${v},${v})`;
    h.fillRect(0, y + Math.sin(y * 0.2) * 3, size, 2.2);
  }
  h.globalAlpha = 1;
  // grain speckle + shell flecks
  for (let i = 0; i < 5200; i++) {
    const x = r() * size, y = r() * size;
    const dark = r() < 0.6;
    const v = dark ? 170 + Math.floor(r() * 45) : 245;
    c.fillStyle = `rgba(${v},${v - 8},${v - 22},${0.3 + r() * 0.4})`;
    c.fillRect(x, y, 0.6 + r() * 1.3, 0.6 + r() * 1.3);
    const hv = dark ? 70 + Math.floor(r() * 50) : 150 + Math.floor(r() * 60);
    h.fillStyle = `rgb(${hv},${hv},${hv})`;
    h.fillRect(x, y, 0.6 + r() * 1.2, 0.6 + r() * 1.2);
  }
  // sparse shell / pebble flecks
  for (let i = 0; i < 90; i++) {
    c.fillStyle = `rgba(${235 + Math.floor(r() * 20)},${230 + Math.floor(r() * 18)},${215 + Math.floor(r() * 20)},${0.5 + r() * 0.4})`;
    c.fillRect(r() * size, r() * size, 1 + r() * 2, 1 + r());
  }
  const map = new THREE.CanvasTexture(cC);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  const normalMap = heightCanvasToNormalTexture(hC, 1.7);
  normalMap.wrapS = normalMap.wrapT = THREE.RepeatWrapping;
  return { map, normalMap };
}

export function buildBeachSand(scene, naturalData) {
  const group = new THREE.Group();
  group.name = 'malaga_beach_sand';
  const SAND_LIFT = 0.07;
  const UV_TILE = 1 / 5; // 5 m texture tile
  const groundY = makeGroundSampler(scene);
  const surfY = (x, z, raw) => { // rendered ground where known, raw elevation at sea
    const g = groundY(x, z);
    return g === null ? raw : g;
  };

  const verts = [], cols = [], uvs = [];
  const dry = new THREE.Color(0xdccaa2);
  const wet = new THREE.Color(0x9d8a6e);
  const tmpC = new THREE.Color();
  const sandColorAt = (elev, x, z) => {
    // wet sand below ~1.1 m (shore-break zone), dry above
    const t = THREE.MathUtils.clamp((elev - 0.7) / 0.9, 0, 1);
    tmpC.lerpColors(wet, dry, t);
    const j = 0.97 + 0.03 * Math.sin(x * 0.37 + z * 0.53) * Math.cos(x * 0.19 - z * 0.41);
    return [tmpC.r * j, tmpC.g * j, tmpC.b * j];
  };
  const pushSandVert = (x, z, y) => {
    if (!Number.isFinite(y)) y = -0.8; // off-grid polygon verts sink harmlessly under the sea
    verts.push(x, y, z);
    const [cr, cg, cb] = sandColorAt(y - SAND_LIFT, x, z);
    cols.push(cr, cg, cb);
    uvs.push(x * UV_TILE, z * UV_TILE);
  };

  // ---- 1) OSM beach polygons, draped ----
  let osmBeaches = 0;
  for (const f of (naturalData.waterAndCoast || [])) {
    if ((f.tags || {}).natural !== 'beach' || !f.geometry || f.geometry.length < 4) continue;
    const pts = projectRing(f.geometry);
    const shape = new THREE.Shape();
    shape.moveTo(pts[0].x, -pts[0].y);
    for (let i = 1; i < pts.length - 1; i++) shape.lineTo(pts[i].x, -pts[i].y);
    shape.closePath();
    let geo;
    try { geo = new THREE.ShapeGeometry(shape); } catch (e) { continue; }
    if (!geo.attributes.position || geo.attributes.position.count < 3) continue;
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    // OSM ring winding is arbitrary — flip any downward-facing triangle
    for (let t = 0; t + 2 < pos.count; t += 3) {
      const ax = pos.getX(t), ay = pos.getY(t), az = pos.getZ(t);
      const bx = pos.getX(t + 1), by = pos.getY(t + 1), bz = pos.getZ(t + 1);
      const cx = pos.getX(t + 2), cy = pos.getY(t + 2), cz = pos.getZ(t + 2);
      const ny = (bz - az) * (cx - ax) - (bx - ax) * (cz - az);
      if (ny < 0) { pos.setXYZ(t + 1, cx, cy, cz); pos.setXYZ(t + 2, bx, by, bz); }
    }
    // Emit whole triangles; skip those fully below the waterline so the sand
    // sheet never pokes through the sea as offshore banding.
    for (let t = 0; t + 2 < pos.count; t += 3) {
      let above = false;
      const ys = [];
      for (let k = 0; k < 3; k++) {
        const x = pos.getX(t + k), z = pos.getZ(t + k);
        const raw = getTerrainElevation(x, z);
        const base = surfY(x, z, Number.isFinite(raw) ? raw : -0.6);
        ys.push({ x, z, y: Math.max(base, -0.6) + SAND_LIFT });
        if (base > 0.05) above = true;
      }
      if (!above) continue;
      for (const v of ys) pushSandVert(v.x, v.z, v.y);
    }
    osmBeaches++;
    geo.dispose();
  }

  // ---- Hard-coast exclusion: OSM quays, piers, breakwaters + the port basin.
  // Engineered waterfronts are never sand — without this the band claims the
  // marina quay aprons and the harbour shallows.
  const hardSegs = [], hardPolys = [];
  for (const f of (naturalData.waterAndCoast || [])) {
    const mm = (f.tags || {}).man_made;
    if (mm !== 'quay' && mm !== 'pier' && mm !== 'breakwater' && mm !== 'groyne') continue;
    if (!f.geometry || f.geometry.length < 2) continue;
    const pts = projectRing(f.geometry);
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const p of pts) {
      if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
      if (p.y < minZ) minZ = p.y; if (p.y > maxZ) maxZ = p.y;
    }
    const rec = { pts, minX, maxX, minZ, maxZ };
    hardSegs.push(rec);
    if (pts.length > 3 && pts[0].distanceTo(pts[pts.length - 1]) < 0.5) hardPolys.push(rec);
  }
  const HARDBUF = 14;
  const segDist2 = (x, z, ax, az, bx, bz) => {
    const dx = bx - ax, dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
    const px = ax + t * dx - x, pz = az + t * dz - z;
    return px * px + pz * pz;
  };
  const ptInPoly = (x, z, pts) => {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i].x, zi = pts[i].y, xj = pts[j].x, zj = pts[j].y;
      if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
    }
    return inside;
  };
  const inHarborBasin = (x, z) => x > -470 && x < 1010 && z > 235 && z < 2620;
  const isHardWaterfront = (x, z) => {
    if (inHarborBasin(x, z)) return true;
    for (const r of hardSegs) {
      if (x < r.minX - HARDBUF || x > r.maxX + HARDBUF || z < r.minZ - HARDBUF || z > r.maxZ + HARDBUF) continue;
      for (let s = 0; s + 1 < r.pts.length; s++) {
        if (segDist2(x, z, r.pts[s].x, r.pts[s].y, r.pts[s + 1].x, r.pts[s + 1].y) < HARDBUF * HARDBUF) return true;
      }
    }
    for (const r of hardPolys) {
      if (x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ && ptInPoly(x, z, r.pts)) return true;
    }
    return false;
  };

  // ---- 2) Procedural shoreline sand band ----
  // Scan the coastal strip; sand = low land cells that slope gently into open water.
  const GX0 = -2600, GX1 = 2600, GZ0 = 300, GZ1 = 2350, GSTEP = 6;
  const gcols = Math.floor((GX1 - GX0) / GSTEP) + 1;
  const grows = Math.floor((GZ1 - GZ0) / GSTEP) + 1;
  const elevGrid = new Float32Array(gcols * grows);
  for (let j = 0; j < grows; j++) {
    for (let i = 0; i < gcols; i++) {
      elevGrid[j * gcols + i] = getTerrainElevation(GX0 + i * GSTEP, GZ0 + j * GSTEP);
    }
  }
  const elevAt = (i, j) => (i < 0 || j < 0 || i >= gcols || j >= grows) ? 99 : elevGrid[j * gcols + i];

  // water reachability: flood fill the sea from grid borders through elev<0.3
  const isWater = new Uint8Array(gcols * grows);
  const wq = [];
  for (let i = 0; i < gcols; i++) {
    for (const j of [0, grows - 1]) {
      if (elevAt(i, j) < 0.3 && !isWater[j * gcols + i]) { isWater[j * gcols + i] = 1; wq.push([i, j]); }
    }
  }
  for (let j = 0; j < grows; j++) {
    for (const i of [0, gcols - 1]) {
      if (elevAt(i, j) < 0.3 && !isWater[j * gcols + i]) { isWater[j * gcols + i] = 1; wq.push([i, j]); }
    }
  }
  while (wq.length) {
    const [i, j] = wq.pop();
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const ni = i + di, nj = j + dj;
      if (ni < 0 || nj < 0 || ni >= gcols || nj >= grows) continue;
      const idx = nj * gcols + ni;
      if (!isWater[idx] && elevGrid[idx] < 0.3) { isWater[idx] = 1; wq.push([ni, nj]); }
    }
  }

  // distance-to-open-water transform (BFS, in cells)
  const DINF = 0xffff;
  const dist = new Uint16Array(gcols * grows).fill(DINF);
  const dq = [];
  for (let idx = 0; idx < isWater.length; idx++) {
    if (isWater[idx]) { dist[idx] = 0; dq.push(idx); }
  }
  let qh = 0;
  while (qh < dq.length) {
    const idx = dq[qh++];
    const i = idx % gcols, j = (idx / gcols) | 0;
    const d = dist[idx] + 1;
    if (d > 16) continue; // only need ~16 cells (96 m) of range
    if (i > 0 && dist[idx - 1] > d) { dist[idx - 1] = d; dq.push(idx - 1); }
    if (i < gcols - 1 && dist[idx + 1] > d) { dist[idx + 1] = d; dq.push(idx + 1); }
    if (j > 0 && dist[idx - gcols] > d) { dist[idx - gcols] = d; dq.push(idx - gcols); }
    if (j < grows - 1 && dist[idx + gcols] > d) { dist[idx + gcols] = d; dq.push(idx + gcols); }
  }

  // sand test: low land within 96 m of open water, reached along a gentle
  // downhill path (no step > 1.2 m) — beaches pass, quay walls fail.
  const isSandCell = (i, j) => {
    const idx = j * gcols + i;
    const e = elevGrid[idx];
    if (e < -0.5 || e > 4.4 || dist[idx] > 15) return false;
    if (isHardWaterfront(GX0 + i * GSTEP, GZ0 + j * GSTEP)) return false;
    if (isWater[idx]) return true; // shallow seafloor near the shore — sand shelf
    // walk downhill toward the water
    let ci = i, cj = j, ce = e;
    for (let step = 0; step < 24; step++) {
      // steepest descent neighbour
      let bi = ci, bj = cj, be = ce;
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const ne = elevAt(ci + di, cj + dj);
        if (ne < be) { be = ne; bi = ci + di; bj = cj + dj; }
      }
      const drop = ce - be;
      if (drop > 1.6) return false; // quay wall / cliff — not a beach
      ci = bi; cj = bj; ce = be;
      if (isWater[cj * gcols + ci] || ce < 0.3) return true;
      if (be >= ce) break;
    }
    return false;
  };

  const sandSpots = []; // land sand cells — used to plant beach parasols on real sand
  let bandCells = 0;
  for (let j = 0; j < grows - 1; j++) {
    for (let i = 0; i < gcols - 1; i++) {
      if (!isSandCell(i, j)) continue;
      // emit a cell quad (skip where all 4 corners rise above beach height)
      const x0 = GX0 + i * GSTEP, x1 = x0 + GSTEP;
      const z0 = GZ0 + j * GSTEP, z1 = z0 + GSTEP;
      const y00 = elevAt(i, j), y10 = elevAt(i + 1, j), y01 = elevAt(i, j + 1), y11 = elevAt(i + 1, j + 1);
      if (Math.min(y00, y10, y01, y11) > 4.4) continue;
      if (Math.max(y00, y10, y01, y11) < 0.05) continue; // fully submerged — no offshore banding
      bandCells++;
      if (Math.max(y00, y10, y01, y11) > 0.45) sandSpots.push([x0 + GSTEP * 0.5, z0 + GSTEP * 0.5]);
      const p00 = [x0, Math.min(Math.max(surfY(x0, z0, y00), -0.8), 4.6) + SAND_LIFT, z0];
      const p10 = [x1, Math.min(Math.max(surfY(x1, z0, y10), -0.8), 4.6) + SAND_LIFT, z0];
      const p01 = [x0, Math.min(Math.max(surfY(x0, z1, y01), -0.8), 4.6) + SAND_LIFT, z1];
      const p11 = [x1, Math.min(Math.max(surfY(x1, z1, y11), -0.8), 4.6) + SAND_LIFT, z1];
      pushSandVert(p00[0], p00[2], p00[1]);
      pushSandVert(p01[0], p01[2], p01[1]);
      pushSandVert(p10[0], p10[2], p10[1]);
      pushSandVert(p10[0], p10[2], p10[1]);
      pushSandVert(p01[0], p01[2], p01[1]);
      pushSandVert(p11[0], p11[2], p11[1]);
    }
  }

  if (verts.length === 0) return group;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  const tex = createSandTextureSet();
  const mat = new THREE.MeshStandardMaterial({
    map: tex.map,
    normalMap: tex.normalMap,
    normalScale: new THREE.Vector2(0.6, 0.6),
    vertexColors: true,
    roughness: 0.96,
    metalness: 0.0,
    polygonOffset: true,
    polygonOffsetFactor: -1.2,
    polygonOffsetUnits: -1.2
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.name = 'malaga_beach_sand_mesh';
  group.add(mesh);
  group.userData.sandSpots = sandSpots;
  scene.add(group);
  console.log(`Beach sand: ${osmBeaches} OSM polygons, ${bandCells} shoreline band cells (${verts.length / 3} verts)`);
  return group;
}

/**
 * Quay & harbour surfaces: OSM man_made=quay/pier/breakwater footprints rendered
 * as paved aprons (the real Muelle Uno promenade is a wide paved quay, not a
 * narrow street), pontoon fingers as floating dock strips and breakwaters as
 * rock decks — draped on the rendered ground like the roads and sand.
 */
export function buildQuaySurfaces(scene, naturalData) {
  const group = new THREE.Group();
  group.name = 'malaga_quay_surfaces';
  const groundY = makeGroundSampler(scene);
  const UV_TILE = 1 / 6;

  const apronCol = new THREE.Color(0.80, 0.78, 0.74); // light quay concrete
  const dockCol = new THREE.Color(0.68, 0.68, 0.66);  // pontoon concrete
  const rockCol = new THREE.Color(0.48, 0.47, 0.45);  // breakwater stone
  const tmp = new THREE.Color();

  const quayVerts = [], quayCols = [], quayUvs = [];
  const stripVerts = [], stripCols = [];

  const pushDeckVert = (x, z, lift, tint) => {
    const g = groundY(x, z);
    const base = g === null ? getTerrainElevation(x, z) : g;
    const y = (Number.isFinite(base) ? base : -0.5) + lift;
    quayVerts.push(x, y, z);
    const j = 0.97 + 0.05 * Math.sin(x * 0.41 + z * 0.29);
    tmp.copy(tint).multiplyScalar(j);
    quayCols.push(tmp.r, tmp.g, tmp.b);
    quayUvs.push(x * UV_TILE, z * UV_TILE);
    return y;
  };

  let aprons = 0, fingers = 0;
  for (const f of (naturalData.waterAndCoast || [])) {
    const mm = (f.tags || {}).man_made;
    if (mm !== 'quay' && mm !== 'pier' && mm !== 'breakwater' && mm !== 'groyne') continue;
    if (!f.geometry || f.geometry.length < 2) continue;
    const pts = projectRing(f.geometry);
    const closed = pts.length > 3 && pts[0].distanceTo(pts[pts.length - 1]) < 0.5;
    const tint = mm === 'breakwater' || mm === 'groyne' ? rockCol : mm === 'pier' ? dockCol : apronCol;

    if (closed) {
      // ---- paved apron: ring -> shape -> drape (same recipe as beach sand)
      const shape = new THREE.Shape();
      shape.moveTo(pts[0].x, -pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) shape.lineTo(pts[i].x, -pts[i].y);
      shape.closePath();
      let geo;
      try { geo = new THREE.ShapeGeometry(shape); } catch (e) { continue; }
      geo.rotateX(-Math.PI / 2);
      const pos = geo.attributes.position;
      for (let t = 0; t + 2 < pos.count; t += 3) {
        // flip any downward-facing triangle (ring winding is arbitrary)
        const ax = pos.getX(t), ay = pos.getY(t), az = pos.getZ(t);
        const bx = pos.getX(t + 1), by = pos.getY(t + 1), bz = pos.getZ(t + 1);
        const cx = pos.getX(t + 2), cy = pos.getY(t + 2), cz = pos.getZ(t + 2);
        const ny = (bz - az) * (cx - ax) - (bx - ax) * (cz - az);
        if (ny < 0) { pos.setXYZ(t + 1, cx, cy, cz); pos.setXYZ(t + 2, bx, by, bz); }
      }
      for (let t = 0; t + 2 < pos.count; t += 3) {
        let above = false;
        for (let k = 0; k < 3; k++) {
          const g = groundY(pos.getX(t + k), pos.getZ(t + k));
          const e = g === null ? getTerrainElevation(pos.getX(t + k), pos.getZ(t + k)) : g;
          if (Number.isFinite(e) && e > 0.05) above = true;
        }
        if (!above) continue; // fully submerged corner of the ring
        for (let k = 0; k < 3; k++) pushDeckVert(pos.getX(t + k), pos.getZ(t + k), 0.10, tint);
      }
      geo.dispose();
      aprons++;
    } else {
      // ---- floating pontoon / quay-edge finger: 4.5 m strip, water level
      const w = mm === 'pier' ? 2.4 : 3.0; // half width
      for (let s = 0; s + 1 < pts.length; s++) {
        const a = pts[s], b = pts[s + 1];
        const dx = b.x - a.x, dz = b.y - a.y;
        const len = Math.hypot(dx, dz);
        if (len < 0.5) continue;
        const nx = -dz / len * w, nz = dx / len * w;
        const y = 0.42;
        const v = (x, z) => { stripVerts.push(x, y, z); const j = 0.96 + 0.06 * Math.sin(x * 0.53 + z * 0.31); tmp.copy(tint).multiplyScalar(j); stripCols.push(tmp.r, tmp.g, tmp.b); };
        // CCW-up triangles (L0,L1,R0) (R0,L1,R1)
        v(a.x + nx, a.y + nz); v(b.x + nx, b.y + nz); v(a.x - nx, a.y - nz);
        v(a.x - nx, a.y - nz); v(b.x + nx, b.y + nz); v(b.x - nx, b.y - nz);
        fingers++;
      }
    }
  }

  const tex = createRoadTextureSets();
  if (quayVerts.length) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(quayVerts, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(quayCols, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(quayUvs, 2));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
      map: tex.paving.map,
      normalMap: tex.paving.normalMap,
      normalScale: new THREE.Vector2(0.5, 0.5),
      vertexColors: true,
      roughness: 0.88,
      polygonOffset: true,
      polygonOffsetFactor: -1.4,
      polygonOffsetUnits: -1.4
    }));
    mesh.receiveShadow = true;
    mesh.name = 'malaga_quay_deck';
    group.add(mesh);
  }
  if (stripVerts.length) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(stripVerts, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(stripCols, 3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.85,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1
    }));
    mesh.name = 'malaga_pontoon_fingers';
    group.add(mesh);
  }
  scene.add(group);
  console.log(`Quay surfaces: ${aprons} aprons, ${fingers} finger segments`);
  return group;
}

/**
 * Mediterranean Vegetation: Instanced Palm trees along Malagueta & parks, and green trees in hills
 */
export function buildVegetation(scene, parksData, landmarksList) {
  const palmPositions = [];
  const greenPositions = [];

  // 1. Palm trees along La Malagueta Beach & Paseo Marítimo Pablo Ruiz Picasso
  // Beach promenade runs along the southern coast around z = +1200
  for (let x = -1400; x <= 1200; x += 45) {
    // Add palms along the beachfront promenade
    const yBeach = 1200 + Math.sin(x * 0.005) * 40;
    palmPositions.push([x + (Math.random() - 0.5) * 15, yBeach + (Math.random() - 0.5) * 15]);
  }

  // Palms around Alcazaba & Cathedral gardens
  for (let i = 0; i < 60; i++) {
    const angle = (i / 60) * Math.PI * 2;
    const r = 180 + Math.random() * 120;
    const px = -550 + Math.cos(angle) * r;
    const py = -50 + Math.sin(angle) * r;
    palmPositions.push([px, py]);
  }

  // 2. Green trees in Gibralfaro Park and Sancha hill
  for (let i = 0; i < 180; i++) {
    const angle = Math.random() * Math.PI * 2;
    const r = Math.random() * 450;
    const gx = 1150 + Math.cos(angle) * r;
    const gy = -180 + Math.sin(angle) * r;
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

  // Drop any tree that landed on water (fixed promenade arc dips into the bay)
  const onLand = ([x, y]) => getTerrainElevation(x, y) > 0.3;
  const palmsOnLand = palmPositions.filter(onLand);
  const greensOnLand = greenPositions.filter(onLand);

  // Shared wind time uniform (updated in the render loop)
  const windTime = { value: 0 };
  function applyWind(mat) {
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = windTime;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uTime;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          #ifdef USE_INSTANCING
            float swayPhase = instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.11;
            float sway = sin(uTime * 1.6 + swayPhase) * 0.055 + sin(uTime * 2.8 + swayPhase * 1.7) * 0.025;
            float swayH = max(position.y, 0.0);
            transformed.x += sway * swayH * 0.35;
            transformed.z += sway * swayH * 0.22;
          #endif
        `);
    };
    mat.customProgramCacheKey = () => 'veg-wind';
  }

  // Build Palm Tree geometry (tapered trunk + drooping frond strips)
  const palmGeo = createPalmTreeGeometry();
  const palmMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.85,
    metalness: 0.0,
    side: THREE.DoubleSide,
    envMapIntensity: 0.5
  });
  applyWind(palmMat);

  let palmMesh = null;
  if (palmGeo && palmsOnLand.length > 0) {
    palmMesh = new THREE.InstancedMesh(palmGeo, palmMat, palmsOnLand.length);
    const dummy = new THREE.Object3D();

    palmsOnLand.forEach(([x, y], idx) => {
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

  // Build hill/park tree geometry (Mediterranean pine canopy)
  const greenGeo = createSpeciesGeometry('pine');
  const greenMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.88,
    metalness: 0.0,
    envMapIntensity: 0.5,
    map: getLeafClusterTexture(),
    alphaTest: 0.42,
    side: THREE.DoubleSide
  });
  applyWind(greenMat);

  let greenMesh = null;
  if (greenGeo && greensOnLand.length > 0) {
    greenMesh = new THREE.InstancedMesh(greenGeo, greenMat, greensOnLand.length);
    const dummy = new THREE.Object3D();
    greensOnLand.forEach(([x, y], idx) => {
      const elev = getTerrainElevation(x, y);
      dummy.position.set(x, elev, y);
      dummy.rotation.y = Math.random() * Math.PI * 2;
      const scale = 0.9 + Math.random() * 0.6;
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      greenMesh.setMatrixAt(idx, dummy.matrix);
    });
    greenMesh.castShadow = true;
    greenMesh.customDepthMaterial = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: getLeafClusterTexture(),
      alphaTest: 0.42
    });
    greenMesh.name = 'malaga_green_trees';
    scene.add(greenMesh);
  }

  return { palmMesh, greenMesh, windTime };
}

function paintGeometry(geo, color) {
  const pos = geo.attributes.position;
  const cols = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    cols[i * 3] = color.r;
    cols[i * 3 + 1] = color.g;
    cols[i * 3 + 2] = color.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return geo;
}

// Shared alpha texture for card foliage: a white leaf-cluster alpha shape so
// card quads read as foliage. The 20x20 px bottom-left corner is kept opaque
// white — non-card parts (trunks, fruit) get uv (0.05,0.05) mapped there.
let _leafTex = null;
function getLeafClusterTexture() {
  if (_leafTex) return _leafTex;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  // opaque corner for non-foliage parts (uv 0.05,0.05 lands here)
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 108, 20, 20);
  // leaf cluster: irregular white blobs with soft alpha edges
  let s = 12345;
  const lr = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < 26; i++) {
    const a = lr() * Math.PI * 2;
    const r = lr() * 34;
    const x = 64 + Math.cos(a) * r;
    const y = 58 + Math.sin(a) * r * 0.9;
    const rad = 9 + lr() * 15;
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    const alpha = 0.55 + lr() * 0.45;
    g.addColorStop(0, `rgba(255,255,255,${alpha})`);
    g.addColorStop(0.7, `rgba(255,255,255,${alpha * 0.7})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  _leafTex = new THREE.CanvasTexture(c);
  _leafTex.colorSpace = THREE.SRGBColorSpace;
  return _leafTex;
}

// uv rect inside the leaf-cluster region of the texture
const LEAF_UV = { u0: 0.16, u1: 0.84, v0: 0.08, v1: 0.92 };

/**
 * Card foliage: `n` alpha-tested quads scattered on an ellipsoid shell.
 * Normals point outward from the canopy centre (volumetric lighting);
 * vertex colours carry per-card jitter + darker interior/underside AO.
 */
function leafCards(cx, cy, cz, rx, ry, rz, n, colA, colB, seed) {
  let s = seed;
  const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const positions = [], normals = [], colors = [], uvs = [], indices = [];
  const tmp = new THREE.Vector3(), nrm = new THREE.Vector3(), a1 = new THREE.Vector3(), a2 = new THREE.Vector3();
  const UP = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < n; i++) {
    // random direction; bias slightly to the outer shell (r .72-1.0)
    const th = rand() * Math.PI * 2, ph = Math.acos(2 * rand() - 1);
    const dir = tmp.set(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th));
    const sh = 0.72 + rand() * 0.3;
    const px = cx + dir.x * rx * sh, py = cy + dir.y * ry * sh, pz = cz + dir.z * rz * sh;
    nrm.copy(dir).normalize();
    a1.crossVectors(nrm, Math.abs(nrm.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : UP).normalize();
    a2.crossVectors(nrm, a1).normalize();
    const half = (0.55 + rand() * 0.5) * Math.max(rx, rz) * 0.45;
    const rot = rand() * Math.PI * 2;
    a1.applyAxisAngle(nrm, rot);
    a2.applyAxisAngle(nrm, rot);
    const base = positions.length / 3;
    for (const [u, v, sx, sy] of [[0, 0, -1, -1], [1, 0, 1, -1], [1, 1, 1, 1], [0, 1, -1, 1]]) {
      positions.push(px + (a1.x * sx + a2.x * sy) * half, py + (a1.y * sx + a2.y * sy) * half, pz + (a1.z * sx + a2.z * sy) * half);
      normals.push(nrm.x, nrm.y, nrm.z);
      uvs.push(LEAF_UV.u0 + u * (LEAF_UV.u1 - LEAF_UV.u0), LEAF_UV.v0 + v * (LEAF_UV.v1 - LEAF_UV.v0));
      // colour: lerp A→B per card, darker on the underside/interior
      const t = rand();
      const ao = 0.62 + 0.38 * Math.max(0, dir.y * 0.7 + sh * 0.4);
      colors.push(
        (colA.r + (colB.r - colA.r) * t) * ao,
        (colA.g + (colB.g - colA.g) * t) * ao,
        (colA.b + (colB.b - colA.b) * t) * ao
      );
    }
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  return g.toNonIndexed();
}

// Non-card parts get uv pinned to the opaque corner of the leaf texture.
function pinUV(geo) {
  const uv = geo.attributes.uv;
  if (uv) for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.05, 0.05);
  return geo;
}

function createPalmTreeGeometry() {
  const geos = [];
  const trunkColor = new THREE.Color().setRGB(0.46, 0.34, 0.21, THREE.SRGBColorSpace);
  const frondA = new THREE.Color().setRGB(0.17, 0.43, 0.18, THREE.SRGBColorSpace);
  const frondB = new THREE.Color().setRGB(0.24, 0.52, 0.22, THREE.SRGBColorSpace);
  const deadCol = new THREE.Color().setRGB(0.42, 0.3, 0.16, THREE.SRGBColorSpace);

  // Curved trunk: 4 stacked tapered segments with a gentle lean
  const lean = 0.16;
  for (let i = 0; i < 4; i++) {
    const seg = new THREE.CylinderGeometry(0.16 + i * 0.045, 0.20 + i * 0.055, 2.15, 7, 1);
    seg.translate(lean * i * i * 0.5, 1.05 + i * 2.05, 0);
    pinUV(seg);
    paintGeometry(seg, trunkColor);
    geos.push(toNonIndexedSafe(seg));
  }
  const topX = lean * 3 * 3 * 0.5, topY = 8.35;

  // Frond: a drooping, V-folded strip built from quads along +x
  function makeFrond(len, droop, colA, colB) {
    const positions = [];
    const colors = [];
    const segs = 6;
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      pts.push({
        x: 0.25 + t * len,
        y: topY + Math.sin(t * Math.PI * 0.5) * 0.6 - t * t * droop,
        w: 0.42 * (1 - t * 0.78)
      });
    }
    for (let i = 0; i < segs; i++) {
      const a = pts[i], b = pts[i + 1];
      const c = i % 2 === 0 ? colA : colB;
      const quad = [
        [a.x, a.y, -a.w], [a.x, a.y + 0.06, 0], [b.x, b.y, -b.w],
        [a.x, a.y + 0.06, 0], [b.x, b.y + 0.04, 0], [b.x, b.y, -b.w],
        [a.x, a.y, a.w], [b.x, b.y, b.w], [a.x, a.y + 0.06, 0],
        [a.x, a.y + 0.06, 0], [b.x, b.y, b.w], [b.x, b.y + 0.04, 0]
      ];
      for (const p of quad) {
        positions.push(p[0], p[1], p[2]);
        colors.push(c.r, c.g, c.b);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    const uv = new Float32Array((positions.length / 3) * 2).fill(0.05);
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.computeVertexNormals();
    return g;
  }

  // Live fronds: two tiers — 8 upright + 6 drooping
  const crown = makeFrond(3.6, 1.9, frondA, frondB);
  for (let i = 0; i < 8; i++) {
    const f = crown.clone();
    f.rotateY((i / 8) * Math.PI * 2 + (i % 2) * 0.15);
    f.rotateZ(0.30 + 0.10 * Math.sin(i * 2.1));
    f.translate(topX, 0, 0);
    geos.push(f);
  }
  const skirt = makeFrond(3.1, 2.9, frondB, frondA);
  for (let i = 0; i < 6; i++) {
    const f = skirt.clone();
    f.rotateY((i / 6) * Math.PI * 2 + 0.35);
    f.translate(topX, 0, 0);
    geos.push(f);
  }
  // Dead frond skirt hanging straight down under the crown
  const dead = makeFrond(1.9, 4.6, deadCol, deadCol);
  for (let i = 0; i < 5; i++) {
    const f = dead.clone();
    f.rotateY((i / 5) * Math.PI * 2 + 0.7);
    f.translate(topX, 0, 0);
    geos.push(f);
  }
  // Date clusters under the crown
  const dateCol = new THREE.Color().setRGB(0.75, 0.45, 0.12, THREE.SRGBColorSpace);
  for (const [dx, dz] of [[0.5, 0.3], [-0.4, 0.45], [0.1, -0.5]]) {
    const d = new THREE.IcosahedronGeometry(0.28, 0);
    d.translate(topX + dx, topY - 0.5, dz);
    pinUV(d);
    paintGeometry(d, dateCol);
    geos.push(toNonIndexedSafe(d));
  }

  return mergeGeometries(geos, false);
}

function createGreenTreeGeometry() {
  const geos = [];
  const trunkColor = new THREE.Color().setRGB(0.4, 0.3, 0.2, THREE.SRGBColorSpace);
  const canopyA = new THREE.Color().setRGB(0.22, 0.4, 0.17, THREE.SRGBColorSpace);
  const canopyB = new THREE.Color().setRGB(0.27, 0.46, 0.2, THREE.SRGBColorSpace);
  const canopyC = new THREE.Color().setRGB(0.19, 0.35, 0.15, THREE.SRGBColorSpace);

  // Trunk (indexed) and canopy (PolyhedronGeometry is non-indexed): normalize
  // both to non-indexed with identical attributes or mergeGeometries returns null.
  const trunkGeo = new THREE.CylinderGeometry(0.22, 0.38, 3.0, 6);
  trunkGeo.translate(0, 1.5, 0);
  trunkGeo.deleteAttribute('uv');
  paintGeometry(trunkGeo, trunkColor);
  geos.push(toNonIndexedSafe(trunkGeo));

  // Clustered canopy blobs
  const blobs = [
    { r: 2.3, x: 0, y: 4.6, z: 0, color: canopyA },
    { r: 1.7, x: 1.4, y: 4.0, z: 0.7, color: canopyB },
    { r: 1.6, x: -1.3, y: 4.2, z: -0.7, color: canopyC },
    { r: 1.4, x: 0.2, y: 5.9, z: -0.4, color: canopyB }
  ];
  for (const b of blobs) {
    const g = new THREE.IcosahedronGeometry(b.r, 1);
    g.deleteAttribute('uv');
    g.translate(b.x, b.y, b.z);
    paintGeometry(g, b.color);
    geos.push(toNonIndexedSafe(g));
  }

  return mergeGeometries(geos, false);
}

function toNonIndexedSafe(geo) {
  return geo.index ? geo.toNonIndexed() : geo;
}

/**
 * Water features: Sea, Port, Guadalmedina River, and Marina piers
 */
export function buildWaterFeatures(scene, naturalData, roadsData = null) {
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

    // Rivers/streams are centerline ways — handled by buildGuadalmedina below
    // (closing them into Shape polygons makes ugly triangle fans).
    // Coastline ways are also open lines: closing them produces huge glassy
    // sheets over the sea, which the Water plane already covers.
    if (item.tags?.natural !== 'water') continue;

    const points2D = projectRing(item.geometry);

    // Sea-level basins (harbor dársenas, lagoons at the shore) are redundant
    // with the animated Water plane — only keep genuinely elevated inland
    // water: fountains, ponds and lakes.
    let eSum = 0;
    for (const p of points2D) eSum += getTerrainElevation(p.x, p.y);
    if (eSum / points2D.length < 1.0) continue;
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
    // Drape water polygons on the terrain (sea-level water stays at y=0.8,
    // inland ponds/rivers follow the LiDAR elevation instead of hiding underground)
    const wpos = geo.attributes.position;
    for (let wi = 0; wi < wpos.count; wi++) {
      const wx = wpos.getX(wi), wz = wpos.getZ(wi);
      wpos.setY(wi, Math.max(0.8, getTerrainElevation(wx, wz) + 0.22));
    }
    geo.computeVertexNormals();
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

  buildGuadalmedina(scene, naturalData, waterMat, roadsData);
}

/**
 * The Guadalmedina channel — the real river is a wide concrete-channelled bed
 * through the city centre, mostly dry with a thin stream. We build a trapezoid
 * ribbon: sloped stone banks, concrete bed, thin central water strip.
 */
export function getGuadalmedinaLine(naturalData) {
  let best = null;
  for (const item of (naturalData.waterAndCoast || [])) {
    if (item.tags?.waterway !== 'river') continue;
    if (!item.geometry || item.geometry.length < 10) continue;
    if (!best || item.geometry.length > best.geometry.length) best = item;
  }
  if (!best) return null;
  let pts = best.geometry.map(([lon, lat]) => {
    const [x, z] = projectToLocal(lon, lat);
    return new THREE.Vector2(x, z);
  });
  // Chaikin smoothing ×2 — the OSM way is coarse
  for (let s = 0; s < 2; s++) {
    const out = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      out.push(new THREE.Vector2(a.x * 0.75 + b.x * 0.25, a.y * 0.75 + b.y * 0.25));
      out.push(new THREE.Vector2(a.x * 0.25 + b.x * 0.75, a.y * 0.25 + b.y * 0.75));
    }
    out.push(pts[pts.length - 1]);
    pts = out;
  }
  const line = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
    const tx = next.x - prev.x, tz = next.y - prev.y;
    const tl = Math.hypot(tx, tz) || 1;
    const nx = -tz / tl, nz = tx / tl;
    const bedY = getTerrainElevation(p.x, p.y);
    const bankY = Math.max(
      bedY + 2.4,
      getTerrainElevation(p.x + nx * 33, p.y + nz * 33),
      getTerrainElevation(p.x - nx * 33, p.y - nz * 33)
    );
    line.push({ x: p.x, z: p.y, nx, nz, bedY, bankY });
  }
  return line;
}

function buildGuadalmedina(scene, naturalData, waterMat, roadsData = null) {
  const line = getGuadalmedinaLine(naturalData);
  if (!line || line.length < 2) return;

  const BED = 26, BANK = 33;   // half-widths: 52 m bed, 66 m total corridor
  // Cross-section verts per station: bankL, bedL, bedR, bankR
  const pos = [], col = [], idx = [];
  const cBed = new THREE.Color(0xa8a49a);   // sun-bleached concrete bed
  const cWall = new THREE.Color(0x8d8779);  // stone-clad banks
  const push = (x, y, z, c) => { pos.push(x, y, z); col.push(c.r, c.g, c.b); return pos.length / 3 - 1; };
  for (let i = 0; i < line.length; i++) {
    const p = line[i];
    push(p.x - p.nx * BANK, p.bankY + 0.15, p.z - p.nz * BANK, cWall);
    push(p.x - p.nx * BED, p.bedY + 0.06, p.z - p.nz * BED, cBed);
    push(p.x + p.nx * BED, p.bedY + 0.06, p.z + p.nz * BED, cBed);
    push(p.x + p.nx * BANK, p.bankY + 0.15, p.z + p.nz * BANK, cWall);
    if (i > 0) {
      const b = i * 4;
      for (let k = 0; k < 3; k++) {
        idx.push(b + k, b - 4 + k + 1, b - 4 + k, b + k, b + k + 1, b - 4 + k + 1);
      }
    }
  }
  const chanGeo = new THREE.BufferGeometry();
  chanGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  chanGeo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  chanGeo.setIndex(idx);
  chanGeo.computeVertexNormals();
  const chanMesh = new THREE.Mesh(chanGeo, new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.95, metalness: 0
  }));
  chanMesh.receiveShadow = true;
  scene.add(chanMesh);

  // Thin central stream — the channel is mostly dry, water hugs the middle
  const wpos = [], widx = [];
  for (let i = 0; i < line.length; i++) {
    const p = line[i];
    wpos.push(p.x - p.nx * 4.5, p.bedY + 0.32, p.z - p.nz * 4.5);
    wpos.push(p.x + p.nx * 4.5, p.bedY + 0.32, p.z + p.nz * 4.5);
    if (i > 0) {
      const b = i * 2;
      widx.push(b, b - 1, b - 2, b, b + 1, b - 1);
    }
  }
  const wGeo = new THREE.BufferGeometry();
  wGeo.setAttribute('position', new THREE.Float32BufferAttribute(wpos, 3));
  wGeo.setIndex(widx);
  wGeo.computeVertexNormals();
  const wMesh = new THREE.Mesh(wGeo, waterMat);
  scene.add(wMesh);

  if (!roadsData) return;

  // ---- Bank-top parapet walls with gaps where roads cross -----------------
  // Spatial hash of every road vertex so we can punch gaps at crossings.
  const CELL = 14;
  const roadHash = new Map();
  const addRoadPt = (x, z) => {
    const k = `${Math.floor(x / CELL)},${Math.floor(z / CELL)}`;
    let arr = roadHash.get(k);
    if (!arr) { arr = []; roadHash.set(k, arr); }
    arr.push(x, z);
  };
  let footCross = null;
  for (const road of (roadsData.roads || [])) {
    if (!road.geometry || road.geometry.length < 2) continue;
    for (const [lon, lat] of road.geometry) {
      const [x, z] = projectToLocal(lon, lat);
      addRoadPt(x, z);
      // remember footway/pedestrian crossings for the pasarela
      if (!footCross && (road.highway === 'footway' || road.highway === 'path' || road.highway === 'pedestrian')) {
        for (let i = 0; i < line.length; i++) {
          const p = line[i];
          const d = (p.x - x) * (p.x - x) + (p.z - z) * (p.z - z);
          if (d < 24 * 24) { footCross = { i, x, z }; break; }
        }
      }
    }
  }
  const roadNear = (x, z, r) => {
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL), rc = Math.ceil(r / CELL);
    for (let i = -rc; i <= rc; i++) {
      for (let j = -rc; j <= rc; j++) {
        const arr = roadHash.get(`${cx + i},${cz + j}`);
        if (!arr) continue;
        for (let k = 0; k < arr.length; k += 2) {
          const dx = arr[k] - x, dz = arr[k + 1] - z;
          if (dx * dx + dz * dz < r * r) return true;
        }
      }
    }
    return false;
  };

  const railGeos = [];
  for (const side of [-1, 1]) {
    for (let i = 1; i < line.length; i++) {
      const a = line[i - 1], b = line[i];
      const ax = a.x + a.nx * BANK * side, az = a.z + a.nz * BANK * side;
      const bx = b.x + b.nx * BANK * side, bz = b.z + b.nz * BANK * side;
      const mx = (ax + bx) / 2, mz = (az + bz) / 2;
      // gap only at real crossings: a road vertex inside the bed, near the
      // centerline (riverside roads run parallel and never reach the middle)
      const cxm = (a.x + b.x) / 2, czm = (a.z + b.z) / 2;
      if (roadNear(cxm, czm, 28)) continue;
      const len = Math.hypot(bx - ax, bz - az);
      if (len < 0.5 || len > 40) continue;
      const yTop = Math.max(a.bankY, b.bankY) + 1.05;
      const yBot = Math.min(a.bankY, b.bankY) + 0.05;
      const g = new THREE.BoxGeometry(0.45, yTop - yBot, len + 0.2);
      g.rotateY(Math.atan2(bx - ax, bz - az));
      g.translate(mx, (yTop + yBot) / 2, mz);
      railGeos.push(g);
    }
  }
  const railMat = new THREE.MeshStandardMaterial({ color: 0x9a9385, roughness: 0.85 });
  const mergedRail = safeMergeGeometries(railGeos, 'river-rails');
  if (mergedRail) {
    const railMesh = new THREE.Mesh(mergedRail, railMat);
    railMesh.castShadow = true;
    railMesh.receiveShadow = true;
    scene.add(railMesh);
  }

  // ---- Pasarela: modern footbridge where a footway crosses ----------------
  if (footCross) {
    const p = line[footCross.i];
    const g = new THREE.Group();
    g.name = 'malaga_pasarela';
    g.position.set(p.x, 0, p.z);
    const yaw = Math.atan2(p.nx, p.nz);   // deck runs along the river normal
    g.rotation.y = yaw;
    const whiteSteel = new THREE.MeshStandardMaterial({ color: 0xe8e6de, roughness: 0.55, metalness: 0.3 });
    const SPAN = 2 * BANK + 8, deckY = p.bankY + 0.35;
    // deck slab + side parapets
    const deck = new THREE.Mesh(new THREE.BoxGeometry(SPAN, 0.4, 4.6), whiteSteel);
    deck.position.y = deckY;
    deck.castShadow = deck.receiveShadow = true;
    g.add(deck);
    for (const s of [-1, 1]) {
      const parapet = new THREE.Mesh(new THREE.BoxGeometry(SPAN, 1.0, 0.18), whiteSteel);
      parapet.position.set(0, deckY + 0.7, s * 2.15);
      g.add(parapet);
    }
    // bowstring arch over the deck (white steel) + hangers
    const archSegs = 14, AH = 6.0;
    for (let k = 0; k < archSegs; k++) {
      const t0 = k / archSegs, t1 = (k + 1) / archSegs;
      const x0 = -SPAN / 2 + SPAN * t0, x1 = -SPAN / 2 + SPAN * t1;
      const y0 = deckY + 0.5 + AH * (1 - (2 * t0 - 1) ** 2);
      const y1 = deckY + 0.5 + AH * (1 - (2 * t1 - 1) ** 2);
      const seg = new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(x1 - x0, y1 - y0) + 0.3, 0.5, 0.4), whiteSteel);
      seg.position.set((x0 + x1) / 2, (y0 + y1) / 2, -2.15);
      seg.rotation.z = Math.atan2(y1 - y0, x1 - x0);
      g.add(seg);
      // hangers every ~3 segments
      if (k % 3 === 1) {
        const t = (t0 + t1) / 2, xm = (x0 + x1) / 2;
        const ya = deckY + 0.5 + AH * (1 - (2 * t - 1) ** 2);
        const hanger = new THREE.Mesh(new THREE.BoxGeometry(0.12, ya - deckY - 0.4, 0.12), whiteSteel);
        hanger.position.set(xm, (ya + deckY + 0.3) / 2, -2.15);
        g.add(hanger);
      }
    }
    scene.add(g);
  }
}

/**
 * Key Málaga Landmarks: Procedural 3D models of Alcazaba, Gibralfaro Castle,
 * Cathedral Towers, Roman Theatre columns, and La Farola Lighthouse
 */
export function buildLandmarks(scene, landmarksList) {
  const landmarksGroup = new THREE.Group();
  landmarksGroup.name = 'malaga_landmarks';

  // Landmarks were authored while the map used z = +north; the scene now uses
  // z = -north (right-handed under Y-up). Wrapping each authored group in a
  // z-mirror about its own anchor restores real-world chirality and compass
  // placement (Three.js corrects triangle winding for negative-scale groups).
  const mirrored = (g) => {
    const wrap = new THREE.Group();
    wrap.position.copy(g.position);
    wrap.scale.z = -1;
    g.position.set(0, 0, 0);
    wrap.add(g);
    return wrap;
  };

  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xb59a78,
    roughness: 0.85
  });

  const darkStoneMat = new THREE.MeshStandardMaterial({
    color: 0x7d6b52,
    roughness: 0.9
  });

  const whiteMat = new THREE.MeshStandardMaterial({
    color: 0xf0e9d8,
    roughness: 0.88
  });

  const roofMat = new THREE.MeshStandardMaterial({
    color: 0xa85a3a,
    roughness: 0.8
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.8,
    roughness: 0.2
  });

  const openingMat = new THREE.MeshStandardMaterial({
    color: 0x1d1b18,
    roughness: 0.95
  });

  // --- Geometry helpers -----------------------------------------------------

  // Merge a list of transformed box geometries into a single mesh
  function mergedBoxes(geos, mat, castShadow = true) {
    if (!geos.length) return null;
    const merged = mergeGeometries(geos, false);
    if (!merged) return null;
    const mesh = new THREE.Mesh(merged, mat);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    return mesh;
  }

  function pushBox(geos, w, h, d, x, y, z, rotY = 0) {
    const g = new THREE.BoxGeometry(w, h, d);
    if (rotY) g.rotateY(rotY);
    g.translate(x, y, z);
    geos.push(g);
  }

  // Crenellation merlons around a rectangle perimeter (centered at cx, cz)
  function merlonsRect(geos, cx, cz, w, d, y, spacing = 4.5, mw = 1.8, mh = 2.0, md = 1.2) {
    const nx = Math.max(2, Math.round(w / spacing));
    for (let i = 0; i < nx; i++) {
      const x = cx - w / 2 + (i + 0.5) * (w / nx);
      for (const z of [cz - d / 2, cz + d / 2]) {
        pushBox(geos, mw, mh, md, x, y + mh / 2, z);
      }
    }
    const nz = Math.max(2, Math.round(d / spacing));
    for (let i = 0; i < nz; i++) {
      const z = cz - d / 2 + (i + 0.5) * (d / nz);
      for (const x of [cx - w / 2, cx + w / 2]) {
        pushBox(geos, md, mh, mw, x, y + mh / 2, z);
      }
    }
  }

  // Crenellation merlons following a polygon path (points with .x / .y=z)
  function merlonsPolygon(geos, pts, y, spacing = 5.5, mw = 1.9, mh = 2.1, md = 1.3) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      const n = Math.max(1, Math.round(len / spacing));
      const angle = Math.atan2(b.x - a.x, b.y - a.y);
      for (let k = 0; k < n; k++) {
        const t = (k + 0.5) / n;
        pushBox(geos, md, mh, mw, a.x + (b.x - a.x) * t, y + mh / 2, a.y + (b.y - a.y) * t, angle);
      }
    }
  }

  // Simple gabled roof (ridge along x, length w, span d, height h)
  function gableRoofMesh(w, d, h, mat, yBase = 0) {
    const hw = w / 2, hd = d / 2;
    const positions = [
      // south slope
      -hw, 0, hd,  hw, 0, hd,  hw, h, 0,
      -hw, 0, hd,  hw, h, 0,  -hw, h, 0,
      // north slope
      hw, 0, -hd,  -hw, 0, -hd,  -hw, h, 0,
      hw, 0, -hd,  -hw, h, 0,  hw, h, 0,
      // gable ends
      -hw, 0, -hd,  -hw, 0, hd,  -hw, h, 0,
      hw, 0, hd,  hw, 0, -hd,  hw, h, 0
    ];
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = yBase;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  // --- 1. La Farola Lighthouse ----------------------------------------------
  // The real one (1817): an all-white masonry tower rising from a two-storey
  // octagonal keeper's house, railed gallery, glazed lantern — NO red bands.
  const farola = landmarksList.find(l => l.id === 'la_farola');
  if (farola) {
    const [lx, ly] = projectToLocal(farola.lon, farola.lat);
    const elev = getTerrainElevation(lx, ly);

    const towerGroup = new THREE.Group();
    towerGroup.position.set(lx, elev, ly);

    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf2eee4, roughness: 0.75 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xcfc7b4, roughness: 0.8 });
    const railMat = new THREE.MeshStandardMaterial({ color: 0x22262a, roughness: 0.5, metalness: 0.6 });
    const farGlass = new THREE.MeshStandardMaterial({
      color: 0x35474f, roughness: 0.18, metalness: 0.5,
      emissive: 0xffe9a0, emissiveIntensity: 0.9, envMapIntensity: 1.2
    });

    // Two-storey octagonal keeper's house + hipped tile roof + door + windows
    const house = new THREE.Mesh(new THREE.CylinderGeometry(7.4, 7.9, 6.4, 8), whiteMat);
    house.position.y = 3.2;
    house.castShadow = house.receiveShadow = true;
    towerGroup.add(house);
    const houseRoof = new THREE.Mesh(new THREE.ConeGeometry(8.1, 2.6, 8), roofMat);
    houseRoof.position.y = 7.7;
    houseRoof.castShadow = true;
    towerGroup.add(houseRoof);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const wx = Math.sin(a) * 7.7, wz = Math.cos(a) * 7.7;
      if (k % 2 === 0) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.9, 0.3), darkStoneMat);
        win.position.set(wx, 4.6, wz);
        win.rotation.y = a;
        towerGroup.add(win);
      } else {
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.6, 0.3), darkStoneMat);
        win.position.set(wx, 4.4, wz);
        win.rotation.y = a;
        towerGroup.add(win);
      }
    }
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3.4, 0.4), darkStoneMat);
    door.position.set(0, 1.7, 7.75);
    towerGroup.add(door);

    // Tower shaft — plain white, slight taper, with a moulded base ring
    const base = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 4.0, 2.2, 16), trimMat);
    base.position.y = 7.6;
    towerGroup.add(base);
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.9, 26, 18), whiteMat);
    tower.position.y = 21.6;
    tower.castShadow = true;
    towerGroup.add(tower);
    // cornice rings + a few small windows up the shaft
    const cor1 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.28, 6, 20), trimMat);
    cor1.rotation.x = Math.PI / 2;
    cor1.position.y = 33.6;
    towerGroup.add(cor1);
    for (const [wy, wa] of [[12.5, 0.3], [19, 0.3], [25.5, 0.3]]) {
      const wr = 2.95 - (wy - 8) * 0.033;
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.3, 0.25), darkStoneMat);
      win.position.set(Math.sin(wa) * (wr + 0.05), wy, Math.cos(wa) * (wr + 0.05));
      win.rotation.y = wa;
      towerGroup.add(win);
    }

    // Gallery platform + black railing
    const gallery = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.3, 0.5, 18), trimMat);
    gallery.position.y = 34.4;
    gallery.castShadow = true;
    towerGroup.add(gallery);
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.1, 0.1), railMat);
      post.position.set(Math.cos(a) * 3.1, 35.2, Math.sin(a) * 3.1);
      towerGroup.add(post);
    }
    const railTop = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.08, 6, 24), railMat);
    railTop.rotation.x = Math.PI / 2;
    railTop.position.y = 35.8;
    towerGroup.add(railTop);
    const railMid = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.06, 6, 24), railMat);
    railMid.rotation.x = Math.PI / 2;
    railMid.position.y = 35.35;
    towerGroup.add(railMid);

    // Glazed lantern room with dark mullions + dome + finial + vane
    const lanternBase = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.3, 0.7, 14), trimMat);
    lanternBase.position.y = 35.0;
    towerGroup.add(lanternBase);
    const lampRoom = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 3.0, 14), farGlass);
    lampRoom.position.y = 36.8;
    towerGroup.add(lampRoom);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const mull = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.0, 0.14), railMat);
      mull.position.set(Math.cos(a) * 1.72, 36.8, Math.sin(a) * 1.72);
      towerGroup.add(mull);
    }
    const lantCap = new THREE.Mesh(new THREE.CylinderGeometry(1.95, 1.95, 0.4, 14), railMat);
    lantCap.position.y = 38.5;
    towerGroup.add(lantCap);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(2.0, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), railMat);
    dome.position.y = 38.7;
    dome.scale.y = 0.8;
    dome.castShadow = true;
    towerGroup.add(dome);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 6), railMat);
    finial.position.y = 40.5;
    towerGroup.add(finial);
    const vane = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.4, 6), railMat);
    vane.position.y = 41.4;
    towerGroup.add(vane);

    landmarksGroup.add(mirrored(towerGroup));
  }

  // --- 2. Alcazaba: walled citadel climbing the hillside ---------------------
  // The real fortress is an elongated enclosure that follows the slope —
  // NOT a flat slab: each wall run is stepped to local terrain elevation,
  // with square towers at the corners and the keep at the highest point.
  const alcazaba = landmarksList.find(l => l.id === 'alcazaba');
  if (alcazaba) {
    const [ax, ay] = projectToLocal(alcazaba.lon, alcazaba.lat);

    const fortGroup = new THREE.Group();
    fortGroup.position.set(ax, 0, ay);

    // Footprint ~220×90 m elongated ENE, entrance SW by the Roman theatre
    const FP = [
      [-95, -15], [-108, 8], [-72, 44], [-12, 52], [72, 36], [115, 12],
      [92, -28], [12, -48], [-48, -38]
    ];

    const elevAt = (dx, dz) => getTerrainElevation(ax + dx, ay - dz); // -dz: group is z-mirrored

    // Perimeter walls: 14 m runs, top = local elev + 8, sunk 4 m into ground
    const wallGeos = [];
    const merlonGeos = [];
    const addWallRun = (x1, z1, x2, z2, h = 8, th = 3.4) => {
      const L = Math.hypot(x2 - x1, z2 - z1);
      const n = Math.max(1, Math.round(L / 14));
      for (let k = 0; k < n; k++) {
        const t0 = k / n, t1 = (k + 1) / n;
        const sx1 = x1 + (x2 - x1) * t0, sz1 = z1 + (z2 - z1) * t0;
        const sx2 = x1 + (x2 - x1) * t1, sz2 = z1 + (z2 - z1) * t1;
        const e0 = elevAt(sx1, sz1), e1 = elevAt(sx2, sz2);
        const top = Math.max(e0, e1) + h;
        const bot = Math.min(e0, e1) - 4;
        const mx = (sx1 + sx2) / 2, mz = (sz1 + sz2) / 2;
        const len = Math.hypot(sx2 - sx1, sz2 - sz1) + 0.6;
        const yaw = Math.atan2(sx2 - sx1, sz2 - sz1);
        pushBox(wallGeos, th, top - bot, len, mx, (top + bot) / 2, mz, yaw);
        const nM = Math.max(1, Math.floor(len / 3.1));
        for (let m = 0; m < nM; m++) {
          const tt = (m + 0.5) / nM;
          pushBox(merlonGeos, th * 0.55, 1.5, 1.4,
            sx1 + (sx2 - sx1) * tt, top + 0.75, sz1 + (sz2 - sz1) * tt, yaw);
        }
      }
    };
    for (let i = 0; i < FP.length; i++) {
      const [x1, z1] = FP[i], [x2, z2] = FP[(i + 1) % FP.length];
      addWallRun(x1, z1, x2, z2);
    }
    // Second outer wall on the south face (the double defences facing town)
    addWallRun(-80, -42, 78, -55, 5.5, 2.4);

    // Corner towers at the polygon vertices
    const towerGeos = [];
    const towerMerlons = [];
    for (const [tx, tz] of FP) {
      const e = elevAt(tx, tz);
      pushBox(towerGeos, 11, e + 16 - (e - 4), 11, tx, e + 6, tz, 0);
      const nM = 4;
      for (let m = 0; m < nM; m++) {
        const a = (m / nM) * Math.PI * 2;
        pushBox(towerMerlons, 1.6, 1.4, 1.6, tx + Math.cos(a) * 4.4, e + 16.7, tz + Math.sin(a) * 4.4, 0);
      }
    }

    // Keep (Torre del Homenaje) at the high east end
    const [kx, kz] = FP[5];
    const ke = elevAt(kx, kz);
    pushBox(towerGeos, 15, 26, 15, kx + 6, ke + 9, kz, 0.3);
    for (let m = 0; m < 5; m++) {
      const a = (m / 5) * Math.PI * 2;
      pushBox(towerMerlons, 1.8, 1.5, 1.8, kx + 6 + Math.cos(a) * 6.2, ke + 22.75, kz + Math.sin(a) * 6.2, 0);
    }

    const wallMesh = mergedBoxes(wallGeos, stoneMat);
    if (wallMesh) { wallMesh.castShadow = true; wallMesh.receiveShadow = true; fortGroup.add(wallMesh); }
    const merlonMesh = mergedBoxes(merlonGeos, darkStoneMat);
    if (merlonMesh) fortGroup.add(merlonMesh);
    const towersMesh = mergedBoxes(towerGeos, stoneMat);
    if (towersMesh) { towersMesh.castShadow = true; fortGroup.add(towersMesh); }
    const towerMerlonMesh = mergedBoxes(towerMerlons, darkStoneMat);
    if (towerMerlonMesh) fortGroup.add(towerMerlonMesh);

    // Upper palace (whitewashed, gable roof) inside the east half
    const pe = elevAt(55, 8);
    const palace = new THREE.Mesh(new THREE.BoxGeometry(34, 8, 15), whiteMat);
    palace.position.set(55, pe + 4, 8);
    palace.rotation.y = -0.15;
    palace.castShadow = true;
    fortGroup.add(palace);
    const pro = gableRoofMesh(34, 15, 4, roofMat, pe + 8);
    pro.position.x = 55;
    pro.position.z = 8;
    pro.rotation.y = -0.15;
    fortGroup.add(pro);
    // Small annex by the palace
    const pe2 = elevAt(85, 0);
    const annex = new THREE.Mesh(new THREE.BoxGeometry(16, 6, 10), whiteMat);
    annex.position.set(85, pe2 + 3, 0);
    annex.castShadow = true;
    fortGroup.add(annex);

    // Central courtyard gardens: green terrace + pool + hedges
    const ge = elevAt(0, 5);
    const garden = new THREE.Mesh(
      new THREE.CylinderGeometry(26, 26, 1.0, 20),
      new THREE.MeshStandardMaterial({ color: 0x4a7a3f, roughness: 0.95 })
    );
    garden.position.set(-5, ge + 0.4, 5);
    fortGroup.add(garden);
    const pool = new THREE.Mesh(
      new THREE.CylinderGeometry(9, 9, 1.0, 20),
      new THREE.MeshPhysicalMaterial({ color: 0x2b86b8, roughness: 0.1 })
    );
    pool.position.set(-5, ge + 0.9, 5);
    fortGroup.add(pool);
    const hedgeMat = new THREE.MeshStandardMaterial({ color: 0x3c6b3a, roughness: 0.9 });
    const hedgeGeos = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      pushBox(hedgeGeos, 7, 1.1, 1.6, -5 + Math.cos(a) * 15, ge + 1.0, 5 + Math.sin(a) * 15, -a);
    }
    const hedgeMesh = mergedBoxes(hedgeGeos, hedgeMat);
    if (hedgeMesh) fortGroup.add(hedgeMesh);

    landmarksGroup.add(mirrored(fortGroup));
  }

  // --- 3. Castillo de Gibralfaro: weathered double-walled enclosure on the ridge ---
  // The real castle is an elongated irregular ring (~130×45 m) hugging the
  // crest — outer low wall + taller inner wall, square towers, mostly open
  // parade ground. We age it: collapsed wall stretches, irregular merlons,
  // ruined tower stumps and rubble, in weathered ochre tapial stone.
  const gibralfaro = landmarksList.find(l => l.id === 'gibralfaro');
  if (gibralfaro) {
    const [gx, gy] = projectToLocal(gibralfaro.lon, gibralfaro.lat);

    const castleGroup = new THREE.Group();
    castleGroup.position.set(gx, 0, gy);

    const gibStone = new THREE.MeshStandardMaterial({ color: 0xa8916e, roughness: 0.92 });
    const gibStoneDark = new THREE.MeshStandardMaterial({ color: 0x847052, roughness: 0.95 });
    const gibDirt = new THREE.MeshStandardMaterial({ color: 0x9a8a6f, roughness: 1.0 });

    const gElevAt = (dx, dz) => getTerrainElevation(gx + dx, gy - dz); // -dz: group is z-mirrored

    // Elongated irregular footprint along the ridge (~130 × 45 m, axis ENE)
    const G_FP = [
      [-62, -8], [-58, 14], [-38, 24], [-8, 26], [22, 24], [48, 18],
      [64, 4], [58, -14], [34, -22], [4, -26], [-28, -22], [-52, -16]
    ];
    // inner wall ring = footprint shrunk toward centroid
    const G_IN = G_FP.map(([x, z]) => [x * 0.82, z * 0.72]);

    const outerGeos = [], innerGeos = [], merlonGeos = [], ruinGeos = [];
    let runIdx = 0;
    const gWallRun = (x1, z1, x2, z2, h, th, geos, ruined = false) => {
      const L = Math.hypot(x2 - x1, z2 - z1);
      const n = Math.max(1, Math.round(L / 13));
      for (let k = 0; k < n; k++) {
        const t0 = k / n, t1 = (k + 1) / n;
        const sx1 = x1 + (x2 - x1) * t0, sz1 = z1 + (z2 - z1) * t0;
        const sx2 = x1 + (x2 - x1) * t1, sz2 = z1 + (z2 - z1) * t1;
        const e0 = gElevAt(sx1, sz1), e1 = gElevAt(sx2, sz2);
        // ruined stretch: wall top drops and steps unevenly
        const wob = ruined ? (((runIdx * 7 + k * 13) % 5) - 1.5) : 0;
        const top = Math.max(e0, e1) + h + wob;
        const bot = Math.min(e0, e1) - 4;
        const mx = (sx1 + sx2) / 2, mz = (sz1 + sz2) / 2;
        const len = Math.hypot(sx2 - sx1, sz2 - sz1) + 0.5;
        const yaw = Math.atan2(sx2 - sx1, sz2 - sz1);
        pushBox(ruined ? ruinGeos : geos, th, top - bot, len, mx, (top + bot) / 2, mz, yaw);
        if (!ruined) {
          // ragged crenellation: skip ~30% of merlons, heights vary a bit
          const nM = Math.max(1, Math.floor(len / 3.4));
          for (let m = 0; m < nM; m++) {
            if (((runIdx * 11 + k * 7 + m * 5) % 10) < 3) continue;
            const tt = (m + 0.5) / nM;
            const mh = 1.2 + ((m + k) % 3) * 0.3;
            pushBox(merlonGeos, th * 0.55, mh, 1.3,
              sx1 + (sx2 - sx1) * tt, top + mh / 2, sz1 + (sz2 - sz1) * tt, yaw);
          }
        }
      }
      runIdx++;
    };

    // Outer low ring + taller inner ring; a few runs are collapsed (ruined)
    const RUINED_RUNS = new Set([3, 8]);
    for (let i = 0; i < G_FP.length; i++) {
      const [x1, z1] = G_FP[i], [x2, z2] = G_FP[(i + 1) % G_FP.length];
      gWallRun(x1, z1, x2, z2, 6, 2.6, outerGeos, RUINED_RUNS.has(i));
      const [u1, v1] = G_IN[i], [u2, v2] = G_IN[(i + 1) % G_IN.length];
      gWallRun(u1, v1, u2, v2, 9.5, 3.0, innerGeos, RUINED_RUNS.has(i) && i === 8);
    }

    // Square towers at the vertices — heights vary; two are ruined stumps
    const towerGeos = [], ruinTowerGeos = [], towerMerlons = [];
    G_FP.forEach(([tx, tz], i) => {
      const e = gElevAt(tx, tz);
      const ruined = i === 2 || i === 9;            // broken stumps
      const th = ruined ? 9 + (i * 3) % 4 : 15 + (i * 5) % 5;
      pushBox(ruined ? ruinTowerGeos : towerGeos, 11, th + 4, 11, tx, e + th / 2 - 2, tz, (i * 0.31) % 0.6);
      if (!ruined) {
        for (let m = 0; m < 4; m++) {
          if ((i + m) % 5 === 0) continue;           // missing merlons
          const a = (m / 4) * Math.PI * 2;
          pushBox(towerMerlons, 1.6, 1.3, 1.6, tx + Math.cos(a) * 4.3, e + th - 2 + 0.65, tz + Math.sin(a) * 4.3, 0);
        }
      }
    });
    // Torre Mayor — biggest tower at the west end (entrance side)
    const te = gElevAt(-62, -8);
    pushBox(towerGeos, 15, 24, 15, -66, te + 8, -6, 0.2);
    for (let m = 0; m < 5; m++) {
      const a = (m / 5) * Math.PI * 2;
      pushBox(towerMerlons, 1.8, 1.4, 1.8, -66 + Math.cos(a) * 6.0, te + 20.7, -6 + Math.sin(a) * 6.0, 0);
    }

    for (const [geos, mat, shadow] of [
      [outerGeos, gibStoneDark, true], [innerGeos, gibStone, true],
      [towerGeos, gibStone, true], [ruinGeos, gibStoneDark, true],
      [ruinTowerGeos, gibStoneDark, true], [merlonGeos, gibStoneDark, false],
      [towerMerlons, gibStoneDark, false]
    ]) {
      const m = mergedBoxes(geos, mat, shadow);
      if (m) castleGroup.add(m);
    }

    // Interior: open parade ground (dirt), ruined barracks stubs, cistern
    const ce = gElevAt(0, 0);
    const patio = new THREE.Mesh(new THREE.CylinderGeometry(34, 34, 0.8, 18), gibDirt);
    patio.scale.z = 0.62;
    patio.position.set(0, ce + 0.3, 0);
    castleGroup.add(patio);
    // ruined barracks — low broken wall stubs with varying heights
    const ruinStubGeos = [];
    const stubRuns = [
      [[14, 8], [34, 8], 3.4], [[34, 8], [34, 14], 2.2], [[14, 14], [34, 14], 4.1],
      [[-38, -2], [-24, -2], 2.8], [[-24, -2], [-24, 6], 1.6]
    ];
    for (const [[x1, z1], [x2, z2], h] of stubRuns) {
      const e = gElevAt((x1 + x2) / 2, (z1 + z2) / 2);
      const L = Math.hypot(x2 - x1, z2 - z1);
      const yaw = Math.atan2(x2 - x1, z2 - z1);
      pushBox(ruinStubGeos, 1.6, h, L, (x1 + x2) / 2, e + h / 2 - 0.4, (z1 + z2) / 2, yaw);
    }
    const stubsMesh = mergedBoxes(ruinStubGeos, gibStoneDark);
    if (stubsMesh) castleGroup.add(stubsMesh);
    // aljibe (cistern) — small octagonal structure
    const cist = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 2.6, 8), gibStone);
    const cistE = gElevAt(22, -6);
    cist.position.set(22, cistE + 1.0, -6);
    castleGroup.add(cist);
    // scattered rubble blocks inside the walls
    const rubbleGeos = [];
    const rubbleSpots = [[-8, 6], [18, -14], [-46, -8], [42, 10], [-18, -14], [8, 16]];
    rubbleSpots.forEach(([rx, rz], i) => {
      const e = gElevAt(rx, rz);
      pushBox(rubbleGeos, 2.5 + (i % 3), 1.2 + (i % 2) * 0.8, 2 + (i % 2), rx, e + 0.5, rz, i * 0.7);
    });
    const rubbleMesh = mergedBoxes(rubbleGeos, gibStoneDark);
    if (rubbleMesh) castleGroup.add(rubbleMesh);

    // Flagpole on Torre Mayor
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 9, 6), darkStoneMat);
    pole.position.set(-66, te + 20 + 4.5, -6);
    castleGroup.add(pole);
    const flag = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 2.0),
      new THREE.MeshStandardMaterial({ color: 0xc0392b, side: THREE.DoubleSide, roughness: 0.9 })
    );
    flag.position.set(-66 + 1.7, te + 20 + 7.5, -6);
    castleGroup.add(flag);

    landmarksGroup.add(mirrored(castleGroup));
  }

  // --- 4. Cathedral of Málaga (La Manquita) — detailed Gothic-Renaissance model ---
  const cathedral = landmarksList.find(l => l.id === 'cathedral');
  if (cathedral) {
    const [cx, cy] = projectToLocal(cathedral.lon, cathedral.lat);
    const elev = getTerrainElevation(cx, cy);

    const cathGroup = new THREE.Group();
    cathGroup.position.set(cx, elev, cy);
    // Nave axis runs SW (main facade, Plaza del Obispo) → NE (apse)
    cathGroup.rotation.y = 0.68;

    const cathStone = new THREE.MeshStandardMaterial({ color: 0xcbb896, roughness: 0.88 });
    const cathStoneMid = new THREE.MeshStandardMaterial({ color: 0xb5a07c, roughness: 0.9 });
    const cathStoneDark = new THREE.MeshStandardMaterial({ color: 0x8d7a5c, roughness: 0.92 });
    const cathGlass = new THREE.MeshStandardMaterial({
      color: 0x1b2a33,
      roughness: 0.22,
      metalness: 0.55,
      envMapIntensity: 1.1,
      emissive: 0xffb45a,
      emissiveIntensity: 0
    });
    const cathRoof = new THREE.MeshStandardMaterial({ color: 0xa85a3a, roughness: 0.82 });
    const cathGold = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8, roughness: 0.25 });
    landmarksGroup.userData.glassMat = cathGlass;

    // Procedural ashlar stone & roof-tile textures, applied with triplanar
    // mapping so merged boxes get consistent block/tile scale on every face.
    const makeCanvasTex = (draw) => {
      const c = document.createElement('canvas');
      c.width = c.height = 256;
      draw(c.getContext('2d'));
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      return t;
    };
    const stoneTex = makeCanvasTex((ctx) => {
      let s = 4242;
      const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
      ctx.fillStyle = '#e9e1d0';
      ctx.fillRect(0, 0, 256, 256);
      // ashlar courses: 8 rows, staggered vertical joints
      for (let row = 0; row < 8; row++) {
        const y = row * 32;
        const off = (row % 2) * 32;
        for (let x = -64; x < 256; x += 64) {
          const v = 228 + Math.floor(r() * 22);
          ctx.fillStyle = `rgb(${v},${v - 7},${v - 22})`;
          ctx.fillRect(x + off + 1, y + 1, 62, 30);
          // mortar joints
          ctx.fillStyle = 'rgba(150,140,120,0.75)';
          ctx.fillRect(x + off, y, 64, 2);
          ctx.fillRect(x + off, y, 2, 32);
        }
      }
      // subtle weathering blotches
      for (let i = 0; i < 40; i++) {
        const x = r() * 256, y = r() * 256, rad = 10 + r() * 30;
        const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
        const dark = r() < 0.5;
        g.addColorStop(0, dark ? 'rgba(120,105,85,0.16)' : 'rgba(255,250,235,0.14)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
      }
    });
    const tileTex = makeCanvasTex((ctx) => {
      let s = 99;
      const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
      ctx.fillStyle = '#f2e2d2';
      ctx.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y += 10) {
        ctx.fillStyle = 'rgba(160,110,85,0.55)';
        ctx.fillRect(0, y, 256, 2);
        for (let x = 0; x < 256; x += 10) {
          const v = 215 + Math.floor(r() * 35);
          ctx.fillStyle = `rgba(${v},${v - 35},${v - 60},0.55)`;
          ctx.fillRect(x, y + 2, 8, 8);
        }
      }
    });
    const patchTriplanar = (mat, tex, scale, key) => {
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uTriTex = { value: tex };
        shader.uniforms.uTriScale = { value: scale };
        shader.vertexShader = shader.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vTriPos;\nvarying vec3 vTriNormal;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTriPos = (modelMatrix * vec4(position, 1.0)).xyz;\nvTriNormal = normalize(mat3(modelMatrix) * normal);');
        shader.fragmentShader = shader.fragmentShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vTriPos;\nvarying vec3 vTriNormal;\nuniform sampler2D uTriTex;\nuniform float uTriScale;')
          .replace('#include <map_fragment>', `
            {
              vec3 bw = pow(abs(vTriNormal), vec3(4.0));
              bw /= (bw.x + bw.y + bw.z);
              vec3 wp = vTriPos * uTriScale;
              vec3 triCol = texture2D(uTriTex, wp.zy).rgb * bw.x
                          + texture2D(uTriTex, wp.xz).rgb * bw.y
                          + texture2D(uTriTex, wp.xy).rgb * bw.z;
              diffuseColor.rgb *= triCol;
            }
          `);
      };
      mat.customProgramCacheKey = () => key;
    };
    patchTriplanar(cathStone, stoneTex, 0.1, 'cath-stone-l');
    patchTriplanar(cathStoneMid, stoneTex, 0.1, 'cath-stone-m');
    patchTriplanar(cathStoneDark, stoneTex, 0.1, 'cath-stone-d');
    patchTriplanar(cathRoof, tileTex, 0.22, 'cath-roof-tiles');

    const stoneL = [], stoneD = [], glassBoxes = [], doorBoxes = [], tileBoxes = [], goldBoxes = [];
    const addMerged = (arr, mat, cast = true) => {
      const m = mergedBoxes(arr, mat, cast);
      if (m) cathGroup.add(m);
    };
    const pyramid = (arr, r, h, x, y, z) => {
      const pin = new THREE.ConeGeometry(r, h, 4);
      pin.rotateY(Math.PI / 4);
      pin.translate(x, y, z);
      arr.push(pin);
    };

    const FZ = -40;          // front facade plane
    const NAVE_L = 78;
    const NAVE_Z = -1;
    const NAVE_H = 36;
    const NAVE_W = 26;

    // ---- Plinth & entrance steps ----
    pushBox(stoneL, 54, 1.4, 99, 0, 0.7, 4);
    pushBox(stoneD, 34, 1.0, 5.5, 0, 0.5, FZ - 4.4);
    pushBox(stoneD, 30, 0.7, 4.2, 0, 1.1, FZ - 3.8);

    // ---- Main nave ----
    pushBox(stoneL, NAVE_W, NAVE_H, NAVE_L, 0, NAVE_H / 2 + 1.4, NAVE_Z);
    pushBox(stoneD, NAVE_W + 2, 1.5, NAVE_L + 1.5, 0, NAVE_H + 1.9, NAVE_Z);

    // ---- Side aisles / chapels with lean-to tiled roofs & buttresses ----
    for (const sx of [-1, 1]) {
      pushBox(stoneL, 10, 22, NAVE_L - 4, sx * 18, 12.4, NAVE_Z);
      pushBox(stoneD, 11.2, 1.1, NAVE_L - 3, sx * 18, 23.6, NAVE_Z);
      const lean = new THREE.BoxGeometry(11.8, 0.7, NAVE_L - 2);
      lean.rotateZ(sx * 0.34);
      lean.translate(sx * 18, 25.6, NAVE_Z);
      tileBoxes.push(lean);
      for (let z = -34; z <= 32; z += 8.4) {
        pushBox(stoneD, 2.2, 22, 2.0, sx * 23.1, 12.4, z);
        pushBox(stoneD, 1.8, 2.4, 1.7, sx * 23.1, 24.2, z);
        pyramid(stoneL, 1.1, 3.4, sx * 23.1, 27.1, z);
      }
      // aisle windows between the buttresses (stone frame + dark glass)
      for (let z = -29.8; z <= 32; z += 8.4) {
        pushBox(stoneD, 0.6, 10.0, 3.2, sx * 23.05, 14.5, z);
        pushBox(glassBoxes, 0.32, 8.6, 2.1, sx * 23.3, 14.3, z);
        pyramid(stoneD, 1.4, 2.0, sx * 23.05, 20.6, z);
      }
    }

    // ---- Clerestory windows (tall dark glass + stone frames + pointed caps) ----
    for (const sx of [-1, 1]) {
      for (let z = -30; z <= 30; z += 8.4) {
        pushBox(stoneD, 0.5, 10.4, 3.6, sx * 13.15, 30.2, z);
        pushBox(glassBoxes, 0.35, 9.0, 2.4, sx * 13.4, 30.0, z);
        pyramid(stoneD, 1.6, 2.2, sx * 13.15, 36.6, z);
      }
    }

    // ---- Main nave gabled tiled roof (ridge along z) ----
    const naveRoof = gableRoofMesh(NAVE_L + 2, NAVE_W + 2, 9.5, cathRoof, 0);
    naveRoof.rotation.y = Math.PI / 2;
    naveRoof.position.set(0, NAVE_H + 2.4, NAVE_Z);
    cathGroup.add(naveRoof);

    // ---- Transept arms with gabled roofs + oculus windows ----
    for (const sx of [-1, 1]) {
      pushBox(stoneL, 7, 31, 15, sx * 24, 16.4, 10);
      pushBox(stoneD, 8.2, 1.3, 16.2, sx * 24, 32.4, 10);
      const trRoof = gableRoofMesh(7.8, 16.5, 5.2, cathRoof, 0);
      trRoof.position.set(sx * 24, 33.1, 10);
      cathGroup.add(trRoof);
      const oc = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 2.8, 0.4, 20), cathGlass);
      oc.rotation.z = Math.PI / 2;
      oc.position.set(sx * 27.6, 24, 10);
      cathGroup.add(oc);
      const ocRing = new THREE.Mesh(new THREE.TorusGeometry(3.0, 0.4, 6, 24), cathStoneMid);
      ocRing.rotation.y = Math.PI / 2;
      ocRing.position.set(sx * 27.8, 24, 10);
      cathGroup.add(ocRing);
      for (const zz of [2.6, 17.4]) {
        pushBox(stoneD, 1.9, 31, 1.9, sx * 27.4, 16.4, zz);
        pyramid(stoneL, 1.2, 3.8, sx * 27.4, 33.9, zz);
      }
    }

    // ---- Crossing dome: octagonal drum with windows + tiled dome + lantern ----
    {
      const dz = 10;
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(9.4, 10.2, 9.0, 8), cathStoneMid);
      drum.position.set(0, NAVE_H + 2.4 + 4.0, dz);
      drum.castShadow = true;
      drum.receiveShadow = true;
      cathGroup.add(drum);
      // small round-arched windows on each drum face
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
        pushBox(glassBoxes, 1.6, 4.2, 0.4, Math.sin(a) * 9.6, NAVE_H + 6.6, dz + Math.cos(a) * 9.6, a);
      }
      pushBox(stoneD, 21.0, 1.3, 21.0, 0, NAVE_H + 10.4, dz);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(10.2, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), cathRoof);
      dome.position.set(0, NAVE_H + 10.9, dz);
      dome.scale.y = 0.78;
      dome.castShadow = true;
      cathGroup.add(dome);
      // ribs on the dome + crowning lantern
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        const rib = new THREE.BoxGeometry(0.45, 6.6, 0.45);
        rib.translate(0, 3.1, 8.6);
        rib.rotateX(-0.62);
        rib.rotateY(a);
        rib.translate(0, NAVE_H + 11.6, dz);
        stoneD.push(rib);
      }
      const lant = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.5, 4.6, 8), cathStone);
      lant.position.set(0, NAVE_H + 20.4, dz);
      cathGroup.add(lant);
      const lantCap = new THREE.Mesh(new THREE.ConeGeometry(2.8, 3.0, 8), cathRoof);
      lantCap.position.set(0, NAVE_H + 24.2, dz);
      cathGroup.add(lantCap);
      pushBox(goldBoxes, 0.3, 3.0, 0.3, 0, NAVE_H + 27.0, dz);
      pushBox(goldBoxes, 1.3, 0.3, 0.3, 0, NAVE_H + 27.7, dz);
    }

    // ---- Apse (octagonal chevet with conical tiled roof, buttresses & windows) ----
    const apse = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 31, 8), cathStone);
    apse.position.set(0, 16.9, 38);
    apse.castShadow = true;
    apse.receiveShadow = true;
    cathGroup.add(apse);
    const apseRoof = new THREE.Mesh(new THREE.ConeGeometry(17.2, 9, 8), cathRoof);
    apseRoof.position.set(0, 37.5, 38);
    apseRoof.castShadow = true;
    cathGroup.add(apseRoof);
    for (let k = 0; k < 5; k++) {
      const a = -Math.PI * 0.42 + (k / 4) * Math.PI * 0.84;
      const bx = Math.sin(a) * 16.6, bz = 38 + Math.cos(a) * 16.6;
      pushBox(stoneD, 1.8, 26, 1.8, bx, 14.4, bz, -a);
      pyramid(stoneL, 1.1, 3.4, bx, 29.2, bz);
      if (k < 4) {
        const a2 = a + Math.PI * 0.105;
        pushBox(glassBoxes, 2.2, 8.5, 0.5, Math.sin(a2) * 15.5, 22, 38 + Math.cos(a2) * 15.5, -a2);
      }
    }

    // ---- Main facade (front wall + pediment + portal + rose window) ----
    pushBox(stoneL, 34, 42, 2.8, 0, 22.4, FZ + 1.4);
    pushBox(stoneD, 35.4, 1.4, 3.4, 0, 43.6, FZ + 1.4);
    // pilasters + string courses on the facade
    for (const px of [-16.2, -12.4, 12.4, 16.2]) {
      pushBox(stoneD, 1.3, 41, 0.7, px, 21.8, FZ + 0.05);
    }
    for (const y of [13.5, 23.5, 38.5]) {
      pushBox(stoneD, 34.4, 0.8, 0.6, 0, y, FZ + 0.05);
    }
    // balustrade along the facade top
    for (let bx = -15.5; bx <= 15.5; bx += 2.2) {
      pushBox(stoneD, 0.55, 1.3, 0.55, bx, 44.9, FZ + 0.2);
    }
    pushBox(stoneD, 34, 0.45, 0.7, 0, 45.7, FZ + 0.2);
    {
      const tri = new THREE.Shape();
      tri.moveTo(-17, 0);
      tri.lineTo(17, 0);
      tri.lineTo(0, 8.4);
      tri.closePath();
      const pedGeo = new THREE.ExtrudeGeometry(tri, { depth: 2.6, bevelEnabled: false });
      pedGeo.translate(0, 44.4, FZ + 0.1);
      const pedMesh = new THREE.Mesh(pedGeo, cathStoneMid);
      pedMesh.castShadow = true;
      pedMesh.receiveShadow = true;
      cathGroup.add(pedMesh);
      pushBox(goldBoxes, 0.5, 4.2, 0.5, 0, 54.2, FZ + 1.4);
      pushBox(goldBoxes, 2.2, 0.5, 0.5, 0, 55.0, FZ + 1.4);
    }

    // Portal: pointed doorway, stone archivolts, engaged columns, gable, niches
    {
      const portalZ = FZ + 0.05;
      pushBox(doorBoxes, 7.4, 11.5, 0.5, 0, 7.2, portalZ);
      const tri2 = new THREE.Shape();
      tri2.moveTo(-3.7, 0);
      tri2.lineTo(3.7, 0);
      tri2.lineTo(0, 3.8);
      tri2.closePath();
      const g = new THREE.ExtrudeGeometry(tri2, { depth: 0.5, bevelEnabled: false });
      g.translate(0, 12.95, portalZ - 0.25);
      cathGroup.add(new THREE.Mesh(g, openingMat));
      pushBox(stoneD, 10.6, 1.2, 1.0, 0, 13.4, portalZ);
      for (const s of [-1, 1]) {
        pushBox(stoneD, 1.3, 13.2, 1.0, s * 4.7, 7.0, portalZ);
        pushBox(stoneD, 0.8, 13.2, 1.0, s * 5.7, 7.0, portalZ);
        const col = new THREE.CylinderGeometry(0.5, 0.55, 12.4, 8);
        col.translate(s * 6.8, 6.6, portalZ - 0.3);
        stoneD.push(col);
      }
      const tg = new THREE.Shape();
      tg.moveTo(-6.4, 0);
      tg.lineTo(6.4, 0);
      tg.lineTo(0, 3.6);
      tg.closePath();
      const tgGeo = new THREE.ExtrudeGeometry(tg, { depth: 0.9, bevelEnabled: false });
      tgGeo.translate(0, 13.8, portalZ - 0.3);
      cathGroup.add(new THREE.Mesh(tgGeo, cathStoneMid));
      for (const sx of [-1, 1]) {
        for (let k = 0; k < 3; k++) {
          const nx = sx * (9.4 + k * 3.2);
          pushBox(stoneD, 2.5, 5.4, 0.7, nx, 15.2, portalZ - 0.1);
          pushBox(doorBoxes, 1.6, 4.0, 0.5, nx, 14.6, portalZ - 0.25);
        }
      }
    }

    // Upper facade register: arcade of three tall arched windows + balcony
    // window over the portal (the real facade has no rose window)
    {
      const winY = 29.5, winZ = FZ - 0.1;
      for (const sx of [-1, 1, 0]) {
        const w = sx === 0 ? 4.6 : 3.2, h = sx === 0 ? 10.5 : 8.5;
        pushBox(stoneD, w + 1.0, h + 1.4, 0.7, sx * 8.4, winY, winZ);
        pushBox(glassBoxes, w, h, 0.4, sx * 8.4, winY - 0.2, winZ - 0.1);
        const arch = new THREE.CylinderGeometry(w / 2 + 0.5, w / 2 + 0.5, 0.7, 16, 1, false, Math.PI / 2, Math.PI);
        arch.rotateX(Math.PI / 2);
        arch.translate(sx * 8.4, winY + h / 2, winZ);
        stoneD.push(arch);
        const garch = new THREE.CylinderGeometry(w / 2, w / 2, 0.45, 16, 1, false, Math.PI / 2, Math.PI);
        garch.rotateX(Math.PI / 2);
        garch.translate(sx * 8.4, winY + h / 2, winZ - 0.1);
        glassBoxes.push(garch);
      }
      // columns between the arches
      for (const sx of [-1, 1]) {
        for (const off of [4.9, 11.9]) {
          const col = new THREE.CylinderGeometry(0.55, 0.6, 11.0, 8);
          col.translate(sx * off, winY, winZ - 0.45);
          stoneD.push(col);
          pushBox(stoneD, 1.4, 0.7, 0.9, sx * off, winY + 5.9, winZ - 0.45);
        }
      }
      // balcony window over the portal
      pushBox(stoneD, 4.2, 7.0, 0.7, 0, 19.4, FZ - 0.1);
      pushBox(glassBoxes, 3.2, 6.0, 0.4, 0, 19.2, FZ - 0.2);
      pushBox(stoneD, 6.4, 0.6, 1.4, 0, 15.7, FZ - 0.5);
      for (let bx = -2.6; bx <= 2.6; bx += 0.65) {
        pushBox(stoneD, 0.16, 1.0, 0.16, bx, 16.4, FZ - 1.1);
      }
      pushBox(stoneD, 6.0, 0.22, 0.24, 0, 17.0, FZ - 1.1);
    }

    // ---- Towers flanking the facade ----
    const buildTower = (tx, tz, shaftH, variant) => {
      const S = 13;
      pushBox(stoneL, S, shaftH, S, tx, shaftH / 2 + 1.4, tz);
      for (const px of [-1, 1]) {
        for (const pz of [-1, 1]) {
          pushBox(stoneD, 1.7, shaftH + 0.6, 1.7, tx + px * (S / 2 - 0.45), shaftH / 2 + 1.4, tz + pz * (S / 2 - 0.45));
        }
      }
      for (let y = 20; y < shaftH; y += 17) {
        pushBox(stoneD, S + 1.3, 1.15, S + 1.3, tx, y + 1.4, tz);
      }
      for (let y = 16; y < shaftH - 9; y += 17) {
        for (const [ox, oz, w, d] of [[0, S / 2 + 0.06, 2.4, 0.35], [0, -S / 2 - 0.06, 2.4, 0.35], [S / 2 + 0.06, 0, 0.35, 2.4], [-S / 2 - 0.06, 0, 0.35, 2.4]]) {
          pushBox(stoneD, w + 0.8, 6.4, d + 0.2, tx + ox, y + 3.2, tz + oz);
          pushBox(glassBoxes, w, 5.6, d, tx + ox, y + 3.0, tz + oz);
        }
      }
      if (variant === 'stump') {
        // Unfinished "Manquita" tower: construction stopped — flat top with
        // balustrade, corner pinnacles and the small pavilion that was added later
        const cY = shaftH + 1.4;
        pushBox(stoneD, S + 1.8, 1.5, S + 1.8, tx, cY + 0.75, tz);
        // balustrade around the flat top
        for (let a = -S / 2; a <= S / 2; a += 2.1) {
          pushBox(stoneD, 0.5, 1.1, 0.5, tx + a, cY + 2.0, tz - S / 2 - 0.4);
          pushBox(stoneD, 0.5, 1.1, 0.5, tx + a, cY + 2.0, tz + S / 2 + 0.4);
          pushBox(stoneD, 0.5, 1.1, 0.5, tx - S / 2 - 0.4, cY + 2.0, tz + a);
          pushBox(stoneD, 0.5, 1.1, 0.5, tx + S / 2 + 0.4, cY + 2.0, tz + a);
        }
        pushBox(stoneD, S + 1.2, 0.35, 0.5, tx, cY + 2.7, tz - S / 2 - 0.4);
        pushBox(stoneD, S + 1.2, 0.35, 0.5, tx, cY + 2.7, tz + S / 2 + 0.4);
        pushBox(stoneD, 0.5, 0.35, S + 1.2, tx - S / 2 - 0.4, cY + 2.7, tz);
        pushBox(stoneD, 0.5, 0.35, S + 1.2, tx + S / 2 + 0.4, cY + 2.7, tz);
        for (const px of [-1, 1]) {
          for (const pz of [-1, 1]) {
            pushBox(stoneD, 1.2, 1.6, 1.2, tx + px * (S / 2 - 0.3), cY + 2.2, tz + pz * (S / 2 - 0.3));
            pyramid(stoneL, 0.8, 1.8, tx + px * (S / 2 - 0.3), cY + 3.9, tz + pz * (S / 2 - 0.3));
          }
        }
        // little pavilion (templete) that sits on the stump today
        pushBox(stoneL, 5.2, 3.4, 5.2, tx, cY + 1.7 + 1.4, tz);
        const pavDome = new THREE.Mesh(new THREE.SphereGeometry(3.0, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), cathStoneMid);
        pavDome.position.set(tx, cY + 4.8, tz);
        pavDome.castShadow = true;
        cathGroup.add(pavDome);
        return;
      }
      // belfry stage with tall arched openings on all four faces
      const B = S + 1.6;
      const bH = 14;
      const bY = shaftH + 2.0;
      pushBox(stoneL, B, bH, B, tx, bY + bH / 2, tz);
      pushBox(stoneD, B + 1.6, 1.4, B + 1.6, tx, bY + bH + 0.7, tz);
      for (const [ox, oz, w, d] of [[0, B / 2 + 0.07, 3.0, 0.4], [0, -B / 2 - 0.07, 3.0, 0.4], [B / 2 + 0.07, 0, 0.4, 3.0], [-B / 2 - 0.07, 0, 0.4, 3.0]]) {
        for (const off of [-2.6, 2.6]) {
          const wx = tx + ox + (d < 1 ? off : 0);
          const wz = tz + oz + (d > 1 ? off : 0);
          pushBox(doorBoxes, w, 9.2, d, wx, bY + bH / 2 - 0.3, wz);
          pyramid(stoneD, 1.4, 2.2, wx, bY + bH / 2 + 5.2, wz);
        }
      }
      for (const px of [-1, 1]) {
        for (const pz of [-1, 1]) {
          pushBox(stoneD, 1.5, 2.6, 1.5, tx + px * (B / 2 - 0.3), bY + bH + 2.7, tz + pz * (B / 2 - 0.3));
          pyramid(stoneL, 1.05, 3.0, tx + px * (B / 2 - 0.3), bY + bH + 5.2, tz + pz * (B / 2 - 0.3));
        }
      }
      // octagonal upper bell stage (the real tower narrows twice)
      const OB = B - 3.4;
      const oH = 8.5;
      const oY = bY + bH + 1.4;
      pushBox(stoneL, OB, oH, OB, tx, oY + oH / 2, tz);
      pushBox(stoneD, OB + 1.2, 1.1, OB + 1.2, tx, oY + oH + 0.55, tz);
      for (const [ox, oz, w, d] of [[0, OB / 2 + 0.06, 2.0, 0.35], [0, -OB / 2 - 0.06, 2.0, 0.35], [OB / 2 + 0.06, 0, 0.35, 2.0], [-OB / 2 - 0.06, 0, 0.35, 2.0]]) {
        pushBox(doorBoxes, w, 5.4, d, tx + ox, oY + oH / 2, tz + oz);
        pushBox(stoneD, w + 0.5, 0.5, d + 0.1, tx + ox, oY + oH - 0.6, tz + oz);
      }
      const top = oY + oH + 1.1;
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.7, 2.4, 8), cathStoneMid);
      drum.position.set(tx, top + 1.2, tz);
      cathGroup.add(drum);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(4.4, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), cathRoof);
      dome.position.set(tx, top + 2.4, tz);
      dome.castShadow = true;
      cathGroup.add(dome);
      const lantern = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.2, 3.2, 8), cathStone);
      lantern.position.set(tx, top + 8.3, tz);
      cathGroup.add(lantern);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(1.4, 2.0, 8), cathRoof);
      cap.position.set(tx, top + 10.9, tz);
      cathGroup.add(cap);
      pushBox(goldBoxes, 0.35, 3.2, 0.35, tx, top + 13.7, tz);
      pushBox(goldBoxes, 1.5, 0.35, 0.35, tx, top + 14.4, tz);
    };
    // South tower "La Manquita" — unfinished, ends flat with a balustrade
    buildTower(-23.5, FZ + 6.5, 44, 'stump');
    // North tower — the finished 84 m bell tower: shaft + belfry + octagon + cupola
    buildTower(23.5, FZ + 6.5, 56, 'dome');

    // Side portal on the west aisle (Puerta de las Cadenas)
    pushBox(stoneD, 1.2, 1.0, 8.6, -23.6, 11.0, -6);
    for (const s of [-1, 1]) pushBox(stoneD, 1.2, 10.6, 1.2, -23.6, 5.4, -6 + s * 3.7);
    pushBox(doorBoxes, 0.6, 9.6, 5.6, -23.4, 5.2, -6);

    // Ridge cap + balustrade rails along the nave cornice
    pushBox(tileBoxes, 1.3, 0.45, NAVE_L + 2, 0, NAVE_H + 2.4 + 9.5 + 0.1, NAVE_Z);
    for (const sx of [-1, 1]) {
      pushBox(stoneD, 0.5, 0.5, NAVE_L, sx * 13.8, NAVE_H + 3.1, NAVE_Z);
      for (let z = -36; z <= 34; z += 4.4) {
        pushBox(stoneD, 0.45, 1.1, 0.45, sx * 13.8, NAVE_H + 2.6, z);
      }
    }
    // Gold gable crosses (apse gable + transept gables)
    pushBox(goldBoxes, 0.4, 3.4, 0.4, 0, NAVE_H + 2.4 + 9.5 + 2.6, 39.2);
    pushBox(goldBoxes, 1.7, 0.4, 0.4, 0, NAVE_H + 2.4 + 9.5 + 3.3, 39.2);
    for (const sx of [-1, 1]) {
      pushBox(goldBoxes, 0.35, 2.8, 0.35, sx * 24, 38.6, 10);
      pushBox(goldBoxes, 1.4, 0.35, 0.35, sx * 24, 39.2, 10);
    }

    addMerged(stoneL, cathStone);
    addMerged(stoneD, cathStoneDark);
    addMerged(glassBoxes, cathGlass, false);
    addMerged(doorBoxes, openingMat, false);
    addMerged(tileBoxes, cathRoof);
    addMerged(goldBoxes, cathGold, false);

    landmarksGroup.add(mirrored(cathGroup));
  }

  // --- 5. Roman Theatre: stepped cavea, stage wall, columns -------------------
  const theatre = landmarksList.find(l => l.id === 'roman_theatre');
  if (theatre) {
    const [tx, ty] = projectToLocal(theatre.lon, theatre.lat);
    const elev = getTerrainElevation(tx, ty);

    const theatreGroup = new THREE.Group();
    theatreGroup.position.set(tx, elev, ty);

    // Stepped semicircular seating (4 concentric tiers)
    for (let i = 0; i < 4; i++) {
      const r = 16 + i * 5;
      const h = 3 * (i + 1);
      const tier = new THREE.Mesh(
        new THREE.CylinderGeometry(r, r, h, 24, 1, false, 0, Math.PI),
        i % 2 === 0 ? darkStoneMat : stoneMat
      );
      tier.position.y = h / 2;
      tier.rotation.y = Math.PI;
      tier.castShadow = true;
      tier.receiveShadow = true;
      theatreGroup.add(tier);
    }

    // Orchestra floor
    const orchestra = new THREE.Mesh(new THREE.CylinderGeometry(15, 15, 0.5, 24), stoneMat);
    orchestra.position.y = 0.25;
    theatreGroup.add(orchestra);

    // Stage wall (scaenae frons) with niches
    const stageWall = new THREE.Mesh(new THREE.BoxGeometry(34, 15, 2), stoneMat);
    stageWall.position.set(0, 7.5, -19);
    stageWall.castShadow = true;
    theatreGroup.add(stageWall);
    const nicheGeos = [];
    for (let i = 0; i < 3; i++) {
      pushBox(nicheGeos, 4.5, 8, 0.4, -10 + i * 10, 6, -17.8);
    }
    const niches = mergedBoxes(nicheGeos, openingMat, false);
    if (niches) theatreGroup.add(niches);

    // Columns with capitals in front of the stage wall
    const colGeos = [];
    const capGeos = [];
    for (let i = 0; i < 6; i++) {
      const x = -12.5 + i * 5;
      const col = new THREE.CylinderGeometry(0.95, 1.1, 13, 10);
      col.translate(x, 6.5, -15.5);
      colGeos.push(col.toNonIndexed());
      pushBox(capGeos, 2.6, 0.9, 2.6, x, 13.5, -15.5);
    }
    const colsMesh = new THREE.Mesh(mergeGeometries(colGeos, false), stoneMat);
    colsMesh.castShadow = true;
    theatreGroup.add(colsMesh);
    const capMesh = mergedBoxes(capGeos, darkStoneMat);
    if (capMesh) theatreGroup.add(capMesh);
    const entablature = new THREE.Mesh(new THREE.BoxGeometry(31, 1.6, 3.2), darkStoneMat);
    entablature.position.set(0, 14.8, -15.5);
    theatreGroup.add(entablature);

    landmarksGroup.add(mirrored(theatreGroup));
  }

  scene.add(landmarksGroup);
  return landmarksGroup;
}

/**
 * Street life layer: sidewalks along streets, OSM trees and street lamps
 * (instanced), plus parked cars along the road network.
 */
export function buildStreetLife(scene, roadsData, poisData, windTime, riverGuide = null) {
  const roads = roadsData.roads || [];
  const furniture = poisData.streetFurniture || [];
  const bridgeElev = makeRiverElev(riverGuide) || ((x, z, f) => f);
  const groundY = makeGroundSampler(scene);
  const baseElev = (x, z) => {
    const g = groundY(x, z);
    return g === null ? getTerrainElevation(x, z) : g;
  };

  const halfWidthOf = (hw) => {
    if (hw === 'motorway' || hw === 'trunk') return 6.5;
    if (hw === 'primary') return 5.3;
    if (hw === 'secondary') return 4.3;
    if (hw === 'tertiary') return 3.8;
    if (hw === 'pedestrian' || hw === 'living_street') return 3.7;
    return 3.3; // residential
  };
  const walkable = new Set(['residential', 'secondary', 'primary', 'tertiary', 'living_street', 'pedestrian']);
  const carRoads = new Set(['residential', 'secondary', 'tertiary', 'primary', 'living_street']);
  const lampRoads = new Set(['primary', 'secondary', 'tertiary']);

  // --- Sidewalks + street furniture placement ---
  const svPositions = [];
  const svIndices = [];
  let svVertCount = 0;
  const carSpots = [];
  const lampSpots = [];

  function addSidewalkRibbon(points, halfW, side) {
    const n = points.length;
    if (n < 2) return;
    const base = svVertCount;
    for (let i = 0; i < n; i++) {
      const curr = points[i];
      const prev = points[Math.max(0, i - 1)];
      const next = points[Math.min(n - 1, i + 1)];
      const tx = next.x - prev.x, tz = next.z - prev.z;
      const tl = Math.hypot(tx, tz) || 1;
      const nx = -tz / tl, nz = tx / tl;
      const y = curr.y + 0.10;
      svPositions.push(
        curr.x + nx * halfW * side, y, curr.z + nz * halfW * side,
        curr.x + nx * (halfW + 2.0) * side, y, curr.z + nz * (halfW + 2.0) * side
      );
      svVertCount += 2;
      if (i > 0) {
        const a = base + (i - 1) * 2, b = a + 1, c = base + i * 2, d = c + 1;
        svIndices.push(a, c, b, b, c, d);
      }
    }
  }

  let seed = 424242;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (const road of roads) {
    const hw = road.highway;
    if (!road.geometry || road.geometry.length < 2) continue;
    if (!walkable.has(hw) && !lampRoads.has(hw) && !carRoads.has(hw)) continue;

    const halfW = halfWidthOf(hw);
    const pts = road.geometry.map(([lon, lat]) => {
      const [x, y] = projectToLocal(lon, lat);
      return new THREE.Vector3(x, bridgeElev(x, y, baseElev(x, y) + 0.06), y);
    });

    if (walkable.has(hw)) {
      addSidewalkRibbon(pts, halfW, 1);
      addSidewalkRibbon(pts, halfW, -1);
    }

    // Walk the polyline placing parked cars / lamps
    let acc = 0;
    let nextCar = 8 + rand() * 14;
    let nextLamp = 12 + rand() * 30;
    let lampSide = 1;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      const segLen = Math.hypot(b.x - a.x, b.z - a.z);
      if (segLen < 0.01) continue;
      const tx = (b.x - a.x) / segLen, tz = (b.z - a.z) / segLen;
      const nx = -tz, nz = tx;

      while (acc + segLen >= nextCar) {
        if (carRoads.has(hw) && rand() < 0.55) {
          const t = (nextCar - acc) / segLen;
          const side = rand() < 0.5 ? 1 : -1;
          const off = halfW - 1.05;
          carSpots.push({
            x: a.x + (b.x - a.x) * t + nx * off * side,
            y: a.y + (b.y - a.y) * t,
            z: a.z + (b.z - a.z) * t + nz * off * side,
            yaw: Math.atan2(-tz, tx) + (side < 0 ? Math.PI : 0)
          });
        }
        nextCar += 12 + rand() * 16;
      }
      while (acc + segLen >= nextLamp) {
        if (lampRoads.has(hw)) {
          const t = (nextLamp - acc) / segLen;
          const off = halfW + 0.6;
          lampSpots.push({
            x: a.x + (b.x - a.x) * t + nx * off * lampSide,
            y: a.y + (b.y - a.y) * t,
            z: a.z + (b.z - a.z) * t + nz * off * lampSide
          });
          lampSide = -lampSide;
        }
        nextLamp += 38 + rand() * 22;
      }
      acc += segLen;
    }
  }

  // Real OSM street lamps
  for (const f of furniture) {
    if (f.type !== 'lamp' || !f.coordinates) continue;
    const [lon, lat] = f.coordinates;
    const [x, z] = projectToLocal(lon, lat);
    lampSpots.push({ x, y: getTerrainElevation(x, z) + 0.15, z });
  }

  // --- Sidewalk mesh ---
  const svGeo = new THREE.BufferGeometry();
  svGeo.setAttribute('position', new THREE.Float32BufferAttribute(svPositions, 3));
  svGeo.setIndex(svIndices);
  svGeo.computeVertexNormals();
  const sidewalkMat = new THREE.MeshStandardMaterial({
    color: 0xbdb7a9,
    roughness: 0.95,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  const sidewalksMesh = new THREE.Mesh(svGeo, sidewalkMat);
  sidewalksMesh.receiveShadow = true;
  sidewalksMesh.name = 'malaga_sidewalks';
  scene.add(sidewalksMesh);

  // --- Street lamps (instanced poles + emissive heads) ---
  const poleGeos = [];
  const pole = new THREE.CylinderGeometry(0.08, 0.11, 6.4, 5);
  pole.translate(0, 3.2, 0);
  poleGeos.push(pole);
  const arm = new THREE.BoxGeometry(1.5, 0.1, 0.1);
  arm.translate(0.65, 6.35, 0);
  poleGeos.push(arm);
  const poleGeo = mergeGeometries(poleGeos, false);
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x4b4f55, roughness: 0.6, metalness: 0.5 });
  const headGeo = new THREE.BoxGeometry(0.55, 0.16, 0.26);
  headGeo.translate(1.3, 6.28, 0);
  const lampHeadMat = new THREE.MeshStandardMaterial({
    color: 0x3a3a38,
    emissive: 0xffd9a0,
    emissiveIntensity: 0,
    roughness: 0.4
  });

  let lampPoles = null;
  let lampHeads = null;
  if (lampSpots.length > 0) {
    lampPoles = new THREE.InstancedMesh(poleGeo, poleMat, lampSpots.length);
    lampHeads = new THREE.InstancedMesh(headGeo, lampHeadMat, lampSpots.length);
    const dummy = new THREE.Object3D();
    lampSpots.forEach((s, i) => {
      dummy.position.set(s.x, s.y, s.z);
      dummy.rotation.y = rand() * Math.PI * 2;
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      lampPoles.setMatrixAt(i, dummy.matrix);
      lampHeads.setMatrixAt(i, dummy.matrix);
    });
    lampPoles.castShadow = true;
    lampPoles.name = 'malaga_lamp_poles';
    lampHeads.name = 'malaga_lamp_heads';
    scene.add(lampPoles);
    scene.add(lampHeads);
  }

  // --- Real OSM street trees (instanced low-poly) ---
  const treeSpots = [];
  for (const f of furniture) {
    if (f.type !== 'tree' || !f.coordinates) continue;
    const [lon, lat] = f.coordinates;
    const [x, z] = projectToLocal(lon, lat);
    treeSpots.push({ x, z, y: getTerrainElevation(x, z) });
  }

  // --- Street trees: instanced species mix (orange, jacaranda, ficus, cypress, green) ---
  let streetTrees = null;
  let treeBlobs = null;
  let treeBillboards = null;
  let treePits = null;
  if (treeSpots.length > 0) {
    const treeMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.9,
      metalness: 0.0,
      envMapIntensity: 0.5,
      map: getLeafClusterTexture(),
      alphaTest: 0.42,
      side: THREE.DoubleSide
    });
    const treeDepthMat = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: getLeafClusterTexture(),
      alphaTest: 0.42
    });
    if (windTime) {
      treeMat.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = windTime;
        shader.vertexShader = shader.vertexShader
          .replace('#include <common>', '#include <common>\nuniform float uTime;')
          .replace('#include <begin_vertex>', `#include <begin_vertex>
            #ifdef USE_INSTANCING
              float swayPhase = instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.11;
              float sway = sin(uTime * 1.6 + swayPhase) * 0.05 + sin(uTime * 2.8 + swayPhase * 1.7) * 0.022;
              float swayH = max(position.y, 0.0);
              transformed.x += sway * swayH * 0.3;
              transformed.z += sway * swayH * 0.2;
            #endif
          `);
      };
      treeMat.customProgramCacheKey = () => 'street-tree-wind';
    }
    // Deterministic species assignment → one InstancedMesh per species
    const bySpecies = new Map();
    for (const s of treeSpots) {
      const sp = pickStreetSpecies(s.x, s.z, rand);
      s.species = sp;
      if (!bySpecies.has(sp)) bySpecies.set(sp, []);
      bySpecies.get(sp).push(s);
    }
    streetTrees = new THREE.Group();
    streetTrees.name = 'malaga_street_trees';
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    const blobSpots = [];
    for (const [sp, spots] of bySpecies) {
      const geo = createSpeciesGeometry(sp);
      if (!geo) continue;
      // One InstancedMesh per (species, tile) — a single city-wide mesh has a
      // bounding sphere covering all of Málaga and can never be culled.
      for (const [key, tileSpots] of bucketByTile(spots)) {
        const mesh = new THREE.InstancedMesh(geo, treeMat, tileSpots.length);
        tileSpots.forEach((s, i) => {
          dummy.position.set(s.x, s.y, s.z);
          dummy.rotation.y = rand() * Math.PI * 2;
          const sc = 0.75 + rand() * 0.55;
          dummy.scale.set(sc, sc * (0.9 + rand() * 0.25), sc);
          dummy.updateMatrix();
          mesh.setMatrixAt(i, dummy.matrix);
          const v = 0.8 + rand() * 0.35;
          tint.setRGB(v * (0.9 + rand() * 0.2), v, v * (0.85 + rand() * 0.2));
          mesh.setColorAt(i, tint);
          blobSpots.push({ x: s.x, y: s.y + 0.30, z: s.z, sx: 3.6 * sc, sz: 3.6 * sc });
        });
        mesh.castShadow = true;
        mesh.customDepthMaterial = treeDepthMat;
        mesh.name = `malaga_street_trees_${sp}_${key}`;
        mesh.computeBoundingSphere();
        streetTrees.add(mesh);
      }
    }
    scene.add(streetTrees);
    treeBlobs = createContactBlobs(blobSpots, 'malaga_tree_blobs');
    if (treeBlobs) scene.add(treeBlobs);
    // Dark soil tree pits on the sidewalk under each street tree
    {
      const pitGeo = new THREE.PlaneGeometry(1, 1);
      pitGeo.rotateX(-Math.PI / 2);
      const pitMat = new THREE.MeshStandardMaterial({ color: 0x2c2318, roughness: 0.95, metalness: 0 });
      treePits = new THREE.InstancedMesh(pitGeo, pitMat, treeSpots.length);
      const dummy = new THREE.Object3D();
      treeSpots.forEach((s, i) => {
        dummy.position.set(s.x, s.y + 0.285, s.z);
        dummy.rotation.set(0, 0, 0);
        const sc = 1.1 + Math.abs(Math.sin(s.x * 12.9 + s.z * 78.2)) * 0.45;
        dummy.scale.set(sc, 1, sc);
        dummy.updateMatrix();
        treePits.setMatrixAt(i, dummy.matrix);
      });
      treePits.name = 'malaga_tree_pits';
      scene.add(treePits);
    }
    treeBillboards = createTreeBillboards(treeSpots, 'malaga_street_tree_billboards');
    if (treeBillboards) {
      treeBillboards.visible = false;
      scene.add(treeBillboards);
    }
  }

  // --- Parked cars: two-part instanced car/van groups (body tinted + details) ---
  const maxCars = 2600;
  const parkedCells = [];
  let cars = null;
  let carDetails = null;
  let carBlobs = null;
  let parkedCarCount = 0;
  if (carSpots.length > 0) {
    const bodyMat = new THREE.MeshStandardMaterial({
      roughness: 0.3,
      metalness: 0.55,
      envMapIntensity: 1.0
    });
    const detailMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.2,
      metalness: 0.4,
      envMapIntensity: 1.0
    });
    const count = Math.min(carSpots.length, maxCars);
    const step = carSpots.length / count;
    const groups = { car: [], van: [] };
    for (let i = 0; i < count; i++) {
      const s = carSpots[Math.floor(i * step)];
      groups[rand() < 0.15 ? 'van' : 'car'].push(s);
    }
    const palette = [
      [0.95, 0.95, 0.95], [0.85, 0.85, 0.86], [0.55, 0.57, 0.6], [0.25, 0.26, 0.28],
      [0.12, 0.12, 0.13], [0.6, 0.12, 0.12], [0.13, 0.25, 0.5], [0.75, 0.74, 0.7], [0.2, 0.35, 0.25]
    ];
    const col = new THREE.Color();
    const blobSpots = [];
    cars = new THREE.Group();
    cars.name = 'malaga_parked_cars';
    carDetails = new THREE.Group();
    carDetails.name = 'malaga_parked_car_details';
    for (const t of Object.keys(groups)) {
      const list = groups[t];
      if (!list.length) continue;
      const bodyGeo = createCarBodyGeometry(t);
      const detailGeo = createCarDetailsGeometry(t);
      const bm = new THREE.InstancedMesh(bodyGeo, bodyMat, list.length);
      const dm = new THREE.InstancedMesh(detailGeo, detailMat, list.length);
      const dummy = new THREE.Object3D();
      const info = CAR_TYPE_INFO[t];
      list.forEach((s, i) => {
        dummy.position.set(s.x, s.y, s.z);
        dummy.rotation.y = s.yaw;
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        bm.setMatrixAt(i, dummy.matrix);
        dm.setMatrixAt(i, dummy.matrix);
        const p = palette[Math.floor(rand() * palette.length)];
        col.setRGB(p[0], p[1], p[2], THREE.SRGBColorSpace);
        bm.setColorAt(i, col);
        blobSpots.push({ x: s.x, y: s.y + 0.02, z: s.z, yaw: s.yaw, sx: info.len * 1.28, sz: info.width * 1.45 });
        parkedCarCount++;
      });
      bm.castShadow = true;
      bm.receiveShadow = true;
      bm.name = `malaga_parked_cars_${t}`;
      dm.name = `malaga_parked_car_details_${t}`;
      cars.add(bm);
      carDetails.add(dm);
    }
    scene.add(cars);
    scene.add(carDetails);
    carBlobs = createContactBlobs(blobSpots, 'malaga_car_blobs');
    if (carBlobs) scene.add(carBlobs);

    // Swap to real GLB cars once loaded, chunked into 450 m cells for distance LOD
    loadVehicles().then((models) => {
      if (!Object.keys(models).length) return;
      const CELL = 450;
      const cellMap = new Map();
      for (const t of Object.keys(groups)) {
        for (const s of groups[t]) {
          const key = `${Math.floor(s.x / CELL)}_${Math.floor(s.z / CELL)}`;
          if (!cellMap.has(key)) cellMap.set(key, []);
          cellMap.get(key).push({ ...s, vtype: t });
        }
      }
      const col = new THREE.Color();
      const tintPalette = [
        [1, 1, 1], [0.92, 0.92, 0.94], [0.7, 0.72, 0.75], [0.45, 0.47, 0.5],
        [0.85, 0.6, 0.55], [0.55, 0.68, 0.8], [0.85, 0.82, 0.7]
      ];
      const dummy = new THREE.Object3D();
      const modelMats = {};
      for (const [key, spots] of cellMap) {
        const cellGroup = new THREE.Group();
        cellGroup.name = `malaga_parked_cell_${key}`;
        const buckets = new Map();
        for (const s of spots) {
          const m = s.vtype === 'van' && models.van ? 'van' : pickCarModel(rand());
          const name = models[m] ? m : 'sedan';
          if (!buckets.has(name)) buckets.set(name, []);
          buckets.get(name).push(s);
        }
        for (const [name, list] of buckets) {
          const def = models[name];
          if (!modelMats[name]) {
            modelMats[name] = new THREE.MeshStandardMaterial({
              vertexColors: true,
              map: def.map || null,
              roughness: 0.32,
              metalness: 0.45,
              envMapIntensity: 1.0
            });
          }
          const im = new THREE.InstancedMesh(def.geo, modelMats[name], list.length);
          list.forEach((s, i) => {
            dummy.position.set(s.x, s.y, s.z);
            dummy.rotation.set(0, s.yaw, 0);
            dummy.scale.setScalar(1);
            dummy.updateMatrix();
            im.setMatrixAt(i, dummy.matrix);
            const p = tintPalette[Math.floor(rand() * tintPalette.length)];
            col.setRGB(p[0], p[1], p[2]);
            im.setColorAt(i, col);
          });
          im.castShadow = true;
          cellGroup.add(im);
        }
        const cx = spots.reduce((a, s) => a + s.x, 0) / spots.length;
        const cz = spots.reduce((a, s) => a + s.z, 0) / spots.length;
        parkedCells.push({ group: cellGroup, x: cx, z: cz });
        cars.add(cellGroup);
      }
      for (const m of [...cars.children]) {
        if (/^malaga_parked_cars_(car|van)$/.test(m.name)) { cars.remove(m); m.geometry.dispose(); }
      }
      carDetails.clear();
      console.log(`Parked cars: GLB swap in ${parkedCells.length} LOD cells.`);
    });
  }

  // --- Night light pools under the lamps (additive ground glow) ---
  let lampPools = null;
  let lampPoolMat = null;
  if (lampSpots.length > 0) {
    const poolTex = createGlowTexture();
    lampPoolMat = new THREE.MeshBasicMaterial({
      map: poolTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false
    });
    const poolGeo = new THREE.PlaneGeometry(12, 12);
    poolGeo.rotateX(-Math.PI / 2);
    lampPools = new THREE.InstancedMesh(poolGeo, lampPoolMat, lampSpots.length);
    const dummy = new THREE.Object3D();
    lampSpots.forEach((s, i) => {
      dummy.position.set(s.x, s.y + 0.24, s.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      lampPools.setMatrixAt(i, dummy.matrix);
    });
    lampPools.name = 'malaga_lamp_pools';
    lampPools.renderOrder = 1;
    scene.add(lampPools);
  }

  console.log(`Street life: ${svIndices.length / 3} sidewalk tris, ${lampSpots.length} lamps, ${treeSpots.length} OSM trees, ${parkedCarCount} cars.`);

  return { sidewalksMesh, lampPoles, lampHeads, lampHeadMat, lampPools, lampPoolMat, streetTrees, treeBlobs, treeBillboards, treePits, cars, carDetails, carBlobs, parkedCells };
}

/**
 * Radial warm glow texture used for lamp light pools and lamp heads.
 */
function createGlowTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255, 224, 168, 1)');
  g.addColorStop(0.3, 'rgba(255, 205, 135, 0.55)');
  g.addColorStop(0.65, 'rgba(255, 190, 115, 0.18)');
  g.addColorStop(1, 'rgba(255, 185, 110, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Living traffic: instanced cars driving along the road network, with
 * headlight / taillight meshes that glow at night.
 */
export function buildTraffic(scene, roadsData, riverGuide = null) {
  const bridgeElev = makeRiverElev(riverGuide) || ((x, z, f) => f);
  const groundY = makeGroundSampler(scene);
  const baseElev = (x, z) => {
    const g = groundY(x, z);
    return g === null ? getTerrainElevation(x, z) : g;
  };
  const roads = roadsData.roads || [];
  const carRoads = new Set(['primary', 'secondary', 'tertiary', 'residential']);
  const LANE_WIDTHS = { primary: 10.6, secondary: 8.6, tertiary: 7.6, residential: 6.6 };
  const BASE_SPEEDS = { primary: 11.0, secondary: 9.5, tertiary: 8.0, residential: 6.5 };
  const lanes = [];
  let totalLen = 0;

  for (const road of roads) {
    if (!carRoads.has(road.highway) || !road.geometry || road.geometry.length < 2) continue;
    const pts = road.geometry.map(([lon, lat]) => {
      const [x, z] = projectToLocal(lon, lat);
      return new THREE.Vector3(x, bridgeElev(x, z, baseElev(x, z) + 0.12), z);
    });
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
    const len = cum[cum.length - 1];
    if (len < 30) continue;
    const w = LANE_WIDTHS[road.highway] || 5.5;
    lanes.push({
      pts, cum, len,
      highway: road.highway,
      off: w * 0.22,
      baseSpeed: BASE_SPEEDS[road.highway] || 7
    });
    totalLen += len;
  }

  const CAR_COUNT = 420;
  let seed = 987654321;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const cars = [];
  for (let i = 0; i < CAR_COUNT && lanes.length > 0; i++) {
    let r = rand() * totalLen;
    let lane = lanes[0];
    for (const l of lanes) {
      r -= l.len;
      if (r <= 0) { lane = l; break; }
    }
    const tr = rand();
    let type = 'car';
    if (tr < 0.1 && (lane.highway === 'primary' || lane.highway === 'secondary')) type = 'bus';
    else if (tr < 0.28) type = 'van';
    const info = CAR_TYPE_INFO[type];
    const model = type === 'car' ? pickCarModel(rand()) : type;
    cars.push({
      lane,
      s: rand() * lane.len,
      speed: lane.baseSpeed * (0.85 + rand() * 0.3) * (type === 'bus' ? 0.82 : type === 'van' ? 0.95 : 1),
      dir: rand() < 0.5 ? 1 : -1,
      seg: 0,
      type,
      model,
      len: info.len,
      nextS: 0
    });
  }

  const bodyMat = new THREE.MeshStandardMaterial({
    roughness: 0.3,
    metalness: 0.55,
    envMapIntensity: 1.0
  });
  const detailMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.2,
    metalness: 0.4,
    envMapIntensity: 1.0
  });
  const palette = [
    [0.95, 0.95, 0.95], [0.85, 0.85, 0.86], [0.55, 0.57, 0.6], [0.25, 0.26, 0.28],
    [0.12, 0.12, 0.13], [0.6, 0.12, 0.12], [0.13, 0.25, 0.5], [0.75, 0.74, 0.7], [0.2, 0.35, 0.25]
  ];
  const busPalette = [[0.16, 0.38, 0.68], [0.86, 0.88, 0.9], [0.75, 0.2, 0.16]];
  const col = new THREE.Color();

  const mesh = new THREE.Group();
  mesh.name = 'malaga_traffic';
  const details = new THREE.Group();
  details.name = 'malaga_traffic_details';
  const groups = { car: [], van: [], bus: [] };
  for (const car of cars) groups[car.type].push(car);
  for (const t of Object.keys(groups)) {
    const list = groups[t];
    if (!list.length) continue;
    const bm = new THREE.InstancedMesh(createCarBodyGeometry(t), bodyMat, list.length);
    const dm = new THREE.InstancedMesh(createCarDetailsGeometry(t), detailMat, list.length);
    bm.name = `malaga_traffic_${t}`;
    dm.name = `malaga_traffic_details_${t}`;
    list.forEach((car, gi) => {
      car.mesh = bm;
      car.detail = dm;
      car.gi = gi;
      const p = t === 'bus'
        ? busPalette[Math.floor(rand() * busPalette.length)]
        : palette[Math.floor(rand() * palette.length)];
      col.setRGB(p[0], p[1], p[2], THREE.SRGBColorSpace);
      bm.setColorAt(gi, col);
    });
    mesh.add(bm);
    details.add(dm);
  }

  const blobs = createContactBlobs(
    cars.map(() => ({ x: 0, y: -999, z: 0, sx: 5.4, sz: 2.5 })),
    'malaga_traffic_blobs'
  );

  const headGeo = new THREE.BoxGeometry(0.12, 0.16, 1.4);
  headGeo.translate(2.06, 0.72, 0);
  const tailGeo = new THREE.BoxGeometry(0.1, 0.14, 1.4);
  tailGeo.translate(-2.06, 0.74, 0);
  const headMat = new THREE.MeshStandardMaterial({
    color: 0x2a2a28,
    emissive: 0xfff0c8,
    emissiveIntensity: 0
  });
  const tailMat = new THREE.MeshStandardMaterial({
    color: 0x220000,
    emissive: 0xff2a1a,
    emissiveIntensity: 0
  });
  const heads = new THREE.InstancedMesh(headGeo, headMat, cars.length);
  const tails = new THREE.InstancedMesh(tailGeo, tailMat, cars.length);
  heads.name = 'malaga_traffic_heads';
  tails.name = 'malaga_traffic_tails';

  const dummy = new THREE.Object3D();
  const _p = new THREE.Vector3();
  const _t = new THREE.Vector3();

  function sampleLane(car, outPos, outTan) {
    const { lane } = car;
    let i = car.seg;
    const cum = lane.cum;
    while (i < cum.length - 2 && cum[i + 1] < car.s) i++;
    while (i > 0 && cum[i] > car.s) i--;
    car.seg = i;
    const a = lane.pts[i], b = lane.pts[i + 1];
    const segLen = cum[i + 1] - cum[i] || 1;
    const t = (car.s - cum[i]) / segLen;
    outPos.lerpVectors(a, b, t);
    outTan.subVectors(b, a).normalize();
  }

  function update(delta) {
    // 1) Candidate positions with wrap-around
    for (let i = 0; i < cars.length; i++) {
      const car = cars[i];
      let ns = car.s + car.speed * delta * car.dir;
      if (ns > car.lane.len) ns -= car.lane.len;
      if (ns < 0) ns += car.lane.len;
      car.nextS = ns;
    }
    // 2) Simple car-following: hold if another vehicle is close ahead in the lane
    for (let i = 0; i < cars.length; i++) {
      const car = cars[i];
      let blocked = false;
      for (let j = 0; j < cars.length; j++) {
        if (i === j) continue;
        const o = cars[j];
        if (o.lane !== car.lane || o.dir !== car.dir) continue;
        const gap = (o.nextS - car.s) * car.dir;
        if (gap > 0 && gap < 4.5 + car.len * 0.5) { blocked = true; break; }
      }
      if (!blocked) car.s = car.nextS;
    }
    // 3) Write matrices
    for (let i = 0; i < cars.length; i++) {
      const car = cars[i];
      sampleLane(car, _p, _t);
      if (car.dir < 0) _t.negate();
      const rx = -_t.z, rz = _t.x;
      const off = car.lane.off;
      dummy.position.set(_p.x + rx * off, _p.y, _p.z + rz * off);
      const yaw = Math.atan2(-_t.z, _t.x);
      dummy.rotation.set(0, yaw, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      car.mesh.setMatrixAt(car.gi, dummy.matrix);
      car.detail.setMatrixAt(car.gi, dummy.matrix);
      const info = CAR_TYPE_INFO[car.type];
      const vlen = car.vlen || info.len, vw = car.vwidth || info.width;
      const ls = vlen / 4.24, ws = vw / 1.74;
      dummy.scale.set(ls, 1, ws);
      dummy.updateMatrix();
      heads.setMatrixAt(i, dummy.matrix);
      tails.setMatrixAt(i, dummy.matrix);
      if (blobs) {
        dummy.position.y = _p.y - 0.02;
        dummy.scale.set(5.4 * ls, 1, 2.5 * ws);
        dummy.updateMatrix();
        blobs.setMatrixAt(i, dummy.matrix);
      }
    }
    mesh.children.forEach(m => { m.instanceMatrix.needsUpdate = true; });
    details.children.forEach(m => { m.instanceMatrix.needsUpdate = true; });
    heads.instanceMatrix.needsUpdate = true;
    tails.instanceMatrix.needsUpdate = true;
    if (blobs) blobs.instanceMatrix.needsUpdate = true;
  }

  update(0);
  scene.add(mesh);
  scene.add(details);
  scene.add(heads);
  scene.add(tails);
  if (blobs) scene.add(blobs);

  // Swap procedural bodies for real GLB models once loaded (one InstancedMesh per model)
  loadVehicles().then((models) => {
    if (!Object.keys(models).length) return;
    const col = new THREE.Color();
    const tintPalette = [
      [1, 1, 1], [0.92, 0.92, 0.94], [0.7, 0.72, 0.75], [0.45, 0.47, 0.5],
      [0.85, 0.6, 0.55], [0.55, 0.68, 0.8], [0.85, 0.82, 0.7]
    ];
    const byModel = new Map();
    for (const car of cars) {
      const m = models[car.model] ? car.model : 'sedan';
      if (!byModel.has(m)) byModel.set(m, []);
      byModel.get(m).push(car);
    }
    for (const [name, list] of byModel) {
      const def = models[name];
      const mat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        map: def.map || null,
        roughness: 0.32,
        metalness: 0.45,
        envMapIntensity: 1.0
      });
      const im = new THREE.InstancedMesh(def.geo, mat, list.length);
      im.name = `malaga_traffic_glb_${name}`;
      im.castShadow = true;
      list.forEach((car, gi) => {
        car.mesh = im;
        car.gi = gi;
        car.vlen = def.len;
        car.vwidth = def.width;
        const p = name === 'bus' || name === 'taxi'
          ? [1, 1, 1]
          : tintPalette[Math.floor(rand() * tintPalette.length)];
        col.setRGB(p[0], p[1], p[2]);
        im.setColorAt(gi, col);
      });
      mesh.add(im);
    }
    for (const m of [...mesh.children]) {
      if (/^malaga_traffic_(car|van|bus)$/.test(m.name)) { mesh.remove(m); m.geometry.dispose(); }
    }
    details.clear();
    update(0);
  });

  const typeCounts = Object.fromEntries(Object.entries(groups).map(([k, v]) => [k, v.length]));
  console.log(`Traffic: ${cars.length} moving vehicles (${JSON.stringify(typeCounts)}) on ${lanes.length} road lanes.`);
  return { mesh, details, heads, tails, blobs, headMat, tailMat, update, lanes };
}

function createStreetTreeGeometry() {
  const geos = [];
  const trunkColor = new THREE.Color().setRGB(0.36, 0.28, 0.19, THREE.SRGBColorSpace);
  const canopyColor = new THREE.Color().setRGB(0.24, 0.43, 0.19, THREE.SRGBColorSpace);

  const trunk = new THREE.CylinderGeometry(0.13, 0.2, 2.6, 4, 1, true);
  trunk.translate(0, 1.3, 0);
  trunk.deleteAttribute('uv');
  paintGeometry(trunk, trunkColor);
  geos.push(toNonIndexedSafe(trunk));

  const canopy = new THREE.IcosahedronGeometry(1.75, 0);
  canopy.deleteAttribute('uv');
  canopy.translate(0, 3.9, 0);
  paintGeometry(canopy, canopyColor);
  geos.push(toNonIndexedSafe(canopy));

  return mergeGeometries(geos, false);
}

/**
 * Car type descriptors (length/width for lights, blobs and lane placement).
 */
const CAR_TYPE_INFO = {
  car: { len: 4.24, width: 1.74 },
  van: { len: 4.64, width: 1.92 },
  bus: { len: 10.1, width: 2.5 }
};

/**
 * Car body: a side-profile extruded across the width. `type` selects the
 * silhouette: hatchback/sedan ('car'), tall van ('van') or city bus ('bus').
 * Tinted per-instance via instanceColor.
 */
function createCarBodyGeometry(type = 'car') {
  const shape = new THREE.Shape();
  let width;
  if (type === 'van') {
    width = 1.92;
    shape.moveTo(2.25, 0.34);
    shape.lineTo(2.34, 0.6);
    shape.lineTo(2.28, 1.1);
    shape.lineTo(1.9, 1.2);
    shape.lineTo(1.35, 2.12);
    shape.lineTo(-2.12, 2.18);
    shape.lineTo(-2.24, 2.05);
    shape.lineTo(-2.3, 0.6);
    shape.lineTo(-2.2, 0.34);
  } else if (type === 'bus') {
    width = 2.5;
    shape.moveTo(4.95, 0.42);
    shape.lineTo(5.05, 0.72);
    shape.lineTo(5.02, 2.78);
    shape.lineTo(4.88, 3.02);
    shape.lineTo(-4.88, 3.02);
    shape.lineTo(-5.02, 2.78);
    shape.lineTo(-5.05, 0.72);
    shape.lineTo(-4.95, 0.42);
  } else {
    width = 1.74;
    shape.moveTo(2.05, 0.30);
    shape.lineTo(2.12, 0.52);
    shape.lineTo(2.06, 0.86);
    shape.lineTo(0.92, 1.00);
    shape.lineTo(-1.50, 1.02);
    shape.lineTo(-2.05, 0.96);
    shape.lineTo(-2.12, 0.55);
    shape.lineTo(-2.05, 0.30);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: width, bevelEnabled: false, curveSegments: 1 });
  geo.translate(0, 0, -width / 2);
  geo.deleteAttribute('uv');
  geo.computeVertexNormals();
  return geo;
}

/**
 * Car details: glass + 4 wheels (fixed materials, vertex-coloured) —
 * instanced with the same matrices as the body.
 */
function createCarDetailsGeometry(type = 'car') {
  const geos = [];
  const glassCol = new THREE.Color().setRGB(0.09, 0.12, 0.16, THREE.SRGBColorSpace);
  const darkCol = new THREE.Color().setRGB(0.05, 0.05, 0.06, THREE.SRGBColorSpace);
  const add = (geo, color) => {
    geo.deleteAttribute('uv');
    paintGeometry(geo, color);
    geos.push(toNonIndexedSafe(geo));
  };
  const addWheel = (r, h, x, y, z) => {
    const w = new THREE.CylinderGeometry(r, r, h, 8, 1, true);
    w.rotateX(Math.PI / 2);
    w.translate(x, y, z);
    add(w, darkCol);
  };
  if (type === 'bus') {
    // Continuous window band + front windshield
    const band = new THREE.BoxGeometry(8.8, 0.95, 2.54);
    band.translate(0.15, 2.05, 0);
    add(band, glassCol);
    const ws = new THREE.BoxGeometry(0.08, 1.5, 2.2);
    ws.translate(5.0, 1.85, 0);
    add(ws, glassCol);
    for (const wx of [3.2, -3.2]) {
      for (const wz of [1.12, -1.12]) addWheel(0.46, 0.28, wx, 0.46, wz);
    }
  } else if (type === 'van') {
    // Cab windows (trapezoid) + wheels
    const cab = new THREE.Shape();
    cab.moveTo(1.9, 1.22);
    cab.lineTo(1.36, 2.1);
    cab.lineTo(0.72, 2.1);
    cab.lineTo(1.18, 1.22);
    cab.closePath();
    const cabGeo = new THREE.ExtrudeGeometry(cab, { depth: 1.66, bevelEnabled: false, curveSegments: 1 });
    cabGeo.translate(0, 0, -0.83);
    add(cabGeo, glassCol);
    for (const wx of [1.5, -1.5]) {
      for (const wz of [0.92, -0.92]) addWheel(0.34, 0.24, wx, 0.34, wz);
    }
  } else {
    // Glass cabin (trapezoid profile, narrower than the body)
    const cab = new THREE.Shape();
    cab.moveTo(-1.58, 1.00);
    cab.lineTo(0.86, 0.99);
    cab.lineTo(0.36, 1.60);
    cab.lineTo(-1.06, 1.62);
    cab.closePath();
    const cabGeo = new THREE.ExtrudeGeometry(cab, { depth: 1.5, bevelEnabled: false, curveSegments: 1 });
    cabGeo.translate(0, 0, -0.75);
    add(cabGeo, glassCol);
    for (const wx of [1.32, -1.32]) {
      for (const wz of [0.82, -0.82]) addWheel(0.31, 0.22, wx, 0.31, wz);
    }
  }
  return mergeGeometries(geos, false);
}

/**
 * Tree species geometries (vertex-coloured, no uv) for the instanced species mix.
 */
function createTreePart(geo, color, x, y, z, sx = 1, sy = 1, sz = 1) {
  if (sx !== 1 || sy !== 1 || sz !== 1) geo.scale(sx, sy, sz);
  geo.translate(x, y, z);
  geo.deleteAttribute('uv');
  paintGeometry(geo, color);
  return toNonIndexedSafe(geo);
}

function createSpeciesGeometry(species) {
  const geos = [];
  const trunkCol = new THREE.Color().setRGB(0.36, 0.28, 0.19, THREE.SRGBColorSpace);
  const barkCol = new THREE.Color().setRGB(0.30, 0.23, 0.16, THREE.SRGBColorSpace);
  const C = (r, g, b) => new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace);

  const addTrunk = (r0, r1, h, x, y, z, leanX = 0, leanZ = 0) => {
    const g = pinUV(new THREE.CylinderGeometry(r0, r1, h, 6, 1));
    g.translate(0, h / 2, 0);
    g.rotateZ(leanX); g.rotateX(leanZ);
    g.translate(x, y, z);
    paintGeometry(g, trunkCol);
    geos.push(toNonIndexedSafe(g));
  };
  // tapered branch: angled cylinder into the canopy
  const addBranch = (x, y, z, angY, tilt, len) => {
    const g = pinUV(new THREE.CylinderGeometry(0.04, 0.09, len, 5, 1));
    g.translate(0, len / 2, 0);
    g.rotateZ(tilt);
    g.rotateY(angY);
    g.translate(x, y, z);
    paintGeometry(g, barkCol);
    geos.push(toNonIndexedSafe(g));
  };

  if (species === 'orange') {
    // round glossy canopy, dense & dark; orange fruit dots
    addTrunk(0.11, 0.18, 2.4, 0, 0, 0);
    addBranch(0, 1.9, 0, 0.6, 0.7, 1.6);
    addBranch(0, 1.9, 0, 3.4, 0.7, 1.5);
    geos.push(leafCards(0, 3.9, 0, 1.9, 1.75, 1.9, 46, C(0.13, 0.30, 0.10), C(0.28, 0.50, 0.16), 101));
    const fruitCol = C(0.96, 0.52, 0.08);
    let fs = 777;
    const fr = () => { fs = (fs * 1664525 + 1013904223) >>> 0; return fs / 4294967296; };
    for (let i = 0; i < 9; i++) {
      const th = fr() * Math.PI * 2, ph = Math.acos(2 * fr() - 1);
      const f = new THREE.IcosahedronGeometry(0.11, 0);
      f.translate(Math.sin(ph) * Math.cos(th) * 1.85, 3.9 + Math.cos(ph) * 1.7, Math.sin(ph) * Math.sin(th) * 1.85);
      pinUV(f);
      paintGeometry(f, fruitCol);
      geos.push(toNonIndexedSafe(f));
    }
  } else if (species === 'jacaranda') {
    addTrunk(0.12, 0.20, 3.0, 0, 0, 0);
    addBranch(0, 2.4, 0, 1.2, 0.8, 1.8);
    addBranch(0, 2.4, 0, 4.2, 0.8, 1.7);
    // wide flat violet canopy — the spring bloom look
    geos.push(leafCards(0, 4.5, 0, 2.4, 1.45, 2.4, 44, C(0.42, 0.28, 0.60), C(0.62, 0.48, 0.82), 202));
    geos.push(leafCards(0.9, 4.0, 0.5, 1.3, 1.0, 1.3, 16, C(0.48, 0.34, 0.68), C(0.66, 0.54, 0.86), 203));
  } else if (species === 'ficus') {
    // huge centenary fig: thick trunk, broad drooping dark canopy
    addTrunk(0.22, 0.36, 3.2, 0, 0, 0);
    addBranch(0, 2.8, 0, 0.8, 0.9, 2.2);
    addBranch(0, 2.8, 0, 2.9, 0.9, 2.0);
    addBranch(0, 2.8, 0, 5.0, 0.9, 2.1);
    geos.push(leafCards(0, 4.9, 0, 3.0, 2.0, 3.0, 52, C(0.10, 0.24, 0.09), C(0.24, 0.44, 0.16), 303));
    geos.push(leafCards(1.6, 4.0, 0.7, 1.5, 1.3, 1.5, 18, C(0.13, 0.28, 0.11), C(0.26, 0.46, 0.18), 304));
  } else if (species === 'cypress') {
    addTrunk(0.09, 0.15, 1.2, 0, 0, 0);
    // narrow dark column of cards
    geos.push(leafCards(0, 4.1, 0, 0.85, 3.1, 0.85, 40, C(0.08, 0.19, 0.08), C(0.17, 0.33, 0.15), 404));
  } else if (species === 'pine') {
    // Aleppo/stone pine: tall trunk, wide flat umbrella canopy
    addTrunk(0.16, 0.28, 4.8, 0, 0, 0, 0.08, 0.05);
    addBranch(0.1, 4.3, 0.05, 0.9, 1.0, 2.4);
    addBranch(0.1, 4.3, 0.05, 3.8, 1.0, 2.2);
    geos.push(leafCards(0.15, 5.9, 0.1, 2.9, 1.15, 2.9, 46, C(0.13, 0.28, 0.13), C(0.26, 0.44, 0.20), 505));
    geos.push(leafCards(1.6, 5.5, -0.4, 1.4, 0.85, 1.4, 14, C(0.15, 0.30, 0.14), C(0.28, 0.46, 0.22), 506));
  } else if (species === 'olive') {
    // gnarled short trunk, small silvery canopy
    addTrunk(0.16, 0.26, 1.5, 0, 0, 0, 0.18, 0.1);
    addTrunk(0.10, 0.16, 1.3, 0.35, 1.0, 0.1, -0.25, -0.15);
    geos.push(leafCards(0.15, 2.9, 0.05, 1.55, 1.35, 1.55, 34, C(0.32, 0.38, 0.26), C(0.52, 0.58, 0.42), 606));
  } else {
    // generic street tree
    addTrunk(0.12, 0.19, 2.7, 0, 0, 0);
    addBranch(0, 2.1, 0, 1.0, 0.75, 1.6);
    addBranch(0, 2.1, 0, 4.0, 0.75, 1.5);
    geos.push(leafCards(0, 4.1, 0, 2.0, 1.8, 2.0, 44, C(0.16, 0.34, 0.13), C(0.30, 0.52, 0.20), 707));
  }
  return mergeGeometries(geos, false);
}

function pickStreetSpecies(x, z, rand) {
  const inCore = Math.hypot(x + 50, z - 80) < 520 && z > -360 && z < 520;
  const nearBeach = z > 650 && x > 650;
  const r = rand();
  if (inCore) return r < 0.5 ? 'orange' : r < 0.72 ? 'jacaranda' : r < 0.84 ? 'green' : r < 0.95 ? 'ficus' : 'olive';
  if (nearBeach) return r < 0.28 ? 'cypress' : r < 0.55 ? 'jacaranda' : r < 0.8 ? 'green' : 'olive';
  return r < 0.38 ? 'green' : r < 0.58 ? 'jacaranda' : r < 0.74 ? 'orange' : r < 0.86 ? 'ficus' : r < 0.94 ? 'cypress' : 'olive';
}

function pickParkSpecies(rand) {
  const r = rand();
  return r < 0.28 ? 'pine' : r < 0.46 ? 'ficus' : r < 0.62 ? 'jacaranda' : r < 0.74 ? 'orange' : r < 0.84 ? 'olive' : r < 0.93 ? 'cypress' : 'green';
}

let _contactTex = null;
function createContactShadowTexture() {
  if (_contactTex) return _contactTex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(0,0,0,0.55)');
  g.addColorStop(0.55, 'rgba(0,0,0,0.30)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  _contactTex = new THREE.CanvasTexture(c);
  return _contactTex;
}

let _treeBillboardTex = null;
function createTreeBillboardTexture() {
  if (_treeBillboardTex) return _treeBillboardTex;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  // Trunk
  ctx.fillStyle = '#6a533a';
  ctx.beginPath();
  ctx.moveTo(58, 126);
  ctx.lineTo(60, 78);
  ctx.lineTo(68, 78);
  ctx.lineTo(70, 126);
  ctx.closePath();
  ctx.fill();
  // Canopy: overlapping discs, darker at the bottom, lighter on top
  const discs = [
    [64, 52, 30, 235], [40, 58, 22, 205], [88, 58, 22, 210],
    [50, 38, 22, 250], [78, 38, 22, 245], [64, 30, 22, 255],
    [36, 74, 16, 190], [92, 74, 16, 195], [64, 74, 24, 205]
  ];
  for (const [x, y, r, g] of discs) {
    ctx.fillStyle = `rgb(${g},${g},${g})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  _treeBillboardTex = new THREE.CanvasTexture(c);
  _treeBillboardTex.colorSpace = THREE.SRGBColorSpace;
  return _treeBillboardTex;
}

const BILLBOARD_SPECIES = {
  green: { color: [0.30, 0.50, 0.24], w: 5.8, h: 7.2 },
  orange: { color: [0.28, 0.47, 0.22], w: 5.4, h: 6.8 },
  jacaranda: { color: [0.60, 0.46, 0.84], w: 6.0, h: 7.4 },
  ficus: { color: [0.24, 0.42, 0.20], w: 6.8, h: 7.6 },
  cypress: { color: [0.18, 0.34, 0.18], w: 2.4, h: 7.6 },
  pine: { color: [0.23, 0.40, 0.24], w: 6.6, h: 8.4 },
  olive: { color: [0.42, 0.48, 0.35], w: 4.4, h: 5.2 }
};

/**
 * Crossed-quad alpha billboards used as the far-distance LOD for trees.
 * Spots need { x, z, species } and optionally y (elevation).
 */
function createTreeBillboards(spots, name) {
  if (!spots || spots.length === 0) return null;
  const geo = new THREE.BufferGeometry();
  const pos = [
    -0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0,
    0, 0, -0.5, 0, 0, 0.5, 0, 1, 0.5, 0, 0, -0.5, 0, 1, 0.5, 0, 1, -0.5
  ];
  const uv = [
    0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1,
    0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1
  ];
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    map: createTreeBillboardTexture(),
    alphaTest: 0.45,
    side: THREE.DoubleSide,
    roughness: 0.95,
    metalness: 0.0,
    envMapIntensity: 0.5
  });
  const mesh = new THREE.InstancedMesh(geo, mat, spots.length);
  const dummy = new THREE.Object3D();
  const col = new THREE.Color();
  const h01 = (n) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  spots.forEach((s, i) => {
    const spec = BILLBOARD_SPECIES[s.species] || BILLBOARD_SPECIES.green;
    const y = s.y !== undefined ? s.y : getTerrainElevation(s.x, s.z);
    const sc = 0.8 + h01(s.x * 12.9898 + s.z * 78.233) * 0.5;
    dummy.position.set(s.x, y, s.z);
    dummy.rotation.set(0, h01(s.x * 3.7 + s.z * 9.1) * Math.PI * 2, 0);
    dummy.scale.set(spec.w * sc, spec.h * sc, spec.w * sc);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    col.setRGB(spec.color[0], spec.color[1], spec.color[2], THREE.SRGBColorSpace);
    mesh.setColorAt(i, col);
  });
  mesh.name = name;
  mesh.frustumCulled = false;
  return mesh;
}

/**
 * Soft dark radial blobs under props (trees, cars) to ground them visually.
 * spots: [{ x, y, z, yaw?, sx?, sz? }] — sx/sz are full-size in metres.
 */
function createContactBlobs(spots, name = 'malaga_contact_blobs') {
  if (!spots || spots.length === 0) return null;
  const mat = new THREE.MeshBasicMaterial({
    map: createContactShadowTexture(),
    transparent: true,
    depthWrite: false,
    color: 0x000000,
    fog: false
  });
  const geo = new THREE.PlaneGeometry(1, 1);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.InstancedMesh(geo, mat, spots.length);
  const dummy = new THREE.Object3D();
  spots.forEach((s, i) => {
    dummy.position.set(s.x, s.y, s.z);
    dummy.rotation.set(0, s.yaw || 0, 0);
    dummy.scale.set(s.sx ?? 3.2, 1, s.sz ?? (s.sx ?? 3.2));
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.renderOrder = 1;
  mesh.name = name;
  return mesh;
}

/**
 * Motor yacht geometry: lofted hull (pointed bow, V-sections, rising sheer),
 * navy antifouling below the waterline, pale deck, stepped superstructure with
 * glass bands, flybridge, radar mast + antennas and a stern swim platform.
 * Sized via opts so both bay yachts and Muelle Uno superyachts share the code.
 */
function createMotorYachtGeometry({ length = 16, beam = 4.8, decks = 2, style = 'flybridge', accent = 0x1c3252 } = {}) {
  const L = length, B = beam / 2, HS = length / 16;
  const cHull = new THREE.Color().setRGB(0.965, 0.965, 0.945, THREE.SRGBColorSpace);
  const cNavy = new THREE.Color().setRGB(0.10, 0.14, 0.21, THREE.SRGBColorSpace);
  const cAccent = new THREE.Color(accent);
  const cTeak = new THREE.Color().setRGB(0.66, 0.52, 0.34, THREE.SRGBColorSpace);
  const cGlass = new THREE.Color().setRGB(0.05, 0.08, 0.11, THREE.SRGBColorSpace);
  const cMetal = new THREE.Color().setRGB(0.72, 0.74, 0.77, THREE.SRGBColorSpace);
  const cRub = new THREE.Color().setRGB(0.10, 0.11, 0.12, THREE.SRGBColorSpace);
  const cDome = new THREE.Color().setRGB(0.98, 0.98, 0.96, THREE.SRGBColorSpace);
  const cCush = new THREE.Color().setRGB(0.78, 0.81, 0.85, THREE.SRGBColorSpace);
  const cRed = new THREE.Color().setRGB(0.80, 0.12, 0.08, THREE.SRGBColorSpace);
  const cGreen = new THREE.Color().setRGB(0.08, 0.60, 0.28, THREE.SRGBColorSpace);
  const cFlag = new THREE.Color().setRGB(0.85, 0.72, 0.10, THREE.SRGBColorSpace);

  // hull stations stern -> bow: [xFrac, topW, botW, keelY, deckY]
  const stations = [
    [-0.500, 0.86, 0.60, -0.55, 1.30],
    [-0.380, 0.97, 0.70, -0.75, 1.40],
    [-0.180, 1.00, 0.68, -0.85, 1.48],
    [ 0.050, 1.00, 0.60, -0.85, 1.55],
    [ 0.240, 0.88, 0.48, -0.62, 1.62],
    [ 0.400, 0.64, 0.28, -0.28, 1.70],
    [ 0.475, 0.30, 0.08,  0.30, 1.55],
    [ 0.500, 0.03, 0.00,  0.70, 1.40]
  ];
  // keel, chine, bootLo, bootHi, topside, sheer — mirrored on port
  const RING = 11;
  const ringPt = (st, m) => {
    const x = st[0] * L, wt = st[1] * B, wb = st[2] * B, k = st[3] * HS, d = st[4] * HS;
    const wl = wt * 0.985;
    const bLo = Math.max(0.14 * HS, k + 0.05 * HS), bHi = bLo + 0.20 * HS;
    switch (m) {
      case 0: return [x, k, 0];
      case 1: return [x, k + 0.35 * HS, wb];
      case 2: return [x, bLo, wl * 0.97];
      case 3: return [x, bHi, wl];
      case 4: return [x, d - 0.42 * HS, wt];
      case 5: return [x, d, wt];
      case 6: return [x, d, -wt];
      case 7: return [x, d - 0.42 * HS, -wt];
      case 8: return [x, bHi, -wl];
      case 9: return [x, bLo, -wl * 0.97];
      default: return [x, k + 0.35 * HS, -wb];
    }
  };
  const vertColor = (m) =>
    (m <= 1 || m === 10) ? cNavy
    : (m === 5 || m === 6) ? cRub
    : (m === 4 || m === 7) ? cHull
    : cAccent;

  const verts = [], cols = [];
  const push = (p, m) => {
    verts.push(p[0], p[1], p[2]);
    const c = vertColor(m, p[1]);
    cols.push(c.r, c.g, c.b);
  };
  for (let s = 0; s + 1 < stations.length; s++) {
    for (let m = 0; m < RING; m++) {
      const m2 = (m + 1) % RING;
      const a0 = ringPt(stations[s], m), a1 = ringPt(stations[s], m2);
      const b0 = ringPt(stations[s + 1], m), b1 = ringPt(stations[s + 1], m2);
      // outward-facing quads (verified: +z on starboard, +y on deck)
      push(a0, m); push(b0, m); push(b1, m2);
      push(a0, m); push(b1, m2); push(a1, m2);
    }
  }
  // transom cap (stern fan, normal -x)
  const st0 = stations[0];
  const cx = st0[0] * L + 0.05, cy = (st0[3] + st0[4]) * 0.5 * HS;
  for (let m = 0; m < RING; m++) {
    const m2 = (m + 1) % RING;
    const p1 = ringPt(st0, m2), p0 = ringPt(st0, m);
    const pC = [cx, cy, 0];
    push(pC, 4); push(p1, m2); push(p0, m);
  }

  const geos = [];
  const hullGeo = new THREE.BufferGeometry();
  hullGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  hullGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  hullGeo.computeVertexNormals();
  geos.push(toNonIndexedSafe(hullGeo));

  const box = (w, h, d, x, y, z, color) => {
    const g = new THREE.BoxGeometry(w, h, d);
    g.translate(x, y, z);
    g.deleteAttribute('uv');
    paintGeometry(g, color);
    geos.push(toNonIndexedSafe(g));
  };
  const cyl = (r0, r1, h, x, y, z, color) => {
    const g = new THREE.CylinderGeometry(r0, r1, h, 6);
    g.translate(x, y, z);
    g.deleteAttribute('uv');
    paintGeometry(g, color);
    geos.push(toNonIndexedSafe(g));
  };

  const deckY = 1.52 * HS;
  const dome = (r, x, y, z) => {
    const g = new THREE.SphereGeometry(r, 10, 8);
    g.translate(x, y, z);
    g.deleteAttribute('uv');
    paintGeometry(g, cDome);
    geos.push(toNonIndexedSafe(g));
  };
  const railSeg = (p0, p1, color = cMetal) => {
    const dx = p1[0] - p0[0], dy = p1[1] - p0[1], dz = p1[2] - p0[2];
    const len = Math.hypot(dx, dy, dz);
    if (len < 0.01) return;
    const g = new THREE.BoxGeometry(len, 0.04 * HS, 0.04 * HS);
    g.rotateZ(Math.asin(dy / len));
    g.rotateY(Math.atan2(-dz, dx));
    g.translate((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2);
    g.deleteAttribute('uv');
    paintGeometry(g, color);
    geos.push(toNonIndexedSafe(g));
  };

  // swim platform (teak) + jet tender sitting on it
  box(0.07 * L, 0.14 * HS, B * 1.5, -0.525 * L, 0.45 * HS, 0, cTeak);
  box(0.045 * L, 0.10 * HS, B * 0.95, -0.525 * L, 0.60 * HS, 0, cDome);
  // aft cockpit: teak sole + corner sofas
  box(0.15 * L, 0.05 * HS, B * 1.55, -0.42 * L, 1.33 * HS, 0, cTeak);
  box(0.12 * L, 0.26 * HS, 0.38 * HS, -0.42 * L, 1.48 * HS, B * 0.62, cCush);
  box(0.12 * L, 0.26 * HS, 0.38 * HS, -0.42 * L, 1.48 * HS, -B * 0.62, cCush);
  // main deckhouse + wraparound window band + mullions
  const houseL = (style === 'coupe' ? 0.52 : 0.46) * L;
  const houseX = (style === 'coupe' ? -0.07 : -0.10) * L;
  box(houseL, 1.05 * HS, 2 * B * 0.78, houseX, deckY + 0.52 * HS, 0, cHull);
  box(houseL + 0.01 * L, 0.30 * HS, 2 * B * 0.79, houseX, deckY + 0.80 * HS, 0, cGlass);
  for (let i = 1; i <= 4; i++)
    box(0.016 * L, 0.31 * HS, 2 * B * 0.795, houseX - houseL / 2 + (houseL / 5) * i, deckY + 0.80 * HS, 0, cHull);
  const ws = new THREE.BoxGeometry(0.10 * L, 0.62 * HS, 2 * B * 0.72);
  ws.rotateZ(-0.5);
  ws.translate(houseX + 0.235 * L, deckY + 0.55 * HS, 0);
  ws.deleteAttribute('uv');
  paintGeometry(ws, cGlass);
  geos.push(toNonIndexedSafe(ws));
  // flush hull-side windows along the widest topsides
  const winXs = decks >= 3 ? [-0.28, -0.18, -0.08, 0.02, 0.12] : [-0.15, -0.05, 0.05];
  for (const xf of winXs) for (const sd of [1, -1])
    box(0.055 * L, 0.12 * HS, 0.05 * HS, xf * L, 0.95 * HS, sd * B * 0.985, cGlass);

  if (style === 'flybridge' || style === 'sedan' || style === 'mega') {
    // flybridge + windscreen
    const fy = deckY + 1.05 * HS;
    box(0.28 * L, 0.85 * HS, 2 * B * 0.60, -0.11 * L, fy + 0.42 * HS, 0, cHull);
    box(0.29 * L, 0.24 * HS, 2 * B * 0.61, -0.11 * L, fy + 0.66 * HS, 0, cGlass);
    box(0.30 * L, 0.10 * HS, 2 * B * 0.62, -0.11 * L, fy + 0.87 * HS, 0, cHull);
    if (style === 'sedan') {
      // classic mast + radar bar + antenna whips
      cyl(0.05 * HS, 0.08 * HS, 1.3 * HS, -0.13 * L, fy + 1.4 * HS, 0, cMetal);
      box(0.16 * L, 0.10 * HS, 1.0 * HS, -0.13 * L, fy + 2.0 * HS, 0, cMetal);
      cyl(0.015 * HS, 0.02 * HS, 1.5 * HS, -0.16 * L, fy + 1.6 * HS, 0.35 * HS, cMetal);
      cyl(0.015 * HS, 0.02 * HS, 1.5 * HS, -0.16 * L, fy + 1.6 * HS, -0.35 * HS, cMetal);
    } else {
      // hardtop bimini on pillars + aft radar arch with domes
      box(0.32 * L, 0.09 * HS, 2 * B * 0.68, -0.11 * L, fy + 1.02 * HS, 0, cDome);
      for (const px of [-0.24, 0.02]) for (const pz of [-1, 1])
        box(0.025 * L, 0.55 * HS, 0.10 * HS, px * L, fy + 0.72 * HS, pz * B * 0.58, cHull);
      for (const pz of [-1, 1])
        railSeg([-0.25 * L, fy + 0.05 * HS, pz * B * 0.62], [-0.31 * L, fy + 1.05 * HS, pz * B * 0.66], cHull);
      box(0.04 * L, 0.10 * HS, 2 * B * 0.66, -0.31 * L, fy + 1.05 * HS, 0, cHull);
      dome(0.42 * HS, -0.33 * L, fy + 1.32 * HS, 0);
      dome(0.26 * HS, -0.31 * L, fy + 1.15 * HS, B * 0.40);
      dome(0.26 * HS, -0.31 * L, fy + 1.15 * HS, -B * 0.40);
      box(0.04 * HS, 0.06 * HS, 0.04 * HS, -0.31 * L, fy + 1.14 * HS, B * 0.67, cGreen);
      box(0.04 * HS, 0.06 * HS, 0.04 * HS, -0.31 * L, fy + 1.14 * HS, -B * 0.67, cRed);
    }
  }
  if (style === 'coupe') {
    // low sport roof + raked arch — the Med coupe look
    const ry = deckY + 1.08 * HS;
    box(0.34 * L, 0.10 * HS, 2 * B * 0.70, -0.10 * L, ry, 0, cHull);
    for (const pz of [-1, 1])
      railSeg([-0.26 * L, deckY + 0.15 * HS, pz * B * 0.60], [-0.34 * L, deckY + 1.02 * HS, pz * B * 0.64], cHull);
    box(0.035 * L, 0.09 * HS, 2 * B * 0.64, -0.34 * L, deckY + 1.02 * HS, 0, cRub);
    dome(0.38 * HS, -0.14 * L, ry + 0.30 * HS, 0);
    dome(0.24 * HS, -0.34 * L, deckY + 1.12 * HS, B * 0.35);
    dome(0.24 * HS, -0.34 * L, deckY + 1.12 * HS, -B * 0.35);
  }
  if (decks >= 3) {
    const ty = deckY + 1.90 * HS;
    box(0.17 * L, 0.72 * HS, 2 * B * 0.44, -0.12 * L, ty + 0.36 * HS, 0, cHull);
    box(0.18 * L, 0.20 * HS, 2 * B * 0.45, -0.12 * L, ty + 0.52 * HS, 0, cGlass);
    box(0.19 * L, 0.09 * HS, 2 * B * 0.46, -0.12 * L, ty + 0.74 * HS, 0, cDome);
    // aft sundeck + helipad with painted rim
    box(0.16 * L, 0.10 * HS, 2 * B * 0.55, -0.30 * L, ty + 0.70 * HS, 0, cHull);
    const pad = new THREE.CylinderGeometry(0.10 * L, 0.10 * L, 0.05 * HS, 14);
    pad.translate(-0.30 * L, ty + 0.80 * HS, 0);
    pad.deleteAttribute('uv');
    paintGeometry(pad, cRub);
    geos.push(toNonIndexedSafe(pad));
    const rim = new THREE.TorusGeometry(0.082 * L, 0.010 * L, 6, 24);
    rim.rotateX(Math.PI / 2);
    rim.translate(-0.30 * L, ty + 0.84 * HS, 0);
    rim.deleteAttribute('uv');
    paintGeometry(rim, cDome);
    geos.push(toNonIndexedSafe(rim));
  }
  // perimeter railing along the sheer + bow pulpit
  const railH = 0.30 * HS;
  for (let s = 0; s + 1 < stations.length - 1; s++) {
    const a = stations[s], b = stations[s + 1];
    if (a[1] < 0.30 || b[1] < 0.30) continue;
    for (const sd of [1, -1]) {
      railSeg([a[0] * L, a[4] * HS + railH, a[1] * B * sd], [b[0] * L, b[4] * HS + railH, b[1] * B * sd]);
      box(0.035 * HS, railH, 0.035 * HS, a[0] * L, a[4] * HS + railH / 2, a[1] * B * sd, cMetal);
    }
  }
  const bowSt = stations[stations.length - 2];
  for (const sd of [1, -1])
    railSeg([bowSt[0] * L, bowSt[4] * HS + railH, bowSt[1] * B * sd], [0.50 * L, 2.05 * HS, 0]);
  // foredeck sunpad + windlass + stern ensign
  box(0.13 * L, 0.09 * HS, B * 1.3, 0.28 * L, 1.70 * HS, 0, cCush);
  box(0.05 * L, 0.12 * HS, 0.12 * HS, 0.44 * L, 1.72 * HS, 0, cMetal);
  box(0.05 * L, 0.10 * HS, 0.10 * HS, 0.50 * L, 1.45 * HS, 0, cMetal);
  cyl(0.012 * HS, 0.012 * HS, 0.8 * HS, -0.54 * L, deckY + 0.40 * HS, 0, cMetal);
  box(0.10 * HS, 0.065 * HS, 0.01 * HS, -0.54 * L + 0.05 * HS, deckY + 0.74 * HS, 0, cFlag);

  return mergeGeometries(geos, false);
}

/**
 * Harbor & beach life: sailboats, yachts, a cruise ship, port cranes with
 * containers, beach parasols and an animated shoreline foam ribbon.
 */
export function buildHarborLife(scene, landmarksList, sandSpots = null) {
  const group = new THREE.Group();
  group.name = 'malaga_harbor_life';
  let seed = 24680;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const waterAt = (x, z) => getTerrainElevation(x, z) < 0.12;

  const white = new THREE.Color().setRGB(0.95, 0.95, 0.93, THREE.SRGBColorSpace);
  const navy = new THREE.Color().setRGB(0.12, 0.2, 0.36, THREE.SRGBColorSpace);
  const grey = new THREE.Color().setRGB(0.5, 0.52, 0.55, THREE.SRGBColorSpace);
  const dark = new THREE.Color().setRGB(0.12, 0.13, 0.15, THREE.SRGBColorSpace);
  const red = new THREE.Color().setRGB(0.78, 0.26, 0.12, THREE.SRGBColorSpace);
  const yellow = new THREE.Color().setRGB(0.85, 0.68, 0.15, THREE.SRGBColorSpace);

  function painted(geo, color) {
    geo.deleteAttribute('uv');
    paintGeometry(geo, color);
    return toNonIndexedSafe(geo);
  }
  function box(w, h, d, x, y, z, color) {
    const g = new THREE.BoxGeometry(w, h, d);
    g.translate(x, y, z);
    return painted(g, color);
  }

  const boatMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.55,
    metalness: 0.15,
    side: THREE.DoubleSide
  });

  function createSailboatGeometry() {
    const geos = [];
    geos.push(box(6.6, 0.85, 2.1, 0, 0.42, 0, white));
    geos.push(box(6.72, 0.18, 2.14, 0, 0.68, 0, navy));
    geos.push(box(2.4, 0.45, 1.5, -0.8, 1.05, 0, white));
    const mast = new THREE.CylinderGeometry(0.05, 0.07, 7.5, 5);
    mast.translate(0.3, 4.4, 0);
    geos.push(painted(mast, grey));
    const sail = new THREE.BufferGeometry();
    sail.setAttribute('position', new THREE.Float32BufferAttribute([
      0.45, 1.5, 0,  0.45, 8.0, 0,  3.0, 1.75, 0
    ], 3));
    sail.computeVertexNormals();
    geos.push(painted(sail, white));
    return mergeGeometries(geos, false);
  }

  function createYachtGeometry() {
    return createMotorYachtGeometry({ length: 16, beam: 4.8, decks: 2 });
  }

  function createCruiseShipGeometry() {
    const geos = [];
    geos.push(box(120, 11, 20, 0, 5.5, 0, white));
    geos.push(box(120.4, 2.2, 20.4, 0, 8.6, 0, navy));
    geos.push(box(96, 4.2, 16.5, -4, 13.1, 0, white));
    geos.push(box(96.4, 1.1, 16.9, -4, 13.7, 0, dark));
    geos.push(box(72, 3.6, 13.5, -8, 16.8, 0, white));
    geos.push(box(44, 3.0, 10.5, -12, 19.8, 0, white));
    for (const fx of [-34, -16]) {
      const funnel = new THREE.CylinderGeometry(2.0, 2.4, 5.5, 10);
      funnel.translate(fx, 23.5, 0);
      geos.push(painted(funnel, navy));
      geos.push(box(3.2, 0.9, 3.2, fx, 26.5, 0, red));
    }
    return mergeGeometries(geos, false);
  }

  function createCraneGeometry() {
    const geos = [];
    for (const lx of [-4, 4]) for (const lz of [-3, 3]) {
      geos.push(box(1.6, 24, 1.6, lx, 12, lz, red));
    }
    geos.push(box(11, 1.8, 9, 0, 24.5, 0, red));
    geos.push(box(36, 1.5, 1.5, 10, 27, 0, yellow));
    geos.push(box(6, 2.4, 4, -5, 27.6, 0, red));
    geos.push(box(2.6, 2.6, 2.6, 2, 26.6, 0, white));
    return mergeGeometries(geos, false);
  }

  // --- Sailboats & yachts in the bay and harbor basin ---
  const boatSpots = [];
  function scatterSpots(count, x0, x1, z0, z1, minDist = 22) {
    let placed = 0, tries = 0;
    while (placed < count && tries < count * 40) {
      tries++;
      const x = x0 + rand() * (x1 - x0);
      const z = z0 + rand() * (z1 - z0);
      if (!waterAt(x, z)) continue;
      if (boatSpots.some(s => Math.hypot(s.x - x, s.z - z) < minDist)) continue;
      boatSpots.push({ x, z });
      placed++;
    }
    return placed;
  }

  const sailGeo = createSailboatGeometry();
  const sailCount = scatterSpots(14, 900, 1500, 850, 1750) + scatterSpots(6, 150, 560, 760, 1250);
  if (sailCount > 0) {
    const sails = new THREE.InstancedMesh(sailGeo, boatMat, sailCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < sailCount; i++) {
      const s = boatSpots[i];
      dummy.position.set(s.x, 0.26, s.z);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      const sc = 0.85 + rand() * 0.4;
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      sails.setMatrixAt(i, dummy.matrix);
    }
    sails.castShadow = true;
    sails.name = 'malaga_sailboats';
    group.add(sails);
  }

  const yachtGeo = createYachtGeometry();
  const yachtCount = scatterSpots(8, 650, 1200, 700, 1250) + scatterSpots(4, 100, 500, 700, 1050);
  if (yachtCount > 0) {
    const yachts = new THREE.InstancedMesh(yachtGeo, boatMat, yachtCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < yachtCount; i++) {
      const s = boatSpots[i];
      dummy.position.set(s.x, 0.28, s.z);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      const sc = 0.85 + rand() * 0.35;
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      yachts.setMatrixAt(i, dummy.matrix);
    }
    yachts.castShadow = true;
    yachts.name = 'malaga_yachts';
    group.add(yachts);
  }

  // --- Cruise ship in the bay ---
  let shipSpot = null;
  for (let t = 0; t < 300 && !shipSpot; t++) {
    const x = 1150 + rand() * 550;
    const z = 1080 + rand() * 420;
    if (waterAt(x, z) && waterAt(x + 70, z) && waterAt(x - 70, z) && waterAt(x, z + 15) && waterAt(x, z - 15)) {
      shipSpot = { x, z };
    }
  }
  if (shipSpot) {
    const ship = new THREE.Mesh(createCruiseShipGeometry(), boatMat);
    ship.position.set(shipSpot.x, 0.3, shipSpot.z);
    ship.rotation.y = -0.5 + rand() * 0.3;
    ship.castShadow = true;
    ship.name = 'malaga_cruise_ship';
    group.add(ship);
  }

  // --- Port cranes + containers near the quay (on land cells) ---
  const muelle = landmarksList.find(l => l.id === 'muelle_uno');
  if (muelle) {
    const [mx, mz] = projectToLocal(muelle.lon, muelle.lat);

    // Deterministic scan of the port platform for land cells
    const landCells = [];
    for (let x = mx - 540; x <= mx - 140; x += 25) {
      for (let z = mz + 40; z <= mz + 520; z += 25) {
        const e = getTerrainElevation(x, z);
        if (e >= 0.8 && e <= 7.0) landCells.push({ x, z, e });
      }
    }

    const craneGeo = createCraneGeometry();
    const craneSpots = [];
    for (const c of landCells) {
      if (craneSpots.length >= 3) break;
      if (craneSpots.every(s => Math.hypot(s.x - c.x, s.z - c.z) > 75)) craneSpots.push(c);
    }
    for (const c of craneSpots) {
      const crane = new THREE.Mesh(craneGeo, boatMat);
      crane.position.set(c.x, c.e, c.z);
      crane.rotation.y = rand() * 0.5 - 0.25;
      crane.castShadow = true;
      crane.name = 'malaga_crane';
      group.add(crane);
    }

    // Containers stacked near the cranes
    const contGeo = createContainerGeometry();
    const contMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0.2 });
    const contSpots = [];
    const shuffled = landCells.slice().sort(() => rand() - 0.5);
    for (const c of shuffled) {
      if (contSpots.length >= 36) break;
      if (contSpots.some(s => Math.hypot(s.x - c.x, s.z - c.z) < 9)) continue;
      contSpots.push({ x: c.x + (rand() - 0.5) * 6, z: c.z + (rand() - 0.5) * 6, e: c.e });
    }
    if (contSpots.length > 0) {
      const conts = new THREE.InstancedMesh(contGeo, contMat, contSpots.length);
      const dummy = new THREE.Object3D();
      const palette = [
        [0.65, 0.18, 0.12], [0.12, 0.28, 0.5], [0.15, 0.45, 0.3],
        [0.75, 0.45, 0.12], [0.85, 0.85, 0.82], [0.5, 0.2, 0.35]
      ];
      const col = new THREE.Color();
      contSpots.forEach((s, i) => {
        dummy.position.set(s.x, s.e + 1.35, s.z);
        dummy.rotation.set(0, rand() * Math.PI, 0);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        conts.setMatrixAt(i, dummy.matrix);
        const p = palette[Math.floor(rand() * palette.length)];
        col.setRGB(p[0], p[1], p[2], THREE.SRGBColorSpace);
        conts.setColorAt(i, col);
      });
      conts.castShadow = true;
      conts.receiveShadow = true;
      conts.name = 'malaga_containers';
      group.add(conts);
    }
  }

  // --- Beach parasols + sunbeds on La Malagueta (placed along the shoreline contour) ---
  const parasolGeo = createParasolGeometry();
  const parasolMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide });
  const parasolSpots = [];
  {
    // Scatter parasols onto the real sand cells recorded by buildBeachSand —
    // restricted to La Malagueta (east of the marina basin, x>1050).
    for (const [sx, sz] of (sandSpots || [])) {
      if (sx < 1050 || sx > 1900 || sz < 380 || sz > 1500) continue;
      if (rand() < 0.3) continue; // thin out the 6 m grid
      const px = sx + (rand() - 0.5) * 4, pz = sz + (rand() - 0.5) * 4;
      const e = getTerrainElevation(px, pz);
      if (e < 0.25 || e > 4.5 || waterAt(px, pz)) continue;
      if (parasolSpots.some(s => Math.hypot(s.x - px, s.z - pz) < 5.2)) continue;
      parasolSpots.push({ x: px, z: pz, e });
      if (parasolSpots.length >= 150) break;
    }
  }
  if (parasolSpots.length > 0) {
    const parasols = new THREE.InstancedMesh(parasolGeo, parasolMat, parasolSpots.length);
    const dummy = new THREE.Object3D();
    const palette = [
      [0.85, 0.85, 0.85], [0.15, 0.35, 0.62], [0.85, 0.45, 0.15],
      [0.15, 0.55, 0.5], [0.8, 0.25, 0.22], [0.95, 0.85, 0.4]
    ];
    const col = new THREE.Color();
    parasolSpots.forEach((s, i) => {
      dummy.position.set(s.x, s.e, s.z);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      const sc = 0.9 + rand() * 0.2;
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      parasols.setMatrixAt(i, dummy.matrix);
      const p = palette[Math.floor(rand() * palette.length)];
      col.setRGB(p[0], p[1], p[2], THREE.SRGBColorSpace);
      parasols.setColorAt(i, col);
    });
    parasols.castShadow = true;
    parasols.name = 'malaga_parasols';
    group.add(parasols);
  }

  // --- Shoreline foam ribbon (marching squares on the elevation grid) ---
  let foamMat = null;
  const foamMesh = createShorelineFoam();
  if (foamMesh) {
    foamMat = foamMesh.material;
    group.add(foamMesh);
  }

  scene.add(group);
  console.log(`Harbor life: ${sailCount} sailboats, ${yachtCount} yachts, ship=${!!shipSpot}, parasols=${parasolSpots.length}, foam=${!!foamMesh}`);
  return { group, foamMat };
}

/**
 * Muelle Uno + Palmeral de las Sorpresas waterfront.
 * The Palmeral (Junquera Arquitectos, 2011): an isotropic palm grove on the
 * Muelle 2 quay crossed by a 400 m sinuous pergola — a 1.6 m deep steel box
 * beam on just 16 supports, carrying ~265 white concrete slats that hang
 * 14 m over the quay-edge promenade with varied droop.
 * Muelle Uno: quay promenade lined with palms, cafe parasols, a white canvas
 * awning along the shop fronts, bollards and moored yachts.
 */
export function buildWaterfrontPromenade(scene) {
  const group = new THREE.Group();
  group.name = 'malaga_waterfront';
  // All positions below were authored in the old z = +north frame — the group
  // is z-mirrored on add, so terrain is sampled at the mirrored position.
  const elevWF = (x, z) => getTerrainElevation(x, -z);
  let seed = 975318;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

  const whiteCol = new THREE.Color().setRGB(0.96, 0.96, 0.94, THREE.SRGBColorSpace);
  const steelCol = new THREE.Color().setRGB(0.82, 0.84, 0.86, THREE.SRGBColorSpace);
  const darkCol = new THREE.Color().setRGB(0.16, 0.17, 0.19, THREE.SRGBColorSpace);
  const glassCol = new THREE.Color().setRGB(0.5, 0.68, 0.75, THREE.SRGBColorSpace);
  const canvasCol = new THREE.Color().setRGB(0.93, 0.91, 0.85, THREE.SRGBColorSpace);
  const woodCol = new THREE.Color().setRGB(0.55, 0.38, 0.22, THREE.SRGBColorSpace);

  const structMat = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.55, metalness: 0.2
  });

  function painted(geo, color) {
    geo.deleteAttribute('uv');
    paintGeometry(geo, color);
    return toNonIndexedSafe(geo);
  }

  // ============================================================
  // 1. PALMERAL PERGOLA — wavy box beam + hanging slats + supports
  // ============================================================
  // Path along the Muelle 2 promenade strip, ~15-20 m landward of the probed
  // waterline, from Plaza de la Marina to the Pompidou corner.
  const pergPts = [
    [270, -505], [320, -495], [400, -475], [480, -430],
    [560, -410], [620, -385]
  ].map(([x, z]) => new THREE.Vector3(x, 0, z));
  const pergCurve = new THREE.CatmullRomCurve3(pergPts);
  const pergLen = pergCurve.getLength();

  const geos = [];

  // ============================================================
  // 1b. PALMERAL PERGOLA — rebuilt after the real structure:
  // sinuous spine beam on sparse paired columns carrying ~230 white
  // slats cantilevered ~9 m landward with varied droop
  // ============================================================
  {
    const seg = (a, b, w, h, color) => {
      const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
      const len = Math.hypot(dx, dy, dz);
      if (len < 0.01) return;
      const g = new THREE.BoxGeometry(len, h, w);
      g.rotateZ(Math.asin(dy / len));
      g.rotateY(Math.atan2(-dz, dx));
      g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
      geos.push(painted(g, color));
    };
    const TOP = 5.6, STEP = 1.5;
    let prevSpine = null;
    for (let i = 0, s = 0; s <= pergLen; i++, s = i * STEP) {
      const t = Math.min(s / pergLen, 1);
      const p = pergCurve.getPointAt(t);
      const tan = pergCurve.getTangentAt(t);
      const nx = -tan.z, nz = tan.x;               // landward normal (authored frame)
      const wave = 3.0 * Math.sin((Math.PI * 2 * s) / 42);
      const cx = p.x + nx * wave, cz = p.z + nz * wave;
      const e = Math.max(elevWF(cx, cz), 0.4);
      const y = e + TOP;
      // spine beam: 1.6 m deep box, segmented along the sine
      const spine = [cx, y - 0.95, cz];
      if (prevSpine) seg(prevSpine, spine, 0.85, 1.6, whiteCol);
      prevSpine = spine;
      // slat: 11 m blade perpendicular to the spine, long cantilever landward
      const droop = 0.03 + 0.12 * Math.sin(i * 1.9 + 0.6);
      const slat = new THREE.BoxGeometry(0.42, 0.12, 11.0);
      slat.rotateX(droop);
      slat.rotateY(Math.atan2(-tan.z, tan.x) + 0.10 * Math.sin(i * 0.7));
      slat.translate(cx + nx * 1.9, y, cz + nz * 1.9);
      geos.push(painted(slat, whiteCol));
      // paired columns every ~13.5 m, splayed slightly into a shallow V
      if (i % 9 === 0 && s > 2 && s < pergLen - 2) {
        for (const sd of [-0.9, 0.9]) {
          const col = new THREE.BoxGeometry(0.26, TOP + 0.4, 0.26);
          col.rotateZ(sd * 0.06);
          col.rotateY(Math.atan2(-tan.z, tan.x));
          col.translate(cx + tan.x * sd + nx * 1.6, e + (TOP + 0.4) / 2, cz + tan.z * sd + nz * 1.6);
          geos.push(painted(col, whiteCol));
        }
      }
    }
    // Leaning white light pylons along the quay edge (the Palmeral masts)
    for (let s = 16; s < pergLen - 8; s += 38) {
      const t = s / pergLen;
      const p = pergCurve.getPointAt(t);
      const tan = pergCurve.getTangentAt(t);
      const wx = tan.z, wz = -tan.x;               // seaward normal
      const px = p.x + wx * 13, pz = p.z + wz * 13;
      const e = elevWF(px, pz);
      if (e < 0.35 || e > 4) continue;             // stay on the apron
      const yaw = Math.atan2(-tan.z, tan.x);
      const plinth = new THREE.BoxGeometry(2.0, 0.7, 1.4);
      plinth.rotateY(yaw);
      plinth.translate(px, e + 0.35, pz);
      geos.push(painted(plinth, whiteCol));
      const pyl = new THREE.BoxGeometry(0.5, 9.5, 0.5);
      pyl.rotateX(-0.16);                          // lean toward the water
      pyl.rotateY(yaw);
      pyl.translate(px + wx * 0.9, e + 5.1, pz + wz * 0.9);
      geos.push(painted(pyl, whiteCol));
    }
  }

  // ============================================================
  // 2. PAVILIONS, WATER SHEET, BENCHES on the Palmeral
  // ============================================================
  // Two low glazed pavilions (Alborania / maritime-station type volumes)
  for (const [px, pz, w, d, h, yaw] of [[336, -466, 17, 11, 6.5, 0.5], [452, -420, 13, 10, 5.5, 0.35]]) {
    const e = Math.max(elevWF(px, pz), 0.5);
    const body = new THREE.BoxGeometry(w, h, d);
    body.rotateY(yaw); body.translate(px, e + h / 2, pz);
    geos.push(painted(body, glassCol));
    const lid = new THREE.BoxGeometry(w + 1.2, 0.5, d + 1.2);
    lid.rotateY(yaw); lid.translate(px, e + h + 0.25, pz);
    geos.push(painted(lid, whiteCol));
    for (const [cx, cz] of [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]]) {
      const col = new THREE.BoxGeometry(0.4, h, 0.4);
      const rx = cx * Math.cos(yaw) + cz * Math.sin(yaw);
      const rz = -cx * Math.sin(yaw) + cz * Math.cos(yaw);
      col.translate(px + rx, e + h / 2, pz + rz);
      geos.push(painted(col, whiteCol));
    }
  }
  // Shallow water sheet near the west end (lámina de agua)
  {
    const e = Math.max(elevWF(276, -520), 0.5);
    const sheet = new THREE.BoxGeometry(26, 0.12, 15);
    sheet.rotateY(0.35);
    sheet.translate(276, e + 0.22, -511);
    geos.push(painted(sheet, new THREE.Color().setRGB(0.18, 0.3, 0.38, THREE.SRGBColorSpace)));
    const rim = new THREE.BoxGeometry(27.5, 0.3, 16.5);
    rim.rotateY(0.35);
    rim.translate(276, e + 0.1, -511);
    geos.push(painted(rim, whiteCol));
  }
  // White concrete benches scattered under the palm grid
  for (let i = 0; i < 26; i++) {
    const t = 0.04 + rand() * 0.92;
    const p = pergCurve.getPointAt(t);
    const tan = pergCurve.getTangentAt(t);
    const off = 5 + rand() * 22;
    const px = p.x - tan.z * off + (rand() - 0.5) * 4;
    const pz = p.z + tan.x * off + (rand() - 0.5) * 4;
    const e = elevWF(px, pz);
    if (e < 0.4 || e > 4) continue;
    const bench = new THREE.BoxGeometry(2.6, 0.42, 0.62);
    bench.rotateY(Math.atan2(-tan.z, tan.x) + (rand() - 0.5) * 0.5);
    bench.translate(px, e + 0.35, pz);
    geos.push(painted(bench, whiteCol));
  }

  // ============================================================
  // 3. MUELLE UNO quay promenade: canopy awnings + stall tents
  // ============================================================
  // Quay water-edge line (from terrain probe), Pompidou end -> Farola end
  const muelleEdge = [
    [658, -557], [630, -620], [582, -700], [527, -800], [507, -900],
    [540, -1000], [610, -1100], [607, -1200], [617, -1250], [682, -1310],
    [680, -1360], [650, -1410], [608, -1450]
  ].map(([x, z]) => new THREE.Vector3(x, 0, z));
  const muelleCurve = new THREE.CatmullRomCurve3(muelleEdge);
  const muelleLen = muelleCurve.getLength();

  // Continuous white canvas awning over the shop fronts (~26 m inland)
  for (let s = 0; s < muelleLen; s += 11) {
    const t = s / muelleLen;
    const p = muelleCurve.getPointAt(t);
    const tan = muelleCurve.getTangentAt(t);
    const lx = -tan.z, lz = tan.x; // landward (east)
    const ax = p.x + lx * 27, az = p.z + lz * 27;
    const e = Math.max(elevWF(ax, az), 0.5);
    const awn = new THREE.BoxGeometry(10.5, 0.14, 4.4);
    awn.rotateX(0.18);
    awn.rotateY(Math.atan2(-tan.z, tan.x));
    awn.translate(ax, e + 4.4, az);
    geos.push(painted(awn, canvasCol));
    // slim poles at the awning lip
    for (const s2 of [-4.6, 4.6]) {
      const pole = new THREE.CylinderGeometry(0.06, 0.06, 4.1, 5);
      pole.rotateY(Math.atan2(-tan.z, tan.x));
      const px2 = ax + tan.x * s2 - lx * 2.0;
      const pz2 = az + tan.z * s2 - lz * 2.0;
      pole.translate(px2, e + 2.05, pz2);
      geos.push(painted(pole, steelCol));
    }
  }

  // Zoco market stalls: white pyramid tents in clusters along the walk
  for (let c = 0; c < 7; c++) {
    const t = 0.08 + c * 0.14 + rand() * 0.04;
    const p = muelleCurve.getPointAt(Math.min(t, 0.97));
    const tan = muelleCurve.getTangentAt(Math.min(t, 0.97));
    const lx = -tan.z, lz = tan.x;
    for (let k = 0; k < 3; k++) {
      const ox = 12 + k * 4.5 + rand() * 1.5;
      const px = p.x + lx * ox + tan.x * (rand() - 0.5) * 14;
      const pz = p.z + lz * ox + tan.z * (rand() - 0.5) * 14;
      const e = elevWF(px, pz);
      if (e < -0.5 || e > 4) continue; // deep water only; quay flats ~0-2 m
      const y0 = Math.max(e, 1.3);
      const tent = new THREE.ConeGeometry(2.4, 1.5, 4, 1);
      tent.rotateY(Math.PI / 4 + rand() * 0.3);
      tent.translate(px, y0 + 3.0, pz);
      geos.push(painted(tent, canvasCol));
      const table = new THREE.BoxGeometry(3.6, 1.0, 3.6);
      table.translate(px, y0 + 0.5, pz);
      geos.push(painted(table, whiteCol));
    }
  }

  const structMesh = new THREE.Mesh(safeMergeGeometries(geos, 'waterfront'), structMat);
  structMesh.castShadow = true;
  structMesh.receiveShadow = true;
  structMesh.name = 'malaga_waterfront_structures';
  group.add(structMesh);

  // ============================================================
  // 4. INSTANCED SET DRESSING: palms, parasols, bollards, yachts
  // ============================================================
  const dummy = new THREE.Object3D();
  const icol = new THREE.Color();

  // Palm grove: isotropic grid on the land side of the pergola + a Muelle
  // Uno row along the quay edge
  const palmSpots = [];
  for (let s = 0; s < pergLen; s += 10) {
    const t = s / pergLen;
    const p = pergCurve.getPointAt(t);
    const tan = pergCurve.getTangentAt(t);
    for (const off of [5.5, 13, 21, 30]) {
      const px = p.x - tan.z * off + (rand() - 0.5) * 7;
      const pz = p.z + tan.x * off + (rand() - 0.5) * 7;
      const e = elevWF(px, pz);
      if (e < 0.4 || e > 3.6) continue;
      palmSpots.push([px, pz, e]);
    }
  }
  for (let s = 6; s < muelleLen - 10; s += 17) {
    const t = s / muelleLen;
    const p = muelleCurve.getPointAt(t);
    const tan = muelleCurve.getTangentAt(t);
    const lx = -tan.z, lz = tan.x;
    const px = p.x + lx * 6.5 + (rand() - 0.5) * 3;
    const pz = p.z + lz * 6.5 + (rand() - 0.5) * 3;
    const e = elevWF(px, pz);
    if (e < 0.4 || e > 3.6) continue;
    palmSpots.push([px, pz, e]);
  }
  const palmGeo = createPalmTreeGeometry();
  if (palmGeo && palmSpots.length > 0) {
    const palmMat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.85, metalness: 0.0,
      side: THREE.DoubleSide, envMapIntensity: 0.5
    });
    const palms = new THREE.InstancedMesh(palmGeo, palmMat, palmSpots.length);
    palmSpots.forEach(([px, pz, e], i) => {
      dummy.position.set(px, e, pz);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      const sc = 0.8 + rand() * 0.35;
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      palms.setMatrixAt(i, dummy.matrix);
    });
    palms.castShadow = true;
    palms.name = 'malaga_palmeral_palms';
    group.add(palms);
  }

  // Cafe parasols along the Muelle Uno walk (reuse beach parasol geometry)
  const parasolGeo = createParasolGeometry();
  const parasolSpots = [];
  for (let c = 0; c < 7; c++) {
    const t = 0.08 + c * 0.14;
    const p = muelleCurve.getPointAt(Math.min(t, 0.98));
    const tan = muelleCurve.getTangentAt(Math.min(t, 0.98));
    const lx = -tan.z, lz = tan.x;
    for (let k = 0; k < 3; k++) {
      const ox = 16 + rand() * 9; // hug the shop-front awning line, not the water
      const px = p.x + lx * ox + tan.x * (rand() - 0.5) * 14;
      const pz = p.z + lz * ox + tan.z * (rand() - 0.5) * 14;
      const e = elevWF(px, pz);
      if (e < 0.35 || e > 4) continue; // must stand on the quay apron
      parasolSpots.push([px, pz, Math.max(e, 0.9)]);
    }
  }
  if (parasolGeo && parasolSpots.length > 0) {
    const parasolMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
    const parasols = new THREE.InstancedMesh(parasolGeo, parasolMat, parasolSpots.length);
    parasolSpots.forEach(([px, pz, e], i) => {
      dummy.position.set(px, e, pz);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      const sc = 0.9 + rand() * 0.25;
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      parasols.setMatrixAt(i, dummy.matrix);
      icol.setHSL(0.08 + rand() * 0.55, 0.25 + rand() * 0.3, 0.55 + rand() * 0.2);
      parasols.setColorAt(i, icol);
    });
    parasols.castShadow = true;
    parasols.name = 'malaga_muelle_parasols';
    group.add(parasols);
  }

  // Mooring bollards along both quay edges
  const bollardGeo = (() => {
    const b1 = new THREE.CylinderGeometry(0.22, 0.28, 0.7, 8);
    b1.translate(0, 0.35, 0);
    const b2 = new THREE.SphereGeometry(0.24, 8, 6);
    b2.translate(0, 0.72, 0);
    const g = mergeGeometries([b1, b2], false);
    g.deleteAttribute('uv');
    paintGeometry(g, darkCol);
    return g;
  })();
  const bollardSpots = [];
  for (let s = 4; s < muelleLen; s += 14) {
    const p = muelleCurve.getPointAt(s / muelleLen);
    const tan = muelleCurve.getTangentAt(s / muelleLen);
    const px = p.x - tan.z * 1.6, pz = p.z + tan.x * 1.6; // apron lip, just landward
    const e = elevWF(px, pz);
    if (e < -0.5 || e > 4) continue;
    bollardSpots.push([px, pz, Math.max(e, 1.3)]);
  }
  if (bollardSpots.length > 0) {
    const bollardMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.5 });
    const bollards = new THREE.InstancedMesh(bollardGeo, bollardMat, bollardSpots.length);
    bollardSpots.forEach(([px, pz, e], i) => {
      dummy.position.set(px, e, pz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      bollards.setMatrixAt(i, dummy.matrix);
    });
    bollards.name = 'malaga_quay_bollards';
    group.add(bollards);
  }

  // Moored yachts bow/stern-to along the Muelle Uno quay edge — three model
  // variants (flybridge / coupe / sedan, each with its own boot-stripe accent)
  // plus per-instance gelcoat tints so no two berths look alike.
  const yachtModels = [
    createMotorYachtGeometry({ length: 20, beam: 5.4, decks: 2, style: 'flybridge', accent: 0x1c3252 }),
    createMotorYachtGeometry({ length: 18, beam: 5.0, decks: 1, style: 'coupe', accent: 0x5f2230 }),
    createMotorYachtGeometry({ length: 16, beam: 4.6, decks: 2, style: 'sedan', accent: 0x1d4a42 })
  ];
  const superyachtGeo = createMotorYachtGeometry({ length: 34, beam: 7.4, decks: 3, style: 'mega', accent: 0x1c3252 });
  const yachtMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.28, metalness: 0.40, envMapIntensity: 1.3 });
  const yachtShades = [
    [1, 1, 1], [1, 1, 1],                     // crisp gelcoat white
    [0.95, 0.93, 0.87], [0.98, 0.93, 0.82],   // warm white / champagne
    [0.80, 0.83, 0.88], [0.66, 0.70, 0.76],   // silver / grey
    [0.78, 0.68, 0.52],                       // sand / bronze metallic
    [0.40, 0.44, 0.54], [0.30, 0.38, 0.55],   // graphite / deep ocean blue
    [0.44, 0.26, 0.30]                        // dark burgundy sport hull
  ];
  const superShades = [[1, 1, 1], [1, 1, 1], [0.96, 0.93, 0.85], [0.85, 0.88, 0.91], [0.70, 0.74, 0.80]];
  const shadeCol = new THREE.Color();
  const yachtSpots = [];
  const superSpots = [];
  let berth = 0;
  for (let s = 18; s < muelleLen - 25; s += 30) {
    const p = muelleCurve.getPointAt(s / muelleLen);
    const tan = muelleCurve.getTangentAt(s / muelleLen);
    const sx = tan.z, sz = -tan.x;
    let px = p.x + sx * 12, pz = p.z + sz * 12;
    if (elevWF(px, pz) > 0.15) {
      px = p.x - sx * 12; pz = p.z - sz * 12;             // flip to the water side
      if (elevWF(px, pz) > 0.15) continue;              // no water either side
    }
    const spot = [px, pz, Math.atan2(-tan.z, tan.x) + (rand() - 0.5) * 0.15];
    // every third berth gets a superyacht — Muelle Uno's megayacht line-up
    if (++berth % 3 === 0) superSpots.push(spot); else yachtSpots.push(spot);
  }
  const modelGroups = yachtModels.map(() => []);
  yachtSpots.forEach(s => modelGroups[(rand() * yachtModels.length) | 0].push(s));
  modelGroups.forEach((spots, gi) => {
    if (!spots.length) return;
    const mesh = new THREE.InstancedMesh(yachtModels[gi], yachtMat, spots.length);
    spots.forEach(([px, pz, yaw], i) => {
      dummy.position.set(px, 0.15, pz);
      dummy.rotation.set(0, yaw, 0);
      const sc = 0.85 + rand() * 0.4;
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      const sh = yachtShades[(rand() * yachtShades.length) | 0];
      mesh.setColorAt(i, shadeCol.setRGB(sh[0], sh[1], sh[2], THREE.SRGBColorSpace));
    });
    mesh.instanceColor.needsUpdate = true;
    mesh.castShadow = true;
    mesh.name = 'malaga_moored_yachts';
    group.add(mesh);
  });
  if (superSpots.length > 0) {
    const supers = new THREE.InstancedMesh(superyachtGeo, yachtMat, superSpots.length);
    superSpots.forEach(([px, pz, yaw], i) => {
      dummy.position.set(px, 0.12, pz);
      dummy.rotation.set(0, yaw, 0);
      const sc = 0.9 + rand() * 0.35;
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      supers.setMatrixAt(i, dummy.matrix);
      const sh = superShades[(rand() * superShades.length) | 0];
      supers.setColorAt(i, shadeCol.setRGB(sh[0], sh[1], sh[2], THREE.SRGBColorSpace));
    });
    supers.instanceColor.needsUpdate = true;
    supers.castShadow = true;
    supers.name = 'malaga_superyachts';
    group.add(supers);
  }

  group.scale.z = -1; // undo the old z-mirror so the promenade lands correctly
  scene.add(group);
  console.log(`Waterfront: palms=${palmSpots.length} parasols=${parasolSpots.length} bollards=${bollardSpots.length} yachts=${yachtSpots.length}`);
  return { group };
}

function createContainerGeometry() {
  const g = new THREE.BoxGeometry(6.1, 2.6, 2.45);
  const white = new THREE.Color(1, 1, 1);
  paintGeometry(g, white);
  g.deleteAttribute('uv');
  return g;
}

function createParasolGeometry() {
  const geos = [];
  const poleCol = new THREE.Color().setRGB(0.75, 0.74, 0.72, THREE.SRGBColorSpace);
  const canopyCol = new THREE.Color(1, 1, 1);
  const bedCol = new THREE.Color().setRGB(0.9, 0.88, 0.82, THREE.SRGBColorSpace);
  const add = (geo, color) => {
    geo.deleteAttribute('uv');
    paintGeometry(geo, color);
    geos.push(toNonIndexedSafe(geo));
  };
  const pole = new THREE.CylinderGeometry(0.045, 0.05, 2.3, 5);
  pole.translate(0, 1.15, 0);
  add(pole, poleCol);
  const canopy = new THREE.ConeGeometry(1.35, 0.55, 10, 1, true);
  canopy.translate(0, 2.45, 0);
  add(canopy, canopyCol);
  const bed1 = new THREE.BoxGeometry(1.75, 0.22, 0.62);
  bed1.translate(0.85, 0.2, 0.85);
  add(bed1, bedCol);
  const bed2 = new THREE.BoxGeometry(1.75, 0.22, 0.62);
  bed2.translate(-0.85, 0.2, -0.85);
  add(bed2, bedCol);
  return mergeGeometries(geos, false);
}

/**
 * Animated foam ribbon along the coastline: contour the terrain grid at sea
 * level with marching squares and build a translucent ribbon mesh.
 */
function createShorelineFoam() {
  const level = 0.26;
  const step = 25;
  const xMin = -2500, xMax = 2500;
  const zMin = 0, zMax = 2500;
  const cols = Math.floor((xMax - xMin) / step) + 1;
  const rows = Math.floor((zMax - zMin) / step) + 1;
  const h = new Float32Array(cols * rows);
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      h[j * cols + i] = getTerrainElevation(xMin + i * step, zMin + j * step);
    }
  }

  const positions = [];
  const uvs = [];
  const indices = [];
  let vCount = 0;

  const interp = (x1, z1, h1, x2, z2, h2) => {
    const t = (level - h1) / (h2 - h1);
    return [x1 + (x2 - x1) * t, z1 + (z2 - z1) * t];
  };

  function addSegment(p1, p2) {
    const dx = p2[0] - p1[0], dz = p2[1] - p1[1];
    const len = Math.hypot(dx, dz) || 1;
    const nx = -dz / len, nz = dx / len;
    const w = 3.2;
    const y = 0.24;
    positions.push(
      p1[0] + nx * w, y, p1[1] + nz * w,
      p1[0] - nx * w, y, p1[1] - nz * w,
      p2[0] + nx * w, y, p2[1] + nz * w,
      p2[0] - nx * w, y, p2[1] - nz * w
    );
    uvs.push(0, 0, 0, 1, 1, 0, 1, 1);
    indices.push(vCount + 2, vCount + 1, vCount, vCount + 2, vCount + 3, vCount + 1);
    vCount += 4;
  }

  for (let j = 0; j < rows - 1; j++) {
    for (let i = 0; i < cols - 1; i++) {
      const x0 = xMin + i * step, z0 = zMin + j * step;
      const x1 = x0 + step, z1 = z0 + step;
      const h00 = h[j * cols + i], h10 = h[j * cols + i + 1];
      const h01 = h[(j + 1) * cols + i], h11 = h[(j + 1) * cols + i + 1];
      const pts = [];
      // bottom edge (z0), top edge (z1), left edge (x0), right edge (x1)
      if ((h00 < level) !== (h10 < level)) pts.push(interp(x0, z0, h00, x1, z0, h10));
      if ((h01 < level) !== (h11 < level)) pts.push(interp(x0, z1, h01, x1, z1, h11));
      if ((h00 < level) !== (h01 < level)) pts.push(interp(x0, z0, h00, x0, z1, h01));
      if ((h10 < level) !== (h11 < level)) pts.push(interp(x1, z0, h10, x1, z1, h11));
      if (pts.length >= 2) addSegment(pts[0], pts[1]);
      if (pts.length === 4) addSegment(pts[2], pts[3]);
    }
  }

  if (vCount === 0) return null;

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);

  // Wavy foam alpha texture
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 64, 64);
  for (let y = 0; y < 64; y++) {
    const wobble = Math.sin(y * 0.35) * 8 + Math.sin(y * 0.9) * 4;
    const alpha = Math.max(0, Math.sin(((y + wobble) / 64) * Math.PI));
    ctx.fillStyle = `rgba(255,255,255,${(alpha * 0.75).toFixed(3)})`;
    ctx.fillRect(0, y, 64, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;

  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    fog: true
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'malaga_shoreline_foam';
  mesh.renderOrder = 1;
  return mesh;
}

/**
 * A few flocks of birds circling over Gibralfaro and the bay.
 */
export function buildBirds(scene) {
  const COUNT = 42;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute([
    0, 0, 0.38,  -1.15, 0.12, -0.16,  0, 0, -0.12,
    0, 0, 0.38,  0, 0, -0.12,  1.15, 0.12, -0.16
  ], 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshBasicMaterial({ color: 0x26262b, side: THREE.DoubleSide });
  const mesh = new THREE.InstancedMesh(geo, mat, COUNT);
  mesh.name = 'malaga_birds';
  mesh.frustumCulled = false;

  let seed = 13579;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const flocks = [
    { cx: 862, cy: 175, cz: -182, rMin: 60, rMax: 190 },  // around Gibralfaro
    { cx: 520, cy: 55, cz: 780, rMin: 90, rMax: 260 },    // over the bay
    { cx: 150, cy: 70, cz: 200, rMin: 70, rMax: 180 }     // over the center
  ];
  const birds = [];
  for (let i = 0; i < COUNT; i++) {
    const f = flocks[i % flocks.length];
    birds.push({
      cx: f.cx, cy: f.cy, cz: f.cz,
      r: f.rMin + rand() * (f.rMax - f.rMin),
      w: (0.18 + rand() * 0.22) * (rand() < 0.5 ? 1 : -1),
      a: rand() * Math.PI * 2,
      bob: rand() * 6.28,
      scale: 0.8 + rand() * 0.6,
      flap: rand() * 6.28
    });
  }

  const dummy = new THREE.Object3D();
  function update(time) {
    for (let i = 0; i < birds.length; i++) {
      const b = birds[i];
      const a = b.a + time * b.w;
      const x = b.cx + Math.cos(a) * b.r;
      const z = b.cz + Math.sin(a) * b.r;
      const y = b.cy + Math.sin(time * 0.6 + b.bob) * 4;
      const vx = -Math.sin(a) * Math.sign(b.w);
      const vz = Math.cos(a) * Math.sign(b.w);
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, Math.atan2(-vz, vx), 0);
      const flap = 0.55 + 0.45 * Math.abs(Math.sin(time * 6.5 + b.flap));
      dummy.scale.set(b.scale * flap, b.scale, b.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  update(0);
  scene.add(mesh);
  return { mesh, update };
}

/**
 * Grass color + height-derived normal textures for park ground cover
 * (subtle wildflower speckles in the albedo).
 */
function createGrassTextures() {
  const size = 256;
  let s = 12345;
  const r = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };

  const cColor = document.createElement('canvas');
  cColor.width = cColor.height = size;
  const cctx = cColor.getContext('2d');
  cctx.fillStyle = '#5c7a3f';
  cctx.fillRect(0, 0, size, size);

  // Large soft patches: lush dark grass, sun-dried yellow-green, trampled dirt
  for (let i = 0; i < 46; i++) {
    const x = r() * size, y = r() * size, rad = 18 + r() * 42;
    const kind = r();
    const col = kind < 0.42 ? '60, 95, 45' : kind < 0.8 ? '120, 140, 70' : '150, 135, 85';
    const g = cctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, `rgba(${col}, ${0.18 + r() * 0.2})`);
    g.addColorStop(1, `rgba(${col}, 0)`);
    cctx.fillStyle = g;
    cctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  // Dirt patches (trampled ground)
  for (let i = 0; i < 14; i++) {
    const x = r() * size, y = r() * size, rad = 8 + r() * 18;
    const g = cctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, 'rgba(105, 85, 60, 0.42)');
    g.addColorStop(1, 'rgba(105, 85, 60, 0)');
    cctx.fillStyle = g;
    cctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  // Fine grass blade blotches
  for (let i = 0; i < 2600; i++) {
    const x = r() * size, y = r() * size, w = 1.5 + r() * 4, h = 1.5 + r() * 4;
    const g = 100 + Math.floor(r() * 60);
    const rr = 70 + Math.floor(r() * 40);
    cctx.fillStyle = `rgba(${rr}, ${g}, ${50 + Math.floor(r() * 30)}, ${0.22 + r() * 0.3})`;
    cctx.fillRect(x, y, w, h);
  }
  // Wildflower speckles
  const flowerCols = ['#e8e2c8', '#f0d05a', '#d8c0e0', '#f2f0e8'];
  for (let i = 0; i < 160; i++) {
    cctx.fillStyle = flowerCols[Math.floor(r() * flowerCols.length)];
    cctx.globalAlpha = 0.4 + r() * 0.4;
    cctx.fillRect(r() * size, r() * size, 1 + r() * 1.6, 1 + r() * 1.6);
  }
  cctx.globalAlpha = 1;

  const cHeight = document.createElement('canvas');
  cHeight.width = cHeight.height = size;
  const hctx = cHeight.getContext('2d');
  hctx.fillStyle = '#808080';
  hctx.fillRect(0, 0, size, size);
  // Soft mounds + fine blade noise
  for (let i = 0; i < 40; i++) {
    const x = r() * size, y = r() * size, rad = 14 + r() * 30;
    const g = hctx.createRadialGradient(x, y, 0, x, y, rad);
    const v = r() < 0.5 ? 150 : 105;
    g.addColorStop(0, `rgba(${v},${v},${v},0.5)`);
    g.addColorStop(1, `rgba(${v},${v},${v},0)`);
    hctx.fillStyle = g;
    hctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  for (let i = 0; i < 3200; i++) {
    const g = 85 + Math.floor(r() * 86);
    hctx.fillStyle = `rgb(${g},${g},${g})`;
    hctx.fillRect(r() * size, r() * size, 0.8 + r() * 1.6, 0.8 + r() * 1.6);
  }

  const map = new THREE.CanvasTexture(cColor);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(0.085, 0.085);

  const normalMap = heightCanvasToNormalTexture(cHeight, 2.8);
  normalMap.wrapS = normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(0.085, 0.085);

  return { map, normalMap };
}

/**
 * Park ground cover: OSM park polygons draped on the terrain as grass
 * patches (albedo + normal), plus extra trees scattered inside them.
 */
export function buildParkGround(scene, naturalData, windTime, roadsData) {
  const parks = naturalData.parks || [];
  const geos = [];
  const extraTrees = [];
  const parkPolys = [];
  let parkCount = 0;
  let seed = 555777;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const pointInPoly = (x, z, pts) => {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i].x, zi = pts[i].y, xj = pts[j].x, zj = pts[j].y;
      if (((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / (zj - zi) + xi)) inside = !inside;
    }
    return inside;
  };

  for (const park of parks) {
    const ring = park.geometry;
    if (!ring || ring.length < 4) continue;
    const pts = projectRing(ring);
    const area = calculateRingArea(pts);
    if (area < 80 || area > 300000) continue;

    // Record park polygon (bbox + centroid) for paths / furniture placement
    {
      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, sx = 0, sz = 0;
      for (const p of pts) {
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.y < minZ) minZ = p.y;
        if (p.y > maxZ) maxZ = p.y;
        sx += p.x; sz += p.y;
      }
      parkPolys.push({ pts, minX, maxX, minZ, maxZ, area, cx: sx / pts.length, cz: sz / pts.length, leisure: park.leisure || 'park' });
    }

    // ShapeGeometry + rotateX(-PI/2) maps shape-y to world -z; negate y.
    const shape = new THREE.Shape();
    shape.moveTo(pts[0].x, -pts[0].y);
    for (let i = 1; i < pts.length - 1; i++) shape.lineTo(pts[i].x, -pts[i].y);
    shape.closePath();

    let geo;
    try {
      geo = new THREE.ShapeGeometry(shape);
    } catch (e) {
      continue;
    }
    if (!geo.attributes.position || geo.attributes.position.count < 3) continue;
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      pos.setY(i, getTerrainElevation(x, z) + 0.14);
    }
    const tint = new THREE.Color().setRGB(0.82 + rand() * 0.2, 0.9 + rand() * 0.15, 0.8 + rand() * 0.15);
    const cols = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i), vz = pos.getZ(i);
      const vn = 0.9
        + 0.1 * Math.sin(vx * 0.09 + vz * 0.05) * Math.cos(vz * 0.11 - vx * 0.04)
        + 0.05 * Math.sin(vx * 0.31) * Math.sin(vz * 0.27);
      cols[i * 3] = tint.r * vn;
      cols[i * 3 + 1] = tint.g * vn;
      cols[i * 3 + 2] = tint.b * vn;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    geos.push(toNonIndexedSafe(geo));
    parkCount++;

    // Extra trees inside the park
    const nTrees = Math.min(22, Math.floor(area / 140));
    if (nTrees > 0 && extraTrees.length < 4000) {
      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
      for (const p of pts) {
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.y < minZ) minZ = p.y;
        if (p.y > maxZ) maxZ = p.y;
      }
      let placed = 0;
      for (let k = 0; k < nTrees * 4 && placed < nTrees && extraTrees.length < 4000; k++) {
        const tx = minX + rand() * (maxX - minX);
        const tz = minZ + rand() * (maxZ - minZ);
        if (!pointInPoly(tx, tz, pts)) continue;
        extraTrees.push({ x: tx, z: tz });
        placed++;
      }
    }
  }

  let parksMesh = null;
  if (geos.length > 0) {
    const merged = safeMergeGeometries(geos, 'park ground');
    if (merged) {
      merged.computeVertexNormals();
      const { map, normalMap } = createGrassTextures();
      const parkMat = new THREE.MeshStandardMaterial({
        map,
        normalMap,
        normalScale: new THREE.Vector2(0.5, 0.5),
        roughness: 0.95,
        metalness: 0.0,
        vertexColors: true,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1
      });
      parksMesh = new THREE.Mesh(merged, parkMat);
      parksMesh.receiveShadow = true;
      parksMesh.name = 'malaga_parks_ground';
      scene.add(parksMesh);
    }
  }

  // --- Park paths (OSM footways inside park polygons), benches, lamps, fountains ---
  const parkAt = (x, z) => {
    for (const pk of parkPolys) {
      if (x < pk.minX || x > pk.maxX || z < pk.minZ || z > pk.maxZ) continue;
      if (pointInPoly(x, z, pk.pts)) return pk;
    }
    return null;
  };

  const pathPolylines = [];
  if (roadsData && roadsData.roads) {
    const pathTypes = new Set(['footway', 'path', 'pedestrian', 'track', 'steps']);
    for (const road of roadsData.roads) {
      if (!pathTypes.has(road.highway) || !road.geometry || road.geometry.length < 2) continue;
      const pts = road.geometry.map(([lon, lat]) => {
        const [x, z] = projectToLocal(lon, lat);
        return { x, z };
      });
      let current = [];
      const flush = () => {
        if (current.length >= 2) pathPolylines.push(current);
        current = [];
      };
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        const mx = (a.x + b.x) * 0.5, mz = (a.z + b.z) * 0.5;
        if (parkAt(mx, mz)) {
          if (current.length === 0) current.push(a);
          const last = current[current.length - 1];
          if (Math.hypot(last.x - b.x, last.z - b.z) > 0.05) current.push(b);
        } else {
          flush();
        }
      }
      flush();
    }
  }

  let parkPathsMesh = null;
  {
    const pathVerts = [];
    const W = 2.0;
    for (const poly of pathPolylines) {
      for (let i = 0; i < poly.length - 1; i++) {
        const a = poly[i], b = poly[i + 1];
        const dx = b.x - a.x, dz = b.z - a.z;
        const len = Math.hypot(dx, dz);
        if (len < 0.05) continue;
        const nx = (-dz / len) * (W / 2), nz = (dx / len) * (W / 2);
        const ya = getTerrainElevation(a.x, a.z) + 0.17;
        const yb = getTerrainElevation(b.x, b.z) + 0.17;
        pathVerts.push(
          a.x + nx, ya, a.z + nz, a.x - nx, ya, a.z - nz, b.x + nx, yb, b.z + nz,
          a.x - nx, ya, a.z - nz, b.x - nx, yb, b.z - nz, b.x + nx, yb, b.z + nz
        );
      }
    }
    if (pathVerts.length > 0) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pathVerts, 3));
      const pcount = pathVerts.length / 3;
      const cols = new Float32Array(pcount * 3);
      const sand = new THREE.Color().setRGB(0.72, 0.66, 0.54, THREE.SRGBColorSpace);
      for (let i = 0; i < pcount; i++) {
        cols[i * 3] = sand.r;
        cols[i * 3 + 1] = sand.g;
        cols[i * 3 + 2] = sand.b;
      }
      g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
      g.computeVertexNormals();
      const mat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.95,
        metalness: 0,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
      });
      parkPathsMesh = new THREE.Mesh(g, mat);
      parkPathsMesh.receiveShadow = true;
      parkPathsMesh.name = 'malaga_park_paths';
      scene.add(parkPathsMesh);
    }
  }

  // Benches & park lamps spaced along the park paths
  const benchSpots = [];
  const lampSpots = [];
  for (const poly of pathPolylines) {
    let nextBench = 10 + rand() * 12;
    let nextLamp = 14 + rand() * 16;
    let cum = 0;
    for (let i = 0; i < poly.length - 1; i++) {
      const a = poly[i], b = poly[i + 1];
      const dx = b.x - a.x, dz = b.z - a.z;
      const len = Math.hypot(dx, dz);
      if (len < 0.05) continue;
      const ex = dx / len, ez = dz / len;
      const nx = -ez, nz = ex;
      while (nextBench <= cum + len) {
        const t = nextBench - cum;
        const px = a.x + ex * t + nx * 1.8, pz = a.z + ez * t + nz * 1.8;
        if (benchSpots.length < 1500 && parkAt(px, pz)) benchSpots.push({ x: px, z: pz, yaw: Math.atan2(-ez, ex) });
        nextBench += 24 + rand() * 16;
      }
      while (nextLamp <= cum + len) {
        const t = nextLamp - cum;
        const px = a.x + ex * t - nx * 1.8, pz = a.z + ez * t - nz * 1.8;
        if (lampSpots.length < 1200 && parkAt(px, pz)) lampSpots.push({ x: px, z: pz });
        nextLamp += 30 + rand() * 20;
      }
      cum += len;
    }
  }

  const parkFurniture = new THREE.Group();
  parkFurniture.name = 'malaga_park_furniture';

  if (benchSpots.length > 0) {
    const geosB = [];
    const wood = new THREE.Color().setRGB(0.52, 0.40, 0.28, THREE.SRGBColorSpace);
    const metal = new THREE.Color().setRGB(0.16, 0.16, 0.17, THREE.SRGBColorSpace);
    const addB = (g, c) => { g.deleteAttribute('uv'); paintGeometry(g, c); geosB.push(toNonIndexedSafe(g)); };
    const seat = new THREE.BoxGeometry(1.8, 0.08, 0.5);
    seat.translate(0, 0.46, 0);
    addB(seat, wood);
    const back = new THREE.BoxGeometry(1.8, 0.45, 0.07);
    back.rotateX(-0.12);
    back.translate(0, 0.72, -0.26);
    addB(back, wood);
    for (const lx of [-0.72, 0.72]) {
      const leg = new THREE.BoxGeometry(0.08, 0.46, 0.46);
      leg.translate(lx, 0.23, 0);
      addB(leg, metal);
    }
    const benchGeo = mergeGeometries(geosB, false);
    if (benchGeo) {
      const benchMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0.15 });
      const benches = new THREE.InstancedMesh(benchGeo, benchMat, benchSpots.length);
      const dummy = new THREE.Object3D();
      benchSpots.forEach((s, i) => {
        dummy.position.set(s.x, getTerrainElevation(s.x, s.z) + 0.17, s.z);
        dummy.rotation.set(0, s.yaw + Math.PI, 0);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        benches.setMatrixAt(i, dummy.matrix);
      });
      benches.castShadow = true;
      benches.name = 'malaga_park_benches';
      parkFurniture.add(benches);
    }
  }

  let parkLampMat = null;
  if (lampSpots.length > 0) {
    const geosL = [];
    const dark = new THREE.Color().setRGB(0.14, 0.15, 0.16, THREE.SRGBColorSpace);
    const addL = (g, c) => { g.deleteAttribute('uv'); paintGeometry(g, c); geosL.push(toNonIndexedSafe(g)); };
    const pole = new THREE.CylinderGeometry(0.05, 0.07, 3.1, 6, 1, true);
    pole.translate(0, 1.55, 0);
    addL(pole, dark);
    const base = new THREE.CylinderGeometry(0.16, 0.2, 0.35, 6);
    base.translate(0, 0.17, 0);
    addL(base, dark);
    const poleGeo = mergeGeometries(geosL, false);
    const globeGeo = new THREE.SphereGeometry(0.24, 8, 6);
    globeGeo.translate(0, 3.28, 0);
    parkLampMat = new THREE.MeshStandardMaterial({
      color: 0xf2ead8,
      emissive: 0xffd9a0,
      emissiveIntensity: 0
    });
    const poleMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.4 });
    const poles = new THREE.InstancedMesh(poleGeo, poleMat, lampSpots.length);
    const globes = new THREE.InstancedMesh(globeGeo, parkLampMat, lampSpots.length);
    const dummy = new THREE.Object3D();
    lampSpots.forEach((s, i) => {
      dummy.position.set(s.x, getTerrainElevation(s.x, s.z) + 0.17, s.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      poles.setMatrixAt(i, dummy.matrix);
      globes.setMatrixAt(i, dummy.matrix);
    });
    poles.castShadow = true;
    poles.name = 'malaga_park_lamp_poles';
    globes.name = 'malaga_park_lamp_globes';
    parkFurniture.add(poles);
    parkFurniture.add(globes);
  }

  // Fountains in larger parks
  {
    const fountainGeos = [];
    const rimCol = new THREE.Color().setRGB(0.84, 0.82, 0.78, THREE.SRGBColorSpace);
    const waterCol = new THREE.Color().setRGB(0.2, 0.52, 0.62, THREE.SRGBColorSpace);
    const addF = (g, c, x, y, z) => {
      g.translate(x, y, z);
      g.deleteAttribute('uv');
      paintGeometry(g, c);
      fountainGeos.push(toNonIndexedSafe(g));
    };
    for (const pk of parkPolys) {
      if (pk.area < 6000 || pk.area > 80000 || rand() > 0.45) continue;
      const ex = getTerrainElevation(pk.cx, pk.cz) + 0.15;
      addF(new THREE.CylinderGeometry(4.2, 4.35, 0.55, 16), rimCol, pk.cx, ex + 0.28, pk.cz);
      addF(new THREE.CylinderGeometry(3.8, 3.8, 0.12, 16), waterCol, pk.cx, ex + 0.52, pk.cz);
      addF(new THREE.CylinderGeometry(0.45, 0.6, 1.5, 8), rimCol, pk.cx, ex + 1.2, pk.cz);
      addF(new THREE.CylinderGeometry(1.15, 0.25, 0.35, 12), rimCol, pk.cx, ex + 2.05, pk.cz);
    }
    if (fountainGeos.length > 0) {
      const fg = safeMergeGeometries(fountainGeos, 'park fountains');
      if (fg) {
        const fMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0.05 });
        const fMesh = new THREE.Mesh(fg, fMat);
        fMesh.castShadow = true;
        fMesh.receiveShadow = true;
        fMesh.name = 'malaga_park_fountains';
        parkFurniture.add(fMesh);
      }
    }
  }

  // Low hedges along the boundary of parks and gardens
  {
    const hVerts = [];
    const hCols = [];
    const dark = new THREE.Color().setRGB(0.17, 0.33, 0.14, THREE.SRGBColorSpace);
    const light = new THREE.Color().setRGB(0.23, 0.41, 0.18, THREE.SRGBColorSpace);
    const H = 0.55, W = 0.45;
    const pushQuad = (ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, col) => {
      hVerts.push(ax, ay, az, bx, by, bz, cx, cy, cz, ax, ay, az, cx, cy, cz, dx, dy, dz);
      for (let k = 0; k < 6; k++) hCols.push(col.r, col.g, col.b);
    };
    for (const pk of parkPolys) {
      if (pk.area < 450 || pk.area > 45000) continue;
      if (pk.leisure !== 'park' && pk.leisure !== 'garden') continue;
      const pts = pk.pts;
      const n = pts.length - 1;
      for (let i = 0; i < n; i++) {
        const a = pts[i], b = pts[i + 1];
        const dx = b.x - a.x, dz = b.y - a.y;
        const len = Math.hypot(dx, dz);
        if (len < 1 || len > 60) continue;
        const ex = dx / len, ez = dz / len;
        const nx = -ez * (W / 2), nz = ex * (W / 2);
        const ya = getTerrainElevation(a.x, a.y) + 0.14;
        const yb = getTerrainElevation(b.x, b.y) + 0.14;
        const c = (i % 2 === 0) ? dark : light;
        pushQuad(
          a.x + nx, ya, a.y + nz, b.x + nx, yb, b.y + nz,
          b.x + nx, yb + H, b.y + nz, a.x + nx, ya + H, a.y + nz, c
        );
        pushQuad(
          a.x - nx, ya, a.y - nz, b.x - nx, yb, b.y - nz,
          b.x - nx, yb + H, b.y - nz, a.x - nx, ya + H, a.y - nz, c
        );
        pushQuad(
          a.x - nx, ya + H, a.y - nz, b.x - nx, yb + H, b.y - nz,
          b.x + nx, yb + H, b.y + nz, a.x + nx, ya + H, a.y + nz, c
        );
      }
    }
    if (hVerts.length > 0) {
      const hg = new THREE.BufferGeometry();
      hg.setAttribute('position', new THREE.Float32BufferAttribute(hVerts, 3));
      hg.setAttribute('color', new THREE.Float32BufferAttribute(hCols, 3));
      hg.computeVertexNormals();
      const hm = new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.9,
        metalness: 0,
        side: THREE.DoubleSide
      });
      const hedgeMesh = new THREE.Mesh(hg, hm);
      hedgeMesh.castShadow = true;
      hedgeMesh.receiveShadow = true;
      hedgeMesh.name = 'malaga_park_hedges';
      parkFurniture.add(hedgeMesh);
    }
  }

  if (parkFurniture.children.length > 0) scene.add(parkFurniture);

  let parkTrees = null;
  let parkTreeBlobs = null;
  let parkTreeBillboards = null;
  if (extraTrees.length > 0) {
    const treeMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.9,
      metalness: 0.0,
      envMapIntensity: 0.5,
      map: getLeafClusterTexture(),
      alphaTest: 0.42,
      side: THREE.DoubleSide
    });
    const treeDepthMat = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: getLeafClusterTexture(),
      alphaTest: 0.42
    });
    if (windTime) {
      treeMat.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = windTime;
        shader.vertexShader = shader.vertexShader
          .replace('#include <common>', '#include <common>\nuniform float uTime;')
          .replace('#include <begin_vertex>', `#include <begin_vertex>
            #ifdef USE_INSTANCING
              float swayPhase = instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.11;
              float sway = sin(uTime * 1.6 + swayPhase) * 0.05 + sin(uTime * 2.8 + swayPhase * 1.7) * 0.022;
              float swayH = max(position.y, 0.0);
              transformed.x += sway * swayH * 0.3;
              transformed.z += sway * swayH * 0.2;
            #endif
          `);
      };
      treeMat.customProgramCacheKey = () => 'park-tree-wind';
    }
    const bySpecies = new Map();
    for (const t of extraTrees) {
      const sp = pickParkSpecies(rand);
      t.species = sp;
      if (!bySpecies.has(sp)) bySpecies.set(sp, []);
      bySpecies.get(sp).push(t);
    }
    parkTrees = new THREE.Group();
    parkTrees.name = 'malaga_park_trees';
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    const blobSpots = [];
    for (const [sp, spots] of bySpecies) {
      const geo = createSpeciesGeometry(sp);
      if (!geo) continue;
      for (const [key, tileSpots] of bucketByTile(spots)) {
        const mesh = new THREE.InstancedMesh(geo, treeMat, tileSpots.length);
        tileSpots.forEach((t, i) => {
          const elev = getTerrainElevation(t.x, t.z);
          dummy.position.set(t.x, elev, t.z);
          dummy.rotation.y = rand() * Math.PI * 2;
          const sc = 0.9 + rand() * 0.6;
          dummy.scale.set(sc, sc * (0.9 + rand() * 0.3), sc);
          dummy.updateMatrix();
          mesh.setMatrixAt(i, dummy.matrix);
          const v = 0.8 + rand() * 0.35;
          tint.setRGB(v * (0.9 + rand() * 0.2), v, v * (0.85 + rand() * 0.2));
          mesh.setColorAt(i, tint);
          blobSpots.push({ x: t.x, y: elev + 0.17, z: t.z, sx: 4.2 * sc, sz: 4.2 * sc });
        });
        mesh.castShadow = true;
        mesh.customDepthMaterial = treeDepthMat;
        mesh.name = `malaga_park_trees_${sp}_${key}`;
        mesh.computeBoundingSphere();
        parkTrees.add(mesh);
      }
    }
    scene.add(parkTrees);
    parkTreeBlobs = createContactBlobs(blobSpots, 'malaga_park_tree_blobs');
    if (parkTreeBlobs) scene.add(parkTreeBlobs);
    parkTreeBillboards = createTreeBillboards(extraTrees, 'malaga_park_tree_billboards');
    if (parkTreeBillboards) {
      parkTreeBillboards.visible = false;
      scene.add(parkTreeBillboards);
    }
  }

  console.log(`Park ground: ${parkCount} grass patches, ${extraTrees.length} extra trees, ${pathPolylines.length} paths, ${benchSpots.length} benches, ${lampSpots.length} lamps.`);
  return { parksMesh, parkPathsMesh, parkFurniture, parkLampMat, parkTrees, parkTreeBlobs, parkTreeBillboards };
}

/**
 * Services & transport layers: hospitals/health centres, Metro de Málaga
 * stations, taxi ranks and EMT bus stops. Each category is a group of two
 * InstancedMeshes (shared pole geometry + textured sign plane), fed by
 * public/data/services.json (scripts/fetch_services.js).
 */
export function buildServiceLayers(scene, servicesData) {
  const group = new THREE.Group();
  group.name = 'malaga_services';
  scene.add(group);

  const poleMats = new Map();
  const getPoleMat = (color) => {
    if (!poleMats.has(color)) {
      poleMats.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.6 }));
    }
    return poleMats.get(color);
  };

  const makeSignMaterial = (texture) => {
    const mat = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.5,
      metalness: 0.1,
      side: THREE.DoubleSide,
      transparent: true,
      alphaTest: 0.4
    });
    mat.emissive = new THREE.Color(0xffffff);
    mat.emissiveMap = texture;
    mat.emissiveIntensity = 0.22;
    return mat;
  };

  const makeSignTexture = (w, h, draw) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    draw(c.getContext('2d'), w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  };

  // Category definitions: sign canvas + physical size + pole height.
  // Hospitals/clinics use tall red beacons so the marker rises above the
  // building footprints their OSM centroids fall inside.
  const CATS = {
    hospitals: {
      poleH: 6.0, poleR: 0.22, poleColor: 0xc23b4e, signW: 1.6, signH: 1.6,
      tex: makeSignTexture(128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#f5f7f8';
        roundRect(ctx, 4, 4, w - 8, h - 8, 14);
        ctx.fill();
        ctx.strokeStyle = '#c22';
        ctx.lineWidth = 5;
        roundRect(ctx, 6, 6, w - 12, h - 12, 12);
        ctx.stroke();
        ctx.fillStyle = '#cc2233';
        ctx.fillRect(w / 2 - 13, 30, 26, h - 60);
        ctx.fillRect(30, h / 2 - 13, w - 60, 26);
      })
    },
    metro: {
      poleH: 7.0, poleR: 0.09, poleColor: 0x3f434a, signW: 2.1, signH: 2.1,
      tex: makeSignTexture(128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#0f3d7a';
        roundRect(ctx, 4, 4, w - 8, h - 8, 20);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        roundRect(ctx, 7, 7, w - 14, h - 14, 17);
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 84px "Arial Black", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M', w / 2, h / 2 + 5);
      })
    },
    taxi: {
      poleH: 3.1, poleR: 0.05, poleColor: 0x3f434a, signW: 1.35, signH: 0.62,
      tex: makeSignTexture(256, 118, (ctx, w, h) => {
        ctx.fillStyle = '#f7f7f2';
        roundRect(ctx, 3, 3, w - 6, h - 6, 10);
        ctx.fill();
        ctx.strokeStyle = '#222';
        ctx.lineWidth = 5;
        roundRect(ctx, 5, 5, w - 10, h - 10, 8);
        ctx.stroke();
        ctx.fillStyle = '#16181c';
        ctx.font = 'bold 58px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAXI', w / 2, 42);
        // Checkered band
        const bw = 16, bh = 16, y0 = h - 24;
        for (let i = 0; i < Math.floor((w - 24) / bw); i++) {
          for (let j = 0; j < 1; j++) {
            ctx.fillStyle = (i + j) % 2 === 0 ? '#16181c' : '#f7f7f2';
            ctx.fillRect(12 + i * bw, y0 + j * bh, bw, bh);
          }
        }
      })
    },
    bus: {
      poleH: 3.4, poleR: 0.05, poleColor: 0x3f434a, signW: 1.25, signH: 0.72,
      tex: makeSignTexture(224, 128, (ctx, w, h) => {
        ctx.fillStyle = '#1a4f9c';
        roundRect(ctx, 3, 3, w - 6, h - 6, 12);
        ctx.fill();
        ctx.strokeStyle = '#dce8f8';
        ctx.lineWidth = 4;
        roundRect(ctx, 6, 6, w - 12, h - 12, 10);
        ctx.stroke();
        // Bus pictogram
        ctx.fillStyle = '#ffffff';
        roundRect(ctx, 52, 30, 120, 56, 10);
        ctx.fill();
        ctx.fillStyle = '#1a4f9c';
        ctx.fillRect(60, 40, 24, 18);
        ctx.fillRect(90, 40, 24, 18);
        ctx.fillRect(120, 40, 24, 18);
        ctx.fillRect(148, 40, 16, 30);
        ctx.beginPath();
        ctx.arc(80, 92, 9, 0, Math.PI * 2);
        ctx.arc(144, 92, 9, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(80, 92, 4.5, 0, Math.PI * 2);
        ctx.arc(144, 92, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#1a4f9c';
        ctx.fill();
      })
    }
  };

  const layers = {};
  const dummy = new THREE.Object3D();
  const LOCAL_LIMIT = 4600; // stay inside the terrain elevation grid (±5000)

  const buildCategory = (name, items, opts = {}) => {
    const cat = CATS[name];
    const spots = [];
    for (const it of items) {
      const [lon, lat] = it.coordinates || [];
      if (lon == null || lat == null) continue;
      const [x, z] = projectToLocal(lon, lat);
      if (Math.abs(x) > LOCAL_LIMIT || Math.abs(z) > LOCAL_LIMIT) continue;
      const scale = opts.scaleOf ? opts.scaleOf(it) : 1;
      spots.push({ x, y: getTerrainElevation(x, z), z, scale, yaw: (x * 13.37 + z * 7.77) % (Math.PI * 2), item: it });
    }
    if (!spots.length) { layers[name] = null; return; }

    const catGroup = new THREE.Group();
    catGroup.name = `malaga_service_${name}`;

    const poleGeo = new THREE.CylinderGeometry(cat.poleR, cat.poleR * 1.3, cat.poleH, 6);
    poleGeo.translate(0, cat.poleH / 2, 0);
    // Two crossed sign planes so the marker reads from every direction
    const signPlaneA = new THREE.PlaneGeometry(cat.signW, cat.signH);
    const signPlaneB = new THREE.PlaneGeometry(cat.signW, cat.signH);
    signPlaneB.rotateY(Math.PI / 2);
    const signGeo = mergeGeometries([signPlaneA, signPlaneB], false);
    signGeo.translate(0, cat.poleH - cat.signH / 2 - 0.08, 0);

    const poles = new THREE.InstancedMesh(poleGeo, getPoleMat(cat.poleColor), spots.length);
    const signs = new THREE.InstancedMesh(signGeo, makeSignMaterial(cat.tex), spots.length);
    spots.forEach((s, i) => {
      dummy.position.set(s.x, s.y, s.z);
      dummy.rotation.set(0, s.yaw, 0);
      dummy.scale.setScalar(s.scale);
      dummy.updateMatrix();
      poles.setMatrixAt(i, dummy.matrix);
      signs.setMatrixAt(i, dummy.matrix);
    });
    poles.castShadow = true;
    poles.name = `malaga_${name}_poles`;
    signs.name = `malaga_${name}_signs`;
    const records = spots.map((s) => s.item); // instance index → source record
    for (const m of [poles, signs]) { m.userData.serviceKey = name; m.userData.items = records; }
    catGroup.add(poles, signs);
    group.add(catGroup);
    layers[name] = catGroup;
  };

  buildCategory('hospitals', servicesData?.hospitals || [], {
    scaleOf: (it) => it.kind === 'hospital' ? 5.5 : 3.4
  });
  buildCategory('metro', servicesData?.metroStations || [], {
    scaleOf: () => 1.25
  });
  buildCategory('taxi', servicesData?.taxiStops || []);
  buildCategory('bus', servicesData?.busStops || []);

  const counts = Object.fromEntries(Object.entries(layers).map(([k, g]) => [k, g ? g.children[0].count : 0]));
  console.log('Service layers:', counts);
  return { group, ...layers };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
