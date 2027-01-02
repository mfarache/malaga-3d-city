/**
 * Moto (sport bike) ride mode rig — "Yamaha sport motorcycle in matte black"
 * GLB, MakeIt3D community model (see public/models/README.md) plus a
 * composited rider: the vinish.dev man-athletic body frozen from the
 * "Sitting Idle" clip and re-posed into a tuck by aiming joints at
 * bike-space targets (feet→pegs, hands→grips, spine lean, helmet shell
 * on the head bone). Rig structure mirrors gull/dog:
 *
 *   group (pos + yaw) → lean (pitch + roll) → model + rider
 *
 * The GLB is origin-centered (~1.9 m long) and faces +Z. A soft contact
 * blob grounds it and two additive glow sprites (headlight beam + tail
 * dot) sell the night ride — their opacity follows the scene's night
 * factor via setGlow().
 */
import * as THREE from 'three';
import { clone as cloneRig } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { makeGltfLoader } from './gltf.js';

const MOTO_MODEL_URL = 'models/vehicles/sportbike.glb';
const MODEL_YAW = 0;          // adjust if the model doesn't face +Z
const MODEL_SCALE = 1.08;     // raw 1.9 m length → ~2.05 m sport bike

// Rider: vinish.dev "Base Bodies" man + a frozen "Sitting Idle" frame,
// re-posed into a sportbike tuck by aiming joints at bike-space targets.
const RIDER_BODY_URL = 'models/humans/man-athletic.glb';
const RIDER_CLIPS_URL = 'models/humans/clips-sitting.glb';
// NB: rig faces +Z, so its LEFT side is at +X
const SEAT    = new THREE.Vector3(0, 0.80, -0.12);  // where the hips land
const GRIP_L  = new THREE.Vector3(0.27, 0.88, 0.38);
const GRIP_R  = new THREE.Vector3(-0.27, 0.88, 0.38);
const PEG_L   = new THREE.Vector3(0.23, 0.33, -0.10);
const PEG_R   = new THREE.Vector3(-0.23, 0.33, -0.10);
const KNEE_L  = new THREE.Vector3(0.27, 0.58, 0.10);   // knees hug the tank
const KNEE_R  = new THREE.Vector3(-0.27, 0.58, 0.10);
const ELBOW_L = new THREE.Vector3(0.32, 0.92, 0.05);   // elbows drop, not flare
const ELBOW_R = new THREE.Vector3(-0.32, 0.92, 0.05);
const TORSO_LEAN = 0.85;      // rad, forward tuck across the spine chain

// world-space rotate: pivot `bone` so the link toward `endPos` points at `targetPos`
function rotWorldToward(bone, endPos, targetPos) {
  bone.parent.updateWorldMatrix(true, false);
  const bp = bone.getWorldPosition(new THREE.Vector3());
  const q = new THREE.Quaternion().setFromUnitVectors(
    endPos.clone().sub(bp).normalize(),
    targetPos.clone().sub(bp).normalize()
  );
  const pw = bone.parent.getWorldQuaternion(new THREE.Quaternion());
  bone.quaternion.premultiply(pw.clone().invert().multiply(q).multiply(pw));
  bone.updateWorldMatrix(false, true);
}

// CCD over joints ordered distal→proximal until `tip` lands near `target`
function chainTo(joints, tip, target, iters = 12) {
  for (let i = 0; i < iters; i++) {
    for (const j of joints) rotWorldToward(j, tip.getWorldPosition(new THREE.Vector3()), target);
    if (tip.getWorldPosition(new THREE.Vector3()).distanceTo(target) < 0.005) break;
  }
}

// swing a mid-chain `joint` (elbow/knee) toward a pole point by rotating `bone`
// about the axis a→b (which keeps the IK tip pinned in place)
function rotateTowardPole(bone, a, b, joint, pole) {
  const axis = b.clone().sub(a).normalize();
  const p0 = joint.getWorldPosition(new THREE.Vector3());
  const d0 = p0.distanceTo(pole);
  const cur = p0.clone().sub(a).projectOnPlane(axis);
  const want = pole.clone().sub(a).projectOnPlane(axis);
  if (cur.lengthSq() < 1e-8 || want.lengthSq() < 1e-8) return;
  const angle = Math.atan2(cur.clone().cross(want).dot(axis), cur.dot(want));
  bone.parent.updateWorldMatrix(true, false);
  const pw = bone.parent.getWorldQuaternion(new THREE.Quaternion());
  const q = new THREE.Quaternion().setFromAxisAngle(axis, angle);
  bone.quaternion.premultiply(pw.clone().invert().multiply(q).multiply(pw));
  bone.updateWorldMatrix(false, true);
  // sign conventions vary per rig: if the joint moved away, undo and flip
  if (joint.getWorldPosition(new THREE.Vector3()).distanceTo(pole) > d0) {
    bone.quaternion.premultiply(pw.clone().invert().multiply(new THREE.Quaternion().setFromAxisAngle(axis, -2 * angle)).multiply(pw));
    bone.updateWorldMatrix(false, true);
  }
}

