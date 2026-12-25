import * as THREE from 'three';
import { makeRng, makeTube, makeGridGeometry, colorize, mergeGeos, xg, clamp, lerp, smoothstep, mixColor } from './util.js';

const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _up = new THREE.Vector3(0, 1, 0), _dir = new THREE.Vector3();

function stemTube(points, r0, r1, color, radial = 5, segments = 7) {
  const g = makeTube(points, r0, r1, { radial, segments });
  colorize(g, color);
  return g;
}

// ============================================================ lavender
function makeLavFloret(base, tip, size = 1) {
  const parts = [];
  // 4-sided tube
  const tube = new THREE.CylinderGeometry(0.00125, 0.0008, 0.0040, 4, 1, true);
  tube.translate(0, 0.0020, 0);
  colorize(tube, (x, y) => mixColor(base, mixColor(base, tip, 0.45), clamp(y / 0.004)));
  parts.push(tube);
  // five flared lobes
  const pos = [], col = [], idx = [];
  const cMid = mixColor(base, tip, 0.55);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const ca = Math.cos(a), sa = Math.sin(a);
    const rIn = 0.00055, yIn = 0.0042;
    const rOut = 0.0028, yOut = 0.0058;
    const rSide = 0.0014, ySide = 0.0045;
    const v = [
      [ca * rIn, yIn, sa * rIn, cMid],
      [Math.cos(a + 0.58) * rSide, ySide, Math.sin(a + 0.58) * rSide, mixColor(base, tip, 0.35)],
      [ca * rOut, yOut, sa * rOut, tip],
      [Math.cos(a - 0.58) * rSide, ySide, Math.sin(a - 0.58) * rSide, mixColor(base, tip, 0.35)],
    ];
    const b = pos.length / 3;
    for (const p of v) { pos.push(p[0] * size, p[1] * size, p[2] * size); col.push(p[3][0], p[3][1], p[3][2]); }
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  const lobes = new THREE.BufferGeometry();
  lobes.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  lobes.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  lobes.setIndex(idx); lobes.computeVertexNormals();
  lobes.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
  parts.push(lobes);
  return mergeGeos(parts);
}
const _lavBuds = { detail: null, simple: null };
export function createLavenderSpikeGeo(detail = true) {
  if (_lavBuds[detail ? 'detail' : 'simple']) return _lavBuds[detail ? 'detail' : 'simple'];
  const H = 0.53;
  const geos = [];
  const stem = stemTube([[0, 0, 0], [0.007, H * 0.36, 0.004], [-0.006, H * 0.7, -0.003], [0.007, H, 0.005]], 0.0017, 0.0009, [0.17, 0.23, 0.12], 5, 8);
  geos.push(stem);
  const rng = makeRng(33);
  const vCols = [
    [[0.10, 0.045, 0.28], [0.30, 0.15, 0.72], [0.62, 0.46, 1.0]],
    [[0.12, 0.04, 0.26], [0.36, 0.14, 0.68], [0.80, 0.44, 0.98]],
    [[0.08, 0.05, 0.32], [0.22, 0.20, 0.78], [0.52, 0.54, 1.0]],
  ];
  const whorls = detail ? 8 : 4;
  const per = detail ? 5 : 3;
  const budGeos = vCols.map(([b, m, t]) => makeLavFloret(m, t, detail ? 1.34 : 1.68));
  for (let w = 0; w < whorls; w++) {
    const f = w / (whorls - 1);
    const y = H * (0.46 + 0.54 * f) + rng.range(-0.004, 0.004);
    const cx = Math.sin(f * 5.2 + 1.0) * 0.007, cz = Math.cos(f * 4.1) * 0.005;
    for (let k = 0; k < per; k++) {
      const a = (k / per) * Math.PI * 2 + w * 2.1 + rng.range(-0.2, 0.2);
      const out = detail ? 0.62 : 0.8;
      _dir.set(Math.cos(a) * out, 1.0, Math.sin(a) * out).normalize();
      _q.setFromUnitVectors(_up, _dir);
      const rOut = detail ? 0.0040 : 0.0034;
      const bg = budGeos[rng.int(0, 2)];
      const g = bg.clone();
      g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(cx + Math.cos(a) * rOut, y, cz + Math.sin(a) * rOut), _q, new THREE.Vector3(0.92 + rng() * 0.3, 0.9 + rng() * 0.35, 0.92 + rng() * 0.3)));
      geos.push(g);
    }
  }
  // tiny top tuft
  const tipG = budGeos[2].clone();
  tipG.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(0.006, H - 0.001, 0.004), new THREE.Quaternion(), new THREE.Vector3(0.8, 0.9, 0.8)));
  geos.push(tipG);
  const merged = mergeGeos(geos);
  _lavBuds[detail ? 'detail' : 'simple'] = merged;
  return merged;
}

