/**
 * Geospatial projection, coordinate transformations, and 3D building geometry generators
 * for Málaga, Spain.
 */

import * as THREE from 'three';
import { geoMercator } from 'd3-geo';

// Reference origin for Málaga city center (Plaza de la Merced / Calle Larios)
export const MALAGA_ORIGIN = {
  lat: 36.7218,
  lon: -4.4214
};

// Mercator projection centered on Málaga.
// d3-geo scale multiplies raw radians output; Web Mercator stretches local
// distances by 1/cos(lat), so R_earth * cos(origin_lat) yields ~1 unit = 1 m.
const projection = geoMercator()
  .center([MALAGA_ORIGIN.lon, MALAGA_ORIGIN.lat])
  .scale(6378137 * Math.cos(MALAGA_ORIGIN.lat * Math.PI / 180))
  .translate([0, 0]);

/**
 * Project geographical [lon, lat] to local 2D coordinates [x, z] in meters.
 * Right-handed map frame under Y-up: x = east, z = -north (south-positive),
 * matching d3-geo's screen-space output (y increases southward).
 */
export function projectToLocal(lon, lat) {
  const [x, y] = projection([lon, lat]);
  return [x, y];
}

/**
 * Inverse projection: local [x, z=-north] meters back to [lon, lat] degrees.
 */
export function localToLonLat(x, z) {
  const [lon, lat] = projection.invert([x, z]);
  return [lon, lat];
}

/**
 * Convert a polygon ring of [lon, lat] pairs into Vector2 local coordinates.
 */
export function projectRing(ring) {
  return ring.map(([lon, lat]) => {
    const [x, y] = projectToLocal(lon, lat);
    return new THREE.Vector2(x, y);
  });
}

/**
 * Calculate 2D polygon area using the Shoelace formula.
 */
export function calculateRingArea(points) {
  let area = 0;
  const n = points.length;
  for (let i = 0; i < n - 1; i++) {
    area += points[i].x * points[i + 1].y - points[i + 1].x * points[i].y;
  }
  return Math.abs(area * 0.5);
}

/**
 * Calculate 2D polygon perimeter.
 */
export function calculateRingPerimeter(points) {
  let perimeter = 0;
  const n = points.length;
  for (let i = 0; i < n - 1; i++) {
    const dx = points[i + 1].x - points[i].x;
    const dy = points[i + 1].y - points[i].y;
    perimeter += Math.sqrt(dx * dx + dy * dy);
  }
  return perimeter;
}

/**
 * Determine if a ring has clockwise winding order.
 */
export function isClockwise(points) {
  let sum = 0;
  const n = points.length;
  for (let i = 0; i < n - 1; i++) {
    sum += (points[i + 1].x - points[i].x) * (points[i + 1].y + points[i].y);
  }
  return sum > 0;
}

// Real elevation grid (from AWS Terrain Tiles / SRTM), loaded at runtime.
// { minX, minZ, size, n, step, elev: [...] } — indexed by northing, row 0 is
// the south edge (northing = minZ). getTerrainElevation takes local z = -north.
let terrainGrid = null;

export function setTerrainGrid(grid) {
  terrainGrid = grid && grid.elev ? grid : null;
}

/**
 * Compute terrain elevation in meters at local (x, z=-north) coordinates.
 * The stored grid is indexed by northing (row 0 = south edge), so the
 * caller's z is negated before sampling. Falls back to an analytic
 * approximation before the grid has been loaded.
 */
