// Debug: enumerate named harbor objects + bboxes, screenshots of the basin.
const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--use-angle=metal', '--enable-gpu'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 720 });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message.slice(0, 300)));
  await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForFunction('window.__malaga', { timeout: 120000 });
  await new Promise(r => setTimeout(r, 8000));

  // Enumerate named objects near the marina basin (x 250-900, z 300-1100)
  const objs = await p.evaluate(() => {
    const M = window.__malaga;
    const V3 = M.camera.position.constructor;
    const out = [];
    M.scene.traverse(o => {
      if (!o.name) return;
      let bb = null;
      if (o.isMesh && o.geometry) {
        o.geometry.computeBoundingBox();
        if (o.geometry.boundingBox) {
          const b2 = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
          const c = b2.getCenter(new V3()), s = b2.getSize(new V3());
          bb = { c: [Math.round(c.x), Math.round(c.y), Math.round(c.z)], s: [Math.round(s.x), Math.round(s.y), Math.round(s.z)] };
        }
      }
      if (!bb) {
        const c = o.getWorldPosition(new V3());
        bb = { c: [Math.round(c.x), Math.round(c.y), Math.round(c.z)], s: [0, 0, 0] };
      }
      const [cx, , cz] = bb.c;
      if (cx > 200 && cx < 950 && cz > 250 && cz < 1200) {
        out.push({ name: o.name, type: o.type, c: bb.c, s: bb.s, vis: o.visible });
      }
    });
    return out;
  });
  console.log(JSON.stringify(objs));

  // Muelle Uno landmark + terrain probes along the quay edge
  const probes = await p.evaluate(() => {
    const M = window.__malaga;
    const lm = (M.cityResult?.landmarks || []).find(l => l.id === 'muelle_uno');
    return { muelle: lm ? [lm.lon, lm.lat] : null };
  });
  console.log('muelle landmark:', JSON.stringify(probes));

  // Screenshot matching user's angle: from the sea looking north at the basin
  await p.evaluate(() => {
    const M = window.__malaga;
    M.camera.position.set(640, 180, 1450);
    M.controls.target.set(620, 0, 650);
    M.controls.update();
  });
  await new Promise(r => setTimeout(r, 1200));
  await p.screenshot({ path: '/tmp/marina_user_view.png' });
  console.log('errors:', errs.length, errs.slice(0, 5));
  await b.close();
})();
