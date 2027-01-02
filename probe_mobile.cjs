// Mobile viewport: ☰ menu -> tap "Metro" service chip -> drawer opens with list.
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
  await p.screenshot({ path: '/tmp/mm_1_menu.png' });

  await p.tap('#menu-services [data-service="metro"]');
  await new Promise(r => setTimeout(r, 900));
  const st = await p.evaluate(() => ({
    menuOpen: window.__malaga.ui.menuOpen,
    collapsed: document.querySelector('#malaga-sidebar').classList.contains('collapsed'),
    cards: document.querySelectorAll('#poi-list .poi-card').length,
    active: window.__malaga.ui.activeService,
    firstCard: document.querySelector('#poi-list .poi-card .poi-card-title span')?.textContent
  }));
  console.log('menu chip metro:', JSON.stringify(st));
  await p.screenshot({ path: '/tmp/mm_2_list.png' });

  // tap a station card -> fly + drawer collapses
  await p.tap('#poi-list .poi-card');
  await new Promise(r => setTimeout(r, 2500));
  const st2 = await p.evaluate(() => ({
    collapsed: document.querySelector('#malaga-sidebar').classList.contains('collapsed'),
    hud: !document.querySelector('#service-hud').classList.contains('hidden')
  }));
  console.log('after card tap:', JSON.stringify(st2));
  await p.screenshot({ path: '/tmp/mm_3_flyto.png' });
  console.log('errors:', errs.length, errs.slice(0, 5));
  await b.close();
})();