export function getTerrainElevation(x, z) {
  const y = -z; // northing (grid convention)
  if (terrainGrid) {
    const { minX, minZ, n, step, elev } = terrainGrid;
    const fx = THREE.MathUtils.clamp((x - minX) / step, 0, n - 1);
    const fz = THREE.MathUtils.clamp((y - minZ) / step, 0, n - 1);
    const ix = Math.floor(fx);
    const iz = Math.floor(fz);
    const ix1 = Math.min(ix + 1, n - 1);
    const iz1 = Math.min(iz + 1, n - 1);
    const tx = fx - ix;
    const tz = fz - iz;
    const e00 = elev[iz * n + ix];
    const e10 = elev[iz * n + ix1];
    const e01 = elev[iz1 * n + ix];
    const e11 = elev[iz1 * n + ix1];
    return (e00 * (1 - tx) + e10 * tx) * (1 - tz) + (e01 * (1 - tx) + e11 * tx) * tz;
  }

  // Fallback: analytic approximation (before real elevation is loaded)
  const baseElev = THREE.MathUtils.smoothstep(y, -1500, 300) * 28.0;
  const gibralfaro = 115.0 * Math.exp(-(((x - 1150) ** 2 + (y - 180) ** 2) / (2 * 450 * 450)));
  const alcazaba = 38.0 * Math.exp(-(((x + 550) ** 2 + (y - 60) ** 2) / (2 * 350 * 350)));
  const victoria = 160.0 * Math.exp(-(((x - 1050) ** 2 + (y - 1250) ** 2) / (2 * 650 * 650)));
  return baseElev + gibralfaro + alcazaba + victoria;
}

/**
 * Derive a tangent-space normal map for the terrain from the real LiDAR
 * elevation grid (hillshade relief). Covers the ortho local bounds so it maps
 * 1:1 onto the ortho-draped terrain mesh (u = east, v = north).
 */
