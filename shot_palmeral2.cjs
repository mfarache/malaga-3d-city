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
    // from the basin water looking north — pergola edge-on like the photo
    m.camera.position.set(430, 6, 560);
    m.controls.target.set(440, 5, 400);
    m.controls.update();
  });
  await new Promise(r => setTimeout(r, 3000));
  await p.screenshot({ path: '/tmp/palmeral_water.png' });
  // under the canopy looking along it (the photo's exact angle)
  await p.evaluate(() => {
    const m = window.__malaga;
    m.camera.position.set(320, 3.5, 505);
    m.controls.target.set(560, 4, 415);
    m.controls.update();
  });
  await new Promise(r => setTimeout(r, 3000));
  await p.screenshot({ path: '/tmp/palmeral_under.png' });
  console.log(JSON.stringify({ errs }));
  await b.close();
})();