export function createLavenderFoliageGeo(seed = 1) {
  const rng = makeRng(seed);
  const geos = [];
  for (let i = 0; i < 13; i++) {
    const a = (i / 13) * Math.PI * 2 + rng.range(-0.25, 0.25);
    const len = 0.19 + rng() * 0.10, w = 0.0085 + rng() * 0.004, lean = 0.08 + rng() * 0.07;
    const colB = [0.045, 0.085, 0.032], colT = [0.125, 0.19, 0.075];
    const g = makeGridGeometry(4, 2, (s, vRaw) => {
      const v = vRaw * 2 - 1;
      const ww = w * Math.pow(Math.sin(Math.PI * (0.08 + 0.88 * s)), 0.7);
      const spread = 0.02 + lean * Math.pow(s, 1.15);
      return [Math.cos(a) * spread - Math.sin(a) * v * ww, s * len, Math.sin(a) * spread + Math.cos(a) * v * ww];
    }, { colorFn: (s, vRaw) => { const v = vRaw * 2 - 1; const c = mixColor(colB, colT, s); const k = 0.86 + 0.16 * (1 - Math.abs(v)); return [c[0] * k, c[1] * k, c[2] * k]; } });
    geos.push(g);
  }
  return mergeGeos(geos);
}

// ============================================================ poppy
export function createPoppyGeo(variant = 0, seed = 1) {
  const rng = makeRng(seed + variant * 19);
  const H = variant === 1 ? 0.62 : 0.56;
  const geos = [];
  const bend = rng.range(-0.035, 0.035);
  const stem = stemTube([[0, 0, 0], [bend * 0.3, H * 0.35, bend * 0.2], [bend * 0.8, H * 0.75, -bend * 0.3], [bend, H, 0.0]], 0.0038, 0.0026, [0.30, 0.40, 0.17], 5, 7);
  geos.push(stem);
  // two jagged basal leaves
  for (const side of [-1, 1]) {
    const g = makeGridGeometry(7, 4, (s, vRaw) => {
      const v = vRaw * 2 - 1;
      const w = 0.020 * Math.sin(Math.PI * (0.08 + 0.86 * s)) * (0.7 + 0.3 * Math.sin(s * 18 + 0.6)) * (1 - 0.4 * Math.abs(v) * (1 - s));
      return [side * (0.02 + s * 0.11 + 0.02 * s * s), 0.05 + 0.30 * s - 0.15 * s * s + 0.03 * Math.sin(s * 9), v * w];
    }, { colorFn: (s) => mixColor([0.22, 0.32, 0.13], [0.44, 0.52, 0.24], s) });
    geos.push(g);
  }
  const top = [bend, H, 0.0];
  // petals
  const pal = variant === 1
    ? { base: [0.34, 0.07, 0.015], mid: [0.86, 0.24, 0.035], tip: [1.0, 0.58, 0.12] }
    : variant === 2 ? { base: [0.38, 0.10, 0.12], mid: [0.92, 0.44, 0.44], tip: [1.0, 0.74, 0.70] }
      : { base: [0.18, 0.012, 0.02], mid: [0.80, 0.045, 0.03], tip: [1.0, 0.20, 0.05] };
  const ph = [rng() * 6, rng() * 6, rng() * 6, rng() * 6];
  for (let p = 0; p < 4; p++) {
    const baseA = (p / 4) * Math.PI * 2 + rng.range(-0.2, 0.2);
    const g = makeGridGeometry(8, 8, (s, vRaw) => {
      const v = vRaw * 2 - 1;
      const prof = 0.012 + 0.092 * Math.pow(s, 0.82);
      const halfAng = 1.08 * (0.18 + 0.82 * Math.sin(Math.PI * (0.07 + 0.88 * s))) * (1 - 0.10 * s);
      const a = baseA + v * halfAng;
      const ruffle = 0.016 * Math.pow(s, 2.2) * Math.sin(v * 5.2 + ph[p] + s * 2.3) * (0.5 + 0.5 * Math.abs(v));
      const r = prof * (1 + 0.10 * ruffle * 2.2);
      const y = 0.004 + 0.030 * s * s - 0.016 * v * v * s + ruffle + 0.012 * Math.pow(s, 4) * Math.pow(Math.abs(v), 2.0);
      return [top[0] + Math.cos(a) * r, top[1] - 0.006 + y, top[2] + Math.sin(a) * r];
    }, {
      colorFn: (s, vRaw) => {
        const v = vRaw * 2 - 1;
        let c = s < 0.34 ? mixColor(pal.base, pal.mid, smoothstep(0.03, 0.34, s)) : mixColor(pal.mid, pal.tip, smoothstep(0.34, 0.98, s));
        const crease = 0.86 + 0.20 * (0.5 + 0.5 * Math.sin(v * 5.0 + ph[p] + s * 2.8));
        const edge = 1 - 0.12 * Math.pow(Math.abs(v), 3) * smoothstep(0.7, 1.0, s);
        const k = crease * edge;
        return [c[0] * k, c[1] * k, c[2] * k];
      },
    });
    geos.push(g);
  }
  // dark center capsule + stamen ring
  const cap = new THREE.SphereGeometry(0.010, 10, 8); cap.scale(1, 0.95, 1); cap.translate(top[0], top[1] + 0.004, top[2]);
  colorize(cap, [0.16, 0.18, 0.07]); geos.push(cap);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + rng() * 0.2;
    const r = 0.014 + rng() * 0.004, h = 0.012 + rng() * 0.004;
    const st = stemTube([[top[0] + Math.cos(a) * 0.007, top[1] + 0.002, top[2] + Math.sin(a) * 0.007], [top[0] + Math.cos(a) * r, top[1] + 0.004 + h, top[2] + Math.sin(a) * r]], 0.0007, 0.0005, [0.12, 0.08, 0.06], 3, 2);
    geos.push(st);
  }
  return { geometry: mergeGeos(geos), height: H };
}

