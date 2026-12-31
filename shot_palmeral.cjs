const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--window-size=1400,900'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1400, height: 900 });
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:5173', { waitUntil: 'networkidle0', timeout: 120000 });
  await new Promise(r => setTimeout(r, 9000));
  await p.evaluate(() => {
    const m = window.__malaga;
    document.querySelectorAll('#explore-panel, .panel, aside').forEach(e => e.style.display = 'none');
    // eye-level along the promenade looking east — water on the right, like the photo
    m.camera.position.set(265, 6, 470);
    m.controls.target.set(500, 5, 425);
    m.controls.update();
  });
  await new Promise(r => setTimeout(r, 3000));
  await p.screenshot({ path: '/tmp/palmeral_eye.png' });
  // aerial oblique — whole sinuous canopy
  await p.evaluate(() => {
    const m = window.__malaga;
    m.camera.position.set(420, 90, 560);
    m.controls.target.set(430, 0, 430);
    m.controls.update();
  });
  await new Promise(r => setTimeout(r, 3000));
  await p.screenshot({ path: '/tmp/palmeral_air.png' });
  console.log(JSON.stringify({ errs }));
  await b.close();
})();
