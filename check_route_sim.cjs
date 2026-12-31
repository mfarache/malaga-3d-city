const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--use-angle=metal', '--enable-gpu'] });
  const p = await b.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message.slice(0, 300)));
  await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForFunction('window.__malaga', { timeout: 120000 });
  await p.waitForFunction('window.__malaga.liveLayer.buses.size > 0', { timeout: 60000 });

  // three samples 10 s apart: dRender should keep advancing for moving buses
  const drift = await p.evaluate(async () => {
    const L = window.__malaga.liveLayer;
    const bs = [...L.buses.values()].filter(b => b.route).slice(0, 3);
    const out = [];
    for (let k = 0; k < 3; k++) {
      out.push(bs.map(b => ({ d: +b.dRender.toFixed(0), moving: b.moving, yaw: +b.yaw.toFixed(2) })));
      await new Promise(r => setTimeout(r, 10000));
    }
    return out;
  });
  for (const [i, s] of drift.entries()) console.log(`t=${i * 10}s`, JSON.stringify(s));
  console.log('errors:', errs.length, errs.slice(0, 5));
  await b.close();
})();
