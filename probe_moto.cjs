// Moto ride-mode probe: spawn the scooter, accelerate, steer, brake,
// verify terrain-following chase cam, hint pill, and Esc exit.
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

  await page.evaluate(() => {
    document.querySelector('.landing')?.classList.add('hidden');
    document.querySelector('#landing')?.remove();
  });
  await new Promise((r) => setTimeout(r, 500));

  // ---- SPAWN ----
  const spawn = await page.evaluate(() => {
    const m = window.__malaga;
    // aim the camera at a downtown area with streets before spawning
    m.camera.position.set(-1390, 60, -770);
    m.controls.target.set(-1390, 5, -770);
    m.controls.update();
    m.toggleMoto(true);
    const s = m.motoState;
    return {
      moto: m.isMoto(), ctrl: m.controls.enabled,
      pos: s.pos.toArray().map((v) => +v.toFixed(1)),
      hint: !document.querySelector('#moto-hint').classList.contains('hidden') ||
        getComputedStyle(document.querySelector('#moto-hint')).display !== 'none',
      btn: document.querySelector('#btn-moto')?.classList.contains('active')
    };
  });
  console.log('spawn:', JSON.stringify(spawn));

  // wait for the GLB to land
  await page.waitForFunction('window.__malaga.motoState.loaded', { timeout: 20000 })
    .catch(() => console.log('WARN: GLB did not load in 20s — screenshots show fallback'));
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: '/tmp/moto_spawn.png' });

  // ---- ACCELERATE ----
  const p0 = await page.evaluate(() => window.__malaga.motoState.pos.toArray());
  await page.keyboard.down('KeyW');
  await new Promise((r) => setTimeout(r, 3500));
  const s1 = await page.evaluate(() => {
    const m = window.__malaga;
    return { speed: +m.motoState.speed.toFixed(2), pos: m.motoState.pos.toArray(), y: +m.motoState.pos.y.toFixed(2) };
  });
  const moved1 = Math.hypot(s1.pos[0] - p0[0], s1.pos[2] - p0[2]);
  console.log(`after 3.5s throttle: speed=${s1.speed} m/s, moved=${moved1.toFixed(1)}m, groundY=${s1.y}`);
  await page.screenshot({ path: '/tmp/moto_ride.png' });

  // ---- STEER LEFT while rolling ----
  const yaw0 = await page.evaluate(() => window.__malaga.motoState.yaw);
  await page.keyboard.down('KeyA');
  await new Promise((r) => setTimeout(r, 900));
  await page.keyboard.up('KeyA');
  const yaw1 = await page.evaluate(() => window.__malaga.motoState.yaw);
  console.log(`steer: yaw ${yaw0.toFixed(2)} → ${yaw1.toFixed(2)} (Δ${(yaw1 - yaw0).toFixed(2)})`);

  // ---- BRAKE ----
  await page.keyboard.up('KeyW');
  await page.keyboard.down('KeyS');
  await new Promise((r) => setTimeout(r, 1500));
  const s2 = await page.evaluate(() => +window.__malaga.motoState.speed.toFixed(2));
  console.log(`after 1.5s brake: speed=${s2} m/s (was ${s1.speed})`);
  await page.keyboard.up('KeyS');

  // ---- ROLL to stop + settle ----
  await new Promise((r) => setTimeout(r, 1500));
  const s3 = await page.evaluate(() => +window.__malaga.motoState.speed.toFixed(2));
  await page.screenshot({ path: '/tmp/moto_stop.png' });
  console.log(`settled speed=${s3} m/s`);

  // ---- ESC EXIT ----
  await page.keyboard.press('Escape');
  await new Promise((r) => setTimeout(r, 400));
  const exit = await page.evaluate(() => ({
    moto: window.__malaga.isMoto(),
    ctrl: window.__malaga.controls.enabled,
    btn: document.querySelector('#btn-moto')?.classList.contains('active')
  }));
  console.log('after Esc:', JSON.stringify(exit));

  console.log('errors:', errors.length ? errors : 'none');
  await browser.close();
})().catch((e) => { console.error('PROBE FAILED:', e); process.exit(1); });
