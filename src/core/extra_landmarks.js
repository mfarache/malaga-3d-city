/**
 * Additional Málaga landmarks — procedural models built from reference photos:
 *  - Plaza de Toros de La Malagueta (16-sided brick bullring, tiled roof ring, tiered seating)
 *  - Mercado de Atarazanas (iron & glass market hall + Nasrid horseshoe portal)
 *  - Ayuntamiento de Málaga (neoclassical city hall with clock tower)
 *  - Palacio de la Aduana / Museo de Málaga (large neoclassical palace, slate roof)
 *  - Santuario de la Victoria (long church, bell tower, 4-arch portico, tiled dome)
 *  - Iglesia de Santiago (ochre church, Mudéjar brick tower, brick horseshoe portal)
 *  - Teatro Cervantes (cream neoclassical theatre facade with curved pediment)
 *  - Iglesia de la Concepción (cream church, brick-and-stone tower, baroque portal)
 *  - Palacio Episcopal (rose & yellow baroque palace, stone portal, balustrade)
 *  - Centre Pompidou Málaga (the colourful glass cube)
 *  - Estadio La Rosaleda (football stadium)
 *
 * Shared triplanar ashlar / brick / tile / plaster textures keep the merged
 * boxes from looking flat or stretched.
 */

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { projectToLocal, getTerrainElevation } from '../geo/projection.js';

// ---------------------------------------------------------------------------
// Shared textures & triplanar materials
// ---------------------------------------------------------------------------

function makeTex(draw, size = 256) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

const texStone = makeTex((ctx, size) => {
  let s = 4242;
  const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  ctx.fillStyle = '#e9e1d0';
  ctx.fillRect(0, 0, size, size);
  for (let row = 0; row < 8; row++) {
    const y = row * 32, off = (row % 2) * 32;
    for (let x = -64; x < size; x += 64) {
      const v = 226 + Math.floor(r() * 24);
      ctx.fillStyle = `rgb(${v},${v - 7},${v - 22})`;
      ctx.fillRect(x + off + 1, y + 1, 62, 30);
      ctx.fillStyle = 'rgba(150,140,120,0.75)';
      ctx.fillRect(x + off, y, 64, 2);
      ctx.fillRect(x + off, y, 2, 32);
    }
  }
  for (let i = 0; i < 36; i++) {
    const x = r() * size, y = r() * size, rad = 10 + r() * 30;
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, r() < 0.5 ? 'rgba(120,105,85,0.15)' : 'rgba(255,250,235,0.13)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
});

const texBrick = makeTex((ctx, size) => {
  let s = 777;
  const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  ctx.fillStyle = '#e4c9b8';
  ctx.fillRect(0, 0, size, size);
  const bh = 10, bw = 24;
  for (let row = 0; row < size / bh; row++) {
    const y = row * bh, off = (row % 2) * (bw / 2);
    for (let x = -bw; x < size; x += bw) {
      const v = 205 + Math.floor(r() * 40);
      ctx.fillStyle = `rgb(${v},${Math.floor(v * 0.82)},${Math.floor(v * 0.72)})`;
      ctx.fillRect(x + off + 1, y + 1, bw - 2, bh - 2);
    }
  }
});

const texTile = makeTex((ctx, size) => {
  let s = 99;
  const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  ctx.fillStyle = '#f2e2d2';
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y += 10) {
    ctx.fillStyle = 'rgba(160,110,85,0.55)';
    ctx.fillRect(0, y, size, 2);
    for (let x = 0; x < size; x += 10) {
      const v = 215 + Math.floor(r() * 35);
      ctx.fillStyle = `rgba(${v},${v - 35},${v - 60},0.55)`;
      ctx.fillRect(x, y + 2, 8, 8);
    }
  }
});

const texPlaster = makeTex((ctx, size) => {
  let s = 1234;
  const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  ctx.fillStyle = '#efe9dd';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 900; i++) {
    const v = 205 + Math.floor(r() * 45);
    ctx.fillStyle = `rgba(${v},${v - 6},${v - 16},${0.25 + r() * 0.3})`;
    ctx.fillRect(r() * size, r() * size, 2 + r() * 5, 2 + r() * 5);
  }
});

function patchTriplanar(mat, tex, scale, key) {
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
}

function createMaterials(glassMats) {
  const M = {};
  const std = (color, rough = 0.88, metal = 0, opts = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...opts });

  M.stoneL = std(0xcdb996); patchTriplanar(M.stoneL, texStone, 0.1, 'xl-stone-l');
  M.stoneM = std(0xb7a37e); patchTriplanar(M.stoneM, texStone, 0.1, 'xl-stone-m');
  M.stoneD = std(0x8c7a5c); patchTriplanar(M.stoneD, texStone, 0.1, 'xl-stone-d');
  M.cream = std(0xe9e0cc); patchTriplanar(M.cream, texPlaster, 0.08, 'xl-cream');
  M.ochre = std(0xdcb46c); patchTriplanar(M.ochre, texPlaster, 0.08, 'xl-ochre');
  M.rose = std(0xd9a6a4); patchTriplanar(M.rose, texPlaster, 0.08, 'xl-rose');
  M.yellow = std(0xe6c96a); patchTriplanar(M.yellow, texPlaster, 0.08, 'xl-yellow');
  M.brick = std(0xa65a44, 0.9); patchTriplanar(M.brick, texBrick, 0.16, 'xl-brick');
  M.brickDark = std(0x6e3b2c, 0.9); patchTriplanar(M.brickDark, texBrick, 0.16, 'xl-brick-dark');
  M.tile = std(0xa85a3a, 0.82); patchTriplanar(M.tile, texTile, 0.22, 'xl-tile');
  M.tileBand = std(0x3f6fa8, 0.45);
  M.slate = std(0x6a6f78, 0.72);
  M.iron = std(0x2c3136, 0.5, 0.5);
  M.ironGlass = std(0x9fb6c4, 0.15, 0.35, { transparent: true, opacity: 0.8 });
  M.white = std(0xf1ede2, 0.85);
  M.sand = std(0xd9c274, 0.95);
  M.red = std(0xb33a2c, 0.7);
  M.blue = std(0x2f6fb3, 0.7);
  M.greenPitch = std(0x3e7d3a, 0.95);
  M.darkWood = std(0x5a3b22, 0.8);
  M.gold = std(0xd4af37, 0.25, 0.8);
  M.opening = std(0x1d1b18, 0.95);
  M.pinkBlossom = std(0xd9778f, 0.85);
  M.cypress = std(0x1d3a24, 0.9);
  M.bronze = std(0x8a6a3c, 0.4, 0.6);
  M.greenDome = std(0x3f7a52, 0.6);
  M.glass = std(0x1b2a33, 0.22, 0.55, { envMapIntensity: 1.1, emissive: 0xffb45a, emissiveIntensity: 0 });
  glassMats.push(M.glass);

  // Pompidou cube coloured panels
  const pompidou = [
    ['pRed', 0xc0392b], ['pBlue', 0x2f6fb3], ['pGreen', 0x27ae60],
    ['pYellow', 0xe6c229], ['pOrange', 0xe67e22], ['pTeal', 0x2aa8a0], ['pWhite', 0xdfeef2]
  ];
  for (const [k, c] of pompidou) {
    M[k] = new THREE.MeshStandardMaterial({
      color: c, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.86,
      emissive: c, emissiveIntensity: 0, envMapIntensity: 1.2
    });
    glassMats.push(M[k]);
  }
  return M;
}

// ---------------------------------------------------------------------------
// Geometry kit
// ---------------------------------------------------------------------------

function makeBuilder(cx, cz, rotY = 0) {
  // Scene z = -north (right-handed). Authored landmark parts mirror back to
  // real-world chirality via the outer z-mirror (inner group keeps the yaw).
  const inner = new THREE.Group();
  inner.rotation.y = rotY;
  const group = new THREE.Group();
  group.position.set(cx, getTerrainElevation(cx, cz), cz);
  group.scale.z = -1;
  group.add(inner);
  const parts = new Map();
  const add = (key, geo) => {
    let arr = parts.get(key);
    if (!arr) { arr = []; parts.set(key, arr); }
    arr.push(geo);
  };
  const box = (key, w, h, d, x, y, z, ry = 0, rx = 0, rz = 0) => {
    const g = new THREE.BoxGeometry(w, h, d);
    if (rx) g.rotateX(rx);
    if (rz) g.rotateZ(rz);
    if (ry) g.rotateY(ry);
    g.translate(x, y, z);
    add(key, g);
  };
  const cyl = (key, rTop, rBot, h, seg, x, y, z, rx = 0, rz = 0, open = false, ry = 0) => {
    const g = new THREE.CylinderGeometry(rTop, rBot, h, seg, 1, open);
    if (rx) g.rotateX(rx);
    if (rz) g.rotateZ(rz);
    if (ry) g.rotateY(ry);
    g.translate(x, y, z);
    add(key, g);
  };
  const cone = (key, r, h, seg, x, y, z, ry = 0) => {
    const g = new THREE.ConeGeometry(r, h, seg);
    if (ry) g.rotateY(ry);
    g.translate(x, y, z);
    add(key, g);
  };
  const pyr = (key, r, h, x, y, z) => cone(key, r, h, 4, x, y, z, Math.PI / 4);
  const sphere = (key, r, x, y, z, half = false) => {
    const g = half ? new THREE.SphereGeometry(r, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2) : new THREE.SphereGeometry(r, 12, 8);
    g.translate(x, y, z);
    add(key, g);
  };
  const ring = (key, rIn, rOut, seg, x, y, z) => {
    const g = new THREE.RingGeometry(rIn, rOut, seg);
    g.rotateX(-Math.PI / 2);
    g.translate(x, y, z);
    add(key, g);
  };
  const disc = (key, r, seg, x, y, z) => {
    const g = new THREE.CircleGeometry(r, seg);
    g.rotateX(-Math.PI / 2);
    g.translate(x, y, z);
    add(key, g);
  };
  // Flat disc facing ±z / ±x (for arches & round windows)
  const discFace = (key, r, depth, x, y, z, ry = 0) => {
    const g = new THREE.CylinderGeometry(r, r, depth, 14);
    g.rotateX(Math.PI / 2);
    if (ry) g.rotateY(ry);
    g.translate(x, y, z);
    add(key, g);
  };
  const finish = (M) => {
    for (const [key, geos] of parts) {
      const mat = M[key];
      if (!mat) continue;
      const merged = mergeGeometries(geos, false);
      if (!merged) continue;
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      inner.add(mesh);
    }
    return group;
  };
  // Triangular gable/pediment prism (base at y, apex at y + h, depth d along z)
  const pediment = (key, w, h, d, x, y, z, ry = 0) => {
    const hw = w / 2, hd = d / 2;
    const pos = [
      -hw, 0, -hd, hw, 0, -hd, 0, h, -hd,
      hw, 0, hd, -hw, 0, hd, 0, h, hd,
      -hw, 0, -hd, 0, h, -hd, 0, h, hd, -hw, 0, -hd, 0, h, hd, -hw, 0, hd,
      hw, 0, hd, 0, h, hd, 0, h, -hd, hw, 0, hd, 0, h, -hd, hw, 0, -hd,
      -hw, 0, hd, hw, 0, hd, hw, 0, -hd, -hw, 0, hd, hw, 0, -hd, -hw, 0, -hd
    ];
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
    g.setIndex(Array.from({ length: pos.length / 3 }, (_, i) => i));
    g.computeVertexNormals();
    if (ry) g.rotateY(ry);
    g.translate(x, y, z);
    add(key, g);
  };
  // Semicircular disc facing ±z (flat side at y, curve up to y + r)
  const halfDisc = (key, r, depth, x, y, z, ry = 0) => {
    const g = new THREE.CylinderGeometry(r, r, depth, 20, 1, false, Math.PI / 2, Math.PI);
    g.rotateX(Math.PI / 2);
    if (ry) g.rotateY(ry);
    g.translate(x, y, z);
    add(key, g);
  };
  return { group, add, box, cyl, cone, pyr, sphere, ring, disc, discFace, pediment, halfDisc, finish };
}

