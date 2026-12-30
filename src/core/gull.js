/**
 * Seagull (gaviota) for the fly mode.
 *
 * Primary: an external rigged GLB ("Flying Seagull" by The lighthouse keeper /
 * geminga, CC BY-SA 4.0 — see public/models/README.md) with skeletal `flap`
 * and `planer`/`planer 2` clips that we crossfade with flight state.
 * Fallback: a procedural seagull shown instantly while the GLB streams in,
 * and kept if the fetch fails.
 */

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const GULL_MODEL_URL = '/models/flying_seagull.glb';
const GULL_SCALE = 4.0; // GLB skeleton bakes ~0.1 scale: rendered wingspan ends up ~3.8 m

function createProceduralGull() {
  const group = new THREE.Group();

  const white = new THREE.MeshStandardMaterial({ color: 0xf5f5f1, roughness: 0.75 });
  const grey = new THREE.MeshStandardMaterial({ color: 0xb8bec4, roughness: 0.8 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2c3034, roughness: 0.8 });
  const orange = new THREE.MeshStandardMaterial({ color: 0xe9a021, roughness: 0.6 });
  const black = new THREE.MeshStandardMaterial({ color: 0x101214, roughness: 0.5 });

  const add = (geo, mat, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    m.castShadow = true;
    group.add(m);
    return m;
  };

  add(new THREE.SphereGeometry(1, 14, 10), white, 0, 0, 0, 0.16, 0.15, 0.42);
  add(new THREE.SphereGeometry(1, 12, 8), white, 0, -0.03, 0.14, 0.14, 0.13, 0.24);
  add(new THREE.SphereGeometry(1, 12, 8), white, 0, 0.06, 0.3, 0.1, 0.1, 0.14);
  add(new THREE.SphereGeometry(1, 12, 10), white, 0, 0.1, 0.4, 0.105, 0.1, 0.12);
  const beak = new THREE.ConeGeometry(0.04, 0.17, 6);
  beak.rotateX(Math.PI / 2);
  add(beak, orange, 0, 0.085, 0.53);
  add(new THREE.SphereGeometry(0.022, 8, 6), black, 0.07, 0.13, 0.44);
  add(new THREE.SphereGeometry(0.022, 8, 6), black, -0.07, 0.13, 0.44);
  add(new THREE.BoxGeometry(0.2, 0.02, 0.26), white, 0, 0.02, -0.46);
  add(new THREE.BoxGeometry(0.12, 0.018, 0.12), grey, 0, 0.02, -0.62);
  add(new THREE.BoxGeometry(0.03, 0.02, 0.12), orange, 0.05, -0.12, -0.18);
  add(new THREE.BoxGeometry(0.03, 0.02, 0.12), orange, -0.05, -0.12, -0.18);

  function buildWing(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.09, 0.07, 0.04);
    const inner = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.028, 0.3), white);
    inner.position.set(side * 0.31, 0, 0);
    inner.castShadow = true;
    pivot.add(inner);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.034, 0.07), grey);
    edge.position.set(side * 0.31, 0, 0.12);
    pivot.add(edge);
    const outerPivot = new THREE.Group();
    outerPivot.position.set(side * 0.6, 0, 0);
    const outer = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.022, 0.24), grey);
    outer.position.set(side * 0.27, 0, -0.01);
    outer.castShadow = true;
    outerPivot.add(outer);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.02, 0.2), dark);
    tip.position.set(side * 0.5, 0, -0.02);
    outerPivot.add(tip);
    pivot.add(outerPivot);
    group.add(pivot);
    return { pivot, outerPivot };
  }
  const leftWing = buildWing(-1);
  const rightWing = buildWing(1);

  function updateProcedural(phase, amp) {
    const flap = Math.sin(phase);
    const flapOuter = Math.sin(phase - 0.7);
    leftWing.pivot.rotation.z = -(0.06 + amp * flap);
    rightWing.pivot.rotation.z = 0.06 + amp * flap;
    leftWing.outerPivot.rotation.z = -(0.1 + amp * 0.8 * flapOuter);
    rightWing.outerPivot.rotation.z = 0.1 + amp * 0.8 * flapOuter;
  }

  return { group, updateProcedural };
}

export function createGull() {
  const group = new THREE.Group();
  group.name = 'malaga_player_gull';
  group.visible = false;

  const fallback = createProceduralGull();
  group.add(fallback.group);

  let mixer = null;
  let flapAction = null;
  let glideAction = null;
  let flapWeight = 0; // 0 = gliding, 1 = flapping
  let modelLoaded = false;

  new GLTFLoader().load(GULL_MODEL_URL, (gltf) => {
    const model = gltf.scene;
    model.scale.setScalar(GULL_SCALE);
    model.traverse((n) => {
      if (n.isMesh || n.isSkinnedMesh) {
        n.castShadow = true;
        n.frustumCulled = false; // skinned mesh bbox is computed at bind pose
        if (n.material) { n.material.roughness = 0.85; n.material.metalness = 0.0; }
      }
    });
    // Model is authored head +Z (matches our +Z forward); centre it on the body
    const bb = new THREE.Box3().setFromObject(model);
    const c = bb.getCenter(new THREE.Vector3());
    model.position.sub(c);
    group.add(model);
    group.remove(fallback.group);
    modelLoaded = true;

    mixer = new THREE.AnimationMixer(model);
    const clips = gltf.animations;
    const pick = (name) => clips.find((a) => a.name.toLowerCase().includes(name));
    flapAction = pick('flap') ? mixer.clipAction(pick('flap')) : null;
    glideAction = pick('planer') ? mixer.clipAction(pick('planer')) : null;
    if (flapAction) { flapAction.play(); flapAction.setEffectiveWeight(0); }
    if (glideAction) { glideAction.play(); glideAction.setEffectiveWeight(1); }
  }, undefined, () => {
    // fetch failed: keep the procedural gull
  });

  /**
   * @param delta   frame dt (s)
   * @param phase   flap cycle phase (procedural fallback only)
   * @param flapping true when the gull should beat its wings
   */
  function update(delta, phase, flapping) {
    if (!modelLoaded) {
      fallback.updateProcedural(phase, flapping ? 0.62 : 0.2);
      return;
    }
    // crossfade flap <-> glide
    const target = flapping ? 1 : 0;
    flapWeight += (target - flapWeight) * Math.min(1, delta * 4);
    if (flapAction && glideAction) {
      flapAction.setEffectiveWeight(flapWeight);
      glideAction.setEffectiveWeight(1 - flapWeight);
      flapAction.timeScale = 1.15;
      glideAction.timeScale = 0.9;
    } else if (flapAction) {
      flapAction.setEffectiveWeight(Math.max(0.15, flapWeight));
    }
    mixer.update(delta);
  }

  return { group, update };
}
