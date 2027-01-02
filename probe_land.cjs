const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--use-angle=metal', '--enable-gpu'] });
  const p = await b.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  for (const [w, h, name] of [[340, 750, 'narrow'], [1280, 800, 'desktop']]) {
    await p.setViewport({ width: w, height: h });
    await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 90000 });
    await new Promise(r => setTimeout(r, 4500));
    const r = await p.evaluate(() => {
      const sel = document.querySelector('.landing-lang').getBoundingClientRect();
      const brand = document.querySelector('.landing-brand').getBoundingClientRect();
      const status = document.querySelector('#landing-status').getBoundingClientRect();
      const footer = document.querySelector('.landing-footer').getBoundingClientRect();
      return {
        langVsBrand: sel.bottom > brand.top && sel.left < brand.right,
        gap: Math.round(footer.top - status.bottom)
      };
    });
    console.log(name.padEnd(8), JSON.stringify(r));
    if (name === 'narrow') await p.screenshot({ path: '/tmp/land_narrow2.png' });
  }
  console.log('errors:', errs.length, errs.slice(0, 3));
  await b.close();
})();
