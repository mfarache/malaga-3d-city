const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--window-size=1400,900', '--use-gl=angle'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction('window.__malaga', { timeout: 120000 });
  await page.evaluate(() => {
    document.querySelector('#landing')?.remove();
    document.querySelectorAll('.poi-pin').forEach(e => e.style.display = 'none');
    const m = window.__malaga;
    m.setWeather('clear');
    m.camera.position.set(-1390, 60, -770);
    m.controls.target.set(-1390, 5, -770);
    m.controls.update();
    m.toggleMoto(true);
  });
  await page.waitForFunction('window.__malaga.motoState.loaded', { timeout: 30000 });
  await page.evaluate(() => {
    const m = window.__malaga;
    m.motoState.pos.set(-420, 5, -300); m.motoState.yaw = 0; m.motoState.speed = 0;
  });
  await new Promise(r => setTimeout(r, 2000));
  const p = await page.evaluate(() => {
    const m = window.__malaga;
    m.toggleMoto(false);
    m.scene.getObjectByName('malaga_moto').visible = true;
    m.controls.minDistance = 0.2;
    const s = m.motoState;
    // dump key joint world positions for numeric check
    const rig = m.scene.getObjectByName('malaga_moto').userData.rider;
    const j = {};
    if (rig) {
      for (const n of ['Hips','LeftHand','RightHand','LeftFoot','RightFoot','Head','LeftArm','LeftForeArm','RightForeArm','LeftLeg','RightLeg','LeftShoulder']) {
        const b = rig.getObjectByName(n);
        if (b) { const v = b.getWorldPosition(new (Object.getPrototypeOf(b.position).constructor)()); j[n] = [+(v.x-s.pos.x).toFixed(2), +(v.y-s.pos.y).toFixed(2), +(v.z-s.pos.z).toFixed(2)]; }
      }
    }
    return { p: [s.pos.x, s.pos.y, s.pos.z], joints: j };
  });
  console.log(JSON.stringify(p.joints));
  const [x, y, z] = p.p;
  const shot = async (cx, cy, cz, name) => {
    await page.evaluate(([a, b, c, tx, ty, tz]) => {
      const m = window.__malaga;
      m.camera.position.set(a, b, c);
      m.controls.target.set(tx, ty, tz);
      m.controls.update();
    }, [cx, cy, cz, x, y + 0.75, z]);
    await new Promise(r => setTimeout(r, 250));
    await page.screenshot({ path: `/tmp/${name}.png`, clip: { x: 450, y: 200, width: 500, height: 480 } });
  };
  await shot(x + 1.5, y + 1.0, z + 0.1, 'r2_side');
  await shot(x + 1.1, y + 1.3, z + 1.35, 'r2_front34');
  await shot(x - 0.4, y + 1.35, z - 1.6, 'r2_rear34'); await shot(x, y + 1.6, z - 3.2, 'r2_rear');
  console.log('errors:', errors.length ? errors : 'none');
  await browser.close();
})();