// Facade window row helper: dark glass + frame on a wall plane facing -z / +z / ±x
function windowRow(b, { axis, side, pos, y, from, to, step, w = 2.0, h = 3.4, frameKey = 'stoneD', glassKey = 'glass', frameDepth = 0.35 }) {
  for (let p = from; p <= to + 0.01; p += step) {
    if (axis === 'z') {
      // wall along x at z = pos (side = -1 facade faces -z, +1 faces +z)
      const z = pos + side * 0.1;
      b.box(frameKey, w + 0.7, h + 0.7, frameDepth, p, y, z);
      b.box(glassKey, w, h, frameDepth * 0.6, p, y, z + side * 0.15);
    } else {
      const x = pos + side * 0.1;
      b.box(frameKey, frameDepth, h + 0.7, w + 0.7, x, y, p);
      b.box(glassKey, frameDepth * 0.6, h, w, x + side * 0.15, y, p);
    }
  }
}

// ---------------------------------------------------------------------------
// 1. Plaza de Toros de La Malagueta
// ---------------------------------------------------------------------------
function plazaToros(lm, M, landmarksGroup, glassMats) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.35);
  const R = 32.5, H = 13.5;      // ~66 m hexadecagon, drum ~13.5 m tall
  const N = 16, faceW = 2 * R * Math.sin(Math.PI / N);
  // stone plinth + brick drum + white cornice band + dentil course
  // (all open-ended: capped cylinders would lid the arena with a solid disc)
  b.cyl('stoneD', R + 0.6, R + 1.6, 1.4, N, 0, 0.7, 0, 0, 0, true);
  b.cyl('brick', R, R + 0.9, H, N, 0, H / 2, 0, 0, 0, true);
  b.cyl('white', R + 1.1, R + 1.1, 0.7, N, 0, H - 1.1, 0, 0, 0, true);   // impost band over upper arcade
  b.cyl('white', R + 1.3, R + 1.3, 0.9, N, 0, H + 0.45, 0, 0, 0, true);  // main cornice
  b.ring('stoneD', R - 0.2, R + 1.35, N, 0, H + 0.92, 0);                // cap the cornice ring top
  for (let i = 0; i < 48; i++) {                              // dentil row under the cornice
    const a = (i / 48) * Math.PI * 2;
    b.box('white', 0.8, 0.55, 0.5, Math.cos(a) * (R + 0.95), H - 0.35, Math.sin(a) * (R + 0.95), -a);
  }
  // tiled annular roof over the gallery + inner dark gallery wall
  b.cyl('tile', R - 4.6, R + 2.4, 3.4, N, 0, H + 2.6, 0, 0, 0, true);
  b.cyl('brickDark', R - 5.0, R - 5.0, 3.6, N, 0, H + 1.0, 0, 0, 0, true);
  // two-register exterior arcade: big ground arches + upper gallery of small arches
  for (let i = 0; i < N; i++) {
    const ac = (i / N) * Math.PI * 2 + Math.PI / N;           // face centre angle
    const nx = Math.cos(ac), nz = Math.sin(ac);
    const yaw = -ac + Math.PI / 2;
    const place = (key, w, h, d, off, y) => {
      const px = Math.cos(ac) * (R + 0.55) + Math.sin(ac) * off;
      const pz = Math.sin(ac) * (R + 0.55) - Math.cos(ac) * off;
      b.box(key, w, h, d, px, y, pz, yaw);
      return [px, pz];
    };
    // ---- ground register: 3 arches — centre entrance + 2 side arches ----
    for (const off of [-faceW * 0.31, 0, faceW * 0.31]) {
      const w = off === 0 ? 4.0 : 2.9, h = 5.6;
      const [px, pz] = place('opening', w, h, 0.8, off, 3.8);
      b.discFace('opening', w / 2, 0.8, px, 6.6, pz, yaw);
      // white arch trim + jambs
      place('white', w + 0.9, 0.7, 0.7, off, 7.15);
      place('white', 0.6, h + 0.6, 0.65, off - w / 2 - 0.35, 4.0);
      place('white', 0.6, h + 0.6, 0.65, off + w / 2 + 0.35, 4.0);
      b.discFace('white', w / 2 + 0.45, 0.55, px, 6.6, pz, yaw);
    }
    // ---- upper register: gallery arcade of 5 small arches ----
    for (let k = -2; k <= 2; k++) {
      const off = k * (faceW / 5.6), w = 1.7, h = 3.1;
      const [px, pz] = place('opening', w, h, 0.7, off, 9.3);
      b.discFace('opening', w / 2, 0.7, px, 10.85, pz, yaw);
      place('white', w + 0.6, 0.5, 0.6, off, 11.35);
      b.discFace('white', w / 2 + 0.3, 0.45, px, 10.85, pz, yaw);
      if (k < 2) place('white', 0.45, h + 1.1, 0.55, off + faceW / 11.2, 9.9);  // small columns between arches
    }
    // ---- corner pilaster strip between faces ----
    const av = (i / N) * Math.PI * 2;
    b.box('brickDark', 1.3, H - 1.4, 1.0, Math.cos(av) * (R + 0.75), H / 2 - 0.1, Math.sin(av) * (R + 0.75), -av);
    b.box('white', 1.7, 0.8, 1.2, Math.cos(av) * (R + 0.85), H - 1.6, Math.sin(av) * (R + 0.85), -av);
  }
  // Puerta Grande — grander main gate on the SW face (toward Paseo de Reding)
  {
    const a = Math.PI * 0.82, nx = Math.cos(a), nz = Math.sin(a), yaw = -a + Math.PI / 2;
    b.box('white', 8.6, 8.8, 1.6, nx * (R + 1.3), 4.4, nz * (R + 1.3), yaw);
    b.box('opening', 5.2, 6.6, 1.0, nx * (R + 1.45), 3.3, nz * (R + 1.45), yaw);
    b.discFace('opening', 2.6, 1.0, nx * (R + 1.45), 6.6, nz * (R + 1.45), yaw);
    b.discFace('stoneD', 3.1, 0.7, nx * (R + 1.75), 6.6, nz * (R + 1.75), yaw);
    b.pediment('white', 9.6, 2.6, 1.4, nx * (R + 1.3), 8.8, nz * (R + 1.3), yaw);
    b.cyl('white', 0.4, 0.45, 3.6, 8, nx * (R + 2.0), 5.6, nz * (R + 2.0) - 0.1, 0, 0, false, yaw);
  }
  // interior: callejón ring + 8 descending stone tiers to the arena
  let r = R - 5.8, y = H - 0.9;
  for (let k = 0; k < 8; k++) {
    b.cyl('stoneM', r, r, 1.4, N, 0, y - 0.7, 0, 0, 0, true);
    b.ring('cream', r - 1.42, r, N, 0, y + 0.02, 0);
    r -= 1.42; y -= 1.4;
  }
  // back wall of the callejón behind the last row
  b.cyl('stoneD', r + 0.6, r + 0.6, 2.0, N, 0, y + 1.0, 0, 0, 0, true);
  // albero sand arena + red barrera with white top rail
  b.disc('sand', r - 0.9, 32, 0, 0.32, 0);
  b.cyl('red', r, r, 1.5, 48, 0, 1.1, 0, 0, 0, true);
  b.cyl('white', r, r, 0.18, 48, 0, 1.9, 0, 0, 0, true);
  landmarksGroup.add(b.finish(M));
}

// ---------------------------------------------------------------------------
// 2. Mercado de Atarazanas
// ---------------------------------------------------------------------------
function atarazanas(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.78);
  const W = 30, L = 64, H = 8.5;
  // walls
  b.box('cream', 1.4, H, L, -W / 2 + 0.7, H / 2, 0);
  b.box('cream', 1.4, H, L, W / 2 - 0.7, H / 2, 0);
  b.box('cream', W, H, 1.4, 0, H / 2, L / 2 - 0.7);
  b.box('cream', W, H + 1.2, 1.6, 0, (H + 1.2) / 2, -L / 2 + 0.8);
  // arched windows along the long sides
  for (const sx of [-1, 1]) {
    for (let k = 0; k < 9; k++) {
      const z = -L / 2 + 5 + k * 6.6;
      b.box('stoneD', 0.7, 6.4, 3.6, sx * (W / 2 + 0.05), 4.4, z);
      b.box('glass', 0.4, 4.8, 2.4, sx * (W / 2 + 0.25), 4.2, z);
      b.discFace('stoneD', 1.8, 0.7, sx * (W / 2 + 0.05), 7.8, z, Math.PI / 2);
    }
  }
  // front facade flanking windows
  for (const sx of [-1, 1]) {
    b.box('stoneD', 3.2, 5.8, 0.7, sx * 10.6, 4.6, -L / 2 - 0.1);
    b.box('glass', 2.2, 4.4, 0.45, sx * 10.6, 4.4, -L / 2 - 0.3);
    b.discFace('stoneD', 1.6, 0.7, sx * 10.6, 7.5, -L / 2 - 0.1, 0);
  }
  // Nasrid horseshoe portal (~9.5 m — the preserved 14th-c. shipyard gate)
  b.box('stoneL', 11.6, 10.2, 2.4, 0, 5.1, -L / 2 - 0.6);
  b.box('stoneD', 12.6, 1.1, 2.9, 0, 10.7, -L / 2 - 0.6);
  b.box('opening', 6.2, 7.4, 0.8, 0, 3.7, -L / 2 - 1.85);
  b.discFace('opening', 3.1, 0.8, 0, 7.4, -L / 2 - 1.85, 0);
  // blue tile band around the arch + engaged columns
  b.discFace('tileBand', 3.85, 0.5, 0, 7.4, -L / 2 - 2.0, 0);
  b.box('tileBand', 0.8, 7.4, 0.5, -3.7, 3.7, -L / 2 - 2.0);
  b.box('tileBand', 0.8, 7.4, 0.5, 3.7, 3.7, -L / 2 - 2.0);
  b.discFace('stoneD', 3.2, 0.55, 0, 7.4, -L / 2 - 2.05, 0);
  for (const sx of [-1, 1]) {
    b.cyl('white', 0.45, 0.5, 7.0, 10, sx * 4.8, 3.5, -L / 2 - 2.1);
    b.box('stoneD', 1.3, 0.6, 1.3, sx * 4.8, 7.2, -L / 2 - 2.1);
  }
  for (let k = -2; k <= 2; k++) b.box('stoneD', 1.2, 1.5, 1.5, k * 2.7, 12.0, -L / 2 - 0.6);
  // The famous great arched stained-glass window dominating the front gable
  {
    const wz = -L / 2 - 0.35, wy = 12.6, wr = 4.6;
    b.discFace('opening', wr + 0.3, 0.6, 0, wy, wz, 0);           // dark reveal
    b.discFace('ironGlass', wr, 0.45, 0, wy, wz - 0.2, 0);        // glazing
    const trim = new THREE.TorusGeometry(wr + 0.35, 0.55, 8, 30);
    trim.translate(0, wy, wz - 0.25);
    b.add('stoneL', trim);                                       // stone arch ring
    const innerTrim = new THREE.TorusGeometry(wr - 0.9, 0.3, 6, 26);
    innerTrim.translate(0, wy, wz - 0.45);
    b.add('stoneD', innerTrim);
    // radial mullions + two transom bars (the window's iron tracery)
    for (let k = 0; k < 9; k++) {
      const a = (k / 9) * Math.PI + 0.06;
      const mx = Math.cos(a) * wr * 0.5, my = wy + Math.sin(a) * wr * 0.5;
      b.box('iron', 0.22, wr - 0.4, 0.2, mx, my, wz - 0.5, 0, 0, a - Math.PI / 2);
    }
    b.box('iron', wr * 1.8, 0.25, 0.2, 0, wy + 0.6, wz - 0.5);
    b.box('iron', wr * 1.5, 0.25, 0.2, 0, wy + 3.2, wz - 0.5);
    b.box('stoneD', 1.0, 1.6, 0.7, 0, wy + wr + 0.4, wz - 0.3);   // keystone
  }
  // little corner turrets flanking the main facade
  for (const sx of [-1, 1]) {
    b.cyl('cream', 1.5, 1.7, H + 5.5, 8, sx * (W / 2 + 0.6), (H + 5.5) / 2, -L / 2 + 0.4);
    b.cyl('stoneD', 1.8, 1.8, 0.7, 8, sx * (W / 2 + 0.6), H + 5.6, -L / 2 + 0.4);
    b.cone('tile', 1.9, 2.6, 8, sx * (W / 2 + 0.6), H + 7.2, -L / 2 + 0.4);
    b.box('gold', 0.2, 1.8, 0.2, sx * (W / 2 + 0.6), H + 9.2, -L / 2 + 0.4);
  }
  // iron & glass gabled roof
  const ang = Math.atan2(7.5, W / 2);
  const slopeLen = Math.hypot(W / 2, 7.5) + 0.6;
  for (const sx of [-1, 1]) {
    b.box('ironGlass', slopeLen, 0.35, L - 1.5, sx * (W / 4 - 0.1), H + 3.9, 0, 0, 0, sx * -ang);
    for (let k = 0; k < 9; k++) {
      const z = -L / 2 + 4 + k * (L - 8) / 8;
      b.box('iron', slopeLen + 0.4, 0.32, 0.45, sx * (W / 4 - 0.1), H + 3.95, z, 0, 0, sx * -ang);
    }
  }
  // ridge lantern + iron ribs
  b.box('ironGlass', 5.0, 2.2, L - 3, 0, H + 8.3, 0);
  b.box('iron', 0.4, 0.4, L - 1, 0, H + 9.5, 0);
  for (let k = 0; k < 9; k++) {
    const z = -L / 2 + 4 + k * (L - 8) / 8;
    b.box('iron', 0.4, 2.3, 0.45, 0, H + 8.3, z);
  }
  // stepped cream gable ends
  for (const sz of [-1, 1]) {
    const z = sz * (L / 2 - 0.6);
    b.box('cream', W, 2.4, 1.0, 0, H + 1.2, z);
    b.box('cream', W * 0.68, 2.4, 1.0, 0, H + 3.6, z);
    b.box('cream', W * 0.34, 2.4, 1.0, 0, H + 6.0, z);
    b.discFace('glass', 2.0, 0.5, 0, H + 3.6, z - sz * 0.55, 0);
  }
  landmarksGroup.add(b.finish(M));
}

