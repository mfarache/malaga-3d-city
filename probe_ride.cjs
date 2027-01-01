// Boot + ride-mode probe: waits for the progressive build to finish,
// picks a live bus + a live vessel, starts ride mode on each, and checks
// the camera actually tracks the vehicle.
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--window-size=1400,900', '--use-gl=angle'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  const errors = [];
  page.on('pageerror', (e) => errors.push('page: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

  const t0 = Date.now();
  await page.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction('window.__malaga', { timeout: 120000 });
  console.log(`built at t=${((Date.now() - t0) / 1000).toFixed(1)}s`);

  // skip the landing overlay
  await page.evaluate(() => {
    document.querySelector('.landing')?.classList.add('hidden');
    document.querySelector('#landing')?.remove();
  });
  await new Promise((r) => setTimeout(r, 500));

  // ---- BUS RIDE ----
  const busInfo = await page.evaluate(() => {
    const m = window.__malaga;
    const [id, b] = [...m.liveLayer.buses.entries()].find(([, b]) => b.route && b.moving) ||
      [...m.liveLayer.buses.entries()][0] || [];
    if (!id) return null;
    m.startRide('bus', id);
    return { id, line: b.line, moving: !!b.moving, hasRoute: !!b.route };
  });
  console.log('bus ride:', JSON.stringify(busInfo));
  if (busInfo) {
    await new Promise((r) => setTimeout(r, 1200));
    const s1 = await page.evaluate(() => ({
      ride: window.__malaga.isRide(),
      cam: window.__malaga.camera.position.toArray().map((v) => +v.toFixed(1)),
      ctrl: window.__malaga.controls.enabled
    }));
    await new Promise((r) => setTimeout(r, 4000));
    const s2 = await page.evaluate(() => ({
      ride: window.__malaga.isRide(),
      cam: window.__malaga.camera.position.toArray().map((v) => +v.toFixed(1))
    }));
    console.log('bus cam t+1.2s:', JSON.stringify(s1), '→ t+5.2s:', JSON.stringify(s2.cam));
    const moved = Math.hypot(s2.cam[0] - s1.cam[0], s2.cam[2] - s1.cam[2]);
    console.log(`ride active=${s2.ride}, controls.enabled=${s1.ctrl}, camera drift=${moved.toFixed(1)}m`);
    await page.screenshot({ path: '/tmp/ride_bus.png' });
    await page.evaluate(() => window.__malaga.endRide());
  }

  // ---- SHIP RIDE ----
  const shipInfo = await page.evaluate(() => {
    const m = window.__malaga;
    const all = [...m.liveLayer.ships.entries()];
    // prefer a cruise ship, else the biggest vessel available
    const [id, s] = all.find(([, s]) => s.cls === 'cruise-ship') ||
      all.sort((a, b) => (b[1].len || 0) - (a[1].len || 0))[0] || [];
    if (!id) return null;
    m.startRide('ship', id);
    return { id, name: s.name, cls: s.cls, len: s.len, topY: s.topY };
  });
  console.log('ship ride:', JSON.stringify(shipInfo));
  if (shipInfo) {
    await new Promise((r) => setTimeout(r, 2500));
    const s = await page.evaluate(() => ({
      ride: window.__malaga.isRide(),
      cam: window.__malaga.camera.position.toArray().map((v) => +v.toFixed(1))
    }));
    console.log('ship cam:', JSON.stringify(s));
    await page.screenshot({ path: '/tmp/ride_ship.png' });
    await page.evaluate(() => window.__malaga.endRide());
  }

  // ride HUD + Esc exit path
  const hud = await page.evaluate(() => {
    const m = window.__malaga;
    const [id] = [...m.liveLayer.buses.keys()] || [];
    if (!id) return null;
    m.startRide('bus', id);
    const hudEl = document.querySelector('#ride-hud');
    return { visible: hudEl && !hudEl.classList.contains('hidden'), label: hudEl?.querySelector('.ride-label')?.textContent };
  });
  console.log('ride HUD:', JSON.stringify(hud));
  await new Promise((r) => setTimeout(r, 300));
  await page.keyboard.press('Escape');
  await new Promise((r) => setTimeout(r, 300));
  const esc = await page.evaluate(() => ({
    ride: window.__malaga.isRide(),
    ctrl: window.__malaga.controls.enabled,
    hudHidden: document.querySelector('#ride-hud')?.classList.contains('hidden')
  }));
  console.log('after Esc:', JSON.stringify(esc));

  // ---- 3D CLICK-PICK a bus ----
  const pick = await page.evaluate(() => {
    const m = window.__malaga;
    const [id, b] = [...m.liveLayer.buses.entries()][0] || [];
    if (!id) return null;
    m.camera.position.set(b.cx + 16, b.y + 10, b.cz + 16);
    m.controls.target.set(b.cx, b.y + 1.5, b.cz);
    m.controls.update();
    return { id, line: b.line };
  });
  await new Promise((r) => setTimeout(r, 250));
  const pt = await page.evaluate((id) => {
    const m = window.__malaga;
    const b = m.liveLayer.buses.get(id);
    if (!b) return null;
    const v = m.camera.position.clone().set(b.cx, b.y + 1.4, b.cz).project(m.camera);
    const cv = document.querySelector('#app canvas') || document.querySelector('canvas');
    const r = cv.getBoundingClientRect();
    return { x: (v.x + 1) / 2 * r.width + r.left, y: (1 - v.y) / 2 * r.height + r.top };
  }, pick?.id);
  if (pt) {
    await page.mouse.click(pt.x, pt.y);
    await new Promise((r) => setTimeout(r, 400));
    const res = await page.evaluate(() => ({
      hud: !document.querySelector('#bus-hud')?.classList.contains('hidden'),
      hudText: document.querySelector('#bus-hud')?.textContent?.trim()?.slice(0, 80),
      rideBtn: !!document.querySelector('#bus-hud .ship-ride')
    }));
    console.log(`3D bus pick (${pick?.id}):`, JSON.stringify(res));
    await page.screenshot({ path: '/tmp/bus_pick.png' });
  } else {
    console.log('3D bus pick: could not project bus', pick?.id);
  }

  console.log('errors:', errors.length ? errors : 'none');
  await browser.close();
})().catch((e) => { console.error('PROBE FAILED:', e); process.exit(1); });
