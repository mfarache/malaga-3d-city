/**
 * Dog (perro) for the ground walk mode.
 *
 * Primary: an external rigged GLB (Gobkit "Corgi", CC0 — see
 * public/models/README.md) with skeletal `idle` and `walk` clips that we
 * crossfade with actual speed.
 * Fallback: a small procedural dog shown instantly while the GLB streams in,
 * and kept if the fetch fails.
 */

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const DOG_MODEL_URL = '/models/corgi.glb';
const DOG_SCALE = 0.004; // GLB is authored ~400 units tall; rendered height ends up ~1.1 m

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
  let idleAction = null;
  let walkAction = null;
  let walkWeight = 0;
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
    const pick = (name) => gltf.animations.find((a) => a.name.toLowerCase().includes(name));
    idleAction = pick('idle') ? mixer.clipAction(pick('idle')) : null;
    walkAction = pick('walk') ? mixer.clipAction(pick('walk')) : null;
    if (idleAction) { idleAction.play(); idleAction.setEffectiveWeight(1); }
    if (walkAction) { walkAction.play(); walkAction.setEffectiveWeight(0); }
  }, undefined, () => {
    // fetch failed: keep the procedural dog
  });

  /**
   * @param delta      frame dt (s)
   * @param phase      gait cycle phase (procedural fallback only)
   * @param speedNorm  0 = standing still, 1 = full run
   */
  function update(delta, phase, speedNorm) {
    if (!modelLoaded) {
      fallback.updateProcedural(phase, Math.min(0.7, speedNorm));
      return;
    }
    const target = Math.min(1, speedNorm);
    walkWeight += (target - walkWeight) * Math.min(1, delta * 5);
    if (walkAction && idleAction) {
      walkAction.setEffectiveWeight(walkWeight);
      idleAction.setEffectiveWeight(1 - walkWeight);
      walkAction.timeScale = 0.7 + speedNorm * 1.1;
    } else if (walkAction) {
      walkAction.setEffectiveWeight(Math.max(0.1, walkWeight));
    }
    mixer.update(delta);
  }

  return { group, update };
}
