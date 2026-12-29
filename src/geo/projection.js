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
 * Project geographical [lon, lat] to local 2D coordinates [x, y] in meters.
 * Note: d3-geo returns [x, y] where y increases southward.
 */
export function projectToLocal(lon, lat) {
  const [x, y] = projection([lon, lat]);
  return [x, -y]; // flip y so north is positive Y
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
// { minX, minZ, size, n, step, elev: [...] } — row 0 is south (z = minZ).
let terrainGrid = null;

export function setTerrainGrid(grid) {
  terrainGrid = grid && grid.elev ? grid : null;
}

/**
 * Compute terrain elevation in meters at local (x, y=north) coordinates.
 * Samples the real elevation grid bilinearly; falls back to an analytic
 * approximation before the grid has been loaded.
 */
export function getTerrainElevation(x, y) {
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
 * Procedural façade texture generator with realistic Mediterranean stucco,
 * window frames with shutters, wrought-iron balconies, and ground floor arcades.
 */
export function createFacadeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Light neutral stucco base — per-building tint is applied via vertex colors
  ctx.fillStyle = '#fbf8f2';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle plaster noise / weathering
  for (let i = 0; i < 350; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const s = Math.random() * 2 + 0.5;
    ctx.fillStyle = `rgba(180, 170, 155, ${Math.random() * 0.08})`;
    ctx.fillRect(x, y, s, s);
  }

  // Floor height bands (3m per floor -> 85px per floor in 256px texture = ~3 floors)
  const floorHeight = 85;

  // Draw windows on upper floors (Floor 1 and Floor 2)
  for (let f = 1; f <= 2; f++) {
    const yBase = 256 - (f * floorHeight);

    // Balcony floor (Floor 1) gets wrought iron railing
    if (f === 1) {
      // Continuous balcony railing
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, yBase + 12, 256, 4); // top rail
      ctx.fillRect(0, yBase + 40, 256, 3); // bottom rail
      for (let bx = 5; bx < 256; bx += 16) {
        ctx.fillRect(bx, yBase + 16, 2, 24); // vertical bars
      }
    }

    // Windows across the facade
    for (let wx = 16; wx < 240; wx += 56) {
      const winW = 28;
      const winH = 44;
      const winY = yBase + 18;

      // Window recess / frame
      ctx.fillStyle = '#3b3a36';
      ctx.fillRect(wx - 2, winY - 2, winW + 4, winH + 4);

      // Glass panes with sky reflection gradient
      const grad = ctx.createLinearGradient(wx, winY, wx, winY + winH);
      grad.addColorStop(0, '#87a6b8');
      grad.addColorStop(0.5, '#3d5266');
      grad.addColorStop(1, '#1e2b36');
      ctx.fillStyle = grad;
      ctx.fillRect(wx, winY, winW, winH);

      // Window cross mullions
      ctx.fillStyle = '#e8e2d6';
      ctx.fillRect(wx + winW / 2 - 1, winY, 2, winH);
      ctx.fillRect(wx, winY + winH / 2 - 1, winW, 2);

      // Shutters (Verde Botella / Deep Green or White)
      ctx.fillStyle = f === 1 ? '#2b4036' : '#d8d2c5';
      ctx.fillRect(wx - 10, winY, 8, winH);
      ctx.fillRect(wx + winW + 2, winY, 8, winH);
    }
  }

  // Ground floor (Floor 0): stone cladding, arched doorways and shopfronts
  const groundY = 256 - floorHeight;
  ctx.fillStyle = '#c9bda9';
  ctx.fillRect(0, groundY, 256, floorHeight);

  // Stone horizontal lines
  ctx.strokeStyle = 'rgba(120, 110, 95, 0.3)';
  ctx.lineWidth = 1;
  for (let sy = groundY + 10; sy < 256; sy += 12) {
    ctx.beginPath();
    ctx.moveTo(0, sy);
    ctx.lineTo(256, sy);
    ctx.stroke();
  }

  // Arched commercial entrance / portal
  ctx.fillStyle = '#2a2622';
  ctx.beginPath();
  ctx.moveTo(90, 256);
  ctx.lineTo(90, groundY + 45);
  ctx.quadraticCurveTo(128, groundY + 10, 166, groundY + 45);
  ctx.lineTo(166, 256);
  ctx.closePath();
  ctx.fill();

  // Door wood grain
  ctx.fillStyle = '#4a3524';
  ctx.fillRect(96, groundY + 48, 64, 208 - groundY - 48);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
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
