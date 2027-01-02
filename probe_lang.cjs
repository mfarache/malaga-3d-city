const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--use-angle=metal', '--enable-gpu'] });
  const p = await b.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  await p.setViewport({ width: 390, height: 844 });
  await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await new Promise(r => setTimeout(r, 4000));

  // 1) Landing picker: open it, measure anchoring, pick Español
  const land = await p.evaluate(() => {
    const btn = document.querySelector('#landing-lang .lang-picker-btn');
    btn.click();
    const br = btn.getBoundingClientRect();
    const lr = document.querySelector('#landing-lang .lang-picker-list').getBoundingClientRect();
    return { btnText: btn.textContent.trim(), listTop: Math.round(lr.top - br.bottom), listLeft: Math.round(lr.left), open: true };
  });
  console.log('landing open:', JSON.stringify(land));
  await p.screenshot({ path: '/tmp/lang_land_open.png' });
  await p.evaluate(() => {
    [...document.querySelectorAll('#landing-lang .lang-picker-item')].find(i => i.dataset.lang === 'es').click();
  });
  await new Promise(r => setTimeout(r, 400));
  const after = await p.evaluate(() => ({
    btnText: document.querySelector('#landing-lang .lang-picker-btn').textContent.trim(),
    htmlLang: document.documentElement.lang,
    closed: !document.querySelector('#landing-lang .lang-picker').classList.contains('open'),
    brandText: document.querySelector('.landing-brand').textContent.slice(0, 30)
  }));
  console.log('after select:', JSON.stringify(after));

  // 2) Enter app, open the topbar picker
  await p.evaluate(() => document.querySelector('#landing-enter').click());
  await new Promise(r => setTimeout(r, 6000));
  const top = await p.evaluate(() => {
    const btn = document.querySelector('#lang-select .lang-picker-btn');
    if (!btn) return { missing: true };
    btn.click();
    const br = btn.getBoundingClientRect();
    const lr = document.querySelector('#lang-select .lang-picker-list').getBoundingClientRect();
    return { btnText: btn.textContent.trim(), gap: Math.round(lr.top - br.bottom), left: Math.round(lr.left), top: Math.round(lr.top) };
  });
  console.log('topbar open:', JSON.stringify(top));
  await p.screenshot({ path: '/tmp/lang_top_open.png' });
  console.log('errors:', errs.length, errs.slice(0, 3));
  await b.close();
})();
