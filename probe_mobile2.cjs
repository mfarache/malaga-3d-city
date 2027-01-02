// Mobile viewport: open the ☰ menu, check the "Málaga Metro" layer toggle,
// expect the sidebar drawer to slide in listing metro stations.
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

  // open the ☰ menu and check the metro layer toggle (lives in menu on mobile)
  await p.tap('#btn-menu');
  await new Promise(r => setTimeout(r, 600));
  await p.screenshot({ path: '/tmp/m2_1_menu.png' });
  await p.evaluate(() => {
    const cb = document.querySelector('#toggle-metro');
    cb.click(); // change event
  });
  await new Promise(r => setTimeout(r, 900));
  const st = await p.evaluate(() => ({
    menuOpen: window.__malaga.ui.menuOpen,
    collapsed: document.querySelector('#malaga-sidebar').classList.contains('collapsed'),
    cards: document.querySelectorAll('#poi-list .poi-card').length,
    active: window.__malaga.ui.activeService,
    chipActive: !!document.querySelector('#service-chips [data-service="metro"].active')
  }));
  console.log('after metro toggle:', JSON.stringify(st));
  await p.screenshot({ path: '/tmp/m2_2_after.png' });
  console.log('errors:', errs.length, errs.slice(0, 5));
  await b.close();
})();
