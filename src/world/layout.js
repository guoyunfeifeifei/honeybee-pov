// Shared world layout & deterministic terrain. Imported by scene builders, config and camera code.

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); };

function hash2i(x, y, seed = 0) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
export function vnoise(x, y, seed = 0) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2i(xi, yi, seed), b = hash2i(xi + 1, yi, seed);
  const c = hash2i(xi, yi + 1, seed), d = hash2i(xi + 1, yi + 1, seed);
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}
export function fbm(x, y, oct = 4, seed = 0) {
  let amp = 0.5, f = 1, s = 0, n = 0;
  for (let i = 0; i < oct; i++) { s += amp * vnoise(x * f + i * 17.31, y * f - i * 9.17, seed + i * 101); n += amp; amp *= 0.5; f *= 2.03; }
  return s / n;
}

// Gently rolling meadow. Kept smooth along all camera lanes.
export function terrainHeight(x, z) {
  const a = fbm(x * 0.042 + 1.7, z * 0.042 + 4.2, 4, 7);
  const b = fbm(x * 0.17 + 9.1, z * 0.17 + 2.3, 2, 19);
  return (a - 0.5) * 1.9 + (b - 0.5) * 0.2 - 0.12;
}

const norm = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export function vadd(a, b, k = 1) { return [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]; }

// ---------- hero sunflower ----------
export const HERO = { x: 0.7, z: -3.6, h: 2.08, faceRaw: [0.17, 0.13, 0.975] };
export const HERO_FACE = norm(HERO.faceRaw);
// camera right when looking at the flower (view direction = -face)
export const HERO_RIGHT = norm(cross([0, 1, 0], HERO_FACE));
// in-plane "up" of the flower head
export const HERO_UP = norm(cross(HERO_FACE, HERO_RIGHT));
export const HERO_H = [HERO.x, terrainHeight(HERO.x, HERO.z) + HERO.h, HERO.z];
export const HERO_GROUND = terrainHeight(HERO.x, HERO.z);
// point relative to the head: forward = out of the disc toward the approaching bee
export function heroPoint({ fwd = 0, right = 0, up = 0, back = 0, down = 0 } = {}) {
  return [
    HERO_H[0] + HERO_FACE[0] * fwd + HERO_RIGHT[0] * right + HERO_UP[0] * up - HERO_FACE[0] * back - HERO_UP[0] * down,
    HERO_H[1] + HERO_FACE[1] * fwd + HERO_RIGHT[1] * right + HERO_UP[1] * up - HERO_FACE[1] * back - HERO_UP[1] * down,
    HERO_H[2] + HERO_FACE[2] * fwd + HERO_RIGHT[2] * right + HERO_UP[2] * up - HERO_FACE[2] * back - HERO_UP[2] * down,
  ];
}

// ---------- meadow plantings ----------
export const LAVENDER = { xMin: -8.4, xMax: -1.15, zMin: -3.6, zMax: 2.55, rowGap: 0.38, bushGap: 0.48 };
export const POPPY = { xMin: 0.15, xMax: 7.6, zMin: -3.0, zMax: 8.8, count: 150 };
export const COSMOS = { xMin: 0.15, xMax: 5.4, zMin: -1.5, zMax: 9.8, count: 138 };
export const DAISY = { xMin: -8.2, xMax: 0.4, zMin: 3.1, zMax: 11.0, count: 210 };
export const CLOVER = { xMin: -8.2, xMax: 5.0, zMin: 2.8, zMax: 11.5, count: 360 };
export const FOXTAIL = { xMin: -8.0, xMax: 7.5, zMin: -3.0, zMax: 10.5, count: 210 };
export const SUNFLOWER_FIELD = { xMin: 2.0, xMax: 13.6, zMin: -19.5, zMax: -7.2, count: 44 };

export const SUN_DIR = norm([-0.54, 0.215, -0.815]);
export const HERO_ANCHOR = HERO_H;
export const ANCHORS = {
  heroHead: HERO_H,
  heroDisc: heroPoint({ fwd: 0.034, right: 0.03, up: 0.036 }),
  heroPetal: heroPoint({ fwd: 0.035, right: -0.185, up: 0.07 }),
  heroFloret: heroPoint({ fwd: 0.036, right: 0.03, up: 0.045 }),
  lavender: [-2.6, terrainHeight(-2.6, 0.2) + 0.60, 0.2],
  lavenderNear: [-2.0, terrainHeight(-2.0, 1.4) + 0.56, 1.4],
  poppy: [2.6, terrainHeight(2.6, 4.2) + 0.66, 4.2],
  cosmos: [1.8, terrainHeight(1.8, 5.2) + 0.98, 5.2],
  sunflowerField: [6.2, terrainHeight(6.2, -9.8) + 2.05, -9.8],
  mountain: [-6, 9, -90],
  hiveCell: [-0.03, -0.02, 0.0],
  hiveHoney: [0.02, -0.012, 0.0],
  hiveBee: [0.012, -0.022, 0.006],
  hiveEntrance: [0.0, 0.058, 0.0],
};
