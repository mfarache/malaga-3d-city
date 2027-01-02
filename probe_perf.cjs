// Steady-state renderer.info at overview + street level: the "check
// renderer.info first" diagnostic — calls vs triangles, per the perf tips.
// Camera settles 10 frames before sampling so the on-demand shadow map
// re-render does not leak into the counts.
const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--use-angle=metal', '--enable-gpu', '--disable-frame-rate-limit'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 800 });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForFunction('window.__malaga && window.__malaga.renderer', { timeout: 120000 });
  await new Promise(r => setTimeout(r, 25000)); // let the city stream in

  for (const [label, pos, tgt] of [
    ['overview', [1400, 1600, -1400], [0, 40, -100]],
    ['street', [0, 60, 250], [0, 30, -100]],
  ]) {
    const r = await p.evaluate(async ([pos, tgt]) => {
      const M = window.__malaga;
      M.camera.position.set(...pos); M.controls.target.set(...tgt); M.controls.update();
      const f = () => new Promise(r => requestAnimationFrame(r));
      for (let i = 0; i < 10; i++) await f(); // settle: shadow re-render, LOD swap
      const info = M.renderer.info;
      info.autoReset = false; info.reset();
      await f();
      const out = { calls: info.render.calls, tris: info.render.triangles, geoms: info.memory.geometries, tex: info.memory.textures, progs: info.programs.length };
      info.autoReset = true;
      return out;
    }, [pos, tgt]);
    console.log(label.padEnd(10), JSON.stringify(r));
  }
  const stats = await p.evaluate(() => document.getElementById('render-stats')?.textContent);
  console.log('stats badge:', stats, '| errors:', errs.length, errs.slice(0, 3));
  await b.close();
})();