// ---------------------------------------------------------------------------
// 3. Ayuntamiento de Málaga (City Hall)
// ---------------------------------------------------------------------------
function ayuntamiento(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.15);
  const W = 46, D = 22, H = 18;
  // main block + rusticated base + cornice + balustrade
  b.box('cream', W, H, D, 0, H / 2, 0);
  b.box('stoneM', W + 0.8, 3.4, D + 0.8, 0, 1.7, 0);
  b.box('white', W + 1.4, 1.2, D + 1.4, 0, H + 0.6, 0);
  b.box('stoneD', W + 0.6, 0.6, D + 0.6, 0, 6.4, 0);
  for (let x = -W / 2 + 2; x <= W / 2 - 2; x += 2.6) {
    b.box('white', 0.55, 1.2, 0.55, x, H + 1.7, -D / 2 - 0.3);
    b.box('white', 0.55, 1.2, 0.55, x, H + 1.7, D / 2 + 0.3);
  }
  b.box('white', W + 0.8, 0.45, 0.7, 0, H + 2.4, -D / 2 - 0.3);
  b.box('white', W + 0.8, 0.45, 0.7, 0, H + 2.4, D / 2 + 0.3);
  // pilasters on the facade
  for (const x of [-20, -13.5, -7, 7, 13.5, 20]) {
    b.box('white', 1.3, H - 5, 0.7, x, H / 2 + 1.5, -D / 2 - 0.15);
  }
  // windows: front + back + sides
  windowRow(b, { axis: 'z', side: -1, pos: -D / 2, y: 9.4, from: -19, to: 19, step: 4.4, w: 1.9, h: 3.6 });
  windowRow(b, { axis: 'z', side: -1, pos: -D / 2, y: 14.6, from: -19, to: 19, step: 4.4, w: 1.9, h: 3.0 });
  windowRow(b, { axis: 'z', side: 1, pos: D / 2, y: 9.4, from: -19, to: 19, step: 4.4, w: 1.9, h: 3.6 });
  windowRow(b, { axis: 'z', side: 1, pos: D / 2, y: 14.6, from: -19, to: 19, step: 4.4, w: 1.9, h: 3.0 });
  windowRow(b, { axis: 'x', side: -1, pos: -W / 2, y: 9.4, from: -7, to: 7, step: 4.6, w: 1.9, h: 3.6 });
  windowRow(b, { axis: 'x', side: -1, pos: -W / 2, y: 14.6, from: -7, to: 7, step: 4.6, w: 1.9, h: 3.0 });
  windowRow(b, { axis: 'x', side: 1, pos: W / 2, y: 9.4, from: -7, to: 7, step: 4.6, w: 1.9, h: 3.6 });
  windowRow(b, { axis: 'x', side: 1, pos: W / 2, y: 14.6, from: -7, to: 7, step: 4.6, w: 1.9, h: 3.0 });
  // ground floor: 3 arched portals + windows
  for (const x of [-14, -4.6, 4.6, 14]) {
    b.box('opening', 2.6, 3.4, 0.7, x, 2.4, -D / 2 - 0.45);
    b.box('stoneD', 3.4, 0.5, 0.8, x, 4.3, -D / 2 - 0.4);
  }
  b.box('opening', 5.4, 4.0, 0.8, 0, 2.6, -D / 2 - 0.5);
  b.discFace('opening', 2.7, 0.8, 0, 4.6, -D / 2 - 0.5, 0);
  b.box('stoneD', 7.0, 0.7, 1.0, 0, 7.4, -D / 2 - 0.5);
  // central balcony + pediment
  b.box('white', 9.0, 0.5, 1.6, 0, 8.2, -D / 2 - 0.8);
  for (let x = -4.2; x <= 4.2; x += 0.7) b.box('white', 0.18, 0.9, 0.18, x, 8.9, -D / 2 - 1.5);
  b.box('white', 9.0, 0.22, 0.22, 0, 9.4, -D / 2 - 1.5);
  b.pyr('white', 5.5, 2.6, 0, 21.4, -D / 2 + 0.3);
  // clock tower at the centre front
  b.box('cream', 8.5, 12, 8.5, 0, H + 6.4, -D / 2 + 4.5);
  b.box('white', 9.6, 1.0, 9.6, 0, H + 12.6, -D / 2 + 4.5);
  for (const [ox, oz, ry] of [[0, -4.35, 0], [0, 4.35, 0], [-4.35, 0, Math.PI / 2], [4.35, 0, Math.PI / 2]]) {
    b.discFace('white', 1.9, 0.4, ox, H + 9.4, -D / 2 + 4.5 + oz, ry);
    b.discFace('opening', 1.3, 0.5, ox, H + 9.4, -D / 2 + 4.5 + oz, ry);
    b.box('opening', 2.4, 2.4, 0.5, ox, H + 4.4, -D / 2 + 4.5 + oz, ry);
  }
  b.pyr('slate', 6.2, 5.5, 0, H + 16.4, -D / 2 + 4.5);
  b.box('gold', 0.35, 3.4, 0.35, 0, H + 21.0, -D / 2 + 4.5);
  // steps
  b.box('stoneM', 12, 0.5, 4.5, 0, 0.25, -D / 2 - 2.6);
  b.box('stoneM', 10, 0.5, 3.2, 0, 0.75, -D / 2 - 1.9);
  const g = b.finish(M);
  // replace placeholder cone: build proper hipped roof mesh
  const roofGeo = new THREE.ConeGeometry(1, 1, 4);
  roofGeo.rotateY(Math.PI / 4);
  roofGeo.scale((W - 1) / Math.SQRT2, 4.0, (D - 1) / Math.SQRT2);
  roofGeo.translate(0, H + 3.0, 0);
  const roof = new THREE.Mesh(roofGeo, M.slate);
  roof.castShadow = true;
  g.add(roof);
  landmarksGroup.add(g);
}

// ---------------------------------------------------------------------------
// 4. Palacio de la Aduana (Museo de Málaga)
// ---------------------------------------------------------------------------
function aduana(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0);
  const W = 90, D = 56, H = 20;
  // main block + rusticated ground floor + cornice
  b.box('stoneL', W, H, D, 0, H / 2, 0);
  b.box('stoneM', W + 1.0, 5.2, D + 1.0, 0, 2.6, 0);
  b.box('stoneD', W + 1.8, 1.4, D + 1.8, 0, H + 0.7, 0);
  // corner pavilions (slightly taller & projecting)
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      b.box('stoneL', 15, H + 1.6, 15, sx * (W / 2 - 6.5), (H + 1.6) / 2, sz * (D / 2 - 6.5));
      b.box('stoneD', 16, 1.2, 16, sx * (W / 2 - 6.5), H + 2.2, sz * (D / 2 - 6.5));
    }
  }
  // windows: 3 floors on all four facades
  for (const y of [8.4, 12.4, 16.2]) {
    const h = y < 10 ? 3.2 : 2.6;
    windowRow(b, { axis: 'z', side: -1, pos: -D / 2, y, from: -W / 2 + 9, to: W / 2 - 9, step: 6.0, w: 2.0, h });
    windowRow(b, { axis: 'z', side: 1, pos: D / 2, y, from: -W / 2 + 9, to: W / 2 - 9, step: 6.0, w: 2.0, h });
    windowRow(b, { axis: 'x', side: -1, pos: -W / 2, y, from: -D / 2 + 8, to: D / 2 - 8, step: 6.0, w: 2.0, h });
    windowRow(b, { axis: 'x', side: 1, pos: W / 2, y, from: -D / 2 + 8, to: D / 2 - 8, step: 6.0, w: 2.0, h });
  }
  // central portico on the south facade: 6 columns + pediment + steps
  for (let k = -2.5; k <= 2.5; k++) {
    b.cyl('white', 0.7, 0.8, 9.5, 10, k * 3.6, 4.75, -D / 2 - 2.2);
    b.box('white', 1.7, 0.5, 1.7, k * 3.6, 9.6, -D / 2 - 2.2);
  }
  b.box('white', 23, 1.4, 4.6, 0, 10.6, -D / 2 - 1.6);
  b.pyr('white', 11.5, 3.0, 0, 12.8, -D / 2 - 1.6);
  b.box('stoneM', 30, 0.6, 5.0, 0, 0.3, -D / 2 - 3.2);
  b.box('stoneM', 26, 0.6, 3.6, 0, 0.9, -D / 2 - 2.4);
  // ground-floor doors
  for (const x of [-24, -8, 8, 24]) {
    b.box('opening', 3.0, 4.2, 0.8, x, 2.2, -D / 2 - 0.55);
  }
  // dormers along the south slope
  for (let x = -36; x <= 36; x += 9) {
    b.box('stoneL', 2.4, 2.2, 2.0, x, H + 2.6, -D / 2 + 4.2);
    b.pyr('slate', 1.7, 1.3, x, H + 4.3, -D / 2 + 4.2);
    b.box('glass', 1.4, 1.3, 0.4, x, H + 2.6, -D / 2 + 3.3);
  }
  // slate hipped roof
  const roofGeo = new THREE.ConeGeometry(1, 1, 4);
  roofGeo.rotateY(Math.PI / 4);
  roofGeo.scale((W + 2) / Math.SQRT2, 5.5, (D + 2) / Math.SQRT2);
  roofGeo.translate(0, H + 4.2, 0);
  const g = b.finish(M);
  const roof = new THREE.Mesh(roofGeo, M.slate);
  roof.castShadow = true;
  g.add(roof);
  landmarksGroup.add(g);
}

