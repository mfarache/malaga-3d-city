const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--use-gl=angle'] });
  const page = await browser.newPage();
  page.on('pageerror', e => console.log('[err]', e.message));
  await page.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction('window.__malaga', { timeout: 120000 });
  await page.evaluate(() => { document.querySelector('#landing')?.remove(); window.__malaga.toggleMoto(true); });
  await page.waitForFunction('window.__malaga.motoState.loaded', { timeout: 20000 }).catch(() => {});
  // spawn on the longest traffic lane, aligned with its tangent
  const info = await page.evaluate(() => {
    const m = window.__malaga;
    const lane = m.traffic.lanes.reduce((a, b) => (b.len > a.len ? b : a));
    const s = m.motoState;
    s.pos.copy(lane.pts[0]);
    const d = lane.pts[1].clone().sub(lane.pts[0]).normalize();
    s.yaw = Math.atan2(d.x, d.z);
    s.speed = 0;
    return { len: +lane.len.toFixed(0), highway: lane.highway };
  });
  console.log('spawned on lane:', JSON.stringify(info));
  await page.keyboard.down('KeyW');
  const speeds = [];
  for (let i = 0; i < 10; i++) {
    await new Promise(r => setTimeout(r, 1000));
    speeds.push(await page.evaluate(() => +(window.__malaga.motoState.speed * 3.6).toFixed(0)));
  }
  await page.keyboard.up('KeyW');
  console.log('km/h over 10s throttle:', JSON.stringify(speeds));
  await browser.close();
})();
