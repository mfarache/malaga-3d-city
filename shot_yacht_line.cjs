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
    // aerial looking down along the whole moored line (world coords, z south+)
    m.camera.position.set(430, 160, 900);
    m.controls.target.set(580, 0, 800);
    m.controls.update();
  });
  await new Promise(r => setTimeout(r, 3000));
  await p.screenshot({ path: '/tmp/yacht_line.png' });
  // low water-level glamour shot against the quay
  await p.evaluate(() => {
    const m = window.__malaga;
    m.camera.position.set(430, 6, 830);
    m.controls.target.set(520, 4, 790);
    m.controls.update();
  });
  await new Promise(r => setTimeout(r, 3000));
  await p.screenshot({ path: '/tmp/yacht_low.png' });
  console.log(JSON.stringify({ errs }));
  await b.close();
})();
