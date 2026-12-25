import * as THREE from 'three';
import { HERO, HERO_GROUND, HERO_FACE, HERO_RIGHT, HERO_UP } from './layout.js';
import { makeRng, makeTube, makeGridGeometry, colorize, mergeGeos, clamp, lerp, smoothstep, mixColor, makeCanvas } from './util.js';
import { patchFoliage, makeDewMaterial } from './materials.js';
import { createMotes } from './particles.js';

const RD = 0.108;               // disc radius (m)
const DOME_H = 0.036;
const DOME_Y0 = 0.004;
const FLORET_COUNT = 1900;
const GOLDEN = 2.399963229728653;

function domeY(r) {
  const q = clamp(r / RD, 0, 0.999);
  return DOME_Y0 + DOME_H * Math.sqrt(1 - q * q);
}

function buildRayPetal(a0, len, width, lift, phase, layer, rng) {
  const rStart = 0.083;
  const notchDepth = 0.012 + rng() * 0.005;
  const nTooth = rng.range(-0.0018, 0.0018);
  const twist = rng.range(-0.010, 0.010);
  const fn = (s, vRaw) => {
    const v = vRaw * 2 - 1;
    const wProf = (0.48 + 0.62 * Math.pow(Math.sin(Math.PI * (0.06 + 0.86 * s)), 0.55)) * (1 - 0.10 * s);
    const w = width * wProf * (1 + 0.045 * Math.sin(s * 16 + phase + layer));
    let r = rStart + (len - rStart) * s;
    // tip notch and tiny side teeth
    r -= notchDepth * Math.exp(-Math.pow(v / 0.24, 2)) * smoothstep(0.80, 1.0, s);
    r += nTooth * Math.exp(-Math.pow((Math.abs(v) - 0.55) / 0.2, 2)) * smoothstep(0.86, 1.0, s);
    const x = v * w;
    const y = 0.003 + lift * s + 0.015 * Math.sin(s * 2.3 + phase * 0.25) - 0.038 * Math.pow(s, 2.9)
      + 0.0068 * Math.pow(Math.abs(v), 1.9) * (1 - s * 0.35)
      - 0.0032 * Math.exp(-Math.pow(v / 0.2, 2)) * (1 - s * 0.6)
      + 0.0052 * Math.sin(s * 15 + phase + v * 1.8) * Math.pow(Math.abs(v), 2.2) * Math.pow(s, 1.3)
      + twist * v * s * 1.25;
    const ca = Math.cos(a0), sa = Math.sin(a0);
    return [ca * r - sa * x, y, sa * r + ca * x];
  };
  const colorFn = (s, vRaw) => {
    const v = vRaw * 2 - 1;
    const base = layer === 0 ? [0.74, 0.38, 0.055] : [0.82, 0.46, 0.08];
    const mid = [1.0, 0.70, 0.16];
    const tip = layer === 0 ? [1.0, 0.85, 0.35] : [1.0, 0.90, 0.45];
    let c = s < 0.42 ? mixColor(base, mid, smoothstep(0.0, 0.42, s)) : mixColor(mid, tip, smoothstep(0.42, 1.0, s));
    const crease = 0.90 + 0.10 * Math.cos(v * Math.PI * 1.5);
    const rib = 1 - 0.07 * Math.exp(-Math.pow(v / 0.22, 2));
    const edge = 1 + 0.05 * Math.pow(Math.abs(v), 2.0);
    const k = crease * rib * edge;
    return [c[0] * k, c[1] * k, c[2] * k];
  };
  return makeGridGeometry(20, 9, fn, { uvFn: (s, v) => [v, s], colorFn });
}

