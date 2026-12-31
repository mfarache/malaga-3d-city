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
    const cam = m.camera, ctl = m.controls;
    // off the quay looking NE along the yacht line (world coords: x east, z south)
    cam.position.set(680, 55, 700);
    ctl.target.set(585, 2, 820);
    ctl.update();
  });
  await new Promise(r => setTimeout(r, 3500));
  await p.screenshot({ path: '/tmp/yachts_a.png' });
  // closer detail pass
  await p.evaluate(() => {
    const m = window.__malaga;
    m.camera.position.set(560, 18, 760);
    m.controls.target.set(540, 3, 900);
    m.controls.update();
  });
  await new Promise(r => setTimeout(r, 3500));
  await p.screenshot({ path: '/tmp/yachts_b.png' });
  console.log(JSON.stringify({ errs }, null, 1));
  await b.close();
})();
