// Close-up screenshots at real object positions pulled from the scene.
const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--use-angle=metal', '--enable-gpu'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 800 });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForFunction('window.__malaga', { timeout: 120000 });
  await new Promise(r => setTimeout(r, 8000));
  await p.click('#landing-enter');
  await new Promise(r => setTimeout(r, 800));
  await p.evaluate(() => {
    const m = document.querySelector('#side-menu'); if (m) m.style.display = 'none';
    document.querySelectorAll('.poi-pin').forEach(e => e.style.display = 'none');
  });

  // Snapshot positions of one instance of each interesting InstancedMesh,
  // plus skinned/regular GLB objects.
  const targets = await p.evaluate(() => {
    const m = window.__malaga;
    const out = {};
    const instPos = (mesh, i) => {
      const a = mesh.instanceMatrix.array;
      return [a[i * 16 + 12], a[i * 16 + 13], a[i * 16 + 14]];
    };
    m.scene.traverse(o => {
      if (o.isInstancedMesh && /live_buses|live_ships|malaga_traffic|traffic/i.test(o.name || '') && o.count > 0 && o.visible) {
        if (!out[o.name]) out[o.name] = instPos(o, Math.floor(o.count / 2));
      }
    });
    // a pedestrian group (VD_* skinned roots)
    let ped = null;
    m.scene.traverse(o => { if (!ped && o.isSkinnedMesh && /VD_/.test(o.name) && o.visible) { let r = o; while (r.parent && !/VD_/.test(r.parent.name || '') && r.parent !== m.scene) r = r.parent; ped = r; } });
    if (ped) { const v = new (ped.position.constructor)(); ped.getWorldPosition(v); out.pedestrian = [v.x, v.y, v.z]; }
    return out;
  });
  console.log(JSON.stringify(targets, null, 1));

  for (const [name, pos] of Object.entries(targets)) {
    const [x, y, z] = pos;
    await p.evaluate(([x, y, z]) => {
      const m = window.__malaga;
      const d = /ship/.test('x') ? 60 : 22;
      m.camera.position.set(x + 18, y + 10, z + 18);
      m.controls.target.set(x, y + 2, z);
      m.controls.update();
    }, pos);
    await new Promise(r => setTimeout(r, 700));
    // re-aim once in case the instance moved (live buses/ships)
    const cur = await p.evaluate((n) => {
      const m = window.__malaga;
      let pos = null;
      m.scene.traverse(o => {
        if (o.isInstancedMesh && o.name === n && o.count > 0) {
          const a = o.instanceMatrix.array, i = Math.floor(o.count / 2);
          pos = [a[i * 16 + 12], a[i * 16 + 13], a[i * 16 + 14]];
        }
      });
      return pos;
    }, name);
    if (cur) {
      await p.evaluate(([x, y, z]) => {
        const m = window.__malaga;
        m.camera.position.set(x + 18, y + 10, z + 18);
        m.controls.target.set(x, y + 2, z);
        m.controls.update();
      }, cur);
      await new Promise(r => setTimeout(r, 300));
    }
    await p.screenshot({ path: `/tmp/close_${name}.png` });
    console.log('saved', name);
  }
  console.log('errors:', errs.length, errs.slice(0, 5));
  await b.close();
})();