// ---------------------------------------------------------------------------
// 5. Santuario de la Victoria
// ---------------------------------------------------------------------------
function victoria(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.4);
  const L = 40, W = 15, H = 13;
  // nave + tile gable roof + dormers
  b.box('ochre', W, H, L, 0, H / 2, 0);
  b.box('stoneM', W + 1, 1.0, L + 1, 0, H + 0.4, 0);
  const ang = Math.atan2(4.5, W / 2);
  const slope = Math.hypot(W / 2, 4.5) + 0.6;
  for (const sx of [-1, 1]) {
    b.box('tile', slope, 0.4, L + 1.5, sx * (W / 4 - 0.1), H + 2.3, 0, 0, 0, sx * -ang);
  }
  b.box('tile', 1.1, 0.4, L + 1.5, 0, H + 4.7, 0);
  for (let k = -2; k <= 2; k++) {
    b.box('cream', 1.7, 1.4, 2.0, k * 7, H + 2.9, -4.6);
    b.box('tile', 2.1, 0.3, 2.4, k * 7, H + 3.7, -4.6);
  }
  // left bell tower (front-left corner)
  const tx = -W / 2 - 3.2, tz = -L / 2 + 2.5;
  b.box('ochre', 7.0, 25, 7.0, tx, 12.5, tz);
  b.box('stoneM', 7.8, 1.1, 7.8, tx, 13.5, tz);
  b.box('stoneM', 8.2, 1.2, 8.2, tx, 24.8, tz);
  for (const [ox, oz, ry] of [[0, -3.6, 0], [0, 3.6, 0], [-3.6, 0, Math.PI / 2], [3.6, 0, Math.PI / 2]]) {
    for (const off of [-1.5, 1.5]) {
      const wx = tx + ox + (oz === 0 ? 0 : off);
      const wz = tz + oz + (ox === 0 ? off : 0);
      b.box('opening', 1.8, 4.2, 0.6, wx, 20.4, wz, ry);
    }
    b.discFace('opening', 1.0, 0.6, tx + ox, 23.6, tz + oz, ry);
  }
  b.box('stoneM', 7.4, 2.6, 7.4, tx, 26.4, tz);
  b.pyr('tile', 5.0, 3.4, tx, 29.4, tz);
  b.box('gold', 0.3, 2.6, 0.3, tx, 32.2, tz);
  b.box('gold', 1.2, 0.3, 0.3, tx, 32.7, tz);
  // front portico: 4-arch arcade in front of the nave
  const pz = -L / 2 - 2.2;
  b.box('cream', 26, 8.4, 1.6, -2, 4.2, pz + 1.2);
  b.box('stoneM', 26.6, 1.1, 2.2, -2, 8.9, pz + 1.0);
  for (let k = 0; k < 4; k++) {
    const x = -2 - 9 + k * 6;
    b.box('opening', 4.0, 4.6, 0.9, x, 2.9, pz + 0.3);
    b.discFace('opening', 2.0, 0.9, x, 5.2, pz + 0.3, 0);
    b.box('iron', 0.35, 4.6, 0.4, x, 2.9, pz + 0.1);
  }
  // steps
  for (let s = 0; s < 4; s++) b.box('stoneM', 30 - s * 1.5, 0.4, 1.8, -2, 0.2 + s * 0.4, pz - 4.6 + s * 1.2);
  // rear octagonal dome (tiled) with lantern
  const dx = 4, dz = L / 2 - 4;
  b.cyl('ochre', 6.2, 6.2, 5.5, 8, dx, H + 2.6, dz);
  b.cyl('tile', 6.4, 7.2, 4.2, 8, dx, H + 7.4, dz);
  b.cyl('cream', 1.4, 1.5, 2.4, 8, dx, H + 10.6, dz);
  b.pyr('tile', 1.7, 1.6, dx, H + 12.4, dz);
  b.box('gold', 0.28, 2.2, 0.28, dx, H + 14.0, dz);
  // windows on the nave facade
  for (let k = 0; k < 4; k++) {
    const x = -14 + k * 7.6;
    b.box('stoneM', 1.8, 2.4, 0.5, x, 10.6, -L / 2 - 0.1);
    b.box('glass', 1.2, 1.8, 0.35, x, 10.6, -L / 2 - 0.25);
  }
  landmarksGroup.add(b.finish(M));
}

// ---------------------------------------------------------------------------
// 6. Iglesia de Santiago
// ---------------------------------------------------------------------------
function santiago(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.05);
  const L = 26, W = 14, H = 12.5;
  // ochre nave + tile gable roof
  b.box('ochre', W, H, L, 0, H / 2, 0);
  b.box('stoneM', W + 0.9, 0.9, L + 0.9, 0, H + 0.35, 0);
  const ang = Math.atan2(4.2, W / 2);
  const slope = Math.hypot(W / 2, 4.2) + 0.6;
  for (const sx of [-1, 1]) {
    b.box('tile', slope, 0.4, L + 1.2, sx * (W / 4 - 0.1), H + 2.2, 0, 0, 0, sx * -ang);
  }
  b.box('tile', 1.0, 0.4, L + 1.2, 0, H + 4.4, 0);
  // Mudéjar brick tower at front-right
  const tx = W / 2 + 1.8, tz = -L / 2 + 2.4;
  b.box('brick', 5.6, 28, 5.6, tx, 14, tz);
  for (const y of [9.5, 18.5, 24.5]) b.box('stoneM', 6.2, 0.7, 6.2, tx, y, tz);
  for (const y of [6, 13]) {
    for (const [ox, oz, ry] of [[0, -2.85, 0], [0, 2.85, 0], [-2.85, 0, Math.PI / 2], [2.85, 0, Math.PI / 2]]) {
      b.box('opening', 1.3, 2.6, 0.5, tx + ox, y, tz + oz, ry);
    }
  }
  for (const [ox, oz, ry] of [[0, -2.85, 0], [0, 2.85, 0], [-2.85, 0, Math.PI / 2], [2.85, 0, Math.PI / 2]]) {
    for (const off of [-1.2, 1.2]) {
      const wx = tx + ox + (oz === 0 ? 0 : off);
      const wz = tz + oz + (ox === 0 ? off : 0);
      b.box('opening', 1.5, 3.6, 0.55, wx, 22.6, wz, ry);
      b.discFace('opening', 0.8, 0.55, wx, 24.4, wz, ry);
    }
  }
  b.box('stoneM', 6.0, 1.0, 6.0, tx, 28.6, tz);
  b.pyr('tile', 4.0, 2.6, tx, 30.4, tz);
  // brick horseshoe portal with tile spandrel band + medallion
  const fz = -L / 2;
  b.box('brickDark', 7.6, 9.6, 1.4, -1.5, 4.8, fz - 0.5);
  b.box('opening', 4.2, 6.2, 0.6, -1.5, 3.1, fz - 1.1);
  b.discFace('opening', 2.1, 0.6, -1.5, 6.2, fz - 1.1, 0);
  b.discFace('tileBand', 2.7, 0.45, -1.5, 6.2, fz - 1.2, 0);
  b.box('tileBand', 1.1, 6.2, 0.45, -4.2, 3.1, fz - 1.2);
  b.box('tileBand', 1.1, 6.2, 0.45, 1.2, 3.1, fz - 1.2);
  b.box('brickDark', 8.4, 0.9, 1.6, -1.5, 10.1, fz - 0.5);
  b.discFace('red', 1.1, 0.4, -1.5, 11.9, fz - 0.2, 0);
  b.discFace('white', 0.75, 0.45, -1.5, 11.9, fz - 0.22, 0);
  // small rose window + buttresses
  b.discFace('glass', 1.3, 0.4, -1.5, 14.8, fz - 0.2, 0);
  for (const sx of [-1, 1]) {
    for (const z of [-8, 0, 8]) b.box('stoneM', 1.0, H - 2, 1.2, sx * (W / 2 + 0.4), (H - 2) / 2, z);
    for (const z of [-5.5, 5.5]) {
      b.box('stoneM', 0.5, 5.6, 2.2, sx * (W / 2 + 0.1), 6.4, z);
      b.box('glass', 0.35, 4.6, 1.4, sx * (W / 2 + 0.28), 6.2, z);
    }
  }
  landmarksGroup.add(b.finish(M));
}

// ---------------------------------------------------------------------------
// 7. Teatro Cervantes
// ---------------------------------------------------------------------------
function cervantes(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.1);
  const W = 30, D = 22, H = 15;
  // main block (cream) + returns
  b.box('cream', W, H, D, 0, H / 2, 0);
  b.box('stoneM', W + 0.8, 1.0, D + 0.8, 0, 0.5, 0);
  // cornice bands + attic
  b.box('yellow', W + 1.0, 0.9, D + 1.0, 0, H + 0.45, 0);
  b.box('cream', W - 2, 3.4, 2.4, 0, H + 2.6, -D / 2 + 1.2);
  b.box('yellow', W - 1.4, 0.7, 2.9, 0, H + 4.5, -D / 2 + 1.2);
  // curved central pediment (half cylinder lying on its flat side)
  const ped = new THREE.CylinderGeometry(9.5, 9.5, 1.6, 24, 1, false, 0, Math.PI);
  ped.rotateZ(Math.PI / 2);
  ped.rotateX(Math.PI / 2);
  ped.translate(0, H + 4.8, -D / 2 + 1.0);
  b.add('cream', ped);
  // "TEATRO CERVANTES" sign band (gold letters suggested by thin gold strip)
  b.box('yellow', 16, 1.1, 0.5, 0, H + 1.9, -D / 2 - 0.35);
  // pilasters (4 pairs) on the facade
  for (const x of [-13.2, -6.8, 6.8, 13.2]) {
    b.box('yellow', 1.4, H - 1.5, 0.8, x, H / 2 + 0.4, -D / 2 - 0.2);
    b.box('yellow', 1.9, 0.6, 1.0, x, H - 0.4, -D / 2 - 0.2);
  }
  // ground floor: 3 arched doors (dark green) + 2 side windows
  for (const x of [-5.2, 0, 5.2]) {
    b.box('greenPitch', 2.8, 3.6, 0.6, x, 2.2, -D / 2 - 0.3);
    b.discFace('greenPitch', 1.4, 0.6, x, 4.0, -D / 2 - 0.3, 0);
    b.box('cream', 3.6, 0.5, 0.8, x, 5.6, -D / 2 - 0.25);
  }
  for (const x of [-11.4, 11.4]) {
    b.box('glass', 1.8, 2.6, 0.5, x, 2.6, -D / 2 - 0.35);
  }
  // middle floor: 5 niches with blue poster panels + upper windows
  for (const x of [-11.4, -5.7, 0, 5.7, 11.4]) {
    b.box('stoneM', 2.5, 4.4, 0.6, x, 8.4, -D / 2 - 0.15);
    b.box('tileBand', 1.7, 3.2, 0.45, x, 8.4, -D / 2 - 0.4);
  }
  for (const x of [-11.4, -5.7, 0, 5.7, 11.4]) {
    b.box('yellow', 1.9, 1.9, 0.5, x, 12.6, -D / 2 - 0.15);
    b.box('glass', 1.3, 1.3, 0.4, x, 12.6, -D / 2 - 0.32);
  }
  // side windows + rear
  windowRow(b, { axis: 'x', side: -1, pos: -W / 2, y: 8.4, from: -7, to: 7, step: 4.6, w: 1.8, h: 3.2 });
  windowRow(b, { axis: 'x', side: 1, pos: W / 2, y: 8.4, from: -7, to: 7, step: 4.6, w: 1.8, h: 3.2 });
  // wide entrance steps
  for (let s = 0; s < 3; s++) b.box('stoneM', 20 - s * 1.6, 0.35, 1.6, 0, 0.18 + s * 0.35, -D / 2 - 1.0 - s * 1.4);
  // slate roof behind the attic
  const roofGeo = new THREE.ConeGeometry(1, 1, 4);
  roofGeo.rotateY(Math.PI / 4);
  roofGeo.scale((W - 2) / Math.SQRT2, 3.2, (D - 3) / Math.SQRT2);
  roofGeo.translate(0, H + 5.6, 1.4);
  const g = b.finish(M);
  const roof = new THREE.Mesh(roofGeo, M.slate);
  roof.castShadow = true;
  g.add(roof);
  landmarksGroup.add(g);
}

