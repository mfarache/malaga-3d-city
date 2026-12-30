const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({ headless: 'new', args: ['--use-angle=metal','--enable-gpu'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 800 });
  await p.goto('http://127.0.0.1:5173/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForFunction('window.__malaga', { timeout: 90000 });
  await new Promise(r => setTimeout(r, 3000));
  // Looking north (target z > camera z). Rosaleda (real NW, x=-500) should appear LEFT if correct.
  await p.evaluate(() => {
    const { camera, controls } = window.__malaga;
    controls.minDistance = 0;
    camera.position.set(0, 300, -700); controls.target.set(0, 0, 400); controls.update();
  });
  await new Promise(r => setTimeout(r, 800));
  await p.screenshot({ path: '/tmp/mirror_check.png' });
  await b.close();
  console.log('done');
})();