// ============================================================ cosmos & daisy
function petalFan({ petals, r0, r1, halfAng, base, tip, cup = 0.012, droop = 0.012, notch = 0.14, ruffle = 0.004, seed = 1, nu = 6, nv = 4, y0 = 0.0 }) {
  const rng = makeRng(seed); const geos = [];
  for (let p = 0; p < petals; p++) {
    const a0 = (p / petals) * Math.PI * 2 + rng.range(-0.05, 0.05);
    const ph = rng() * 6.0, sc = 0.9 + rng() * 0.22;
    const g = makeGridGeometry(nu, nv, (s, vRaw) => {
      const v = vRaw * 2 - 1;
      const prof = 0.35 + 0.65 * Math.pow(s, 0.72);
      const ha = halfAng * prof;
      const rr = (r0 + (r1 - r0) * s * sc) * (1 - notch * Math.exp(-Math.pow(v / 0.26, 2)) * smoothstep(0.80, 1.0, s));
      const a = a0 + v * ha;
      const y = y0 + 0.006 + cup * Math.pow(s, 1.5) - droop * Math.pow(s, 3.0) + ruffle * Math.pow(Math.abs(v), 1.8) * Math.sin(v * 4.6 + ph + s * 3.0) * s;
      return [Math.cos(a) * rr, y, Math.sin(a) * rr];
    }, {
      colorFn: (s, vRaw) => {
        const v = vRaw * 2 - 1;
        let c = mixColor(base, tip, Math.pow(s, 0.62));
        const rib = 0.92 + 0.10 * Math.cos(v * Math.PI * 1.5) + 0.06 * (1 - Math.abs(v));
        return [c[0] * rib, c[1] * rib, c[2] * rib];
      },
    });
    geos.push(g);
  }
  return geos;
}
export function createCosmosGeo(variant = 0, seed = 1) {
  const rng = makeRng(seed + variant * 7);
  const H = 0.82 + rng() * 0.14;
  const geos = [];
  const bendX = rng.range(-0.05, 0.05), bendZ = rng.range(-0.04, 0.04);
  geos.push(stemTube([[0, 0, 0], [bendX * 0.3, H * 0.35, bendZ * 0.2], [bendX * 0.85, H * 0.72, -bendZ * 0.4], [bendX, H, 0]], 0.0036, 0.0022, [0.27, 0.38, 0.16], 5, 8));
  for (let i = 0; i < 2; i++) {
    const side = i ? 1 : -1, yy = 0.28 + i * 0.16;
    const g = makeGridGeometry(6, 4, (s, vRaw) => {
      const v = vRaw * 2 - 1;
      const w = 0.014 * Math.sin(Math.PI * (0.08 + 0.88 * s)) * (0.6 + 0.4 * Math.abs(Math.sin(s * 13 + 1))) * (1 - 0.5 * Math.abs(v) * Math.abs(Math.sin(s * 13 + 1)));
      return [bendX * s + side * (0.02 + 0.14 * s), yy - 0.03 * s * s + 0.02 * Math.sin(s * 8), v * w];
    }, { colorFn: (s) => mixColor([0.19, 0.30, 0.12], [0.38, 0.48, 0.21], s) });
    geos.push(g);
  }
  const pal = variant === 0 ? { base: [0.55, 0.20, 0.36], tip: [1.0, 0.62, 0.82] }
    : variant === 1 ? { base: [0.40, 0.055, 0.26], tip: [0.92, 0.24, 0.66] }
      : { base: [0.72, 0.64, 0.56], tip: [1.0, 0.96, 0.90] };
  const petals = 8;
  for (const g of petalFan({ petals, r0: 0.010, r1: 0.052 + rng() * 0.007, halfAng: 0.36, base: pal.base, tip: pal.tip, cup: 0.014, droop: 0.006, notch: 0.22, ruffle: 0.003, seed: seed + variant * 3, nu: 6, nv: 4 })) {
    g.translate(bendX, H, 0); geos.push(g);
  }
  // golden disc
  const disc = new THREE.SphereGeometry(0.0125, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
  disc.scale(1, 0.55, 1); disc.rotateX(Math.PI); disc.translate(bendX, H + 0.011, 0);
  colorize(disc, (x, y) => mixColor([0.55, 0.28, 0.04], [1.0, 0.72, 0.14], clamp((y - H) / 0.012 + 0.3)));
  geos.push(disc);
  // stamen crown
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + rng() * 0.3;
    const r = 0.014 + rng() * 0.003, h = 0.009 + rng() * 0.004;
    geos.push(stemTube([[bendX + Math.cos(a) * 0.010, H + 0.008, Math.sin(a) * 0.010], [bendX + Math.cos(a) * r, H + 0.008 + h, Math.sin(a) * r]], 0.0008, 0.0005, i % 2 ? [0.95, 0.66, 0.12] : [0.55, 0.32, 0.06], 3, 2));
  }
  return { geometry: mergeGeos(geos), height: H };
}
export function createDaisyGeo(variant = 0, seed = 1) {
  const rng = makeRng(seed + variant * 11);
  const H = 0.34 + rng() * 0.12;
  const geos = [];
  const bx = rng.range(-0.03, 0.03);
  geos.push(stemTube([[0, 0, 0], [bx * 0.4, H * 0.4, 0.01], [bx, H, 0.0]], 0.0030, 0.0018, [0.27, 0.37, 0.15], 4, 6));
  const pal = variant === 0 ? { base: [0.78, 0.76, 0.66], tip: [1.0, 0.99, 0.94] } : { base: [0.86, 0.78, 0.62], tip: [1.0, 0.9, 0.72] };
  for (const g of petalFan({ petals: 16, r0: 0.008, r1: 0.040 + rng() * 0.006, halfAng: 0.19, base: pal.base, tip: pal.tip, cup: 0.005, droop: 0.007, notch: 0.10, ruffle: 0.0013, seed: seed + 5, nu: 4, nv: 3 })) {
    g.translate(bx, H, 0); geos.push(g);
  }
  const disc = new THREE.SphereGeometry(0.0135, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.56);
  disc.scale(1, 0.42, 1); disc.rotateX(Math.PI); disc.translate(bx, H + 0.008, 0);
  colorize(disc, (x, y) => mixColor([0.72, 0.40, 0.04], [1.0, 0.80, 0.18], clamp((y - H) / 0.008 + 0.25)));
  geos.push(disc);
  return { geometry: mergeGeos(geos), height: H };
}

