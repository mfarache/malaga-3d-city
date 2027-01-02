const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--use-angle=metal', '--enable-gpu'] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForFunction('window.__malaga', { timeout: 120000 });
  await new Promise(r => setTimeout(r, 8000));
  await p.tap('#landing-enter');
  await new Promise(r => setTimeout(r, 1200));
  await p.tap('#btn-menu');
  await new Promise(r => setTimeout(r, 500));
  // toggle metro off then on (it starts checked)
  await p.evaluate(() => {
    const cb = document.querySelector('#toggle-metro');
    cb.checked = false; cb.dispatchEvent(new Event('change'));
    cb.checked = true; cb.dispatchEvent(new Event('change'));
  });
  await new Promise(r => setTimeout(r, 900));
  const st = await p.evaluate(() => ({
    menuOpen: window.__malaga.ui.menuOpen,
    collapsed: document.querySelector('#malaga-sidebar').classList.contains('collapsed'),
    cards: document.querySelectorAll('#poi-list .poi-card').length,
    active: window.__malaga.ui.activeService,
    chipActive: !!document.querySelector('#service-chips [data-service="metro"].active')
  }));
  console.log('metro off->on:', JSON.stringify(st));
  await p.screenshot({ path: '/tmp/m3_after.png' });
  console.log('errors:', errs.length, errs.slice(0, 5));
  await b.close();
})();