function addDiscFlorets(head) {
  const rng = makeRng(2027);
  const pos = [], col = [], uv = [], idx = [];
  const pollenP = [];
  const pushV = (p, c) => { pos.push(p[0], p[1], p[2]); col.push(c[0], c[1], c[2]); uv.push(0, 0); return pos.length / 3 - 1; };
  const addTri = (a, b, c, ca, cb, cc) => { const i0 = pushV(a, ca), i1 = pushV(b, cb), i2 = pushV(c, cc); idx.push(i0, i1, i2); };
  const addQuad = (a, b, c, d, ca, cb, cc, cd) => { const i0 = pushV(a, ca), i1 = pushV(b, cb), i2 = pushV(c, cc), i3 = pushV(d, cd); idx.push(i0, i1, i2, i0, i2, i3); };
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _up = new THREE.Vector3(0, 1, 0), _n = new THREE.Vector3();
  let openCount = 0, budCount = 0;
  for (let k = 0; k < FLORET_COUNT; k++) {
    const r = RD * 0.955 * Math.sqrt((k + 0.5) / FLORET_COUNT);
    const rn = r / RD;
    const a = k * GOLDEN + 0.35 + rng.range(-0.025, 0.025);
    const cx = Math.cos(a) * r, cz = Math.sin(a) * r;
    const cy = domeY(r);
    // surface normal of the dome, tilted outwards
    const slope = Math.min(1.0, 0.335 * rn / Math.sqrt(Math.max(0.05, 1 - rn * rn)));
    _n.set(slope * Math.cos(a) + rng.range(-0.14, 0.14), 1.0, slope * Math.sin(a) + rng.range(-0.14, 0.14)).normalize();
    _q.setFromUnitVectors(_up, _n);
    _q2.setFromAxisAngle(_up, rng() * Math.PI * 2);
    _q.multiply(_q2);
    _m.makeRotationFromQuaternion(_q);
    const e = _m.elements;
    const ex = [e[0], e[1], e[2]], ey = [e[4], e[5], e[6]], ez = [e[8], e[9], e[10]];
    const P = (x, y, z) => [cx + ex[0] * x + ey[0] * y + ez[0] * z, cy + ex[1] * x + ey[1] * y + ez[1] * z, cz + ex[2] * x + ey[2] * y + ez[2] * z];
    const band = rng();
    const isBud = rn < 0.185 + (band - 0.5) * 0.045;
    const isSemi = !isBud && rn < 0.315 + (band - 0.5) * 0.06;
    const isOpen = !isBud && !isSemi;
    const rb = (isBud ? 0.00078 : 0.00086) * (0.9 + rng() * 0.22);
    const h = isBud ? (0.0024 + 0.0012 * rng()) : isSemi ? 0.0042 : 0.0050 + 0.0008 * rng();
    const sides = 6;
    const cBot = isBud ? [0.36, 0.33, 0.13] : [0.58, 0.24, 0.065];
    const cTop = isBud ? [0.74, 0.64, 0.24] : (isSemi ? [0.92, 0.50, 0.10] : [0.92, 0.46, 0.09]);
    for (let s = 0; s < sides; s++) {
      const a0 = (s / sides) * Math.PI * 2, a1 = ((s + 1) / sides) * Math.PI * 2;
      const p0b = P(Math.cos(a0) * rb * 0.82, 0, Math.sin(a0) * rb * 0.82), p1b = P(Math.cos(a1) * rb * 0.82, 0, Math.sin(a1) * rb * 0.82);
      const p0t = P(Math.cos(a0) * rb, h, Math.sin(a0) * rb), p1t = P(Math.cos(a1) * rb, h, Math.sin(a1) * rb);
      addQuad(p0b, p1b, p1t, p0t, cBot, cBot, cTop, cTop);
    }
    if (isBud) {
      budCount++;
      const apex = P(0, h + 0.0011 + rng() * 0.0007, 0);
      const cA = band > 0.55 ? [0.58, 0.40, 0.14] : [0.82, 0.70, 0.28];
      for (let s = 0; s < sides; s++) {
        const a0 = (s / sides) * Math.PI * 2, a1 = ((s + 1) / sides) * Math.PI * 2;
        addTri(P(Math.cos(a0) * rb * 0.9, h - 0.0001, Math.sin(a0) * rb * 0.9), P(Math.cos(a1) * rb * 0.9, h - 0.0001, Math.sin(a1) * rb * 0.9), apex, cTop, cTop, cA);
      }
    } else {
      openCount++;
      const lobes = 5;
      const off = rng() * Math.PI * 2;
      const lLen = isSemi ? 0.0020 : 0.0035 + rng() * 0.0006;
      const warm = rng.range(-0.04, 0.07);
      const cInner = [0.88, 0.47, 0.085];
      const cSide = [clamp(1.02 + warm, 0, 1.08), clamp(0.67 + warm * 0.5, 0, 1.0), 0.135];
      const cTip = [1.06, clamp(0.90 + warm * 0.4, 0, 1.05), 0.36];
      for (let s = 0; s < lobes; s++) {
        const phi = off + (s / lobes) * Math.PI * 2 + rng.range(-0.07, 0.07);
        const cs = Math.cos(phi), ss = Math.sin(phi);
        const inner = P(cs * rb * 0.55, h + 0.0002, ss * rb * 0.55);
        const sl = Math.cos(phi - 0.62), sr = Math.cos(phi + 0.62), tl = Math.sin(phi - 0.62), tr = Math.sin(phi + 0.62);
        const side = P(sl * (rb + 0.0009), h + 0.0005, tl * (rb + 0.0009));
        const side2 = P(sr * (rb + 0.0009), h + 0.0005, tr * (rb + 0.0009));
        const tipY = h + (isSemi ? 0.0008 : 0.0009) + rng.range(0.0000, 0.0009);
        const tipR = rb + lLen + (isSemi ? -0.0002 : rng.range(-0.0003, 0.0004));
        const tip = P(cs * tipR, tipY, ss * tipR);
        addTri(inner, side, tip, cInner, cSide, cTip);
        addTri(inner, tip, side2, cInner, cTip, cSide);
      }
      // anther column
      const ah = isSemi ? 0.0019 : 0.0032 + rng() * 0.0008;
      const ar = 0.00078;
      const cAB = [0.34, 0.18, 0.075], cAT = [0.60, 0.36, 0.11];
      for (let s = 0; s < 5; s++) {
        const a0 = (s / 5) * Math.PI * 2 + off, a1 = ((s + 1) / 5) * Math.PI * 2 + off;
        addQuad(
          P(Math.cos(a0) * ar * 1.12, h + 0.0002, Math.sin(a0) * ar * 1.12), P(Math.cos(a1) * ar * 1.12, h + 0.0002, Math.sin(a1) * ar * 1.12),
          P(Math.cos(a1) * ar * 1.28, h + ah, Math.sin(a1) * ar * 1.28), P(Math.cos(a0) * ar * 1.28, h + ah, Math.sin(a0) * ar * 1.28),
          cAB, cAB, cAT, cAT
        );
      }
      // pollen cap (five tiny pyramids -> look like sticky pollen grains)
      const cPol = [1.08, 0.82 + rng() * 0.08, clamp(0.20 + rng() * 0.14, 0, 1)];
      for (let s = 0; s < 5; s++) {
        const a0 = (s / 5) * Math.PI * 2 + off, a1 = ((s + 1) / 5) * Math.PI * 2 + off;
        const pr = 0.00105;
        const p0 = P(Math.cos(a0) * ar * 1.25, h + ah, Math.sin(a0) * ar * 1.25);
        const p1 = P(Math.cos(a1) * ar * 1.25, h + ah, Math.sin(a1) * ar * 1.25);
        const apex = P((Math.cos(a0) + Math.cos(a1)) * 0.25 * pr, h + ah + 0.0010, (Math.sin(a0) + Math.sin(a1)) * 0.25 * pr);
        addTri(p0, p1, apex, cPol, cPol, [Math.min(1.05, cPol[0] * 1.03), Math.min(1.05, cPol[1] * 1.06), 0.32]);
      }
      // collect pollen specks around open anther tips
      if (isOpen) {
        const nGrains = 3;
        for (let g = 0; g < nGrains; g++) {
          const ph = rng() * Math.PI * 2, rr = 0.0009 + rng() * 0.0014, yy = h + ah + 0.0003 + rng() * 0.0015;
          const pp = P(Math.cos(ph) * rr, yy, Math.sin(ph) * rr);
          pollenP.push(pp[0], pp[1], pp[2]);
        }
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.0, sheen: 0.55, sheenColor: new THREE.Color(1.0, 0.72, 0.35), sheenRoughness: 0.45, envMapIntensity: 0.55, side: THREE.FrontSide });
  const mesh = new THREE.Mesh(g, mat);
  mesh.name = 'disc-florets'; mesh.castShadow = true; mesh.receiveShadow = true;
  return { mesh, pollenP, openCount, budCount, tris: idx.length / 3 };
}

function buildLeaf({ L, W, seed, phase = 0 }) {
  const rng = makeRng(seed);
  const veinS = [0.13, 0.25, 0.37, 0.49, 0.61, 0.72];
  const nu = 26, nv = 14;
  return makeGridGeometry(nu, nv, (s, vRaw) => {
    const v = vRaw * 2 - 1;
    const prof = 0.23 + 0.92 * Math.pow(Math.sin(Math.PI * Math.pow(s, 0.6)), 0.86);
    const hw = W * prof * (1 - 0.15 * s);
    const x = v * hw;
    const z = s * L;
    let y = -0.24 * W * v * v - 0.17 * L * Math.pow(s, 2.3) + 0.020 * Math.sin(s * 2.6 + phase) * s;
    // ruffled margin
    y += 0.012 * Math.pow(Math.abs(v), 1.9) * Math.sin(s * 23 + v * 2.1 + phase) * Math.pow(s, 0.8);
    // midrib + lateral veins as real geometry ridges
    y += 0.0048 * Math.exp(-Math.pow(v / 0.055, 2)) * (1 - 0.45 * s);
    for (let i = 0; i < veinS.length; i++) {
      const s0 = veinS[i];
      const span = 0.20 + 0.08 * (1 - s0);
      const f = clamp((s - s0) / span, 0, 1.15);
      const vv = 0.93 * Math.pow(f, 0.82);
      if (f > 0.02 && f < 1.1) {
        const env = smoothstep(0.0, 0.16, f) * (1 - smoothstep(0.78, 1.05, f));
        y += 0.0026 * Math.exp(-Math.pow((Math.abs(v) - vv) / 0.055, 2)) * env * (1 - 0.2 * s);
      }
    }
    return [x, y, z];
  }, {
    uvFn: (s, vRaw) => [vRaw, s],
    colorFn: (s, vRaw) => {
      const v = vRaw * 2 - 1;
      const base = [0.14, 0.29, 0.07], mid = [0.24, 0.43, 0.105], tip = [0.34, 0.50, 0.15];
      let c = s < 0.45 ? mixColor(base, mid, smoothstep(0, 0.45, s)) : mixColor(mid, tip, smoothstep(0.45, 1.0, s));
      const rib = Math.exp(-Math.pow(v / 0.06, 2)) * (1 - 0.4 * s);
      let vein = 0;
      for (const s0 of veinS) {
        const span = 0.20 + 0.08 * (1 - s0);
        const f = clamp((s - s0) / span, 0, 1.15);
        const vv = 0.93 * Math.pow(f, 0.82);
        if (f > 0.02 && f < 1.1) vein = Math.max(vein, Math.exp(-Math.pow((Math.abs(v) - vv) / 0.06, 2)) * smoothstep(0, 0.16, f) * (1 - smoothstep(0.78, 1.05, f)));
      }
      const bc = mixColor(c, [0.42, 0.58, 0.20], clamp(rib * 0.72 + vein * 0.55, 0, 1));
      const edge = smoothstep(0.86, 1.0, Math.abs(v)) * (0.25 + 0.3 * rng()) * (0.5 + 0.5 * Math.sin(s * 17 + phase));
      const c2 = mixColor(bc, [0.44, 0.50, 0.15], edge * 0.65);
      const mott = 0.9 + 0.16 * Math.sin(s * 33 + v * 11 + phase * 2.0) * Math.sin(s * 9 + 1.0);
      return [c2[0] * mott, c2[1] * mott, c2[2] * mott];
    },
  });
}

export function createHeroSunflower({ tex, seed = 1 } = {}) {
  const rng = makeRng(seed + 500);
  const group = new THREE.Group(); group.name = 'hero-sunflower';
  group.position.set(HERO.x, HERO_GROUND, HERO.z);
  const h = HERO.h;
  const F = new THREE.Vector3(...HERO_FACE), R = new THREE.Vector3(...HERO_RIGHT), U = new THREE.Vector3(...HERO_UP);
  const Hloc = new THREE.Vector3(0, h, 0);
  const stemTop = Hloc.clone().addScaledVector(F, -0.026);

  // ---------- stem ----------
  const stemPts = [
    new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.026, h * 0.30, 0.016), new THREE.Vector3(-0.022, h * 0.60, 0.020),
    stemTop.clone().addScaledVector(F, -0.11).add(new THREE.Vector3(0.018, 0, 0.01)), stemTop.clone().addScaledVector(F, -0.035), stemTop,
  ];
  const stemCurve = new THREE.CatmullRomCurve3(stemPts, false, 'catmullrom', 0.5);
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x6d873e, roughness: 0.74, metalness: 0, envMapIntensity: 0.4 });
  const stemGeo = makeTube(stemPts, 1, 1, { radial: 12, segments: 40, rFn: (t) => lerp(0.030, 0.018, Math.pow(t, 0.8)) * (1 + 0.04 * Math.sin(t * 60)) });
  const stem = new THREE.Mesh(stemGeo, stemMat); stem.castShadow = true; stem.receiveShadow = true; group.add(stem);
  const stemTint = new THREE.MeshStandardMaterial({ color: 0x8ca04d, roughness: 0.8, envMapIntensity: 0.3 });

  // ---------- leaves ----------
  const leafMat = new THREE.MeshPhysicalMaterial({
    map: tex.leaf.map, normalMap: tex.leaf.normalMap, normalScale: new THREE.Vector2(1.25, 1.25), vertexColors: true,
    roughness: 0.58, metalness: 0.0, sheen: 0.55, sheenColor: new THREE.Color(0.62, 0.8, 0.36), sheenRoughness: 0.45,
    side: THREE.DoubleSide, envMapIntensity: 0.4,
  });
  patchFoliage(leafMat, { wind: 'leaf', windAmp: 0.012, windSpan: 0.32, windFreq: 1.05, translucency: 0.78, transColor: new THREE.Color(0.72, 0.95, 0.24), key: 'hero-leaf' });
  const leafSpecs = [
    { f: 0.25, a: 0.35, L: 0.40, W: 0.165, pitch: 0.46, roll: 0.10 },
    { f: 0.37, a: 2.55, L: 0.42, W: 0.176, pitch: 0.42, roll: -0.12 },
    { f: 0.49, a: 4.65, L: 0.40, W: 0.168, pitch: 0.38, roll: 0.09 },
    { f: 0.60, a: 0.95, L: 0.37, W: 0.158, pitch: 0.32, roll: -0.10 },
    { f: 0.70, a: 3.20, L: 0.34, W: 0.146, pitch: 0.28, roll: 0.12 },
    { f: 0.79, a: 5.35, L: 0.30, W: 0.128, pitch: 0.22, roll: -0.08 },
    { f: 0.86, a: 1.65, L: 0.26, W: 0.108, pitch: 0.16, roll: 0.10 },
  ];
  leafSpecs.forEach((sp, i) => {
    const node = stemCurve.getPointAt(clamp(sp.f, 0, 1));
    const dir = new THREE.Vector3(Math.cos(sp.a), 0.0, Math.sin(sp.a));
    const petLen = 0.07 + sp.L * 0.16;
    const base = node.clone().addScaledVector(dir, petLen); base.y += 0.020;
    // petiole
    const petPts = [node.clone().addScaledVector(F, 0), node.clone().addScaledVector(dir, petLen * 0.45).add(new THREE.Vector3(0, 0.012, 0)), base.clone()];
    const pet = new THREE.Mesh(makeTube(petPts, 0.0068, 0.0048, { radial: 6, segments: 8 }), stemTint);
    pet.castShadow = true; group.add(pet);
    const geo = buildLeaf({ L: sp.L, W: sp.W, seed: 100 + i * 17, phase: i * 1.3 });
    const leaf = new THREE.Mesh(geo, leafMat);
    leaf.position.copy(base);
    // orient: local +Z -> outward horizontal; the leaf's own curve droops the tip, X tilt adjusts the base attitude
    leaf.rotation.order = 'YXZ';
    leaf.rotation.set(i < 2 ? -0.16 : -0.05 + sp.pitch * 0.25, Math.PI / 2 - sp.a, sp.roll);
    leaf.castShadow = true; leaf.receiveShadow = true;
    leaf.userData.baseRot = leaf.rotation.clone();
    group.add(leaf);
  });

  // ---------- head group (local +Y = facing normal) ----------
  const headGroup = new THREE.Group(); headGroup.name = 'hero-head';
  headGroup.position.copy(Hloc);
  const basis = new THREE.Matrix4().makeBasis(R.clone().negate(), F, U); // (-R) x F = U, right-handed; y=F out of disc, z=U up-flower
  headGroup.quaternion.setFromRotationMatrix(basis);
  group.add(headGroup);
  const baseHeadQuat = headGroup.quaternion.clone();

  // green cup behind disc + bracts
  const bractMat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.62, metalness: 0, sheen: 0.4, sheenColor: new THREE.Color(0.55, 0.72, 0.3), sheenRoughness: 0.5, side: THREE.DoubleSide, envMapIntensity: 0.35 });
  patchFoliage(bractMat, { wind: 'petal', windAmp: 0.0055, windSpan: 0.22, windFreq: 1.35, translucency: 0.50, transColor: new THREE.Color(1.0, 0.72, 0.28), key: 'hero-petal' });
  const cup = new THREE.SphereGeometry(0.113, 30, 14, 0, Math.PI * 2, 0, Math.PI * 0.55);
  cup.scale(1, 0.46, 1); cup.rotateX(Math.PI); cup.translate(0, -0.036, 0);
  colorize(cup, (x, y) => mixColor([0.14, 0.22, 0.07], [0.38, 0.46, 0.17], clamp((y + 0.04) / 0.045 + 0.2)));
  const cupMesh = new THREE.Mesh(cup, bractMat); cupMesh.castShadow = true; cupMesh.receiveShadow = true; headGroup.add(cupMesh);
  const bractGeos = [];
  for (let layer = 0; layer < 3; layer++) {
    const n = layer === 0 ? 16 : layer === 1 ? 16 : 12;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + layer * 0.21 + rng.range(-0.08, 0.08);
      const len = (layer === 0 ? 0.066 : layer === 1 ? 0.076 : 0.060) * (0.86 + rng() * 0.3);
      const w = 0.032 + rng() * 0.009;
      const tilt = layer === 0 ? 0.52 : layer === 1 ? 0.95 : 1.2;
      const r0 = 0.086 + layer * 0.002;
      const g = makeGridGeometry(6, 4, (s, vRaw) => {
        const v = vRaw * 2 - 1;
        const ww = w * Math.pow(Math.sin(Math.PI * (0.1 + 0.86 * s)), 0.7) * (1 - 0.25 * s);
        const r = r0 + (len * 0.92) * s * Math.cos(tilt * 0.85);
        const y = -0.004 - s * len * Math.sin(tilt * 0.85) + 0.006 * v * v * (1 - s);
        const xv = v * ww;
        const ca = Math.cos(a), sa = Math.sin(a);
        return [ca * r - sa * xv, y, sa * r + ca * xv];
      }, { colorFn: (s, vRaw) => { const v = vRaw * 2 - 1; let c = mixColor([0.12, 0.21, 0.06], [0.36, 0.46, 0.16], s); c = mixColor(c, [0.30, 0.28, 0.10], smoothstep(0.35, 1.0, Math.abs(v)) * 0.4); const k = 0.88 + 0.16 * Math.sin(s * 15 + v * 2 + layer); return [c[0] * k, c[1] * k, c[2] * k]; } });
      bractGeos.push(g);
    }
  }
  const bractMesh = new THREE.Mesh(mergeGeos(bractGeos), bractMat); bractMesh.castShadow = true; bractMesh.receiveShadow = true; headGroup.add(bractMesh);

  // ---------- ray petals ----------
  const petalGeos = [];
  const petalSpecs = [];
  for (let layer = 0; layer < 2; layer++) {
    const n = layer === 0 ? 24 : 15;
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2 + layer * 0.13 + rng.range(-0.055, 0.055);
      const len = layer === 0 ? 0.214 + rng() * 0.028 : 0.184 + rng() * 0.022;
      const width = layer === 0 ? 0.028 + rng() * 0.006 : 0.022 + rng() * 0.005;
      const lift = layer === 0 ? 0.004 + rng() * 0.010 : 0.013 + rng() * 0.007;
      const phase = rng() * 10;
      petalGeos.push(buildRayPetal(a0, len, width, lift, phase, layer, rng));
      petalSpecs.push({ a0, len, width, lift, phase, layer });
    }
  }
  const petalMat = new THREE.MeshPhysicalMaterial({
    map: tex.petal.map, normalMap: tex.petal.normalMap, normalScale: new THREE.Vector2(1.1, 1.1), vertexColors: true,
    roughness: 0.52, metalness: 0.0, sheen: 0.65, sheenColor: new THREE.Color(1.0, 0.82, 0.42), sheenRoughness: 0.42,
    side: THREE.DoubleSide, envMapIntensity: 0.5,
  });
  patchFoliage(petalMat, { wind: 'petal', windAmp: 0.0055, windSpan: 0.22, windFreq: 1.35, translucency: 0.50, transColor: new THREE.Color(1.0, 0.72, 0.28), key: 'hero-petal' });
  const petals = new THREE.Mesh(mergeGeos(petalGeos), petalMat);
  petals.castShadow = true; petals.receiveShadow = true; petals.name = 'ray-petals'; headGroup.add(petals);

  // ---------- disc dome + florets ----------
  const domeGeo = new THREE.SphereGeometry(RD, 60, 24, 0, Math.PI * 2, 0, Math.PI / 2);
  domeGeo.scale(1, DOME_H / RD, 1); domeGeo.translate(0, DOME_Y0, 0);
  colorize(domeGeo, (x, y, z) => {
    const r = Math.hypot(x, z) / RD;
    const n = 0.5 + 0.5 * Math.sin(x * 900 + z * 700) * Math.sin(x * 430 - z * 610 + 1.7);
    let c = mixColor([0.26, 0.13, 0.055], [0.54, 0.29, 0.095], smoothstep(0.2, 0.98, r));
    c = mixColor(c, [0.46, 0.32, 0.11], n * 0.22);
    return c;
  });
  const domeMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, metalness: 0, envMapIntensity: 0.3 });
  const dome = new THREE.Mesh(domeGeo, domeMat); dome.castShadow = false; dome.receiveShadow = true; headGroup.add(dome);
  const disc = addDiscFlorets(headGroup);
  disc.mesh.name = 'disc-florets'; headGroup.add(disc.mesh);
  disc.mesh.position.y = 0.0;

  // pollen specks around anthers (twinkle subtly in sun)
  const pollen = createMotes({ positions: new Float32Array(disc.pollenP), count: disc.pollenP.length / 3, color: 0xffc44a, color2: 0xffe08a, color3: 0xfff2c0, worldSize: 0.00092, sizeVar: [0.35, 1.1], opacity: 0.82, seed: 9, drift: 0.0005, near: 0.02, far: 2.2, twinkle: 0.5, hard: 1.8, additive: true, bokehMax: 22 });
  pollen.name = 'hero-pollen'; headGroup.add(pollen);

  // ---------- dewdrops on petals ----------
  const dewMat = makeDewMaterial();
  const dewGeo = new THREE.SphereGeometry(1, 16, 12);
  const dewGroup = new THREE.Group(); dewGroup.name = 'hero-dew'; headGroup.add(dewGroup);
  const outerSpecs = petalSpecs.filter((p) => p.layer === 0);
  for (let i = 0; i < 16; i++) {
    const sp = outerSpecs[rng.int(0, outerSpecs.length - 1)];
    const s = rng.range(0.42, 0.9), v = rng.range(-0.5, 0.5);
    const rad = 0.0012 + Math.pow(rng(), 2.2) * 0.0018;
    // approximate petal top-surface point at s, v
    const wProf = (0.48 + 0.62 * Math.pow(Math.sin(Math.PI * (0.06 + 0.86 * s)), 0.55)) * (1 - 0.10 * s);
    const rr = 0.083 + (sp.len - 0.083) * s + rng.range(-0.008, 0.008);
    const xv = v * sp.width * wProf;
    const yy = 0.003 + sp.lift * s + 0.012 * Math.sin(s * 2.3 + sp.phase * 0.25) - 0.030 * Math.pow(s, 2.9) + 0.0052 * Math.pow(Math.abs(v), 1.9) * (1 - s * 0.35) + rad * 0.55;
    const ca = Math.cos(sp.a0), sa = Math.sin(sp.a0);
    const m = new THREE.Mesh(dewGeo, dewMat);
    m.position.set(ca * rr - sa * xv, yy, sa * rr + ca * xv);
    m.scale.set(rad, rad * 0.62, rad);
    m.rotation.y = sp.a0 + rng.range(-0.4, 0.4);
    m.renderOrder = 2;
    dewGroup.add(m);
  }

  // stats
  let leafTris = 0; group.traverse((o) => { if (o.isMesh && o.geometry.index) leafTris += o.geometry.index.count / 3; });

  // gentle living sway of the whole flower in the breeze (sub-degree; camera anchors stay exact)
  const update = (t) => {
    const sw = Math.sin(t * 0.9) * 0.55 + Math.sin(t * 1.73 + 1.1) * 0.3;
    const sw2 = Math.sin(t * 0.7 + 0.6) * 0.5 + Math.sin(t * 1.39 + 2.0) * 0.25;
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.0045 * sw2, 0, 0.004 * sw, 'XYZ'));
    headGroup.quaternion.copy(baseHeadQuat).multiply(q);
    // subtle leaf flutter via mesh rotation (shader adds the visible wind)
    group.children.forEach((ch) => {
      if (ch.isMesh && ch !== stem && ch.userData.baseRot && ch.userData.baseRot.isEuler) {
        ch.rotation.x = ch.userData.baseRot.x + Math.sin(t * 1.15 + ch.userData.baseRot.y * 3.1) * 0.004;
        ch.rotation.z = ch.userData.baseRot.z + Math.sin(t * 1.5 + ch.userData.baseRot.y * 2.0 + 1.3) * 0.006;
      }
    });
  };

  return {
    group, headGroup, petals, disc, pollen, update,
    stats: { florets: FLORET_COUNT, open: disc.openCount, buds: disc.budCount, petals: petalSpecs.length, leafTris, totalTris: leafTris + disc.tris + petalSpecs.length * 20 * 9 * 2 },
  };
}
