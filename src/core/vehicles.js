/**
 * GLB vehicle loader for traffic + parked cars.
 * Models from poly.pizza (CC0 / Google Poly archive, CC-BY) — see public/models/README.md.
 * Each GLB is flattened to a single BufferGeometry normalized so the front faces +X
 * (matching the procedural car convention: yaw = atan2(-t.z, t.x)), wheels at y=0,
 * and scaled to a real-world length. Materials are baked into vertex colors when
 * untextured; textured models keep their UVs and return a shared map.
 */
import * as THREE from 'three';
import { makeGltfLoader } from './gltf.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const BASE = 'models/vehicles/';

export const VEHICLE_DEFS = {
  sedan:     { len: 4.30, width: 1.80, flip: false },
  hatchback: { len: 3.80, width: 1.65, flip: false },
  taxi:      { len: 4.30, width: 1.80, flip: false },
  suv:       { len: 4.40, width: 1.90, flip: false },
  van:       { len: 4.70, width: 1.90, flip: false },
  bus:       { len: 10.6, width: 2.50, flip: false, fit: { width: 2.55, height: 3.15 } },
  'yacht':        { len: 13,  width: 4.0, flip: false },
  'cruise-ship':  { len: 220, width: 30,  flip: false, fit: { width: 30, height: 55 } },
  'cargo-ship':   { len: 180, width: 30,  flip: false, fit: { width: 30, height: 50 } }
};

export const CAR_MODELS = ['sedan', 'hatchback', 'taxi', 'suv'];
const CAR_MODEL_WEIGHTS = [0.3, 0.25, 0.2, 0.25];

export function pickCarModel(r) {
  let acc = 0;
  for (let i = 0; i < CAR_MODELS.length; i++) {
    acc += CAR_MODEL_WEIGHTS[i];
    if (r < acc) return CAR_MODELS[i];
  }
  return 'sedan';
}

// Meshopt-compressed GLBs quantize attributes to normalized ints; three.js
// clamps those to [-1,1] when transformed on the CPU (applyMatrix4/merge).
// Dequantize to plain float32 before any CPU-side geometry work.
function dequantizeAttr(attr) {
  if (!attr.normalized) return attr;
  const a = new Float32Array(attr.count * attr.itemSize);
  for (let i = 0; i < attr.count; i++)
    for (let c = 0; c < attr.itemSize; c++)
      a[i * attr.itemSize + c] = attr.getComponent(i, c);
  return new THREE.BufferAttribute(a, attr.itemSize);
}

function bakeGeometry(gltf, def) {
  const parts = [];
  let map = null;
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry.clone();
    for (const name of Object.keys(g.attributes)) g.setAttribute(name, dequantizeAttr(g.attributes[name]));
    g.applyMatrix4(o.matrixWorld);
    for (const name of Object.keys(g.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'color' && name !== 'uv') g.deleteAttribute(name);
    }
    const mat = Array.isArray(o.material) ? o.material[0] : o.material;
    const tex = mat && mat.map ? mat.map : null;
    if (tex && !map) map = tex;
    if (!g.attributes.color) {
      const col = tex ? new THREE.Color(1, 1, 1) : (mat && mat.color ? mat.color : new THREE.Color(0.8, 0.8, 0.8));
      const n = g.attributes.position.count;
      const arr = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { arr[i * 3] = col.r; arr[i * 3 + 1] = col.g; arr[i * 3 + 2] = col.b; }
      g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    }
    parts.push(g);
  });
  const geo = mergeGeometries(parts, false);
  if (!geo) return null;
  geo.rotateY(def.flip ? -Math.PI / 2 : Math.PI / 2);
  geo.computeBoundingBox();
  const size = geo.boundingBox.getSize(new THREE.Vector3());
  const s = def.len / Math.max(size.x, size.z);
  geo.scale(s, s, s);
  // optional non-uniform fit for models whose proportions differ from the
  // target dims (e.g. a slender minibus stretched to full city-bus size)
  if (def.fit) {
    geo.computeBoundingBox();
    const cur = geo.boundingBox.getSize(new THREE.Vector3());
    geo.scale(1, def.fit.height ? def.fit.height / cur.y : 1, def.fit.width ? def.fit.width / cur.z : 1);
  }
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const ctr = bb.getCenter(new THREE.Vector3());
  geo.translate(-ctr.x, -bb.min.y, -ctr.z);
  return { geo, map };
}

export function loadVehicles() {
  const loader = makeGltfLoader();
  const out = {};
  const jobs = Object.keys(VEHICLE_DEFS).map((name) =>
    new Promise((resolve) => {
      loader.load(`${BASE}${name}.glb`, (gltf) => {
        const baked = bakeGeometry(gltf, VEHICLE_DEFS[name]);
        if (baked) out[name] = { ...VEHICLE_DEFS[name], ...baked };
        resolve();
      }, undefined, () => resolve());
    })
  );
  return Promise.all(jobs).then(() => out);
}
