// Weather probe: waits for the progressive build, cycles forced modes,
// screenshots each, and reports the applied weather state + FX visibility.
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
    // high aerial view over the city — same vantage as the reported shot
    const m = window.__malaga;
    m.camera.position.set(-250, 520, -950);
    m.controls.target.set(300, 30, -200);
    m.controls.update();
  });
  await new Promise((r) => setTimeout(r, 400));

  for (const mode of ['rain', 'snow', 'storm', 'clear', 'live']) {
    await page.evaluate((m) => window.__malaga.setWeather(m), mode);
    await new Promise((r) => setTimeout(r, 5000)); // let fx fade in
    const st = await page.evaluate(() => {
      const m = window.__malaga;
      const w = m.wxState();
      const grp = m.scene.getObjectByName('malaga_weather');
      const wet = m.sunRaysPass ? null : null;
      return {
        mode: w.mode,
        precip: w.applied.precip, precipI: +w.applied.precipI.toFixed(2),
        dim: +w.applied.dim.toFixed(2), cloud: +w.applied.cloud.toFixed(2),
        wet: +w.applied.wet.toFixed(2), storm: +w.applied.storm.toFixed(2),
        kids: grp ? grp.children.map((c) => `${c.type}:${c.visible}`).join(' ') : 'no group',
        live: w.live ? { code: w.live.code, temp: w.live.temp, wind: w.live.wind } : null,
        chip: document.querySelector('#weather-chip')?.textContent
      };
    });
    console.log(mode, '→', JSON.stringify(st));
    await page.screenshot({ path: `/tmp/wx_${mode}.png` });
  }

  // oblique rooftop view — open air volume where particles must show
  await page.evaluate(() => {
    const m = window.__malaga;
    m.camera.position.set(240, 60, -330);
    m.controls.target.set(330, 12, -170);
    m.controls.update();
  });
  for (const mode of ['rain', 'snow']) {
    await page.evaluate((m) => window.__malaga.setWeather(m), mode);
    await new Promise((r) => setTimeout(r, 4000));
    await page.screenshot({ path: `/tmp/wx_street_${mode}.png` });
  }
  console.log('errors:', errors.length ? errors : 'none');
  await browser.close();
})().catch((e) => { console.error('PROBE FAILED:', e); process.exit(1); });