function poseRider(rig, clipGltf) {
  const mixer = new THREE.AnimationMixer(rig);
  const clip = clipGltf.animations.find((c) => c.name === 'Sitting Idle') || clipGltf.animations[0];
  if (clip) {
    const a = mixer.clipAction(clip);
    a.play();
    mixer.update(0.5);        // settle one frame into the seat, then freeze
  }
  rig.updateWorldMatrix(true, true);
  const bone = (n) => rig.getObjectByName(n);

  // 1) drop the pelvis onto the seat
  const hips = bone('Hips');
  rig.position.add(SEAT.clone().sub(hips.getWorldPosition(new THREE.Vector3())));
  rig.updateWorldMatrix(true, true);

  // 2) feet to the rearset pegs (UpLeg→Leg→Foot chain), knees hugging the tank
  for (const [side, peg, knee] of [['Left', PEG_L, KNEE_L], ['Right', PEG_R, KNEE_R]]) {
    chainTo([bone(side + 'Leg'), bone(side + 'UpLeg')], bone(side + 'Foot'), peg);
    rotateTowardPole(
      bone(side + 'UpLeg'),
      bone(side + 'UpLeg').getWorldPosition(new THREE.Vector3()),
      bone(side + 'Foot').getWorldPosition(new THREE.Vector3()),
      bone(side + 'Leg'), knee
    );
    // toe rests on the peg: aim the foot link forward-down
    const foot = bone(side + 'Foot'), toe = bone(side + 'ToeBase');
    const dir = toe.getWorldPosition(new THREE.Vector3())
      .sub(foot.getWorldPosition(new THREE.Vector3())).normalize();
    const want = dir.clone().setY(-0.55).setZ(0.8).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(dir, want);
    const pw = foot.parent.getWorldQuaternion(new THREE.Quaternion());
    foot.quaternion.premultiply(pw.clone().invert().multiply(q).multiply(pw));
  }

  // pitch a bone's world orientation about the character's lateral (X) axis
  const pitchWorld = (b, angle) => {
    b.parent.updateWorldMatrix(true, false);
    const pw = b.parent.getWorldQuaternion(new THREE.Quaternion());
    const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), angle);
    b.quaternion.premultiply(pw.clone().invert().multiply(q).multiply(pw));
    b.updateWorldMatrix(false, true);
  };

  // 3) torso tuck: pitch the whole spine forward about the character's X axis
  for (const n of ['Spine', 'Spine1', 'Spine2']) pitchWorld(bone(n), TORSO_LEAN / 3);
  rig.updateWorldMatrix(true, true);

  // 4) hands to the clip-on grips (clavicle adds the last few cm of reach),
  //    then drop the elbows toward a relaxed pole instead of flaring out
  for (const [side, grip, elbow] of [['Left', GRIP_L, ELBOW_L], ['Right', GRIP_R, ELBOW_R]]) {
    chainTo([bone(side + 'ForeArm'), bone(side + 'Arm'), bone(side + 'Shoulder')], bone(side + 'Hand'), grip);
    rotateTowardPole(
      bone(side + 'Arm'),
      bone(side + 'Arm').getWorldPosition(new THREE.Vector3()),
      bone(side + 'Hand').getWorldPosition(new THREE.Vector3()),
      bone(side + 'ForeArm'), elbow
    );
  }

  // 5) head level: undo most of the lean so the gaze runs forward
  pitchWorld(bone('Neck'), -TORSO_LEAN * 0.45);
  pitchWorld(bone('Head'), -TORSO_LEAN * 0.45);
  rig.updateWorldMatrix(true, true);

  // 6) helmet shell riding on the head bone
  const head = bone('Head');
  const hp = head.getWorldPosition(new THREE.Vector3());
  const helmet = new THREE.Mesh(
    new THREE.SphereGeometry(0.125, 20, 16).scale(0.92, 1.05, 1.18),
    new THREE.MeshStandardMaterial({ color: 0x141518, roughness: 0.35, metalness: 0.5 })
  );
  helmet.position.copy(rig.worldToLocal(hp.clone().add(new THREE.Vector3(0, 0.045, 0.015))));
  helmet.frustumCulled = false;
  rig.add(helmet);
  rig.updateWorldMatrix(true, true);
  head.attach(helmet);
  return { helmet };
}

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
    new THREE.PlaneGeometry(1.7, 2.9),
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

  const loader = makeGltfLoader();
  const bikeReady = loader.loadAsync(MOTO_MODEL_URL).then((gltf) => {
    const model = gltf.scene;
    model.scale.setScalar(MODEL_SCALE);
    // measured, not guessed: drop the model so its lowest point touches the ground
    const box = new THREE.Box3().setFromObject(model);
    model.position.y = -box.min.y;
    model.rotation.y = MODEL_YAW;
    model.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
    lean.add(model);
  }).catch((err) => console.warn('Moto model failed to load:', err));

  const riderReady = Promise.all([
    loader.loadAsync(RIDER_BODY_URL),
    loader.loadAsync(RIDER_CLIPS_URL)
  ]).then(([body, clipGltf]) => {
    const rig = cloneRig(body.scene);
    // full leather gear: darken every material to a matte black kit
    rig.traverse((o) => {
      if (o.isMesh || o.isSkinnedMesh) {
        o.material = new THREE.MeshStandardMaterial({ color: 0x17181b, roughness: 0.7, metalness: 0.15 });
        o.castShadow = true;
        o.frustumCulled = false;
      }
    });
    poseRider(rig, clipGltf);
    lean.add(rig);
    group.userData.rider = rig;
  }).catch((err) => console.warn('Moto rider failed to load:', err));

  const ready = Promise.all([bikeReady, riderReady]);

  function setGlow(k) { // k = scene night factor (0 day → ~1 night)
    headGlow.material.opacity = Math.min(0.85, k * 1.6);
    tailGlow.material.opacity = Math.min(0.9, k * 1.8);
  }

  return { group, lean, ready, setGlow };
}
