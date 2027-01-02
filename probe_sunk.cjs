// Probe: reproduce the Paseo de los Curas view, find sunken vehicles,
// and raycast down to identify the light-brown ground layer.
const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--use-angle=metal', '--enable-gpu'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 800 });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForFunction('window.__malaga', { timeout: 120000 });
  await new Promise(r => setTimeout(r, 9000));
  await p.click('#landing-enter').catch(() => {});
  await new Promise(r => setTimeout(r, 800));
  await p.evaluate(() => {
    const m = document.querySelector('#side-menu'); if (m) m.style.display = 'none';
    document.querySelectorAll('.poi-pin,.hud-card,.bus-card').forEach(e => e.style.display = 'none');
  });

  const out = await p.evaluate(async () => {
    const m = window.__malaga;
    const T = await import('/node_modules/.vite/deps/three.js').catch(() => import('/node_modules/three/build/three.module.js'));
    const rc = new T.Raycaster();
    const down = new T.Vector3(0, -1, 0);
    const ray = (x, z, from = 60) => {
      rc.set(new T.Vector3(x, from, z), down);
      return rc.intersectObjects(m.scene.children, true)
        .filter(h => h.object.visible !== false)
        .slice(0, 6)
        .map(h => ({ y: +h.point.y.toFixed(2), name: h.object.name || h.object.parent?.name || h.object.type }));
    };

    // --- camera: SE of Ayuntamiento looking NE across Paseo de los Curas ---
    const [cx, cz] = m.projectToLocal(-4.4175, 36.7170);
    const [tx, tz] = m.projectToLocal(-4.4110, 36.7205);
    m.camera.position.set(cx, m.getTerrainElevation(cx, cz) + 55, cz);
    m.controls.target.set(tx, m.getTerrainElevation(tx, tz) + 6, tz);
    m.controls.update();

    // --- vehicles near the Paseo de los Curas stop ---
    const [sx, sz] = m.projectToLocal(-4.4140, 36.7197);
    const found = [];
    m.scene.traverse(o => {
      if (!o.isInstancedMesh || !o.count || !o.visible) return;
      if (!/live_buses|traffic|parked/i.test(o.name || '')) return;
      const a = o.instanceMatrix.array;
      for (let i = 0; i < o.count; i++) {
        const x = a[i * 16 + 12], y = a[i * 16 + 13], z = a[i * 16 + 14];
        if (Math.hypot(x - sx, z - sz) < 220) {
          const hits = ray(x, z, y + 40).filter(h => !/live|traffic|parked|car|blob/i.test(h.name));
          found.push({ mesh: o.name, i, x: +x.toFixed(1), y: +y.toFixed(2), z: +z.toFixed(1), terr: +m.getTerrainElevation(x, z).toFixed(2), above: hits.slice(0, 3) });
        }
      }
    });
    // ground layer identification: a small grid over the brown area
    const grid = {};
    for (const [lon, lat, tag] of [[-4.4145, 36.7198, 'stop'], [-4.4130, 36.7203, 'mid'], [-4.4120, 36.7208, 'east'], [-4.4155, 36.7190, 'west']]) {
      const [x, z] = m.projectToLocal(lon, lat);
      grid[tag] = { x: +x.toFixed(0), z: +z.toFixed(0), terr: +m.getTerrainElevation(x, z).toFixed(2), hits: ray(x, z) };
    }
    return { found: found.slice(0, 25), grid };
  });
  console.log(JSON.stringify(out, null, 1));

  await new Promise(r => setTimeout(r, 600));
  await p.screenshot({ path: '/tmp/sunk_view.png' });
  console.log('errors:', errs.length, errs.slice(0, 5));
  await b.close();
})();
