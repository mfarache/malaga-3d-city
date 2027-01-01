/**
 * Moto (scooter) ride mode rig — "Delivery Rider on Scooter" GLB by Mint
 * (CC0 1.0 — see public/models/README.md): rider already seated, so the
 * whole unit leans as one. Rig structure mirrors gull/dog:
 *
 *   group (pos + yaw) → lean (pitch + roll) → model
 *
 * The GLB's origin sits mid-height (~0.915 m off the ground plane) and the
 * model faces +Z. A soft contact blob grounds it and two additive glow
 * sprites (headlight beam + tail dot) sell the night ride — their opacity
 * follows the scene's night factor via setGlow().
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const MOTO_MODEL_URL = 'models/vehicles/scooter-rider.glb';
const MODEL_YAW = 0;          // adjust if the model doesn't face +Z

function glowTexture(inner = 'rgba(255,255,255,0.95)', outer = 'rgba(255,255,255,0)') {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 64;
  const c = cv.getContext('2d');
  const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, inner);
  g.addColorStop(0.4, inner.replace('0.95', '0.4'));
  g.addColorStop(1, outer);
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function buildMoto(scene) {
  const group = new THREE.Group();  // world pos + yaw
  const lean = new THREE.Group();   // pitch + roll around the local axes
  group.add(lean);
  group.name = 'malaga_moto';
  group.visible = false;
  scene.add(group);

  // soft blob shadow under the wheels
  const blob = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 2.6),
    new THREE.MeshBasicMaterial({
      map: glowTexture('rgba(8,12,16,0.5)', 'rgba(8,12,16,0)'),
      transparent: true, depthWrite: false
    })
  );
  blob.rotation.x = -Math.PI / 2;
  blob.position.y = 0.04;
  blob.renderOrder = 2;
  lean.add(blob);

  // headlight pool + tail dot (night only, driven by setGlow)
  const headGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture('rgba(255,244,214,0.9)', 'rgba(255,244,214,0)'),
    transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending
  }));
  headGlow.scale.set(1.7, 1.7, 1);
  headGlow.position.set(0, 0.55, 1.35); // beam pool ahead of the front wheel
  const tailGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture('rgba(255,60,48,0.9)', 'rgba(255,60,48,0)'),
    transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending
  }));
  tailGlow.scale.set(0.4, 0.4, 1);
  tailGlow.position.set(0, 0.62, -0.95);
  group.add(headGlow, tailGlow); // outside lean so the pool stays put

  const ready = new GLTFLoader().loadAsync(MOTO_MODEL_URL).then((gltf) => {
    const model = gltf.scene;
    // measured, not guessed: drop the model so its lowest point touches the ground
    const box = new THREE.Box3().setFromObject(model);
    model.position.y = -box.min.y;
    model.rotation.y = MODEL_YAW;
    model.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
    lean.add(model);
  }).catch((err) => console.warn('Moto model failed to load:', err));

  function setGlow(k) { // k = scene night factor (0 day → ~1 night)
    headGlow.material.opacity = Math.min(0.85, k * 1.6);
    tailGlow.material.opacity = Math.min(0.9, k * 1.8);
  }

  return { group, lean, ready, setGlow };
}
