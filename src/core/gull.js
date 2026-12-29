/**
 * Procedural seagull (gaviota) for the fly mode: white body, grey wings with
 * dark tips, orange beak, articulated two-segment wings that flap / glide.
 */

import * as THREE from 'three';

export function createGull() {
  const group = new THREE.Group();
  group.name = 'malaga_player_gull';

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

  // Body (streamlined ellipsoid) + breast
  add(new THREE.SphereGeometry(1, 14, 10), white, 0, 0, 0, 0.16, 0.15, 0.42);
  add(new THREE.SphereGeometry(1, 12, 8), white, 0, -0.03, 0.14, 0.14, 0.13, 0.24);
  // Neck + head
  add(new THREE.SphereGeometry(1, 12, 8), white, 0, 0.06, 0.3, 0.1, 0.1, 0.14);
  add(new THREE.SphereGeometry(1, 12, 10), white, 0, 0.1, 0.4, 0.105, 0.1, 0.12);
  // Beak (orange with a small red spot suggested by tip)
  const beak = new THREE.ConeGeometry(0.04, 0.17, 6);
  beak.rotateX(Math.PI / 2);
  add(beak, orange, 0, 0.085, 0.53);
  // Eyes
  add(new THREE.SphereGeometry(0.022, 8, 6), black, 0.07, 0.13, 0.44);
  add(new THREE.SphereGeometry(0.022, 8, 6), black, -0.07, 0.13, 0.44);
  // Tail (white wedge)
  add(new THREE.BoxGeometry(0.2, 0.02, 0.26), white, 0, 0.02, -0.46);
  add(new THREE.BoxGeometry(0.12, 0.018, 0.12), grey, 0, 0.02, -0.62);
  // Tucked feet
  add(new THREE.BoxGeometry(0.03, 0.02, 0.12), orange, 0.05, -0.12, -0.18);
  add(new THREE.BoxGeometry(0.03, 0.02, 0.12), orange, -0.05, -0.12, -0.18);

  // Wings: two-segment articulated wings, pivoted at the shoulders
  function buildWing(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.09, 0.07, 0.04);
    // inner segment
    const inner = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.028, 0.3), white);
    inner.position.set(side * 0.31, 0, 0);
    inner.castShadow = true;
    pivot.add(inner);
    // leading edge grey strip
    const edge = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.034, 0.07), grey);
    edge.position.set(side * 0.31, 0, 0.12);
    pivot.add(edge);
    // outer segment pivots at the "wrist"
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
    return { pivot, outerPivot, side };
  }
  const leftWing = buildWing(-1);
  const rightWing = buildWing(1);

  group.visible = false;

  /**
   * Animate wings + slight body bob.
   * phase: flap cycle (radians), amp: flap amplitude (0 = rigid glide), bank: roll (rad).
   */
  function update(phase, amp, bank, pitch) {
    const flap = Math.sin(phase);
    const flapOuter = Math.sin(phase - 0.7);
    // left wing: positive rotation.z raises it; right wing: negative raises it
    leftWing.pivot.rotation.z = -(0.06 + amp * flap);
    rightWing.pivot.rotation.z = 0.06 + amp * flap;
    leftWing.outerPivot.rotation.z = -(0.1 + amp * 0.8 * flapOuter);
    rightWing.outerPivot.rotation.z = 0.1 + amp * 0.8 * flapOuter;
    // subtle body bob with the flap
    group.children[0].position.y = 0.01 * flap * (amp / 0.5);
  }

  return { group, update, leftWing, rightWing };
}