// ---------------------------------------------------------------------------
// 8. Iglesia de la Concepción
// ---------------------------------------------------------------------------
function concepcion(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, -0.3);
  const L = 24, W = 13, H = 13;
  // cream nave + tile gable roof
  b.box('cream', W, H, L, 0, H / 2, 0);
  b.box('stoneM', W + 0.9, 0.9, L + 0.9, 0, H + 0.35, 0);
  const ang = Math.atan2(4.4, W / 2);
  const slope = Math.hypot(W / 2, 4.4) + 0.6;
  for (const sx of [-1, 1]) {
    b.box('tile', slope, 0.4, L + 1.2, sx * (W / 4 - 0.1), H + 2.3, 0, 0, 0, sx * -ang);
  }
  b.box('tile', 1.0, 0.4, L + 1.2, 0, H + 4.6, 0);
  // tall brick & cream tower at front-left
  const tx = -W / 2 - 2.4, tz = -L / 2 + 2.6;
  for (let k = 0; k < 7; k++) {
    b.box(k % 2 === 0 ? 'brick' : 'cream', 6.2, 4.2, 6.2, tx, 2.1 + k * 4.2, tz);
  }
  b.box('stoneM', 6.8, 1.0, 6.8, tx, 30.2, tz);
  for (const [ox, oz, ry] of [[0, -3.15, 0], [0, 3.15, 0], [-3.15, 0, Math.PI / 2], [3.15, 0, Math.PI / 2]]) {
    for (const off of [-1.3, 1.3]) {
      const wx = tx + ox + (oz === 0 ? 0 : off);
      const wz = tz + oz + (ox === 0 ? off : 0);
      b.box('opening', 1.6, 4.0, 0.55, wx, 26.8, wz, ry);
      b.discFace('opening', 0.85, 0.55, wx, 28.8, wz, ry);
    }
  }
  b.pyr('tile', 4.3, 3.0, tx, 32.6, tz);
  b.box('gold', 0.28, 2.2, 0.28, tx, 35.0, tz);
  // baroque portal: white stone arch, engaged columns, wooden door, curved pediment
  const fz = -L / 2;
  b.box('white', 7.4, 10.4, 1.5, 0, 5.2, fz - 0.5);
  b.box('darkWood', 3.6, 5.4, 0.6, 0, 2.7, fz - 1.2);
  b.discFace('darkWood', 1.8, 0.6, 0, 5.4, fz - 1.2, 0);
  b.discFace('white', 2.4, 0.5, 0, 5.4, fz - 1.25, 0);
  for (const sx of [-1, 1]) {
    b.cyl('white', 0.5, 0.55, 8.6, 10, sx * 3.5, 4.3, fz - 1.5);
    b.box('white', 1.5, 0.6, 1.5, sx * 3.5, 8.8, fz - 1.5);
  }
  b.box('white', 9.2, 0.8, 1.8, 0, 9.8, fz - 0.9);
  b.box('white', 7.0, 0.7, 1.6, 0, 10.8, fz - 0.8);
  b.discFace('glass', 1.5, 0.45, 0, 13.2, fz - 0.25, 0);
  // side pilasters + windows
  for (const sx of [-1, 1]) {
    for (const z of [-7, 0, 7]) b.box('cream', 1.0, H - 2, 1.0, sx * (W / 2 + 0.3), (H - 2) / 2, z);
    for (const z of [-3.6, 3.6]) {
      b.box('stoneM', 0.5, 5.4, 2.0, sx * (W / 2 + 0.1), 6.6, z);
      b.box('glass', 0.35, 4.4, 1.3, sx * (W / 2 + 0.28), 6.4, z);
    }
  }
  landmarksGroup.add(b.finish(M));
}

// ---------------------------------------------------------------------------
// 9. Palacio Episcopal
// ---------------------------------------------------------------------------
function episcopal(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.68);
  const W = 44, D = 30, H = 19;
  // rose walls + ochre pilasters/bands + white cornice
  b.box('rose', W, H, D, 0, H / 2, 0);
  b.box('yellow', W + 0.8, 1.2, D + 0.8, 0, H + 0.6, 0);
  b.box('yellow', W + 0.5, 0.9, D + 0.5, 0, 7.2, 0);
  b.box('yellow', W + 0.5, 0.9, D + 0.5, 0, 13.4, 0);
  // pilasters front & sides
  for (const x of [-20.5, -13, -6.5, 6.5, 13, 20.5]) {
    b.box('yellow', 1.5, H - 1.6, 0.8, x, H / 2 + 0.4, -D / 2 - 0.2);
  }
  for (const sx of [-1, 1]) {
    for (const z of [-12.5, -4.5, 4.5, 12.5]) {
      b.box('yellow', 0.8, H - 1.6, 1.5, sx * (W / 2 + 0.2), H / 2 + 0.4, z);
    }
  }
  // windows with dark shutters: 3 floors, front & sides
  for (const [y, h] of [[9.6, 3.8], [15.6, 3.0]]) {
    for (const x of [-16.5, -9.7, -3.2, 3.2, 9.7, 16.5]) {
      b.box('stoneM', 2.3, h + 0.8, 0.5, x, y, -D / 2 - 0.2);
      b.box('glass', 1.6, h, 0.4, x, y, -D / 2 - 0.38);
      b.box('darkWood', 0.5, h, 0.4, x - 1.25, y, -D / 2 - 0.45);
      b.box('darkWood', 0.5, h, 0.4, x + 1.25, y, -D / 2 - 0.45);
    }
  }
  for (const y of [9.6, 15.6]) {
    windowRow(b, { axis: 'x', side: -1, pos: -W / 2, y, from: -10, to: 10, step: 5.2, w: 1.9, h: 3.2 });
    windowRow(b, { axis: 'x', side: 1, pos: W / 2, y, from: -10, to: 10, step: 5.2, w: 1.9, h: 3.2 });
  }
  // central grey stone portal with balcony, niche & columns
  const fz = -D / 2;
  b.box('stoneM', 8.6, 15.5, 1.6, 0, 7.75, fz - 0.6);
  b.box('stoneD', 9.6, 1.0, 2.0, 0, 15.6, fz - 0.6);
  b.box('opening', 4.4, 6.4, 0.7, 0, 3.2, fz - 1.5);
  b.discFace('opening', 2.2, 0.7, 0, 6.4, fz - 1.5, 0);
  for (const sx of [-1, 1]) {
    b.cyl('stoneM', 0.55, 0.6, 9.4, 10, sx * 3.6, 4.7, fz - 1.7);
    b.box('stoneM', 1.5, 0.6, 1.5, sx * 3.6, 9.5, fz - 1.7);
  }
  // balcony above the portal + white balustrade
  b.box('stoneM', 8.0, 0.5, 1.8, 0, 10.2, fz - 1.0);
  for (let x = -3.6; x <= 3.6; x += 0.75) b.box('white', 0.18, 0.95, 0.18, x, 10.95, fz - 1.75);
  b.box('white', 8.0, 0.25, 0.25, 0, 11.45, fz - 1.75);
  // niche with statue above
  b.box('stoneM', 2.4, 4.4, 1.2, 0, 14.2, fz - 0.9);
  b.discFace('pBlue', 1.0, 0.5, 0, 14.6, fz - 1.5, 0);
  b.box('white', 1.2, 2.2, 0.5, 0, 14.4, fz - 1.55);
  // roof balustrade with pinnacles + tiled hipped roof
  for (let x = -W / 2 + 1; x <= W / 2 - 1; x += 2.6) {
    b.box('white', 0.5, 1.2, 0.5, x, H + 1.8, fz + 0.4);
    b.box('white', 0.5, 1.2, 0.5, x, H + 1.8, D / 2 - 0.4);
  }
  b.box('white', W, 0.4, 0.6, 0, H + 2.5, fz + 0.4);
  b.box('white', W, 0.4, 0.6, 0, H +2.5, D / 2 - 0.4);
  for (const [px, pz] of [[-W / 2 + 1, fz + 0.4], [W / 2 - 1, fz + 0.4], [-W / 2 + 1, D / 2 - 0.4], [W / 2 - 1, D / 2 - 0.4], [-13, fz + 0.4], [13, fz + 0.4]]) {
    b.pyr('white', 0.7, 1.6, px, H + 3.4, pz);
  }
  const roofGeo = new THREE.ConeGeometry(1, 1, 4);
  roofGeo.rotateY(Math.PI / 4);
  roofGeo.scale((W - 3) / Math.SQRT2, 3.6, (D - 3) / Math.SQRT2);
  roofGeo.translate(0, H + 3.4, 0);
  const g = b.finish(M);
  const roof = new THREE.Mesh(roofGeo, M.tile);
  roof.castShadow = true;
  g.add(roof);
  landmarksGroup.add(g);
}

// ---------------------------------------------------------------------------
// 10. Centre Pompidou Málaga — the colourful glass cube
// ---------------------------------------------------------------------------
function pompidou(lm, M, landmarksGroup, glassMats) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.12);
  const S = 30, BH = 5, CH = 26; // cube side, glass base height, cube height
  // glass pavilion base + white frame
  b.box('ironGlass', S - 2, BH, S - 2, 0, BH / 2, 0);
  b.box('white', S + 0.6, 0.6, S + 0.6, 0, BH, 0);
  b.box('white', S + 0.6, 0.6, S + 0.6, 0, BH + CH, 0);
  // corner columns + mid columns (white steel frame)
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.box('white', 0.8, CH + BH, 0.8, sx * (S / 2), (CH + BH) / 2, sz * (S / 2));
  }
  // panel grid: 4 faces + roof, 5 rows x 8 cols, random colour mix
  const colors = ['pRed', 'pBlue', 'pGreen', 'pYellow', 'pOrange', 'pTeal', 'pWhite', 'pWhite'];
  let seed = 20240607;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const rows = 5, cols = 8;
  const cellW = S / cols, cellH = CH / rows;
  const pick = () => {
    const r = rnd();
    if (r < 0.18) return null; // open / louver gap
    return colors[Math.floor(rnd() * colors.length)];
  };
  for (let side = 0; side < 4; side++) {
    const yaw = (side * Math.PI) / 2;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const key = pick();
        const cy = BH + (row + 0.5) * cellH;
        const cpos = -S / 2 + (col + 0.5) * cellW;
        const px = Math.sin(yaw) * (S / 2 - 0.15) + Math.cos(yaw) * cpos;
        const pz = Math.cos(yaw) * (S / 2 - 0.15) - Math.sin(yaw) * cpos;
        if (key) {
          b.box(key, cellW - 0.35, cellH - 0.35, 0.32, px, cy, pz, yaw);
        } else {
          // white vertical louver strips
          for (let k = -1; k <= 1; k++) {
            b.box('white', 0.22, cellH - 0.4, 0.2, px + Math.cos(yaw) * k * 1.1, cy, pz - Math.sin(yaw) * k * 1.1, yaw);
          }
        }
      }
    }
  }
  // roof panels (partly coloured, partly glass)
  for (let row = 0; row < cols; row++) {
    for (let col = 0; col < cols; col++) {
      const key = rnd() < 0.45 ? colors[Math.floor(rnd() * colors.length)] : null;
      const px = -S / 2 + (col + 0.5) * cellW;
      const pz = -S / 2 + (row + 0.5) * cellW;
      if (key) b.box(key, cellW - 0.4, 0.3, cellW - 0.4, px, BH + CH + 0.25, pz);
      else b.box('ironGlass', cellW - 0.4, 0.3, cellW - 0.4, px, BH + CH + 0.25, pz);
    }
  }
  landmarksGroup.add(b.finish(M));
}