// ============================================================ clover
export function createCloverGeo(variant = 0, seed = 1) {
  const rng = makeRng(seed + variant * 13);
  const geos = [];
  const pink = variant === 0;
  // stems: one flower + 2 leaf stems
  const H = 0.17 + rng() * 0.05;
  geos.push(stemTube([[0, 0, 0], [0.01, H * 0.5, 0.01], [0.0, H, 0.01]], 0.0018, 0.0012, [0.24, 0.36, 0.14], 4, 5));
  // three round leaflets
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.3;
    const g = makeGridGeometry(4, 4, (s, vRaw) => {
      const v = vRaw * 2 - 1;
      const rr = 0.020 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(v), 2.6) * (1 - 0.15 * s)));
      return [Math.cos(a) * (0.025 + s * 0.036) - Math.sin(a) * v * 0.022, 0.055 + 0.035 * s + 0.007 * v * v, Math.sin(a) * (0.025 + s * 0.036) + Math.cos(a) * v * 0.022];
    }, { colorFn: (s, vRaw) => { const v = vRaw * 2 - 1; const c = mixColor([0.16, 0.30, 0.10], [0.36, 0.52, 0.20], s); const rib = 1 - 0.22 * Math.exp(-v * v * 9); return [c[0] * rib, c[1] * rib, c[2] * rib]; } });
    geos.push(g);
  }
  // globular head of tiny florets
  const count = 30, R = 0.015;
  for (let i = 0; i < count; i++) {
    const yy = 1 - (i + 0.5) / count * 2, rr = Math.sqrt(Math.max(0, 1 - yy * yy)), th = i * 2.39996323;
    const px = Math.cos(th) * rr * R, pz = Math.sin(th) * rr * R, py = yy * R + H - 0.002;
    const tip = pink ? (i % 3 ? [0.95, 0.58, 0.76] : [0.86, 0.42, 0.64]) : [1.0, 0.97, 0.90];
    const base = pink ? [0.55, 0.22, 0.36] : [0.76, 0.70, 0.60];
    const dir = new THREE.Vector3(px, py - H + 0.006, pz).normalize();
    const tube = new THREE.CylinderGeometry(0.0030, 0.0020, 0.007, 4, 1);
    tube.translate(0, 0.0035, 0);
    colorize(tube, (x, y) => (y < 0.004 ? mixColor(base, tip, 0.15) : mixColor(base, tip, 0.85)));
    _q.setFromUnitVectors(_up, dir);
    tube.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(px, py, pz), _q, new THREE.Vector3(1, 1, 1)));
    geos.push(tube);
  }
  return { geometry: mergeGeos(geos), height: H };
}

