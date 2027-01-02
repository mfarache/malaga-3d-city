// Per-object draw/triangle audit at street level: who owns the 23M tris?
const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--use-angle=metal', '--enable-gpu', '--disable-frame-rate-limit'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 800 });
  await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForFunction('window.__malaga && window.__malaga.scene', { timeout: 120000 });
  await new Promise(r => setTimeout(r, 25000));

  const rows = await p.evaluate(async () => {
    const M = window.__malaga;
    M.camera.position.set(0, 60, 250); M.controls.target.set(0, 30, -100); M.controls.update();
    const f = () => new Promise(r => requestAnimationFrame(r));
    for (let i = 0; i < 10; i++) await f();

    // Frustum planes from proj*view (Gribb/Hartmann), no THREE needed.
    const cam = M.camera;
    cam.updateMatrixWorld();
    const e = (m) => m.elements;
    const pv = new (cam.projectionMatrix.constructor)().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    const a = pv.elements;
    const planes = [
      [a[3] + a[0], a[7] + a[4], a[11] + a[8], a[15] + a[12]],
      [a[3] - a[0], a[7] - a[4], a[11] - a[8], a[15] - a[12]],
      [a[3] + a[1], a[7] + a[5], a[11] + a[9], a[15] + a[13]],
      [a[3] - a[1], a[7] - a[5], a[11] - a[9], a[15] - a[13]],
      [a[3] + a[2], a[7] + a[6], a[11] + a[10], a[15] + a[14]],
      [a[3] - a[2], a[7] - a[6], a[11] - a[10], a[15] - a[14]],
    ].map(p => { const l = Math.hypot(p[0], p[1], p[2]); return [p[0] / l, p[1] / l, p[2] / l, p[3] / l]; });
    const inFrustum = (o) => {
      const g = o.geometry;
      if (!g.boundingSphere) g.computeBoundingSphere?.();
      const s = g.boundingSphere;
      if (!s) return true;
      const m = e(o.matrixWorld);
      const cx = s.center.x * m[0] + s.center.y * m[4] + s.center.z * m[8] + m[12];
      const cy = s.center.x * m[1] + s.center.y * m[5] + s.center.z * m[9] + m[13];
      const cz = s.center.x * m[2] + s.center.y * m[6] + s.center.z * m[10] + m[14];
      const r = s.radius * Math.max(Math.hypot(m[0], m[1], m[2]), Math.hypot(m[4], m[5], m[6]), Math.hypot(m[8], m[9], m[10]));
      for (const [x, y, z, w] of planes) if (x * cx + y * cy + z * cz + w < -r) return false;
      return true;
    };

    const groups = {};
    // The renderer skips children of invisible parents — mimic that by
    // walking with an inherited-visibility flag instead of traverse().
    (function walk(o, parentVisible) {
      const vis = parentVisible && o.visible;
      if (!vis) return;
      if (o.isMesh || o.isInstancedMesh || o.isSkinnedMesh) {
        if (o.frustumCulled && !inFrustum(o)) return;
      const base = o.geometry.index ? o.geometry.index.count / 3 : o.geometry.attributes.position.count / 3;
      const n = base * (o.isInstancedMesh ? o.count : 1);
      const key = (o.name || 'unnamed').replace(/_?\d+.*$/, '').replace(/\|.*$/, '') || 'unnamed';
      const g = groups[key] || (groups[key] = { tris: 0, objs: 0, noCull: false });
      g.tris += n; g.objs++; g.noCull = g.noCull || !o.frustumCulled;
      }
      for (const c of o.children) walk(c, vis);
    })(M.scene, true);
    return { groups: Object.entries(groups).map(([k, v]) => ({ k, objs: v.objs, tris: Math.round(v.tris), noCull: v.noCull })).sort((a, b) => b.tris - a.tris) };
  });
  let total = 0;
  for (const r of rows.groups.slice(0, 45)) {
    total += r.tris;
    console.log(`${String(r.tris).padStart(9)} tris  ${String(r.objs).padStart(4)} objs  ${r.noCull ? 'NOCULL ' : ''}${r.k}`);
  }
  console.log('audited tris:', total);
  await b.close();
})();