// ---------------------------------------------------------------------------
// 11. Estadio La Rosaleda
// ---------------------------------------------------------------------------
function rosaleda(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0);
  const W = 104, D = 74, wallH = 14;
  // outer shell walls (white/grey) with red trim
  b.box('white', W, wallH, 2.0, 0, wallH / 2, -D / 2 + 1);
  b.box('white', W, wallH, 2.0, 0, wallH / 2, D / 2 - 1);
  b.box('white', 2.0, wallH, D, -W / 2 + 1, wallH / 2, 0);
  b.box('white', 2.0, wallH, D, W / 2 - 1, wallH / 2, 0);
  b.box('red', W + 0.4, 1.6, 2.4, 0, wallH - 0.6, -D / 2 + 1);
  b.box('red', W + 0.4, 1.6, 2.4, 0, wallH - 0.6, D / 2 - 1);
  b.box('red', 2.4, 1.6, D + 0.4, -W / 2 + 1, wallH - 0.6, 0);
  b.box('red', 2.4, 1.6, D + 0.4, W / 2 - 1, wallH - 0.6, 0);
  // pitch + white markings
  b.box('greenPitch', 68, 0.3, 45, 0, 0.35, 0);
  for (const z of [-22.5, 22.5]) b.box('white', 68, 0.12, 0.4, 0, 0.56, z);
  for (const x of [-34, 34]) b.box('white', 0.4, 0.12, 45, x, 0.56, 0);
  b.box('white', 0.4, 0.12, 45, 0, 0.56, 0);
  b.ring('white', 8.9, 9.3, 24, 0, 0.58, 0);
  // tiered stands on all four sides: 5 rows alternating blue / white / red seats
  const seatKeys = ['blue', 'white', 'blue', 'red', 'blue'];
  const tiers = 5;
  // long sides (north/south): run along x, tiers rise away from pitch
  for (const sz of [-1, 1]) {
    for (let k = 0; k < tiers; k++) {
      const y = 1.6 + k * 2.0;
      const z = sz * (24 + k * 2.6 + 1.3);
      b.box(seatKeys[k], 86, 1.9, 2.6, 0, y, z);
      b.box('white', 86, 0.5, 0.5, 0, y - 1.2, z - sz * 1.2);
    }
  }
  // short sides (east/west): run along z
  for (const sx of [-1, 1]) {
    for (let k = 0; k < tiers; k++) {
      const y = 1.6 + k * 2.0;
      const x = sx * (36 + k * 2.6 + 1.3);
      b.box(seatKeys[k], 2.6, 1.9, 52, x, y, 0);
      b.box('white', 0.5, 0.5, 52, x - sx * 1.2, y - 1.2, 0);
    }
  }
  // corner floodlight towers + roof canopy over the main stand
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.cyl('white', 0.5, 0.7, 34, 8, sx * (W / 2 - 3), 17, sz * (D / 2 - 3));
    b.box('white', 6.5, 3.0, 1.0, sx * (W / 2 - 3), 34, sz * (D / 2 - 3), Math.atan2(sx * 1, sz * 1));
    b.box('glass', 5.6, 2.2, 0.4, sx * (W / 2 - 3), 34, sz * (D / 2 - 3) - sz * 0.6, Math.atan2(sx * 1, sz * 1));
  }
  // canopy over the south stand
  b.box('white', 90, 0.5, 16, 0, wallH + 3.2, D / 2 - 8, 0, 0.16);
  for (const x of [-36, -12, 12, 36]) {
    b.cyl('white', 0.4, 0.4, 6.5, 6, x, wallH + 0.4, D / 2 - 2.5);
  }
  landmarksGroup.add(b.finish(M));
}

// ---------------------------------------------------------------------------
// 12. Iglesia de San Felipe Neri — baroque church with octagonal tower
// ---------------------------------------------------------------------------
function sanFelipeNeri(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.1);
  const L = 24, W = 15, H = 15;
  b.box('cream', W, H, L, 0, H / 2, 0);
  b.box('white', W + 0.9, 0.9, L + 0.9, 0, H + 0.35, 0);
  const ang = Math.atan2(4.6, W / 2);
  const slope = Math.hypot(W / 2, 4.6) + 0.6;
  for (const sx of [-1, 1]) b.box('tile', slope, 0.4, L + 1.2, sx * (W / 4 - 0.1), H + 2.4, 0, 0, 0, sx * -ang);
  b.box('tile', 1.0, 0.4, L + 1.2, 0, H + 4.8, 0);
  const fz = -L / 2;
  // facade + pediment
  b.box('cream', W, 19, 1.2, 0, 9.5, fz + 0.6);
  b.box('white', W + 1.2, 0.9, 1.6, 0, 19.0, fz + 0.5);
  b.pediment('cream', W, 4.2, 1.4, 0, 19.2, fz + 0.6);
  // portal: stone frame, dark door, arch, pediment, niche with rose medallion
  b.box('stoneL', 5.6, 9.4, 1.6, 0, 4.7, fz - 0.3);
  b.box('opening', 3.2, 5.6, 0.7, 0, 2.8, fz - 1.2);
  b.discFace('opening', 1.6, 0.7, 0, 5.6, fz - 1.2, 0);
  b.box('stoneD', 6.4, 0.8, 1.8, 0, 9.8, fz - 0.3);
  b.pediment('stoneD', 5.2, 1.8, 1.6, 0, 10.2, fz - 0.2);
  b.box('stoneD', 1.6, 2.6, 0.9, 0, 13.0, fz - 0.6);
  b.discFace('rose', 0.6, 0.5, 0, 13.0, fz - 1.05, 0);
  // two round oculi on the facade
  for (const sx of [-1, 1]) {
    b.discFace('stoneD', 1.25, 0.4, sx * 4.6, 15.6, fz - 0.15, 0);
    b.discFace('glass', 0.85, 0.5, sx * 4.6, 15.6, fz - 0.2, 0);
  }
  // octagonal baroque tower (back-left) with tiled cap
  const tx = -W / 2 - 2.6, tz = -2;
  b.cyl('cream', 3.9, 4.1, 27, 8, tx, 13.5, tz);
  for (const y of [10.5, 19.5, 26.8]) b.cyl('white', 4.5, 4.5, 0.8, 8, tx, y, tz);
  for (const [dx2, dz2, ry] of [[0, -3.95, 0], [0, 3.95, 0], [-3.95, 0, Math.PI / 2], [3.95, 0, Math.PI / 2]]) {
    b.box('opening', 1.8, 4.6, 0.6, tx + dx2, 22.6, tz + dz2, ry);
    b.discFace('opening', 0.95, 0.6, tx + dx2, 24.8, tz + dz2, ry);
  }
  b.cyl('white', 4.7, 4.7, 0.5, 8, tx, 27.4, tz);
  b.cyl('tile', 2.6, 4.6, 3.2, 8, tx, 29.4, tz);
  b.cyl('cream', 1.0, 1.1, 2.0, 8, tx, 31.6, tz);
  b.pyr('tile', 1.3, 1.6, tx, 33.2, tz);
  b.box('gold', 0.28, 2.2, 0.28, tx, 35.0, tz);
  // smaller right-side tower
  const tx2 = W / 2 + 2.4, tz2 = -4;
  b.box('cream', 4.6, 22, 4.6, tx2, 11, tz2);
  b.box('white', 5.2, 0.7, 5.2, tx2, 22.2, tz2);
  b.box('opening', 1.6, 3.2, 0.5, tx2, 17.2, tz2 - 2.4);
  b.discFace('glass', 0.7, 0.5, tx2, 19.6, tz2 - 2.45, 0);
  b.pyr('tile', 3.4, 2.4, tx2, 23.8, tz2);
  // side windows
  for (const sx of [-1, 1]) {
    for (const z of [-6, 0, 6]) {
      b.box('stoneD', 0.5, 4.6, 2.0, sx * (W / 2 + 0.1), 9.6, z);
      b.box('glass', 0.35, 3.6, 1.3, sx * (W / 2 + 0.28), 9.4, z);
    }
  }
  landmarksGroup.add(b.finish(M));
}

// ---------------------------------------------------------------------------
// 13. Iglesia de San Juan — tiered brick tower over an archway
// ---------------------------------------------------------------------------
function sanJuan(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.05);
  const L = 22, W = 14, H = 13;
  b.box('ochre', W, H, L, 0, H / 2, 0);
  b.box('stoneM', W + 0.9, 0.9, L + 0.9, 0, H + 0.35, 0);
  const ang = Math.atan2(4.2, W / 2);
  const slope = Math.hypot(W / 2, 4.2) + 0.6;
  for (const sx of [-1, 1]) b.box('tile', slope, 0.4, L + 1.2, sx * (W / 4 - 0.1), H + 2.3, 0, 0, 0, sx * -ang);
  b.box('tile', 1.0, 0.4, L + 1.2, 0, H + 4.6, 0);
  // tall tiered brick tower (front-right)
  const tx = W / 2 + 2.6, tz = -L / 2 + 3.2;
  const tw = 6.4, th = 34;
  b.box('brick', tw, th, tw, tx, th / 2, tz);
  for (const y of [10, 18, 25, 31.5]) b.box('stoneM', tw + 0.6, 0.8, tw + 0.6, tx, y, tz);
  for (const px of [-1, 1]) for (const pz of [-1, 1]) {
    b.box('stoneM', 1.0, th, 1.0, tx + px * (tw / 2 - 0.3), th / 2, tz + pz * (tw / 2 - 0.3));
  }
  for (const y of [15.4, 21.8, 28.2]) {
    for (const [ox, oz, ry] of [[0, -tw / 2 - 0.05, 0], [0, tw / 2 + 0.05, 0], [-tw / 2 - 0.05, 0, Math.PI / 2], [tw / 2 + 0.05, 0, Math.PI / 2]]) {
      for (const off of [-1.5, 1.5]) {
        const wx = tx + ox + (oz === 0 ? 0 : off);
        const wz = tz + oz + (ox === 0 ? off : 0);
        b.box('opening', 1.5, 3.8, 0.6, wx, y, wz, ry);
        b.discFace('opening', 0.8, 0.6, wx, y + 1.9, wz, ry);
      }
    }
  }
  // base archway portal + top dome
  b.box('stoneM', tw + 1.4, 6.4, 1.4, tx, 3.2, tz - tw / 2 - 0.2);
  b.box('opening', 3.2, 4.2, 0.8, tx, 2.1, tz - tw / 2 - 1.0);
  b.discFace('opening', 1.6, 0.8, tx, 4.2, tz - tw / 2 - 1.0, 0);
  b.box('stoneM', tw + 1.6, 0.9, tw + 1.6, tx, th + 0.4, tz);
  b.cyl('cream', 2.6, 3.0, 2.2, 8, tx, th + 1.9, tz);
  b.sphere('tile', 2.7, tx, th + 3.0, tz, true);
  b.cyl('cream', 0.8, 0.9, 2.0, 8, tx, th + 6.4, tz);
  b.box('gold', 0.26, 2.2, 0.26, tx, th + 8.4, tz);
  b.box('gold', 1.0, 0.26, 0.26, tx, th + 8.8, tz);
  // facade: portal + rose window
  const fz = -L / 2;
  b.box('stoneM', 6.2, 9.0, 1.5, -1.5, 4.5, fz - 0.4);
  b.box('darkWood', 3.2, 5.6, 0.7, -1.5, 2.8, fz - 1.2);
  b.discFace('darkWood', 1.6, 0.7, -1.5, 5.6, fz - 1.2, 0);
  b.box('stoneD', 7.0, 0.8, 1.7, -1.5, 9.2, fz - 0.4);
  b.pediment('stoneD', 6.0, 2.0, 1.5, -1.5, 9.6, fz - 0.3);
  b.discFace('stoneD', 1.9, 0.35, -1.5, 13.4, fz - 0.15, 0);
  b.discFace('glass', 1.5, 0.45, -1.5, 13.4, fz - 0.25, 0);
  // side windows/buttresses
  for (const sx of [-1, 1]) {
    for (const z of [-6, 0, 6]) b.box('stoneM', 1.0, H - 2, 1.2, sx * (W / 2 + 0.4), (H - 2) / 2, z);
    for (const z of [-3, 3]) {
      b.box('stoneM', 0.5, 5.2, 2.0, sx * (W / 2 + 0.1), 6.4, z);
      b.box('glass', 0.35, 4.2, 1.3, sx * (W / 2 + 0.28), 6.2, z);
    }
  }
  landmarksGroup.add(b.finish(M));
}

