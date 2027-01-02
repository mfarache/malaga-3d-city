// Click "EN VIVO" -> overlay opens with bus map; click a bus -> camera flies to it.
const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--use-angle=metal', '--enable-gpu'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 800 });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message.slice(0, 300)));
  await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForFunction('window.__malaga', { timeout: 120000 });
  await new Promise(r => setTimeout(r, 8000));
  await p.click('#landing-enter');
  await new Promise(r => setTimeout(r, 1500));

  const before = await p.evaluate(() => {
    const s = document.querySelector('#live-status');
    return { status: s.textContent, buses: window.__malaga.liveLayer.buses.size };
  });
  console.log('status:', JSON.stringify(before));

  await p.click('#live-status');
  await new Promise(r => setTimeout(r, 1200));
  const overlay = await p.evaluate(() => {
    const o = document.querySelector('#live-overlay');
    const rows = document.querySelectorAll('.live-bus-row').length;
    const cv = document.querySelector('#live-map-canvas');
    return { open: !o.classList.contains('hidden'), rows, canvas: [cv.width, cv.height] };
  });
  console.log('overlay:', JSON.stringify(overlay));
  await p.screenshot({ path: '/tmp/live_map.png' });

  const camBefore = await p.evaluate(() => window.__malaga.camera.position.toArray().map(Math.round));
  await p.click('.live-bus-row');
  await new Promise(r => setTimeout(r, 2600));
  const after = await p.evaluate(() => ({
    cam: window.__malaga.camera.position.toArray().map(Math.round),
    open: !document.querySelector('#live-overlay').classList.contains('hidden')
  }));
  console.log('camBefore:', JSON.stringify(camBefore), 'after:', JSON.stringify(after));
  await p.screenshot({ path: '/tmp/live_map_flyto.png' });
  console.log('errors:', errs.length, errs.slice(0, 5));
  await b.close();
})();
