#!/usr/bin/env node
/**
 * Post-build pruner for the deploy bundle.
 *
 *  - Drops pipeline intermediates that only the scripts consume — the app
 *    fetches the *_compact.json derivatives at runtime, so the raw source
 *    JSONs (buildings.json alone is ~33 MB) would just blow the 25 MiB
 *    per-file cap on Cloudflare Pages and slow down uploads.
 *  - Verifies nothing remaining exceeds the cap; fails loudly if it does.
 *
 * Usage: node scripts/prune_dist.js [dist-dir]
 */
import fs from 'node:fs';
import path from 'node:path';

const dist = process.argv[2] || 'dist';
const LIMIT = 25 * 1024 * 1024;

const INTERMEDIATES = [
  'data/buildings.json', // input to optimize_data.js → malaga_buildings_compact.json
  'data/roads.json',     // → malaga_roads_compact.json
  'data/natural.json',   // → malaga_natural_compact.json
  'data/splats',         // stalled 3DGS experiment, empty
  '.DS_Store'
];

let saved = 0;
for (const rel of INTERMEDIATES) {
  const p = path.join(dist, rel);
  if (fs.existsSync(p)) {
    const s = fs.statSync(p).isDirectory() ? 0 : fs.statSync(p).size;
    fs.rmSync(p, { recursive: true, force: true });
    saved += s;
    console.log(`pruned ${rel} (${(s / 1e6).toFixed(1)} MB)`);
  }
}

const oversized = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.size > LIMIT) oversized.push(`${path.relative(dist, p)} (${(f.size / 1048576).toFixed(1)} MiB)`);
  }
})(dist);

if (oversized.length) {
  console.error(`Over the Cloudflare Pages 25 MiB cap:\n  ${oversized.join('\n  ')}`);
  process.exit(1);
}
console.log(`prune_dist: ${(saved / 1e6).toFixed(1)} MB removed, bundle clean`);