// ---------------------------------------------------------------------------
// 14. Basílica de la Esperanza — white basilica + green-domed brick tower
// ---------------------------------------------------------------------------
function esperanza(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.3);
  const L = 34, W = 14, H = 14;
  b.box('white', W, H, L, 0, H / 2, 0);
  b.box('cream', W + 0.8, 0.8, L + 0.8, 0, H + 0.3, 0);
  const ang = Math.atan2(4.4, W / 2);
  const slope = Math.hypot(W / 2, 4.4) + 0.6;
  for (const sx of [-1, 1]) b.box('tile', slope, 0.4, L + 1.2, sx * (W / 4 - 0.1), H + 2.3, 0, 0, 0, sx * -ang);
  b.box('tile', 1.0, 0.4, L + 1.2, 0, H + 4.6, 0);
  // facade with curved gable + gold cross
  const fz = -L / 2;
  b.box('white', W, 16, 1.2, 0, 8, fz + 0.6);
  b.halfDisc('white', W / 2, 1.2, 0, 16, fz + 0.6);
  b.box('gold', 0.3, 3.2, 0.3, 0, 23.2, fz + 0.6);
  b.box('gold', 1.5, 0.3, 0.3, 0, 23.8, fz + 0.6);
  // entrance arch + step
  b.box('opening', 5.2, 5.6, 0.8, 0, 2.8, fz - 0.4);
  b.discFace('opening', 2.6, 0.8, 0, 5.6, fz - 0.4, 0);
  b.box('stoneM', 8, 0.4, 3, 0, 0.2, fz - 1.6);
  // stained-glass arched windows (colour panels)
  const cols = ['pYellow', 'pBlue', 'pRed', 'pTeal', 'pOrange'];
  for (let k = 0; k < 5; k++) {
    const x = -8 + k * 4;
    b.box('stoneM', 2.4, 4.8, 0.5, x, 10.4, fz - 0.2);
    b.box(cols[k % cols.length], 1.6, 3.6, 0.4, x, 10.4, fz - 0.42);
    b.discFace('stoneM', 1.2, 0.5, x, 13.0, fz - 0.2, 0);
    b.discFace(cols[k % cols.length], 0.8, 0.4, x, 13.0, fz - 0.4, 0);
  }
  for (const sx of [-1, 1]) {
    for (let k = 0; k < 5; k++) {
      const z = -11 + k * 5.4;
      b.box('stoneM', 0.5, 4.6, 2.2, sx * (W / 2 + 0.1), 7.6, z);
      b.box(cols[(k + (sx > 0 ? 2 : 0)) % cols.length], 0.35, 3.6, 1.5, sx * (W / 2 + 0.28), 7.4, z);
    }
  }
  // bell-gable (espadaña) on the left of the facade
  b.box('white', 4.2, 6.2, 1.4, -W / 2 - 3.4, 6.4, fz + 0.4);
  b.pediment('white', 4.6, 2.0, 1.4, -W / 2 - 3.4, 9.5, fz + 0.4);
  b.box('opening', 1.4, 2.2, 0.6, -W / 2 - 3.4, 8.2, fz - 0.1);
  b.box('gold', 0.26, 2.4, 0.26, -W / 2 - 3.4, 12.4, fz + 0.4);
  // octagonal brick tower with green tiled dome (rear-right)
  const tx = W / 2 + 2.8, tz = L / 2 - 5;
  b.cyl('brick', 3.6, 3.8, 22, 8, tx, 11, tz);
  for (const y of [10.5, 17.5, 21.8]) b.cyl('white', 4.2, 4.2, 0.7, 8, tx, y, tz);
  for (const [dx2, dz2, ry] of [[0, -3.65, 0], [0, 3.65, 0], [-3.65, 0, Math.PI / 2], [3.65, 0, Math.PI / 2]]) {
    b.box('opening', 1.6, 3.6, 0.55, tx + dx2, 19.8, tz + dz2, ry);
    b.discFace('opening', 0.85, 0.55, tx + dx2, 21.6, tz + dz2, ry);
  }
  b.cyl('greenDome', 2.2, 4.3, 4.4, 8, tx, 24.6, tz);
  b.cyl('white', 0.9, 1.0, 2.2, 8, tx, 27.6, tz);
  b.pyr('greenDome', 1.2, 1.8, tx, 29.4, tz);
  b.box('gold', 0.26, 2.4, 0.26, tx, 31.2, tz);
  b.box('gold', 1.2, 0.26, 0.26, tx, 31.8, tz);
  landmarksGroup.add(b.finish(M));
}

// ---------------------------------------------------------------------------
// 15. Plaza de la Merced — obelisk square with flowering trees
// ---------------------------------------------------------------------------
function merced(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0);
  b.box('stoneM', 54, 0.22, 46, 0, 0.11, 0);
  b.box('stoneD', 56, 0.16, 48, 0, 0.08, 0);
  // obelisk: stepped pedestal, base block, tapered shaft, wreaths, pyramidion
  b.box('white', 10, 0.5, 10, 0, 0.45, 0);
  b.box('white', 8, 0.7, 8, 0, 1.05, 0);
  b.box('white', 6, 1.1, 6, 0, 1.95, 0);
  b.box('stoneM', 3.6, 3.4, 3.6, 0, 4.2, 0);
  for (const [ox, oz, ry] of [[0, -1.85, 0], [0, 1.85, 0], [-1.85, 0, Math.PI / 2], [1.85, 0, Math.PI / 2]]) {
    b.box('stoneD', 1.8, 1.4, 0.2, ox, 4.2, oz, ry);
  }
  b.box('white', 4.0, 0.6, 4.0, 0, 6.2, 0);
  b.cyl('white', 0.42, 1.25, 17, 4, 0, 15.0, 0, 0, 0, false, Math.PI / 4);
  b.discFace('bronze', 0.75, 0.5, 0, 20.2, 0, 0);
  b.discFace('bronze', 0.65, 0.5, 0, 17.6, 0, 0);
  b.pyr('white', 0.62, 1.4, 0, 24.4, 0);
  b.sphere('bronze', 0.55, 0, 25.3, 0);
  // pink-flowering trees around the plaza
  const trees = [[-14, -12], [12, -13], [-16, 10], [15, 11], [-6, 16], [7, -18], [-18, -2], [18, -1]];
  for (const [tx, tz] of trees) {
    b.cyl('stoneD', 0.16, 0.24, 2.8, 6, tx, 1.5, tz);
    b.sphere('pinkBlossom', 2.3, tx, 4.6, tz);
    b.sphere('pinkBlossom', 1.6, tx + 1.2, 3.9, tz + 0.5);
    b.sphere('pinkBlossom', 1.4, tx - 1.1, 4.0, tz - 0.6);
  }
  // benches + lamps
  for (const [bx, bz, ry] of [[-10, 12, 0.3], [9, 13, -0.4], [-12, -14, -0.2], [11, -14, 0.3], [-20, 3, 1.4], [20, 4, 1.5]]) {
    b.box('white', 2.4, 0.45, 0.8, bx, 0.55, bz, ry);
    b.box('darkWood', 2.4, 0.12, 0.8, bx, 0.82, bz, ry);
  }
  for (const [lx, lz] of [[-22, -18], [22, -18], [-22, 18], [22, 18]]) {
    b.cyl('iron', 0.08, 0.12, 5.0, 6, lx, 2.7, lz);
    b.sphere('glass', 0.34, lx, 5.4, lz);
  }
  landmarksGroup.add(b.finish(M));
}

// ---------------------------------------------------------------------------
// 16. Casa Natal de Picasso — 19th-century townhouse
// ---------------------------------------------------------------------------
function casaPicasso(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.1);
  const W = 11, D = 13, H = 13.5;
  b.box('ochre', W, H, D, 0, H / 2, 0);
  b.box('stoneM', W + 0.8, 3.6, D + 0.8, 0, 1.8, 0);
  b.box('cream', W + 0.6, 0.7, D + 0.6, 0, H + 0.3, 0);
  const fz = -D / 2;
  b.box('stoneL', 3.0, 4.2, 0.6, 0, 2.1, fz - 0.2);
  b.box('darkWood', 1.8, 3.2, 0.5, 0, 1.6, fz - 0.45);
  for (const sx of [-1, 1]) {
    b.box('stoneD', 1.5, 2.4, 0.5, sx * 3.6, 2.2, fz - 0.15);
    b.box('glass', 1.0, 1.8, 0.4, sx * 3.6, 2.2, fz - 0.3);
  }
  for (const y of [7.6, 11.0]) {
    for (const x of [-3.4, 0, 3.4]) {
      b.box('stoneD', 1.6, 2.6, 0.45, x, y, fz - 0.15);
      b.box('glass', 1.1, 2.0, 0.4, x, y, fz - 0.3);
      b.box('iron', 1.9, 0.14, 0.7, x, y - 1.5, fz - 0.5);
      b.box('iron', 1.9, 0.75, 0.08, x, y - 1.15, fz - 0.84);
    }
  }
  for (const sx of [-1, 1]) {
    for (const y of [7.6, 11.0]) {
      for (const z of [-3.5, 3.5]) {
        b.box('stoneD', 0.45, 2.6, 1.6, sx * (W / 2 + 0.05), y, z);
        b.box('glass', 0.4, 2.0, 1.1, sx * (W / 2 + 0.2), y, z);
      }
    }
  }
  b.box('white', 1.4, 0.9, 0.15, 2.6, 4.6, fz - 0.15);
  const roofGeo = new THREE.ConeGeometry(1, 1, 4);
  roofGeo.rotateY(Math.PI / 4);
  roofGeo.scale((W + 1) / Math.SQRT2, 3.4, (D + 1) / Math.SQRT2);
  roofGeo.translate(0, H + 2.6, 0);
  const g = b.finish(M);
  const roof = new THREE.Mesh(roofGeo, M.tile);
  roof.castShadow = true;
  g.add(roof);
  landmarksGroup.add(g);
}

// ---------------------------------------------------------------------------
// 17. Museo Carmen Thyssen — Palacio de Villalón
// ---------------------------------------------------------------------------
function thyssen(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.1);
  const W = 26, D = 20, H = 14;
  b.box('ochre', W, H, D, 0, H / 2, 0);
  b.box('cream', W + 0.7, 0.8, D + 0.7, 0, H + 0.35, 0);
  b.box('darkWood', W + 1.2, 0.5, D + 1.2, 0, H - 0.3, 0);
  const fz = -D / 2;
  // baroque stone portal with coat of arms
  b.box('stoneM', 5.6, 8.4, 1.4, 0, 4.2, fz - 0.4);
  b.box('opening', 3.0, 5.0, 0.7, 0, 2.5, fz - 1.15);
  b.discFace('opening', 1.5, 0.7, 0, 5.0, fz - 1.15, 0);
  b.box('stoneD', 6.4, 0.8, 1.7, 0, 8.6, fz - 0.4);
  b.box('stoneM', 2.2, 2.2, 0.7, 0, 10.0, fz - 0.5);
  b.discFace('stoneD', 0.8, 0.5, 0, 10.0, fz - 0.9, 0);
  // iron balconies + windows
  for (const y of [7.0, 11.0]) {
    for (const x of [-9, -4.5, 0, 4.5, 9]) {
      b.box('stoneD', 1.7, 2.6, 0.45, x, y, fz - 0.15);
      b.box('glass', 1.15, 2.0, 0.4, x, y, fz - 0.3);
      if (x === 0 || x === -4.5 || x === 4.5) {
        b.box('iron', 2.0, 0.14, 0.7, x, y - 1.5, fz - 0.5);
        b.box('iron', 2.0, 0.75, 0.08, x, y - 1.15, fz - 0.84);
      }
    }
  }
  for (const x of [-9, -4.5, 4.5, 9]) {
    b.box('stoneD', 1.8, 2.6, 0.45, x, 2.8, fz - 0.15);
    b.box('glass', 1.2, 2.0, 0.4, x, 2.8, fz - 0.3);
  }
  for (const sx of [-1, 1]) {
    for (const y of [7.0, 11.0]) {
      for (const z of [-6, 0, 6]) {
        b.box('stoneD', 0.45, 2.6, 1.7, sx * (W / 2 + 0.05), y, z);
        b.box('glass', 0.4, 2.0, 1.15, sx * (W / 2 + 0.2), y, z);
      }
    }
  }
  const roofGeo = new THREE.ConeGeometry(1, 1, 4);
  roofGeo.rotateY(Math.PI / 4);
  roofGeo.scale((W + 1) / Math.SQRT2, 3.6, (D + 1) / Math.SQRT2);
  roofGeo.translate(0, H + 2.7, 0);
  const g = b.finish(M);
  const roof = new THREE.Mesh(roofGeo, M.tile);
  roof.castShadow = true;
  g.add(roof);
  landmarksGroup.add(g);
}