// ============================================================ foxtail grass
export function createFoxtailGeo(seed = 1) {
  const rng = makeRng(seed);
  const H = 0.62 + rng() * 0.2, lean = rng.range(-0.12, 0.12), leanZ = rng.range(-0.08, 0.08);
  const geos = [];
  geos.push(stemTube([[0, 0, 0], [lean * 0.3, H * 0.4, leanZ * 0.3], [lean * 0.8, H * 0.78, leanZ * 0.8], [lean, H, leanZ]], 0.0016, 0.0011, [0.42, 0.46, 0.24], 4, 7));
  // seed head: overlapping spikelets
  const n = 26, len = 0.085;
  for (let i = 0; i < n; i++) {
    const f = i / (n - 1);
    const y = H - len + f * len;
    const cx = lean * (0.86 + 0.14 * f), cz = leanZ * (0.86 + 0.14 * f);
    const w = 0.0055 * (0.55 + 0.6 * Math.sin(Math.PI * (0.1 + 0.88 * f)));
    const a = i * 2.4;
    for (let k = 0; k < 2; k++) {
      const ang = a + k * Math.PI;
      const g = makeGridGeometry(2, 2, (s, vRaw) => {
        const v = vRaw * 2 - 1;
        return [cx + Math.cos(ang) * (0.002 + s * 0.02) - Math.sin(ang) * v * w, y + s * 0.016, cz + Math.sin(ang) * (0.002 + s * 0.02) + Math.cos(ang) * v * w];
      }, { colorFn: (s) => mixColor([0.38, 0.36, 0.19], [0.82, 0.72, 0.44], s) });
      geos.push(g);
    }
  }
  return { geometry: mergeGeos(geos), height: H };
}