export function createTerrainNormalTexture(xMin, xMax, zMin, zMax, size = 1024) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);

  const dx = (xMax - xMin) / size;
  const dz = (zMax - zMin) / size;
  const eps = Math.max(dx, 3.0); // gradient sample spacing (meters)
  const strength = 1.6;          // exaggerate relief slightly for readability

  for (let py = 0; py < size; py++) {
    const z = zMin + (py + 0.5) * dz; // canvas top row = north (z = -north)
    for (let px = 0; px < size; px++) {
      const x = xMin + (px + 0.5) * dx;
      const eL = getTerrainElevation(x - eps, z);
      const eR = getTerrainElevation(x + eps, z);
      const eN = getTerrainElevation(x, z - eps); // -z is north
      const eS = getTerrainElevation(x, z + eps); // +z is south
      const dhdx = (eR - eL) / (2 * eps);
      const dhdz = (eN - eS) / (2 * eps);

      // World normal (-dh/dx, 1, -dh/dz) -> tangent space (x=east, y=north, z=up)
      let nx = -dhdx * strength;
      let ny = -dhdz * strength;
      let nz = 1.0;
      const len = Math.hypot(nx, ny, nz);
      nx /= len; ny /= len; nz /= len;

      const o = (py * size + px) * 4;
      img.data[o] = (nx * 0.5 + 0.5) * 255;
      img.data[o + 1] = (ny * 0.5 + 0.5) * 255;
      img.data[o + 2] = (nz * 0.5 + 0.5) * 255;
      img.data[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

/**
 * Facade variants: Málaga stucco, ochre, brick and modern concrete/glass.
 * All variants share the same layout (ground floor band bottom 33% + two
 * upper floors) so the shader UV remapping works uniformly.
 */
const FACADE_VARIANTS = [
  {
    // Andalusian whitewashed stucco with dark green shutters and balconies
    wall: '#fbf8f2', wallNoise: [180, 170, 155], wallRough: 215,
    shutter: '#2b4036', frame: '#e8e2d6', mullion: '#e8e2d6',
    glass: ['#87a6b8', '#3d5266', '#1e2b36'],
    ground: '#c9bda9', groundRough: 170, stoneLines: true,
    balcony: true, modern: false, litChance: 0.34
  },
  {
    // Ochre / warm Andalusian plaster with white frames and shutters
    wall: '#efd7a4', wallNoise: [190, 150, 95], wallRough: 220,
    shutter: '#f2ede1', frame: '#f7f2e6', mullion: '#f7f2e6',
    glass: ['#9bb7c6', '#46586a', '#24303c'],
    ground: '#b9a88c', groundRough: 175, stoneLines: true,
    balcony: true, modern: false, litChance: 0.34
  },
  {
    // Brick facade with pale mortar and cream frames
    wall: '#b5654a', wallNoise: [140, 80, 60], wallRough: 235, brick: true,
    shutter: '#e9dfc9', frame: '#efe8d8', mullion: '#efe8d8',
    glass: ['#8ba9ba', '#3f5264', '#1f2b36'],
    ground: '#8d7f6e', groundRough: 190, stoneLines: true,
    balcony: true, modern: false, litChance: 0.32
  },
  {
    // Modern concrete block with large glazing bands
    wall: '#dcdad3', wallNoise: [170, 168, 160], wallRough: 190,
    shutter: null, frame: '#9aa0a4', mullion: '#8f959a',
    glass: ['#9fc2d6', '#4a6d86', '#22384a'],
    ground: '#9a9a94', groundRough: 150, stoneLines: false,
    balcony: false, modern: true, litChance: 0.42
  },
  {
    // Modern glass curtain-wall tower (office / hotel)
    wall: '#3d586c', wallNoise: [90, 120, 140], wallRough: 40, curtain: true,
    shutter: null, frame: '#aab2b8', mullion: '#8d979e',
    glass: ['#a9cbdf', '#5a819c', '#2c465c'],
    ground: '#4a5560', groundRough: 60, stoneLines: false,
    balcony: false, modern: true, litChance: 0.4
  },
  {
    // Industrial / warehouse brick with wide multi-pane windows
    wall: '#9c6a52', wallNoise: [130, 90, 70], wallRough: 235, brick: true, industrial: true,
    shutter: null, frame: '#c9c4b8', mullion: '#b8b3a6',
    glass: ['#8fa9b8', '#4a5e6e', '#26343e'],
    ground: '#857868', groundRough: 200, stoneLines: false,
    balcony: false, modern: false, litChance: 0.25
  }
];

function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Convert a grayscale height canvas to a tangent-space normal map texture.
 */
export function heightCanvasToNormalTexture(heightCanvas, strength = 2.0) {
  const size = heightCanvas.width;
  const hctx = heightCanvas.getContext('2d');
  const hdata = hctx.getImageData(0, 0, size, size).data;

  const out = document.createElement('canvas');
  out.width = size;
  out.height = size;
  const octx = out.getContext('2d');
  const img = octx.createImageData(size, size);

  const heightAt = (x, y) => {
    const cx = ((x % size) + size) % size;
    const cy = ((y % size) + size) % size;
    return hdata[(cy * size + cx) * 4] / 255;
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const hL = heightAt(x - 1, y), hR = heightAt(x + 1, y);
      const hU = heightAt(x, y - 1), hD = heightAt(x, y + 1);
      const nx = (hL - hR) * strength;
      const ny = (hU - hD) * strength;
      const nz = 1.0;
      const len = Math.hypot(nx, ny, nz);
      const o = (y * size + x) * 4;
      img.data[o] = (nx / len * 0.5 + 0.5) * 255;
      img.data[o + 1] = (ny / len * 0.5 + 0.5) * 255;
      img.data[o + 2] = (nz / len * 0.5 + 0.5) * 255;
      img.data[o + 3] = 255;
    }
  }
  octx.putImageData(img, 0, 0);

  const texture = new THREE.CanvasTexture(out);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function makeRepeatTexture(canvas, srgb = false) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  if (srgb) texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Generate the full facade texture set for a variant:
 *  - map          color/albedo (stucco, windows, shutters, ground floor)
 *  - normalMap    recessed windows, frames, shutters, balconies, stone lines
 *  - roughnessMap matte stucco vs glossy glass
 *  - emissiveMap  randomly lit windows for night/dusk
 */
export function createFacadeTextureSet(variantId = 0) {
  // Layout coordinates are authored in a 256-unit space; canvases are 512 px
  // (2×) so fine details (sills, grime, grain, mullions) stay crisp up close.
  const size = 256;
  const PX = 512;
  const SCALE = 2;
  const floorHeight = 85;
  const v = FACADE_VARIANTS[variantId] || FACADE_VARIANTS[0];
  const rand = seededRandom(1000 + variantId * 77);

  const mk = () => {
    const c = document.createElement('canvas');
    c.width = PX;
    c.height = PX;
    return c;
  };
  const cColor = mk(), cHeight = mk(), cRough = mk(), cEmissive = mk(), cMetal = mk();
  const ctx = cColor.getContext('2d');
  const hctx = cHeight.getContext('2d');
  const rctx = cRough.getContext('2d');
  const ectx = cEmissive.getContext('2d');
  const mctx = cMetal.getContext('2d');
  for (const c of [ctx, hctx, rctx, ectx, mctx]) c.scale(SCALE, SCALE);

  // --- Base fills ---
  ctx.fillStyle = v.wall;
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#808080';
  hctx.fillRect(0, 0, size, size);
  rctx.fillStyle = `rgb(${v.wallRough},${v.wallRough},${v.wallRough})`;
  rctx.fillRect(0, 0, size, size);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, size, size);
  mctx.fillStyle = '#000000';
  mctx.fillRect(0, 0, size, size);

  // Plaster / brick grain
  if (v.brick) {
    ctx.fillStyle = 'rgba(216, 196, 176, 0.55)';
    rctx.fillStyle = 'rgb(205,205,205)';
    for (let y = 0; y < size; y += 6) {
      ctx.fillRect(0, y, size, 1.2);
      rctx.fillRect(0, y, size, 1.2);
      hctx.fillStyle = '#9a9a9a';
      hctx.fillRect(0, y, size, 1.5);
      const off = ((y / 6) % 2) * 8;
      for (let x = off; x < size; x += 16) {
        ctx.fillRect(x, y, 1.2, 6);
        rctx.fillRect(x, y, 1.2, 6);
        hctx.fillRect(x, y, 1.5, 6);
      }
    }
  } else {
    const [nr, ng, nb] = v.wallNoise;
    for (let i = 0; i < 500; i++) {
      const x = rand() * size, y = rand() * size;
      const s = 1 + rand() * 2.5;
      ctx.fillStyle = `rgba(${nr},${ng},${nb},${0.05 + rand() * 0.07})`;
      ctx.fillRect(x, y, s, s);
      const g = 112 + Math.floor(rand() * 28);
      hctx.fillStyle = `rgb(${g},${g},${g})`;
      hctx.fillRect(x, y, s, s);
      const rr = Math.max(0, Math.min(255, v.wallRough - 20 + Math.floor(rand() * 40)));
      rctx.fillStyle = `rgb(${rr},${rr},${rr})`;
      rctx.fillRect(x, y, s, s);
    }
  }

  // --- Curtain-wall variant: full-height glass grid with spandrel bands ---
  if (v.curtain) {
    ctx.fillStyle = v.wall;
    ctx.fillRect(0, 0, size, size);
    hctx.fillStyle = '#3a3a3a';
    hctx.fillRect(0, 0, size, size);
    rctx.fillStyle = 'rgb(28,28,28)';
    rctx.fillRect(0, 0, size, size);
    mctx.fillStyle = 'rgb(205,205,205)';
    mctx.fillRect(0, 0, size, size);
    const cols = 8, rowsPerFloor = 4;
    const cw = size / cols, ch = floorHeight / rowsPerFloor;
    for (let fy = 0; fy < 2; fy++) {
      const yBase = size - (fy + 1) * floorHeight;
      for (let r = 0; r < rowsPerFloor; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * cw, y = yBase + r * ch;
          const bright = 0.55 + rand() * 0.35;
          ctx.globalAlpha = bright;
          const g = ctx.createLinearGradient(x, y, x, y + ch);
          g.addColorStop(0, v.glass[0]);
          g.addColorStop(1, v.glass[2]);
          ctx.fillStyle = g;
          ctx.fillRect(x + 1.5, y + 1.5, cw - 3, ch - 3);
          ctx.globalAlpha = 1;
          if (r === 0) {
            ctx.fillStyle = v.wall;
            ctx.fillRect(x, y, cw, ch * 0.45);
            hctx.fillStyle = '#7a7a7a';
            hctx.fillRect(x, y, cw, ch * 0.45);
            rctx.fillStyle = 'rgb(170,170,170)';
            rctx.fillRect(x, y, cw, ch * 0.45);
            mctx.fillStyle = 'rgb(20,20,20)';
            mctx.fillRect(x, y, cw, ch * 0.45);
          } else if (rand() < v.litChance * 0.5) {
            const lb = 0.55 + rand() * 0.45;
            ectx.fillStyle = `rgb(${Math.round(255 * lb)},${Math.round(205 * lb)},${Math.round(120 * lb)})`;
            ectx.fillRect(x + 2, y + 2, cw - 4, ch - 4);
          }
        }
      }
    }
    // Mullion grid
    ctx.strokeStyle = v.mullion;
    ctx.lineWidth = 1.6;
    hctx.fillStyle = '#a8a8a8';
    rctx.fillStyle = 'rgb(120,120,120)';
    mctx.fillStyle = 'rgb(50,50,50)';
    for (let c = 0; c <= cols; c++) {
      const x = c * cw;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, size - floorHeight); ctx.stroke();
      hctx.fillRect(x - 0.8, 0, 1.6, size - floorHeight);
      rctx.fillRect(x - 0.8, 0, 1.6, size - floorHeight);
      mctx.fillRect(x - 0.8, 0, 1.6, size - floorHeight);
    }
    for (let fy = 0; fy < 2; fy++) {
      for (let r = 0; r <= rowsPerFloor; r++) {
        const y = size - (fy + 1) * floorHeight + r * ch;
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(size, y); ctx.stroke();
        hctx.fillRect(0, y - 0.8, size, 1.6);
        rctx.fillRect(0, y - 0.8, size, 1.6);
        mctx.fillRect(0, y - 0.8, size, 1.6);
      }
    }
  }

  // --- Window layout ---
  const windows = [];
  if (!v.curtain) {
    for (let f = 1; f <= 2; f++) {
      const yBase = size - f * floorHeight;
      if (v.modern) {
        for (const wx of [10, 136]) windows.push({ f, x: wx, y: yBase + 16, w: 110, h: 52 });
      } else if (v.industrial) {
        for (let wx = 14; wx < 230; wx += 76) windows.push({ f, x: wx, y: yBase + 26, w: 60, h: 32 });
      } else {
        for (let wx = 16; wx < 240; wx += 56) windows.push({ f, x: wx, y: yBase + 18, w: 28, h: 44 });
      }
    }
  }

  for (const w of windows) {
    const { x, y, w: ww, h: wh, f } = w;

    // Color: frame + glass + mullions + shutters
    ctx.fillStyle = v.frame;
    ctx.fillRect(x - (v.modern ? 2 : 2), y - 2, ww + 4, wh + 4);
    const grad = ctx.createLinearGradient(x, y, x, y + wh);
    grad.addColorStop(0, v.glass[0]);
    grad.addColorStop(0.5, v.glass[1]);
    grad.addColorStop(1, v.glass[2]);
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, ww, wh);
    ctx.fillStyle = v.mullion;
    if (v.modern) {
      ctx.fillRect(x + ww / 2 - 1, y, 2, wh);
      if (ww > 80) ctx.fillRect(x + ww / 4 - 1, y, 2, wh), ctx.fillRect(x + (3 * ww) / 4 - 1, y, 2, wh);
    } else if (v.industrial) {
      for (let mx = x + ww / 4; mx < x + ww - 2; mx += ww / 4) ctx.fillRect(mx - 1, y, 2, wh);
      ctx.fillRect(x, y + wh / 2 - 1, ww, 2);
    } else {
      ctx.fillRect(x + ww / 2 - 1, y, 2, wh);
      ctx.fillRect(x, y + wh / 2 - 1, ww, 2);
    }
    if (v.shutter) {
      ctx.fillStyle = v.shutter;
      ctx.fillRect(x - 10, y, 8, wh);
      ctx.fillRect(x + ww + 2, y, 8, wh);
    }

    // Height: raised frame, recessed glass, mullions, shutters
    hctx.fillStyle = '#b0b0b0';
    hctx.fillRect(x - 3, y - 3, ww + 6, wh + 6);
    hctx.fillStyle = '#3a3a3a';
    hctx.fillRect(x, y, ww, wh);
    hctx.fillStyle = '#a0a0a0';
    if (v.modern) {
      hctx.fillRect(x + ww / 2 - 1, y, 2, wh);
    } else {
      hctx.fillRect(x + ww / 2 - 1, y, 2, wh);
      hctx.fillRect(x, y + wh / 2 - 1, ww, 2);
    }
    if (v.shutter) {
      hctx.fillStyle = '#9a9a9a';
      hctx.fillRect(x - 10, y, 8, wh);
      hctx.fillRect(x + ww + 2, y, 8, wh);
    }

    // Roughness: glossy glass, mid frames/shutters
    rctx.fillStyle = 'rgb(30,30,30)';
    rctx.fillRect(x, y, ww, wh);
    rctx.fillStyle = 'rgb(140,140,140)';
    if (v.modern) {
      rctx.fillRect(x + ww / 2 - 1, y, 2, wh);
    } else {
      rctx.fillRect(x + ww / 2 - 1, y, 2, wh);
      rctx.fillRect(x, y + wh / 2 - 1, ww, 2);
    }
    if (v.shutter) {
      rctx.fillStyle = 'rgb(150,150,150)';
      rctx.fillRect(x - 10, y, 8, wh);
      rctx.fillRect(x + ww + 2, y, 8, wh);
    }

    // Metalness: glass mirrors the sky/IBL, frames & mullions stay dielectric
    mctx.fillStyle = 'rgb(215,215,215)';
    mctx.fillRect(x, y, ww, wh);
    mctx.fillStyle = 'rgb(55,55,55)';
    if (v.modern) {
      mctx.fillRect(x + ww / 2 - 1, y, 2, wh);
    } else {
      mctx.fillRect(x + ww / 2 - 1, y, 2, wh);
      mctx.fillRect(x, y + wh / 2 - 1, ww, 2);
    }

    // Emissive: randomly lit windows (warm interior light)
    if (rand() < v.litChance) {
      const bright = 0.55 + rand() * 0.45;
      const r = Math.round(255 * bright);
      const g = Math.round((180 + rand() * 40) * bright);
      const b = Math.round((95 + rand() * 35) * bright);
      ectx.fillStyle = `rgb(${r},${g},${b})`;
      ectx.fillRect(x, y, ww, wh);
      // mullion / frame stays dark
      ectx.fillStyle = '#000000';
      if (v.modern) {
        ectx.fillRect(x + ww / 2 - 1, y, 2, wh);
      } else {
        ectx.fillRect(x + ww / 2 - 1, y, 2, wh);
        ectx.fillRect(x, y + wh / 2 - 1, ww, 2);
      }
      if (v.shutter) {
        ectx.fillRect(x - 10, y, 8, wh);
        ectx.fillRect(x + ww + 2, y, 8, wh);
      }
    }

    // Balcony railing on floor 1
    if (v.balcony && f === 1) {
      const yBase = size - f * floorHeight;
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, yBase + 12, size, 4);
      ctx.fillRect(0, yBase + 40, size, 3);
      for (let bx = 5; bx < size; bx += 16) {
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(bx, yBase + 16, 2, 24);
        hctx.fillStyle = '#c8c8c8';
        hctx.fillRect(bx, yBase + 16, 2, 24);
      }
      hctx.fillStyle = '#c8c8c8';
      hctx.fillRect(0, yBase + 12, size, 4);
      hctx.fillRect(0, yBase + 40, size, 3);
      rctx.fillStyle = 'rgb(90,90,90)';
      rctx.fillRect(0, yBase + 12, size, 4);
      rctx.fillRect(0, yBase + 40, size, 3);
    }
  }

  // --- Ground floor ---
  const groundY = size - floorHeight;
  ctx.fillStyle = v.ground;
  ctx.fillRect(0, groundY, size, floorHeight);
  hctx.fillStyle = '#8c8c8c';
  hctx.fillRect(0, groundY, size, floorHeight);
  rctx.fillStyle = `rgb(${v.groundRough},${v.groundRough},${v.groundRough})`;
  rctx.fillRect(0, groundY, size, floorHeight);

  if (v.stoneLines) {
    for (let sy = groundY + 10; sy < size; sy += 12) {
      ctx.strokeStyle = 'rgba(120, 110, 95, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, sy);
      ctx.lineTo(size, sy);
      ctx.stroke();
      hctx.fillStyle = '#6e6e6e';
      hctx.fillRect(0, sy, size, 1.5);
    }
  }

  // Shopfront / doorway glass
  const shopLit = rand() < 0.6;
  const shopR = Math.round(255 * (0.5 + rand() * 0.4));
  const shopG = Math.round(190 * (0.5 + rand() * 0.4));
  const shopB = Math.round(110 * (0.5 + rand() * 0.4));
  if (v.modern) {
    // Wide glazed shopfront band
    ctx.fillStyle = '#26343e';
    ctx.fillRect(12, groundY + 24, size - 24, floorHeight - 34);
    ctx.fillStyle = '#7d878d';
    for (let mx = 12; mx < size - 12; mx += 58) ctx.fillRect(mx, groundY + 24, 3, floorHeight - 34);
    hctx.fillStyle = '#303030';
    hctx.fillRect(12, groundY + 24, size - 24, floorHeight - 34);
    rctx.fillStyle = 'rgb(35,35,35)';
    rctx.fillRect(12, groundY + 24, size - 24, floorHeight - 34);
    mctx.fillStyle = 'rgb(190,190,190)';
    mctx.fillRect(12, groundY + 24, size - 24, floorHeight - 34);
    if (shopLit) {
      ectx.fillStyle = `rgb(${shopR},${shopG},${shopB})`;
      ectx.fillRect(12, groundY + 24, size - 24, floorHeight - 34);
      ectx.fillStyle = '#000000';
      for (let mx = 12; mx < size - 12; mx += 58) ectx.fillRect(mx, groundY + 24, 3, floorHeight - 34);
    }
  } else if (v.industrial) {
    // Industrial loading door + small office window
    ctx.fillStyle = '#3b3a36';
    ctx.fillRect(40, groundY + 14, 120, floorHeight - 14);
    ctx.fillStyle = '#5a5852';
    for (let dy = groundY + 22; dy < size - 6; dy += 10) ctx.fillRect(44, dy, 112, 2);
    hctx.fillStyle = '#2e2e2e';
    hctx.fillRect(40, groundY + 14, 120, floorHeight - 14);
    rctx.fillStyle = 'rgb(190,190,190)';
    rctx.fillRect(40, groundY + 14, 120, floorHeight - 14);
    ctx.fillStyle = v.frame;
    ctx.fillRect(186, groundY + 26, 46, 36);
    ctx.fillStyle = '#3b4c58';
    ctx.fillRect(189, groundY + 29, 40, 30);
    hctx.fillStyle = '#303030';
    hctx.fillRect(189, groundY + 29, 40, 30);
    rctx.fillStyle = 'rgb(35,35,35)';
    rctx.fillRect(189, groundY + 29, 40, 30);
    mctx.fillStyle = 'rgb(190,190,190)';
    mctx.fillRect(189, groundY + 29, 40, 30);
    if (rand() < 0.4) {
      ectx.fillStyle = 'rgb(200,170,110)';
      ectx.fillRect(189, groundY + 29, 40, 30);
    }
  } else {
    // Arched doorway / shopfront
    ctx.fillStyle = '#2a2622';
    ctx.beginPath();
    ctx.moveTo(90, size);
    ctx.lineTo(90, groundY + 45);
    ctx.quadraticCurveTo(128, groundY + 10, 166, groundY + 45);
    ctx.lineTo(166, size);
    ctx.closePath();
    ctx.fill();
    hctx.fillStyle = '#303030';
    hctx.beginPath();
    hctx.moveTo(90, size);
    hctx.lineTo(90, groundY + 45);
    hctx.quadraticCurveTo(128, groundY + 10, 166, groundY + 45);
    hctx.lineTo(166, size);
    hctx.closePath();
    hctx.fill();
    rctx.fillStyle = 'rgb(45,45,45)';
    rctx.fillRect(96, groundY + 48, 64, size - groundY - 48);
    mctx.fillStyle = 'rgb(150,150,150)';
    mctx.fillRect(96, groundY + 48, 64, size - groundY - 48);
    ctx.fillStyle = '#4a3524';
    ctx.fillRect(96, groundY + 48, 64, size - groundY - 48);
    if (shopLit) {
      ectx.fillStyle = `rgb(${shopR},${shopG},${shopB})`;
      ectx.fillRect(96, groundY + 50, 64, size - groundY - 52);
      ectx.fillStyle = '#000000';
      ectx.fillRect(126, groundY + 50, 3, size - groundY - 52);
    }
  }

  // --- Weathering & fine articulation (drawn at 512 px) ---
  // Floor-slab cornice line between the two tiled floors
  ctx.fillStyle = 'rgba(90, 80, 70, 0.28)';
  ctx.fillRect(0, floorHeight - 2, size, 2.4);
  hctx.fillStyle = '#a2a2a2';
  hctx.fillRect(0, floorHeight - 2, size, 2.4);
  // Window sills + grime streaks running down from each window
  for (const w of windows) {
    const { x, y, w: ww, h: wh } = w;
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(x - 3, y + wh + 2, ww + 6, 2.2);
    ctx.fillStyle = 'rgba(50,45,40,0.35)';
    ctx.fillRect(x - 3, y + wh + 4.2, ww + 6, 1.6);
    const gr = ctx.createLinearGradient(0, y + wh + 5, 0, y + wh + 34);
    gr.addColorStop(0, 'rgba(55,48,40,0.22)');
    gr.addColorStop(1, 'rgba(55,48,40,0)');
    ctx.fillStyle = gr;
    ctx.fillRect(x + 2, y + wh + 5, ww - 4, 30);
  }
  // Faint vertical weather stains
  for (let i = 0; i < 10; i++) {
    const sx = rand() * size, sw = 1 + rand() * 3, sh = 30 + rand() * 90, sy = rand() * (size - sh);
    const gr = ctx.createLinearGradient(0, sy, 0, sy + sh);
    gr.addColorStop(0, 'rgba(60,52,44,0.14)');
    gr.addColorStop(1, 'rgba(60,52,44,0)');
    ctx.fillStyle = gr;
    ctx.fillRect(sx, sy, sw, sh);
  }
  // Fine plaster grain
  for (let i = 0; i < 1400; i++) {
    const x = rand() * size, y = rand() * size;
    ctx.fillStyle = rand() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(x, y, 0.5 + rand() * 0.8, 0.5 + rand() * 0.8);
  }

  const normalTex = heightCanvasToNormalTexture(cHeight, 4.6);
  return {
    map: makeRepeatTexture(cColor, true),
    normalMap: normalTex,
    roughnessMap: makeRepeatTexture(cRough, false),
    emissiveMap: makeRepeatTexture(cEmissive, true),
    heightMap: makeRepeatTexture(cHeight, false),
    metalnessMap: makeRepeatTexture(cMetal, false)
  };
}

/**
 * Procedural Spanish roof tile texture (neutral greyscale shading —
 * the actual terracotta / white / slate hue comes from per-building
 * vertex colors sampled from the orthophoto).
 */
export function createRoofTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#d9d9d9';
  ctx.fillRect(0, 0, 128, 128);

  // Roof tile rows
  const tileW = 16;
  const tileH = 16;
  for (let y = 0; y < 128; y += tileH) {
    for (let x = 0; x < 128; x += tileW) {
      const offset = (y / tileH) % 2 === 0 ? 0 : tileW / 2;
      // Tile shading
      ctx.fillStyle = `rgba(0, 0, 0, ${0.06 + Math.random() * 0.1})`;
      ctx.fillRect((x + offset) % 128, y, tileW - 1, tileH - 1);
      // Highlight ridge
      ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.fillRect((x + offset) % 128, y, tileW - 1, 2);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