// ---------------------------------------------------------------------------
// 18. CAC Málaga — white modernist cube with pergola
// ---------------------------------------------------------------------------
function cac(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.25);
  b.box('stoneD', 30, 1.2, 22, 0, 0.6, 0);
  b.box('white', 24, 15, 18, -2, 8.7, 0);
  const fz = -9;
  // glazed entrance grid
  b.box('glass', 13, 10, 0.6, -2, 7.6, fz - 0.2);
  for (let k = -2; k <= 2; k++) b.box('white', 0.4, 10, 0.7, -2 + k * 2.6, 7.6, fz - 0.3);
  for (let k = -1; k <= 1; k++) b.box('white', 13, 0.4, 0.7, -2, 7.6 + k * 3.3, fz - 0.3);
  b.box('stoneD', 13.6, 0.5, 0.9, -2, 12.8, fz - 0.2);
  b.box('stoneD', 13.6, 0.5, 0.9, -2, 2.4, fz - 0.2);
  // blue banner strips either side of the entrance
  b.box('blue', 1.4, 7.2, 0.25, -10.6, 8.2, fz - 0.35);
  b.box('blue', 1.4, 7.2, 0.25, 6.6, 8.2, fz - 0.35);
  // roof lantern + thin spire
  b.box('white', 4.2, 2.6, 4.2, -2, 17.5, 2);
  b.box('white', 0.22, 7.5, 0.22, -2, 22.5, 2);
  // lower right wing + slatted pergola canopy
  b.box('white', 10, 9, 16, 15, 5.7, 1);
  for (let k = 0; k < 9; k++) b.box('white', 0.25, 0.3, 6.5, 10 + k * 1.3, 6.4, -11);
  for (const x of [10.5, 21]) b.box('white', 0.3, 5.6, 0.3, x, 3.6, -12);
  for (const z of [-4, 2]) {
    b.box('stoneD', 0.5, 4.0, 3.0, -13.9, 8.6, z);
    b.box('glass', 0.4, 3.2, 2.2, -14.15, 8.4, z);
  }
  landmarksGroup.add(b.finish(M));
}

// ---------------------------------------------------------------------------
// 19. Cementerio Inglés — walled garden cemetery
// ---------------------------------------------------------------------------
function cementerioIngles(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.15);
  const W = 46, D = 36, wallH = 2.4;
  b.box('cream', W, wallH, 1.0, 0, wallH / 2, -D / 2 + 0.5);
  b.box('cream', W, wallH, 1.0, 0, wallH / 2, D / 2 - 0.5);
  b.box('cream', 1.0, wallH, D, -W / 2 + 0.5, wallH / 2, 0);
  b.box('cream', 1.0, wallH, D, W / 2 - 0.5, wallH / 2, 0);
  b.box('stoneM', W + 1, 0.35, 1.4, 0, wallH + 0.15, -D / 2 + 0.5);
  b.box('stoneM', W + 1, 0.35, 1.4, 0, wallH + 0.15, D / 2 - 0.5);
  b.box('stoneM', 1.4, 0.35, D + 1, -W / 2 + 0.5, wallH + 0.15, 0);
  b.box('stoneM', 1.4, 0.35, D + 1, W / 2 - 0.5, wallH + 0.15, 0);
  // arched stone gate at the front
  const fz = -D / 2;
  b.box('stoneM', 1.6, 4.6, 1.8, -2.6, 2.3, fz - 0.2);
  b.box('stoneM', 1.6, 4.6, 1.8, 2.6, 2.3, fz - 0.2);
  b.discFace('stoneM', 2.6, 1.4, 0, 4.6, fz - 0.1, 0);
  b.box('opening', 3.8, 4.4, 0.5, 0, 2.2, fz - 0.1);
  b.discFace('opening', 1.9, 0.5, 0, 4.4, fz - 0.1, 0);
  // small chapel (back-left) with gable & cross
  b.box('cream', 6, 5, 7, -14, 2.5, 8);
  b.box('stoneM', 6.6, 0.5, 7.6, -14, 5.2, 8);
  b.pediment('tile', 6.6, 2.4, 7.6, -14, 5.4, 8);
  b.box('darkWood', 1.6, 2.6, 0.4, -14, 1.3, 4.4);
  b.box('gold', 0.2, 1.8, 0.2, -14, 8.6, 4.6);
  // cypress trees + rounded bushes
  let s = 31337;
  const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let k = 0; k < 16; k++) {
    const tx = -W / 2 + 4 + r() * (W - 8), tz = -D / 2 + 5 + r() * (D - 10);
    if (Math.abs(tx) < 4 && tz < -D / 2 + 8) continue;
    const h = 6.5 + r() * 3.5;
    b.cyl('stoneD', 0.12, 0.18, 1.4, 5, tx, 0.7, tz);
    b.cyl('cypress', 0.15, 0.85, h, 6, tx, 1.4 + h / 2, tz);
  }
  for (let k = 0; k < 10; k++) {
    const tx = -W / 2 + 5 + r() * (W - 10), tz = -D / 2 + 6 + r() * (D - 12);
    b.sphere('cypress', 1.0 + r() * 0.5, tx, 1.0, tz);
  }
  // white marble headstones
  for (let k = 0; k < 14; k++) {
    const tx = -W / 2 + 6 + (k % 5) * 7.5, tz = -4 + Math.floor(k / 5) * 9 + (k % 2) * 1.5;
    b.box('white', 0.9, 1.1, 0.25, tx, 0.9, tz, 0.1);
  }
  landmarksGroup.add(b.finish(M));
}

// ---------------------------------------------------------------------------
// 20. Fuerte de San Lorenzo — small coastal battery
// ---------------------------------------------------------------------------
function fuerteSanLorenzo(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.3);
  b.cyl('stoneD', 9.5, 9.5, 3.4, 12, 0, 1.7, 0, 0, 0, true);
  b.cyl('stoneM', 10.1, 10.1, 0.8, 12, 0, 3.8, 0, 0, 0, true);
  b.disc('stoneM', 9.2, 12, 0, 1.2, 0);
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    b.box('stoneD', 1.4, 0.9, 1.0, Math.cos(a) * 9.8, 4.6, Math.sin(a) * 9.8, -a + Math.PI / 2);
  }
  b.box('stoneD', 5.2, 4.4, 1.4, 0, 2.2, -10.2);
  b.box('opening', 2.6, 3.2, 0.6, 0, 1.6, -10.9);
  b.discFace('opening', 1.3, 0.6, 0, 3.2, -10.9, 0);
  b.cyl('iron', 0.08, 0.1, 9, 6, 0, 8.4, 0);
  b.box('red', 2.6, 1.6, 0.1, 1.3, 11.6, 0);
  for (const [gx, gz, ry] of [[-3, -4, 0.5], [3.5, -3.5, -0.4]]) {
    b.cyl('iron', 0.22, 0.3, 3.0, 8, gx, 2.2, gz, Math.PI / 2, 0, false, ry);
    b.box('stoneM', 1.6, 1.0, 1.6, gx, 1.7, gz);
  }
  landmarksGroup.add(b.finish(M));
}

// ---------------------------------------------------------------------------
// 21. Museo Picasso — Palacio de Buenavista (Renaissance palace + tower)
// ---------------------------------------------------------------------------
function picassoMuseum(lm, M, landmarksGroup) {
  const [cx, cz] = projectToLocal(lm.lon, lm.lat);
  const b = makeBuilder(cx, cz, 0.1);
  const W = 32, D = 26, H = 15;
  b.box('stoneL', W, H, D, 0, H / 2, 0);
  b.box('stoneD', W + 1.2, 1.0, D + 1.2, 0, H + 0.5, 0);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      b.box('stoneL', 6, H + 1.6, 6, sx * (W / 2 - 3), (H + 1.6) / 2, sz * (D / 2 - 3));
      b.box('stoneD', 6.8, 1.0, 6.8, sx * (W / 2 - 3), H + 2.1, sz * (D / 2 - 3));
      b.pyr('tile', 4.4, 2.4, sx * (W / 2 - 3), H + 3.8, sz * (D / 2 - 3));
    }
  }
  // central tower with pyramid roof + weather vane
  b.box('stoneL', 7.5, 23, 7.5, 0, 11.5, -D / 2 + 4.5);
  b.box('stoneD', 8.5, 1.0, 8.5, 0, 18.5, -D / 2 + 4.5);
  b.box('stoneD', 8.5, 1.0, 8.5, 0, 22.8, -D / 2 + 4.5);
  b.pyr('tile', 6.2, 4.6, 0, 25.5, -D / 2 + 4.5);
  b.box('gold', 0.25, 3.0, 0.25, 0, 29.0, -D / 2 + 4.5);
  b.box('gold', 1.6, 0.25, 0.25, 0, 29.6, -D / 2 + 4.5);
  b.box('opening', 2.0, 2.8, 0.5, 0, 20.8, -D / 2 + 0.7);
  b.discFace('opening', 1.0, 0.5, 0, 22.2, -D / 2 + 0.7, 0);
  // windows on all four facades
  for (const y of [9.6, 13.4]) {
    windowRow(b, { axis: 'z', side: -1, pos: -D / 2, y, from: -12, to: 12, step: 4.0, w: 1.7, h: 2.6 });
    windowRow(b, { axis: 'z', side: 1, pos: D / 2, y, from: -12, to: 12, step: 4.0, w: 1.7, h: 2.6 });
    windowRow(b, { axis: 'x', side: -1, pos: -W / 2, y, from: -9, to: 9, step: 4.5, w: 1.7, h: 2.6 });
    windowRow(b, { axis: 'x', side: 1, pos: W / 2, y, from: -9, to: 9, step: 4.5, w: 1.7, h: 2.6 });
  }
  // baroque stone portal (front)
  const fz = -D / 2;
  b.box('stoneM', 6.4, 9.4, 1.4, 0, 4.7, fz - 0.4);
  b.box('darkWood', 3.4, 5.8, 0.7, 0, 2.9, fz - 1.15);
  b.discFace('darkWood', 1.7, 0.7, 0, 5.8, fz - 1.15, 0);
  b.box('stoneD', 7.2, 0.8, 1.7, 0, 9.6, fz - 0.4);
  b.pediment('stoneD', 6.0, 2.2, 1.5, 0, 10.0, fz - 0.3);
  b.box('stoneM', 2.2, 2.4, 0.7, 0, 13.4, fz - 0.5);
  const roofGeo = new THREE.ConeGeometry(1, 1, 4);
  roofGeo.rotateY(Math.PI / 4);
  roofGeo.scale((W - 1) / Math.SQRT2, 4.2, (D - 1) / Math.SQRT2);
  roofGeo.translate(0, H + 3.2, 1.0);
  const g = b.finish(M);
  const roof = new THREE.Mesh(roofGeo, M.tile);
  roof.castShadow = true;
  g.add(roof);
  landmarksGroup.add(g);
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

export function buildExtraLandmarks(landmarksList, landmarksGroup) {
  const glassMats = [];
  const M = createMaterials(glassMats);
  const byId = Object.fromEntries((landmarksList || []).map(l => [l.id, l]));
  const builders = {
    plaza_toros: (lm) => plazaToros(lm, M, landmarksGroup, glassMats),
    atarazanas: (lm) => atarazanas(lm, M, landmarksGroup),
    ayuntamiento: (lm) => ayuntamiento(lm, M, landmarksGroup),
    aduana: (lm) => aduana(lm, M, landmarksGroup),
    victoria: (lm) => victoria(lm, M, landmarksGroup),
    santiago: (lm) => santiago(lm, M, landmarksGroup),
    cervantes: (lm) => cervantes(lm, M, landmarksGroup),
    concepcion: (lm) => concepcion(lm, M, landmarksGroup),
    episcopal: (lm) => episcopal(lm, M, landmarksGroup),
    pompidou: (lm) => pompidou(lm, M, landmarksGroup, glassMats),
    rosaleda: (lm) => rosaleda(lm, M, landmarksGroup),
    san_felipe_neri: (lm) => sanFelipeNeri(lm, M, landmarksGroup),
    san_juan: (lm) => sanJuan(lm, M, landmarksGroup),
    esperanza: (lm) => esperanza(lm, M, landmarksGroup),
    merced: (lm) => merced(lm, M, landmarksGroup),
    casa_picasso: (lm) => casaPicasso(lm, M, landmarksGroup),
    thyssen: (lm) => thyssen(lm, M, landmarksGroup),
    cac: (lm) => cac(lm, M, landmarksGroup),
    cementerio_ingles: (lm) => cementerioIngles(lm, M, landmarksGroup),
    fuerte_san_lorenzo: (lm) => fuerteSanLorenzo(lm, M, landmarksGroup),
    picasso_museum: (lm) => picassoMuseum(lm, M, landmarksGroup)
  };
  let built = 0;
  for (const [id, fn] of Object.entries(builders)) {
    const lm = byId[id];
    if (!lm) continue;
    fn(lm);
    built++;
  }
  landmarksGroup.userData = landmarksGroup.userData || {};
  landmarksGroup.userData.glassMats = (landmarksGroup.userData.glassMats || []).concat(glassMats);
  console.log(`Extra landmarks: ${built} models built.`);
}