// ============================================================ non-hero field sunflower
export function createFieldSunflowerGeo(variant = 0, seed = 1) {
  const rng = makeRng(seed + variant * 29);
  const H = 1.62 + variant * 0.15 + rng() * 0.22;
  const geos = [];
  const leanX = rng.range(-0.12, 0.12), leanZ = rng.range(-0.10, 0.10);
  geos.push(stemTube([[0, 0, 0], [leanX * 0.4, H * 0.35, leanZ * 0.4], [leanX * 0.85, H * 0.72, leanZ * 0.9], [leanX, H - 0.02, leanZ]], 0.014, 0.009, [0.27, 0.35, 0.13], 6, 8));
  // leaves: 6 alternating
  for (let i = 0; i < 6; i++) {
    const f = 0.18 + i * 0.115; const yy = H * f;
    const side = i % 2 ? 1 : -1; const yaw = i * 2.4 + 0.4;
    const L = 0.22 + (i < 3 ? 0.05 : 0) - i * 0.012, Wd = 0.18 * (L / 0.26);
    const g = makeGridGeometry(8, 6, (s, vRaw) => {
      const v = vRaw * 2 - 1;
      const hw = Wd * (0.26 + 0.92 * Math.pow(Math.sin(Math.PI * Math.pow(s, 0.62)), 0.85)) * (1 - 0.18 * s);
      const lx = v * hw, ly = 0.012 - 0.20 * Wd * v * v + 0.016 * Math.sin(s * 10 + i) * Math.abs(v) - 0.08 * L * s * s, lz = s * L;
      // rotate around Y then tilt down
      const c = Math.cos(yaw), sn = Math.sin(yaw);
      return [leanX * f + lx * c - lz * sn + side * 0.015, yy + ly + 0.02, leanZ * f + lx * sn + lz * c];
    }, { colorFn: (s, vRaw) => { const v = vRaw * 2 - 1; const c = mixColor([0.11, 0.21, 0.055], [0.28, 0.41, 0.13], s); const rib = 1 - 0.2 * Math.exp(-v * v * 7); return [c[0] * rib, c[1] * rib, c[2] * rib]; } });
    geos.push(g);
  }
  // head: local +Y facing, built at (leanX, H, leanZ), tilted forward toward +Z (~0.3 rad)
  const hq = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.42 + rng.range(-0.12, 0.12), rng.range(-0.25, 0.25), rng.range(-0.12, 0.12), 'YXZ'));
  const hp = new THREE.Vector3(leanX, H, leanZ);
  const head = [];
  // back cup + bracts
  const cup = new THREE.SphereGeometry(0.104, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5); cup.rotateX(Math.PI); // dome pointing -Y
  cup.scale(1, 0.45, 1); colorize(cup, [0.16, 0.26, 0.09]); head.push(cup);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const g = makeGridGeometry(3, 2, (s, vRaw) => { const v = vRaw * 2 - 1; const w = 0.013 * Math.sin(Math.PI * (0.1 + 0.85 * s)); return [Math.cos(a) * (0.081 + s * 0.05) - Math.sin(a) * v * w, -0.022 - 0.028 * s, Math.sin(a) * (0.081 + s * 0.05) + Math.cos(a) * v * w]; }, { colorFn: (s) => mixColor([0.14, 0.22, 0.075], [0.28, 0.38, 0.135], s) });
    head.push(g);
  }
  // ray petals: 2 layers
  const petalPal = [[0.84, 0.46, 0.08], [1.0, 0.70, 0.15], [1.0, 0.86, 0.36]];
  for (let layer = 0; layer < 2; layer++) {
    const n = layer === 0 ? 21 : 16, r0 = 0.080, r1 = layer === 0 ? 0.214 : 0.186;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + layer * 0.19 + rng.range(-0.06, 0.06);
      const lenJ = 0.88 + rng() * 0.24;
      const g = makeGridGeometry(7, 3, (s, vRaw) => {
        const v = vRaw * 2 - 1;
        const w = 0.0232 * (0.42 + 0.60 * Math.sin(Math.PI * (0.08 + 0.86 * s))) * (1 - 0.14 * s) * (1 - 0.34 * s * s * Math.exp(-v * v * 2.4));
        const r = r0 + (r1 - r0) * s * lenJ;
        const y = 0.004 + 0.024 * Math.sin(s * 2.1) - 0.022 * s * s * s + 0.006 * v * v * (1 - s * 0.5);
        return [Math.cos(a) * r - Math.sin(a) * v * w, y, Math.sin(a) * r + Math.cos(a) * v * w];
      }, { colorFn: (s, vRaw) => { const v = vRaw * 2 - 1; const c = mixColor(petalPal[0], petalPal[1], smoothstep(0.0, 0.55, s)); const c2 = mixColor(c, petalPal[2], smoothstep(0.6, 1.0, s)); const k = 0.9 + 0.12 * (1 - Math.abs(v)); return [c2[0] * k, c2[1] * k, c2[2] * k]; } });
      head.push(g);
    }
  }
  // disc: dome with bumpy florets made from concentric rings (real geometry bumps)
  const rings = 8, per = 32;
  for (let ri = 0; ri < rings; ri++) {
    const rr = 0.011 + (ri / rings) * 0.072;
    for (let k = 0; k < per; k++) {
      const a = (k / per) * Math.PI * 2 + ri * 0.24;
      const r2 = rr + rng.range(-0.002, 0.002);
      const px = Math.cos(a) * r2, pz = Math.sin(a) * r2;
      const yy = 0.042 * Math.sqrt(Math.max(0, 1 - Math.pow(r2 / 0.094, 2)));
      const bump = new THREE.ConeGeometry(0.0052, 0.012, 4, 1, false);
      bump.rotateX(0.35 * Math.cos(a)); bump.rotateZ(-0.35 * Math.sin(a)); bump.translate(px, yy + 0.005, pz);
      const outer = ri >= rings - 4;
      const c = outer ? [0.62, 0.32, 0.075] : ri >= 2 ? [0.34, 0.16, 0.045] : [0.20, 0.095, 0.035];
      colorize(bump, (x, y2) => mixColor(c, [0.95, 0.62, 0.14], clamp((y2 - yy) / 0.010) * (outer ? 0.55 : 0.15)));
      head.push(bump);
    }
  }
  const discBase = new THREE.SphereGeometry(0.086, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.5); discBase.scale(1, 0.50, 1);
  colorize(discBase, (x, y, z) => { const r = Math.hypot(x, z) / 0.086; return mixColor([0.16, 0.075, 0.028], [0.48, 0.25, 0.07], smoothstep(0.45, 1.0, r)); });
  head.push(discBase);
  const headGeo = mergeGeos(head);
  headGeo.applyMatrix4(new THREE.Matrix4().compose(hp, hq, new THREE.Vector3(1, 1, 1)));
  geos.push(headGeo);
  return { geometry: mergeGeos(geos), height: H };
}

