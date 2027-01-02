// Screenshot the landmark-pin decluttering at several zoom levels.
const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--use-angle=metal', '--enable-gpu'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 800 });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForFunction('window.__malaga', { timeout: 120000 });
  await new Promise(r => setTimeout(r, 6000));
  await p.click('#landing-enter');
  await new Promise(r => setTimeout(r, 1500));
  // hide the side menu so pins are unobstructed
  await p.evaluate(() => {
    const m = document.querySelector('#side-menu');
    if (m) m.style.display = 'none';
  });

  const shots = [
    { name: 'overview', pos: [600, 700, -1400], tgt: [0, 30, 200] },   // ~1835m: tier 1 only
    { name: 'mid', pos: [300, 450, -700], tgt: [0, 30, 100] },         // ~900m: tier 1+2
    { name: 'close', pos: [230, 100, -130], tgt: [488, 60, 76] },      // ~350m: all tiers
    { name: 'street', pos: [0, 60, 250], tgt: [0, 30, -100] }          // street level
  ];
  for (const s of shots) {
    await p.evaluate((s) => {
      const m = window.__malaga;
      m.camera.position.set(...s.pos);
      m.controls.target.set(...s.tgt);
      m.controls.update();
    }, s);
    await new Promise(r => setTimeout(r, 1200));
    const counts = await p.evaluate(() => {
      const pins = [...document.querySelectorAll('.poi-pin')];
      return {
        visible: pins.filter(e => e.style.display !== 'none').length,
        labeled: pins.filter(e => e.style.display !== 'none' && !e.classList.contains('pin-dim')).length
      };
    });
    console.log(s.name.padEnd(10), JSON.stringify(counts));
    await p.screenshot({ path: `/tmp/pins_${s.name}.png` });
  }
  console.log('errors:', errs.length, errs.slice(0, 5));
  await b.close();
})();
