// Probe: measure time-to-interactive vs fully-built, screenshot the stream-in.
const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--use-angle=metal', '--enable-gpu'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 720 });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message.slice(0, 300)));
  const t0 = Date.now();
  await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 90000 });

  // Dismiss the landing like a user would, the moment the button exists
  await p.waitForSelector('#landing-enter', { timeout: 30000 });
  await p.click('#landing-enter');

  const stamps = [];
  let shots = 0;
  const tEnd = Date.now() + 90000;
  while (Date.now() < tEnd) {
    const s = await p.evaluate(() => ({
      malaga: !!window.__malaga,
      overlayHidden: document.getElementById('loading-overlay')?.classList.contains('hidden') ?? 'gone',
      status: document.getElementById('landing-status')?.textContent || document.getElementById('loader-status')?.textContent || ''
    }));
    const el = ((Date.now() - t0) / 1000).toFixed(1);
    const line = `t=${el}s overlayHidden=${s.overlayHidden} __malaga=${s.malaga} status="${s.status}"`;
    if (!stamps.length || stamps[stamps.length - 1] !== line) { console.log(line); stamps.push(line); }
    if (s.overlayHidden === true && shots === 0) { shots++; await p.screenshot({ path: '/tmp/boot_t1.png' }); }
    else if (s.malaga) break;
    else if (s.overlayHidden === true && shots === 1) { shots++; await p.screenshot({ path: '/tmp/boot_t2.png' }); }
    else if (s.overlayHidden === true && shots === 2 && +el > 5) { shots++; await p.screenshot({ path: '/tmp/boot_t3.png' }); }
    await new Promise(r => setTimeout(r, 300));
  }
  await new Promise(r => setTimeout(r, 2500));
  await p.screenshot({ path: '/tmp/boot_final.png' });
  console.log('errors:', errs.length, errs.slice(0, 8));
  await b.close();
})();
