const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--window-size=1400,900'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1400, height: 900 });
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:5173', { waitUntil: 'networkidle0', timeout: 120000 });
  await new Promise(r => setTimeout(r, 9000));
  const info = await p.evaluate(() => {
    const m = window.__malaga;
    // hide the explore panel
    document.querySelectorAll('#explore-panel, .panel, aside').forEach(e => e.style.display = 'none');
    let out = [];
    m.scene.traverse(o => {
      if (o.isInstancedMesh && (o.name === 'malaga_moored_yachts' || o.name === 'malaga_superyachts')) {
        const mtx = new o.matrixWorld.constructor();
        const pos = new o.position.constructor();
        const q = new o.quaternion.constructor();
        const s = new o.scale.constructor();
        for (let i = 0; i < Math.min(o.count, 30); i++) {
          o.getMatrixAt(i, mtx);
          mtx.decompose(pos, q, s);
          out.push({ n: o.name, i, x: +pos.x.toFixed(1), y: +pos.y.toFixed(1), z: +pos.z.toFixed(1), s: +s.x.toFixed(2) });
        }
      }
    });
    return out;
  });
  console.log(JSON.stringify(info));
  // world = -z for waterfront group; take a mid one + a superyacht
  const ys = info.filter(v => v.n === 'malaga_moored_yachts');
  const sp = info.filter(v => v.n === 'malaga_superyachts');
  const t1 = ys[Math.floor(ys.length / 2)];
  const t2 = sp[0];
  const shoot = async (t, name, dx, dy, dz) => {
    await p.evaluate((t, dx, dy, dz) => {
      const m = window.__malaga;
      // authored z = -world z
      m.camera.position.set(t.x + dx, dy, -t.z + dz);
      m.controls.target.set(t.x, 2.5, -t.z);
      m.controls.update();
    }, t, dx, dy, dz);
    await new Promise(r => setTimeout(r, 3000));
    await p.screenshot({ path: `/tmp/${name}.png` });
  };
  await shoot(t1, 'yacht_close1', 25, 10, -30);
  await shoot(t1, 'yacht_close2', -30, 8, 20);
  if (t2) await shoot(t2, 'super_close', 35, 14, -35);
  console.log(JSON.stringify({ errs }));
  await b.close();
})();
