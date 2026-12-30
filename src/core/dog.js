/**
 * Dog (perro) for the ground walk mode.
 *
 * Primary: "Border Collie" GLB by vinish.dev (CC BY 4.0 — see
 * public/models/README.md), authored at real-meter scale (+Y up, facing +Z,
 * feet at origin) with looping clips: Idle, Walk, Trot, Run, Sit, Bark.
 * We pick the gait by speed and crossfade between clips.
 * Fallback: a small procedural dog shown instantly while the GLB streams in,
 * and kept if the fetch fails.
 */

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const DOG_MODEL_URL = '/models/border-collie.glb';
const DOG_SCALE = 1.7; // 0.67 m shoulder → ~1.1 m rendered: readable in chase cam

// gait bands (m/s) and the clip's nominal speed for timeScale
const GAIT_BANDS = [
  { name: 'Idle', max: 0.15, nominal: 1.0 },
  { name: 'Walk', max: 2.5, nominal: 1.5 },
  { name: 'Trot', max: 4.0, nominal: 3.5 },
  { name: 'Run',  max: Infinity, nominal: 6.0 }
];

function createProceduralDog() {
  const group = new THREE.Group();

  const tan = new THREE.MeshStandardMaterial({ color: 0xc98d4b, roughness: 0.85 });
  const cream = new THREE.MeshStandardMaterial({ color: 0xf1e3cd, roughness: 0.85 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1d1a16, roughness: 0.6 });

  const add = (geo, mat, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    m.castShadow = true;
    group.add(m);
    return m;
  };

  // Body, chest, head, muzzle, ears, tail, legs
  add(new THREE.SphereGeometry(1, 12, 9), tan, 0, 0.34, -0.02, 0.13, 0.14, 0.3);
  add(new THREE.SphereGeometry(1, 10, 8), cream, 0, 0.31, 0.18, 0.11, 0.12, 0.16);
  add(new THREE.SphereGeometry(1, 12, 9), tan, 0, 0.48, 0.3, 0.1, 0.1, 0.11);
  add(new THREE.BoxGeometry(0.09, 0.07, 0.12), cream, 0, 0.44, 0.4);
  add(new THREE.SphereGeometry(0.02, 8, 6), dark, 0, 0.46, 0.47);
  // Ears (corgi points)
  const earL = add(new THREE.ConeGeometry(0.035, 0.12, 4), tan, 0.07, 0.58, 0.28);
  const earR = add(new THREE.ConeGeometry(0.035, 0.12, 4), tan, -0.07, 0.58, 0.28);
  earL.rotation.z = -0.2; earR.rotation.z = 0.2;
  // Stub tail
  add(new THREE.SphereGeometry(0.04, 8, 6), cream, 0, 0.4, -0.32);
  // Legs
  const legs = [];
  for (const [x, z] of [[0.08, 0.2], [-0.08, 0.2], [0.08, -0.18], [-0.08, -0.18]]) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.28, z);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.24, 0.05), tan);
    leg.position.y = -0.12;
    leg.castShadow = true;
    pivot.add(leg);
    group.add(pivot);
    legs.push(pivot);
  }

  function updateProcedural(phase, trot) {
    // diagonal gait: FL+BR vs FR+BL
    legs[0].rotation.x = Math.sin(phase) * trot;
    legs[3].rotation.x = Math.sin(phase) * trot;
    legs[1].rotation.x = Math.sin(phase + Math.PI) * trot;
    legs[2].rotation.x = Math.sin(phase + Math.PI) * trot;
  }

  return { group, updateProcedural };
}

export function createDog() {
  const group = new THREE.Group();
  group.name = 'malaga_player_dog';
  group.visible = false;

  const fallback = createProceduralDog();
  group.add(fallback.group);

  let mixer = null;
  const actions = {}; // 'Idle' | 'Walk' | 'Trot' | 'Run' | 'Sit' | 'Bark' -> AnimationAction
  let current = null;
  let currentBand = 'Idle';
  let modelLoaded = false;

  new GLTFLoader().load(DOG_MODEL_URL, (gltf) => {
    const model = gltf.scene;
    model.scale.setScalar(DOG_SCALE);
    model.traverse((n) => {
      if (n.isMesh || n.isSkinnedMesh) {
        n.castShadow = true;
        n.frustumCulled = false;
        if (n.material) { n.material.roughness = 0.85; n.material.metalness = 0.0; }
      }
    });
    // Feet on y=0, centred on the body
    const bb = new THREE.Box3().setFromObject(model);
    const c = bb.getCenter(new THREE.Vector3());
    model.position.set(-c.x, -bb.min.y, -c.z);
    group.add(model);
    group.remove(fallback.group);
    modelLoaded = true;

    mixer = new THREE.AnimationMixer(model);
    for (const clip of gltf.animations) {
      actions[clip.name] = mixer.clipAction(clip);
    }
    if (actions.Idle) {
      actions.Idle.play();
      current = actions.Idle;
    }
  }, undefined, () => {
    // fetch failed: keep the procedural dog
  });

  function gaitFor(speed) {
    const s = Math.abs(speed);
    for (const band of GAIT_BANDS) if (s <= band.max) return band;
    return GAIT_BANDS[GAIT_BANDS.length - 1];
  }

  /**
   * @param delta      frame dt (s)
   * @param phase      gait cycle phase (procedural fallback only)
   * @param speedNorm  |speed| / 4.4 — 0 = standing still, 1 = full run
   * @param speedMs    actual |speed| in m/s (gait band selection)
   */
  function update(delta, phase, speedNorm, speedMs = speedNorm * 4.4) {
    if (!modelLoaded) {
      fallback.updateProcedural(phase, Math.min(0.7, speedNorm));
      return;
    }
    const band = gaitFor(speedMs);
    const next = actions[band.name] || actions.Idle;
    if (next && next !== current) {
      next.reset().play();
      if (current) current.crossFadeTo(next, 0.22, false);
      current = next;
      currentBand = band.name;
    }
    if (current && currentBand !== 'Idle' && band.nominal > 0) {
      current.timeScale = THREE.MathUtils.clamp(speedMs / band.nominal, 0.5, 1.8);
    }
    mixer.update(delta);
  }

  return { group, update };
}
