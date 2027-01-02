// Verification shots: close-up at the previously-buried van + the user's wide view.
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
  });

  // Shot 1: close-up at the van spot (705.9, 81.9), from the SE looking NW
  await p.evaluate(() => {
    const m = window.__malaga;
    m.camera.position.set(705.9 + 30, 8.8 + 12, 81.9 + 30);
    m.controls.target.set(705.9, 9.5, 81.9);
    m.controls.update();
  });
  await new Promise(r => setTimeout(r, 800));
  await p.screenshot({ path: '/tmp/verify_van.png' });

  // Shot 2: user's framing — from south over the port, looking north across
  // Paseo de los Curas toward Gibralfaro (~elevated)
  await p.evaluate(() => {
    const m = window.__malaga;
    const [cx, cz] = m.projectToLocal(-4.4165, 36.7135);
    const [tx, tz] = m.projectToLocal(-4.4120, 36.7220);
    m.camera.position.set(cx, m.getTerrainElevation(cx, cz) + 60, cz);
    m.controls.target.set(tx, m.getTerrainElevation(tx, tz) + 10, tz);
    m.controls.update();
  });
  await new Promise(r => setTimeout(r, 800));
  await p.screenshot({ path: '/tmp/verify_wide.png' });

  // Shot 3: north edge of ortho rect — the worst bulge zone (x~1800, z~-2120)
  await p.evaluate(() => {
    const m = window.__malaga;
    m.camera.position.set(1800, 80, -1900);
    m.controls.target.set(1820, 30, -2140);
    m.controls.update();
  });
  await new Promise(r => setTimeout(r, 800));
  await p.screenshot({ path: '/tmp/verify_northedge.png' });

  console.log('errors:', errs.length, errs.slice(0, 5));
  await b.close();
})();
