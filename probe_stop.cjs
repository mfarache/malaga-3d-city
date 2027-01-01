// Bus-stop picking probe: aim at a real EMT stop sign, click it, check HUD.
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--window-size=1400,900', '--use-gl=angle'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  const errors = [];
  page.on('pageerror', (e) => errors.push('page: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

  await page.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction('window.__malaga', { timeout: 120000 });
  await page.evaluate(() => {
    document.querySelector('.landing')?.remove();
    document.querySelector('#landing')?.remove();
  });

  // Pick a stop with several lines; place the camera 18 m from its sign
  const shot = await page.evaluate(() => {
    const m = window.__malaga;
    const mesh = m.serviceLayers.bus.children[0]; // poles (signs is [1])
    const items = mesh.userData.items;
    const stop = items.find((s) => (s.lines || []).length >= 4) || items[0];
    const [x, z] = m.projectToLocal(stop.coordinates[0], stop.coordinates[1]);
    const elev = m.getTerrainElevation(x, z);
    m.camera.position.set(x + 12, elev + 6.5, z + 12);
    m.controls.target.set(x, elev + 2.4, z);
    m.controls.update();
    return { name: stop.name, lines: stop.lines, x, z, elev };
  });
  await new Promise((r) => setTimeout(r, 700));

  // Project the sign (≈2.9 m above terrain) to screen space and click it
  const px = await page.evaluate((s) => {
    const m = window.__malaga;
    const V3 = m.controls.target.constructor;
    const p = new V3(s.x, s.elev + 2.9, s.z).project(m.camera);
    return { x: (p.x + 1) / 2 * innerWidth, y: (-p.y + 1) / 2 * innerHeight };
  }, shot);
  await page.mouse.click(px.x, px.y);
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: '/tmp/stop_hud.png' });
  const hud = await page.evaluate(() => {
    const el = document.querySelector('#service-hud');
    return { visible: el && !el.classList.contains('hidden'), text: el?.textContent?.trim() || null };
  });
  console.log('stop:', JSON.stringify({ name: shot.name, lines: shot.lines }));
  console.log('hud :', JSON.stringify(hud));

  // click empty sky → HUD should clear
  await page.mouse.click(700, 120);
  await new Promise((r) => setTimeout(r, 300));
  const cleared = await page.evaluate(() => document.querySelector('#service-hud').classList.contains('hidden'));
  console.log('cleared after empty click:', cleared);
  console.log('errors:', errors.length ? errors : 'none');
  await browser.close();
})().catch((e) => { console.error('PROBE FAILED:', e); process.exit(1); });