// ============================================================ grass blade
let _grassGeo = null;
export function createGrassBladeGeometry() {
  if (_grassGeo) return _grassGeo;
  const nu = 4, nv = 2;
  const pos = [], uv = [], col = [], idx = [];
  const cBase = [0.052, 0.095, 0.022], cMid = [0.15, 0.25, 0.055], cTip = [0.48, 0.55, 0.20];
  for (let j = 0; j <= nu; j++) {
    const s = j / nu;
    const w = 0.5 * Math.pow(1 - s * 0.94, 0.72);
    for (let i = 0; i <= nv; i++) {
      const v = (i / nv) * 2 - 1;
      const crease = (1 - Math.abs(v)) * -0.16 * w * (1 - s * 0.6);
      pos.push(v * w, s, 0.34 * Math.pow(s, 1.85) + crease);
      uv.push(i / nv, s);
      const c = s < 0.45 ? mixColor(cBase, cMid, s / 0.45) : mixColor(cMid, cTip, (s - 0.45) / 0.55);
      const k = 0.86 + 0.2 * (1 - Math.abs(v)) + 0.06 * (i === 1 ? 0.0 : 1.0 - s);
      col.push(c[0] * k, c[1] * k, c[2] * k);
    }
  }
  const row = nv + 1;
  for (let j = 0; j < nu; j++) for (let i = 0; i < nv; i++) {
    const a = j * row + i, b = a + 1, c = a + row, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  _grassGeo = g;
  return g;
}
