// Verification round 2: clear weather, north-edge bulge zone + a moving car close-up.
const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--use-angle=metal', '--enable-gpu'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 800 });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForFunction('window.__malaga', { timeout: 120000 });
  await new Promise(r => setTimeout(r, 9000));
  await p.click('#landing-enter').catch(() => {});
  await new Promise(r => setTimeout(r, 500));
  await p.evaluate(() => {
    for (const sel of ['#malaga-sidebar', '.poi-pins', '#layer-toggles', '.malaga-topbar', '.poi-card', '.svc-card', '.bus-card'])
      document.querySelectorAll(sel).forEach(e => e.style.display = 'none');
    const m = window.__malaga;
    if (m.setWeather) m.setWeather('clear');
  });
  await new Promise(r => setTimeout(r, 2500));

  // Shot 1: north-edge bulge zone, looking north along the rect edge
  await p.evaluate(() => {
    const m = window.__malaga;
    m.camera.position.set(1700, 140, -1700);
    m.controls.target.set(1840, 40, -2150);
    m.controls.update();
  });
  await new Promise(r => setTimeout(r, 800));
  await p.screenshot({ path: '/tmp/v2_northedge.png' });

  // Shot 2: a moving traffic car close-up (find one near the van spot area)
  const carPos = await p.evaluate(() => {
    const m = window.__malaga;
    let found = null;
    m.scene.traverse(o => {
      if (found || !o.isInstancedMesh || !/traffic_glb/.test(o.name || '') || !o.count) return;
      const a = o.instanceMatrix.array;
      for (let i = 0; i < o.count; i++) {
        const x = a[i * 16 + 12], y = a[i * 16 + 13], z = a[i * 16 + 14];
        if (Math.hypot(x - 706, z - 82) < 60) { found = [x, y, z]; return; }
      }
    });
    return found;
  });
  console.log('car at', carPos);
  if (carPos) {
    await p.evaluate(([x, y, z]) => {
      const m = window.__malaga;
      m.camera.position.set(x + 12, y + 7, z + 12);
      m.controls.target.set(x, y + 1, z);
      m.controls.update();
    }, carPos);
    await new Promise(r => setTimeout(r, 400));
    await p.screenshot({ path: '/tmp/v2_car.png' });
  }

  // Shot 3: wide view of the whole ortho edge from high up (check seams)
  await p.evaluate(() => {
    const m = window.__malaga;
    m.camera.position.set(0, 1500, 4200);
    m.controls.target.set(0, 0, 0);
    m.controls.update();
  });
  await new Promise(r => setTimeout(r, 800));
  await p.screenshot({ path: '/tmp/v2_overview.png' });

  console.log('errors:', errs.length, errs.slice(0, 5));
  await b.close();
})();
