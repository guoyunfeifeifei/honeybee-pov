import * as THREE from 'three';
import { clamp, lerp, smoothstep, mixColor, makeRng, makeCanvas, mergeGeos, colorize, makeTube } from './util.js';
import { palettes } from '../config.js';
import { globalUniforms, patchFoliage } from './materials.js';
import { createHiveEnvMap } from './sky.js';
import { createBee } from './insects.js';
import { createMotes } from './particles.js';

const R = 0.00345;                    // hex circumradius (cells ~6.0 mm across corners, ~5.2 mm across flats at the opening)
const THICK = 0.00082;                // wax wall width at the crest
const DEPTH = 0.0115;                 // cell depth
const HOLE = { x: 0.0, y: 0.062, rx: 0.021, ry: 0.028 };
const dummy = new THREE.Object3D();
const _col = new THREE.Color();

// continuous thick honeycomb crest: overlapping top faces + soft bevel + deep inner walls
function rimGeometry() {
  const rings = [
    { r: R - THICK, z: -DEPTH, c: [0.22, 0.16, 0.095] },
    { r: R - THICK, z: -0.0010, c: [0.52, 0.43, 0.31] },
    { r: R - THICK * 0.90, z: 0.00030, c: [0.80, 0.73, 0.60] },
    { r: R - THICK * 0.56, z: 0.00110, c: [0.98, 0.93, 0.84] },
    { r: R * 1.012, z: 0.00092, c: [0.88, 0.80, 0.67] },
    { r: R * 1.03, z: -0.0018, c: [0.24, 0.17, 0.10] },
  ];
  const pos = [], col = [], uv = [], idx = [];
  const sides = 6;
  for (let band = 0; band < rings.length - 1; band++) {
    const A = rings[band], B = rings[band + 1];
    for (let s = 0; s < sides; s++) {
      const a0 = (s / sides) * Math.PI * 2 + Math.PI / 6, a1 = ((s + 1) / sides) * Math.PI * 2 + Math.PI / 6;
      const c0 = [Math.cos(a0), Math.sin(a0)], c1 = [Math.cos(a1), Math.sin(a1)];
      const v0 = [c0[0] * A.r, c0[1] * A.r, A.z], v1 = [c1[0] * A.r, c1[1] * A.r, A.z], v2 = [c1[0] * B.r, c1[1] * B.r, B.z], v3 = [c0[0] * B.r, c0[1] * B.r, B.z];
      const base = pos.length / 3;
      pos.push(...v0, ...v1, ...v2, ...v3);
      col.push(...A.c, ...A.c, ...B.c, ...B.c);
      uv.push(s / sides, band / 4, (s + 1) / sides, band / 4, (s + 1) / sides, (band + 1) / 4, s / sides, (band + 1) / 4);
      // winding chosen so inner wall normals face the cell interior and top faces point up/out
      idx.push(base, base + 2, base + 1, base, base + 3, base + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

function domeGeometry(segs = 22, rings = 5, profile = 'honey') {
  // unit radius disc in XY, bulge toward +Z: centre z≈1, rim z=0
  const pos = [], col = [], uv = [], idx = [];
  const cCols = profile === 'honey'
    ? { center: [1.0, 0.94, 0.78], mid: [0.96, 0.76, 0.46], rim: [0.38, 0.19, 0.06] }
    : profile === 'wax' ? { center: [0.98, 0.94, 0.85], mid: [0.92, 0.86, 0.74], rim: [0.55, 0.45, 0.31] }
      : { center: [1.0, 0.93, 0.70], mid: [0.94, 0.76, 0.40], rim: [0.5, 0.3, 0.1] };
  const zOf = (r) => profile === 'honey' ? Math.pow(1 - Math.pow(r, 5.0), 0.62) : Math.pow(1 - Math.pow(r, 2.4), 0.90);
  const colorOf = (r) => { const r3 = clamp(r / 0.92, 0, 1); return r3 < 0.56 ? mixColor(cCols.center, cCols.mid, smoothstep(0, 0.56, r3)) : mixColor(cCols.mid, cCols.rim, smoothstep(0.56, 1.0, r3)); };
  pos.push(0, 0, zOf(0)); col.push(...cCols.center); uv.push(0.5, 0.5);
  for (let ri = 1; ri <= rings; ri++) {
    const r = ri === rings ? 0.997 : 0.94 * Math.pow(ri / rings, 1.0);
    for (let s = 0; s < segs; s++) {
      const a = (s / segs) * Math.PI * 2; const x = Math.cos(a) * r * 0.5 + 0.5, y = Math.sin(a) * r * 0.5 + 0.5;
      pos.push(Math.cos(a) * r, Math.sin(a) * r, zOf(r)); const c = colorOf(r); col.push(...c); uv.push(x, y);
    }
  }
  for (let s = 0; s < segs; s++) idx.push(0, 1 + s, 1 + (s + 1) % segs);
  for (let ri = 0; ri < rings - 1; ri++) {
    const a0 = 1 + ri * segs, b0 = 1 + (ri + 1) * segs;
    for (let s = 0; s < segs; s++) {
      const a = a0 + s, b = a0 + (s + 1) % segs, c = b0 + s, d = b0 + (s + 1) % segs;
      idx.push(a, c, b, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

function hexDiscGeometry() {
  const pos = [], col = [], idx = [];
  const Rr = (R - THICK) * 1.06;
  pos.push(0, 0, 0); col.push(0.11, 0.065, 0.033);
  for (let s = 0; s < 6; s++) { const a = (s / 6) * Math.PI * 2 + Math.PI / 6; pos.push(Math.cos(a) * Rr, Math.sin(a) * Rr, 0); col.push(0.32, 0.21, 0.11); }
  for (let s = 0; s < 6; s++) idx.push(0, 1 + s, 1 + (s + 1) % 6);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
  return g;
}

const hexInside = (x, y) => Math.abs(x) < 0.170 && Math.abs(y) < 0.152;
const BLOBS = {
  honey: [[0.024, -0.031, 0.023, 0.023], [-0.028, -0.024, 0.021, 0.019], [0.047, 0.012, 0.017, 0.021], [-0.055, 0.027, 0.016, 0.020], [-0.061, -0.058, 0.021, 0.017], [0.006, -0.079, 0.027, 0.014], [0.072, -0.047, 0.018, 0.019], [-0.085, -0.008, 0.017, 0.018]],
  pollen: [[0.000, -0.004, 0.0125, 0.011], [0.034, 0.017, 0.012, 0.011], [-0.034, 0.003, 0.011, 0.010], [-0.020, -0.060, 0.011, 0.009], [0.058, -0.021, 0.010, 0.011]],
  brood: [[-0.034, -0.080, 0.030, 0.022], [0.054, -0.060, 0.025, 0.023], [-0.078, 0.004, 0.022, 0.028], [0.082, -0.082, 0.021, 0.019], [0.000, -0.106, 0.030, 0.017]],
};
const inBlob = (x, y, b) => ((x - b[0]) / b[2]) ** 2 + ((y - b[1]) / b[3]) ** 2;

export function createHiveScene(renderer, tex) {
  const pal = palettes.hive;
  const rng = makeRng(413);
  const scene = new THREE.Scene(); scene.name = 'hive';
  scene.background = new THREE.Color(0.009, 0.0045, 0.002);
  scene.fog = new THREE.FogExp2(new THREE.Color(...pal.fogColor), pal.fogDensity);
  const envMap = createHiveEnvMap(renderer);
  scene.environment = envMap; scene.environmentIntensity = 0.95;

  // ---------- lights: warm key through the entrance, cool-amber fill, soft rim ----------
  const key = new THREE.DirectionalLight(new THREE.Color(1.0, 0.88, 0.74), 1.25);
  key.position.set(0.11, 0.21, 0.27); key.target.position.set(0.0, 0.010, 0.0); scene.add(key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  const sc = key.shadow.camera; sc.left = -0.19; sc.right = 0.19; sc.top = 0.2; sc.bottom = -0.19; sc.near = 0.02; sc.far = 0.8;
  key.shadow.bias = -0.0006; key.shadow.normalBias = 0.0010; key.shadow.radius = 2.4;
  key.shadow.autoUpdate = false; key.shadow.needsUpdate = true; // static comb: render the shadow map once
  scene.add(key);
  const fill = new THREE.DirectionalLight(new THREE.Color(0.60, 0.72, 1.0), 0.30);
  fill.position.set(-0.25, -0.12, 0.22); fill.target.position.set(0, 0, 0); scene.add(fill.target); scene.add(fill);
  const rim = new THREE.DirectionalLight(new THREE.Color(1.0, 0.58, 0.28), 0.55);
  rim.position.set(-0.12, 0.24, -0.12); rim.target.position.set(0, 0, 0); scene.add(rim.target); scene.add(rim);
  const hemi = new THREE.HemisphereLight(new THREE.Color(1.0, 0.62, 0.30), new THREE.Color(0.10, 0.045, 0.02), 0.18); scene.add(hemi);
  const entranceGlow = new THREE.PointLight(new THREE.Color(1.0, 0.72, 0.36), 0.018, 0.45, 2.0);
  entranceGlow.position.set(0.0, 0.062, 0.078); scene.add(entranceGlow);

  // ---------- cell geometries & materials ----------
  const rimGeo = rimGeometry();
  const domeHoney = domeGeometry(22, 5, 'honey');
  const domeWax = domeGeometry(18, 4, 'wax');
  const domePollen = domeGeometry(16, 4, 'pollen');
  const discGeo = hexDiscGeometry();
  const granuleGeo = new THREE.IcosahedronGeometry(1, 0);

  const rimMat = new THREE.MeshPhysicalMaterial({ map: tex.wax.map, normalMap: tex.wax.normalMap, normalScale: new THREE.Vector2(0.8, 0.8), vertexColors: true, roughness: 0.42, metalness: 0, clearcoat: 0.20, clearcoatRoughness: 0.42, envMapIntensity: 0.62, side: THREE.DoubleSide });
  rimMat.color.setRGB(0.96, 0.93, 0.86);
  const honeyMat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.035, metalness: 0.0, clearcoat: 1.0, clearcoatRoughness: 0.02, envMapIntensity: 2.7, emissive: new THREE.Color(1.0, 0.25, 0.02), emissiveIntensity: 0.075, side: THREE.FrontSide });
  const waxCapMat = new THREE.MeshPhysicalMaterial({ map: tex.wax.map, normalMap: tex.wax.normalMap, normalScale: new THREE.Vector2(0.6, 0.6), vertexColors: true, roughness: 0.44, metalness: 0, clearcoat: 0.20, clearcoatRoughness: 0.38, sheen: 0.28, sheenColor: new THREE.Color(1.0, 0.86, 0.64), envMapIntensity: 0.48 });
  const pollenMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0, envMapIntensity: 0.22 });
  const backMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0, envMapIntensity: 0.2 });
  const larvaMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.34, metalness: 0, clearcoat: 0.55, clearcoatRoughness: 0.3, sheen: 0.6, sheenColor: new THREE.Color(1.0, 0.95, 0.82), envMapIntensity: 0.9 });
  const granuleMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, metalness: 0, envMapIntensity: 0.25, flatShading: true });

  const buckets = { rims: [], honey: [], capped: [], broodCap: [], pollen: [], back: [], larva: [], granules: [] };
  const honeyCols = [[0.96, 0.50, 0.055], [0.84, 0.36, 0.035], [1.0, 0.60, 0.10], [0.76, 0.28, 0.03], [0.92, 0.44, 0.05], [1.0, 0.68, 0.19], [0.86, 0.39, 0.04], [1.0, 0.55, 0.07]];
  const capCols = [[0.84, 0.70, 0.45], [0.76, 0.60, 0.36], [0.90, 0.78, 0.55], [0.70, 0.53, 0.31], [0.82, 0.68, 0.43], [0.75, 0.59, 0.35]];
  const broodCapCols = [[0.80, 0.62, 0.34], [0.72, 0.53, 0.28], [0.86, 0.69, 0.40], [0.66, 0.47, 0.25]];
  const pollenCols = [[1.0, 0.66, 0.09], [1.0, 0.50, 0.06], [0.90, 0.32, 0.04], [1.0, 0.78, 0.20], [0.82, 0.44, 0.08], [0.95, 0.57, 0.05]];
  const honeyR = R - THICK * 0.50, capR = R - THICK * 0.52;

  let totalCells = 0;
  const qMax = 36, rMax = 32;
  for (let r = -rMax; r <= rMax; r++) {
    for (let q = -qMax; q <= qMax; q++) {
      const x = Math.sqrt(3) * R * (q + r / 2), y = 1.5 * R * r;
      if (!hexInside(x, y)) continue;
      const hx = (x - HOLE.x) / HOLE.rx, hy = (y - HOLE.y) / HOLE.ry;
      if (hx * hx + hy * hy < 1.0) continue;
      totalCells++;
      const wk = 0.86 + rng() * 0.17;
      buckets.rims.push({ x, y, z: 0, rz: rng.range(-0.008, 0.008), sx: 1 + rng.range(-0.007, 0.007), sy: 1 + rng.range(-0.007, 0.007), sz: 1 + rng.range(-0.05, 0.05), c: [wk, wk * 0.965, wk * 0.9] });
      let type = 'empty';
      let honeyScore = 1e9;
      for (const b of BLOBS.honey) honeyScore = Math.min(honeyScore, inBlob(x, y, b));
      const forceHoney = x > 0.001 && x < 0.055 && y > -0.054 && y < -0.018;
      if (forceHoney) type = rng() < 0.92 ? 'honey' : 'capped';
      else if (honeyScore < 1.0) type = rng() < 0.86 ? 'honey' : 'capped';
      else if (BLOBS.pollen.some((b) => inBlob(x, y, b) < 1.0)) type = 'pollen';
      else if (BLOBS.brood.some((b) => inBlob(x, y, b) < 1.0)) type = rng() < 0.36 ? 'larva' : 'broodCap';
      else {
        const n = 0.5 + 0.28 * Math.sin(x * 78 + 1.3) * Math.cos(y * 64 - 0.4) + 0.22 * Math.sin(x * 141 + y * 97);
        type = n > 0.60 ? 'capped' : n > 0.42 ? 'empty' : n > 0.27 ? 'honey' : n > 0.19 ? 'pollen' : 'capped';
      }
      if (type === 'honey') {
        const full = rng() > 0.26;
        const h = full ? 0.0007 + rng() * 0.0005 : 0.0009 + rng() * 0.0006;
        const base = full ? -0.00055 - rng() * 0.0004 : -0.0030 - rng() * 0.0016;
        const cc = honeyCols[rng.int(0, honeyCols.length - 1)]; const kk = 0.9 + rng() * 0.18;
        buckets.honey.push({ x, y, z: base, rz: rng() * 6.283, sx: honeyR * (1 + rng.range(-0.012, 0.01)), sy: honeyR * (1 + rng.range(-0.012, 0.01)), sz: h, c: [cc[0] * kk, cc[1] * kk, cc[2] * kk] });
      } else if (type === 'capped') {
        const h = 0.00050 + rng() * 0.00045;
        const cc = capCols[rng.int(0, capCols.length - 1)]; const kk = 0.9 + rng() * 0.18;
        buckets.capped.push({ x, y, z: 0.00010, rz: rng() * 6.283, sx: capR * (1 + rng.range(-0.01, 0.008)), sy: capR * (1 + rng.range(-0.01, 0.008)), sz: h, c: [cc[0] * kk, cc[1] * kk, cc[2] * kk] });
      } else if (type === 'broodCap') {
        const h = 0.00065 + rng() * 0.00055;
        const cc = broodCapCols[rng.int(0, broodCapCols.length - 1)]; const kk = 0.9 + rng() * 0.18;
        buckets.broodCap.push({ x, y, z: 0.00012, rz: rng() * 6.283, sx: capR * (1 + rng.range(-0.01, 0.008)), sy: capR * (1 + rng.range(-0.01, 0.008)), sz: h, c: [cc[0] * kk, cc[1] * kk, cc[2] * kk] });
      } else if (type === 'pollen') {
        const h = 0.0007 + rng() * 0.0005;
        const cc = pollenCols[rng.int(0, pollenCols.length - 1)]; const kk = 0.82 + rng() * 0.24;
        buckets.pollen.push({ x, y, z: -0.00015, rz: rng() * 6.283, sx: capR, sy: capR, sz: h, c: [cc[0] * kk, cc[1] * kk, cc[2] * kk] });
        const n = 36;
        for (let k = 0; k < n; k++) {
          const a = rng() * 6.283, rr = Math.sqrt(rng()) * capR * 0.86;
          const gr = 0.00023 + rng() * 0.00017;
          const rn = rr / capR;
          const zz = -0.00015 + h * Math.pow(Math.max(0, 1 - Math.pow(rn, 2.4)), 0.9) + gr * 0.25;
          const gc = pollenCols[rng.int(0, pollenCols.length - 1)]; const gk = 0.66 + rng() * 0.42;
          buckets.granules.push({ x: x + Math.cos(a) * rr, y: y + Math.sin(a) * rr, z: zz, rx: rng() * 6, ry: rng() * 6, rz: rng() * 6, sx: gr * (0.85 + rng() * 0.4), sy: gr * (0.82 + rng() * 0.35), sz: gr * (0.7 + rng() * 0.3), c: [gc[0] * gk, gc[1] * gk, gc[2] * gk] });
        }
        buckets.back.push({ x, y, z: -DEPTH + 0.0014, rz: 0, sx: 1, sy: 1, sz: 1 });
      } else if (type === 'larva') {
        buckets.back.push({ x, y, z: -DEPTH + 0.0014, rz: 0, sx: 1, sy: 1, sz: 1 });
        const kk = 0.86 + rng() * 0.18;
        buckets.larva.push({ x, y, z: -0.0060 - rng() * 0.0012, rz: rng.range(0.4, 3.4), sx: 1, sy: 1, sz: 1, c: [kk * 1.0, kk * 0.95, kk * 0.84] });
      } else {
        buckets.back.push({ x, y, z: -DEPTH + 0.0012, rz: 0, sx: 1, sy: 1, sz: 1 });
      }
    }
  }

  const makeInst = (geo, mat, items, name, { cast = false, receive = true } = {}) => {
    const mesh = new THREE.InstancedMesh(geo, mat, items.length);
    mesh.name = name; mesh.frustumCulled = false;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      dummy.position.set(it.x, it.y, it.z);
      dummy.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0);
      dummy.scale.set(it.sx ?? it.s ?? 1, it.sy ?? it.s ?? 1, it.sz ?? it.s ?? 1);
      dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
      if (it.c) { _col.setRGB(it.c[0], it.c[1], it.c[2]); mesh.setColorAt(i, _col); }
    }
    mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.castShadow = cast; mesh.receiveShadow = receive;
    return mesh;
  };
  const comb = new THREE.Group(); comb.name = 'comb'; scene.add(comb);
  comb.add(makeInst(rimGeo, rimMat, buckets.rims, 'cell-rims', { cast: true, receive: true }));
  comb.add(makeInst(domeHoney, honeyMat, buckets.honey, 'honey', { cast: false, receive: true }));
  comb.add(makeInst(domeWax, waxCapMat, buckets.capped, 'capped-honey', { cast: true, receive: true }));
  comb.add(makeInst(domeWax, waxCapMat, buckets.broodCap, 'capped-brood', { cast: true, receive: true }));
  comb.add(makeInst(domePollen, pollenMat, buckets.pollen, 'pollen', { cast: false, receive: true }));
  comb.add(makeInst(discGeo, backMat, buckets.back, 'cell-backs', { cast: false, receive: true }));
  comb.add(makeInst(granuleGeo, granuleMat, buckets.granules, 'pollen-granules', { cast: false, receive: true }));
  const larvaGeo = new THREE.TorusGeometry(0.00128, 0.00068, 8, 14, Math.PI * 1.5);
  larvaGeo.scale(1, 1, 0.82); larvaGeo.computeVertexNormals();
  if (buckets.larva.length) comb.add(makeInst(larvaGeo, larvaMat, buckets.larva, 'larvae', { cast: false, receive: true }));

  // dark foundation sheet & wooden hive frame
  const backSheet = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.4), new THREE.MeshStandardMaterial({ color: 0x1a0f08, roughness: 0.92, metalness: 0 }));
  backSheet.position.set(0, 0.010, -0.22); backSheet.scale.set(1.25, 1.25, 1); comb.add(backSheet);
  const woodMat = new THREE.MeshStandardMaterial({ map: tex.bark.map, normalMap: tex.bark.normalMap, roughness: 0.82, envMapIntensity: 0.35 });
  woodMat.color.setRGB(1.25, 0.95, 0.62);
  const bars = [[0.196, 0.010, 0.198, 0.36, -0.008, 0.03], [-0.196, 0.010, 0.198, 0.36, -0.008, 0.03], [0, 0.178, 0.4, 0.034, -0.008, 0.03], [0, -0.158, 0.4, 0.034, -0.008, 0.03]];
  for (const [x, y, w, h, z, d] of bars) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), woodMat); m.position.set(x, y, z); comb.add(m); }

  // ---------- entrance hole: thick wax collar, tunnel, blazing exit ----------
  const collarMat = new THREE.MeshPhysicalMaterial({ map: tex.wax.map, normalMap: tex.wax.normalMap, normalScale: new THREE.Vector2(0.8, 0.8), roughness: 0.42, color: 0xe0bc8a, clearcoat: 0.22, envMapIntensity: 0.6 });
  const collarCurve = new THREE.EllipseCurve(HOLE.x, HOLE.y, HOLE.rx + 0.0006, HOLE.ry + 0.0006, 0, Math.PI * 2, false, 0);
  const collarPts = collarCurve.getPoints(56).map((p) => new THREE.Vector3(p.x, p.y, 0.0018));
  const collar = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(collarPts, true), 72, 0.0026, 10, true), collarMat);
  collar.castShadow = true; scene.add(collar);
  // dark wax surround plate built from a scaled RingGeometry (open centre, never blocks the light)
  const ringGeo = new THREE.RingGeometry(1.0, 1.82, 56, 1);
  const ring = new THREE.Mesh(ringGeo, new THREE.MeshStandardMaterial({ map: tex.wax.map, color: 0x6a4a28, roughness: 0.68, metalness: 0, envMapIntensity: 0.3 }));
  ring.scale.set(HOLE.rx + 0.0008, HOLE.ry + 0.0008, 1); ring.position.set(HOLE.x, HOLE.y, -0.0026); scene.add(ring);
  const tunnelGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.092, 32, 1, true);
  tunnelGeo.rotateX(Math.PI / 2); tunnelGeo.scale(1.0, 1.30, 1.0);
  const tunnelMat = new THREE.MeshStandardMaterial({ color: 0x5a3819, roughness: 0.72, side: THREE.BackSide, emissive: new THREE.Color(0.36, 0.16, 0.04), emissiveIntensity: 0.35 });
  const tunnel = new THREE.Mesh(tunnelGeo, tunnelMat); tunnel.position.set(HOLE.x, HOLE.y, -0.048); scene.add(tunnel);
  const exitLight = new THREE.Group(); exitLight.position.set(HOLE.x, HOLE.y, -0.095); scene.add(exitLight);
  const mkGlow = (scale, color, z) => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 44), new THREE.MeshBasicMaterial({ color: new THREE.Color(...color), fog: false })); m.scale.set(scale[0], scale[1], 1); m.position.z = z; return m; };
  exitLight.add(mkGlow([0.036, 0.046, 1], [3.4, 2.2, 1.0], 0));
  exitLight.add(mkGlow([0.026, 0.034, 1], [7.8, 5.0, 2.2], 0.001));
  exitLight.add(mkGlow([0.013, 0.019, 1], [17.0, 12.0, 6.0], 0.002));

  // wax crumbs for micro detail
  const flakeGeo = (() => { const g = new THREE.BufferGeometry(); const P = [[0, 0, 0], [0.0042, 0.0012, 0.0003], [0.0018, 0.0030, 0.0006], [0.0008, 0.0006, 0.0009]]; const idx = [0, 1, 2, 0, 2, 3, 0, 3, 1, 1, 3, 2]; g.setAttribute('position', new THREE.Float32BufferAttribute(P.flat(), 3)); g.setIndex(idx); g.computeVertexNormals(); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 0.5, 0, 0.3], 2)); return g; })();
  const flakeMat = new THREE.MeshStandardMaterial({ color: 0xd2a868, roughness: 0.55, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 0.5 });
  const flakes = [];
  for (let i = 0; i < 70; i++) {
    const x = rng.range(-0.15, 0.15), y = rng.range(-0.13, 0.14);
    if (((x - HOLE.x) / (HOLE.rx + 0.02)) ** 2 + ((y - HOLE.y) / (HOLE.ry + 0.02)) ** 2 < 1.0) continue;
    flakes.push({ x, y, z: 0.0017, rx: rng() * 3, ry: rng() * 3, rz: rng() * 6, s: rng.range(0.3, 0.7) });
  }
  scene.add(makeInst(flakeGeo, flakeMat, flakes, 'wax-flakes', { cast: false, receive: true }));

  // ---------- hive bees ----------
  const mkBee = (variant, seed, scale) => { const b = createBee({ tex: tex.beeWing, seed, variant, scale }); b.group.traverse((o) => { if (o.isMesh) o.frustumCulled = false; }); return b; };
  const mountBee = (bee, x, y, z = 0.0079, heading = Math.PI) => {
    const mount = new THREE.Group(); mount.position.set(x, y, z);
    const tilt = new THREE.Group(); tilt.rotation.x = Math.PI / 2; // dorsal side faces +z (out of comb), forward points -Y
    tilt.add(bee.group); mount.add(tilt); scene.add(mount);
    return { mount, tilt, bee };
  };
  const dancer = mountBee(mkBee(1, 3, 1.06), 0.032, -0.033);
  const walker = mountBee(mkBee(0, 7, 1.0), -0.046, -0.030, 0.0079, Math.PI);
  const feeder1 = mountBee(mkBee(2, 11, 0.98), 0.064, -0.006, 0.0079, 0.6);
  const feeder2 = mountBee(mkBee(0, 15, 1.0), -0.060, 0.038, 0.0079, -2.2);

  // ---------- floating dust in the light shafts ----------
  const motes = createMotes({ count: 150, area: { x0: -0.09, x1: 0.09, y0: -0.06, y1: 0.11, z0: 0.004, z1: 0.10 }, color: 0xffd58a, color2: 0xffb45a, color3: 0xfff2d0, worldSize: 0.00040, sizeVar: [0.4, 1.6], opacity: 0.8, seed: 61, drift: 0.004, near: 0.006, far: 0.25, twinkle: 1.4, hard: 2.0, additive: true, bokehMax: 16 });
  scene.add(motes);

  // ---------- anchors ----------
  const anchors = {
    hiveHoney: new THREE.Vector3(0.024, -0.032, 0.0026), hiveHoney2: new THREE.Vector3(-0.028, -0.024, 0.0026),
    honeyFinal: new THREE.Vector3(0.006, -0.031, 0.003), hiveEntrance: new THREE.Vector3(0.0, 0.062, -0.004),
  };
  const getAnchor = (name) => {
    if (name === 'hiveBee') { const p = new THREE.Vector3(); dancer.mount.getWorldPosition(p); p.z += 0.004; return p; }
    if (name === 'hiveWalker') { const p = new THREE.Vector3(); walker.mount.getWorldPosition(p); p.z += 0.004; return p; }
    return anchors[name] ? anchors[name].clone() : new THREE.Vector3();
  };

  // ---------- animation ----------
  const update = (t) => {
    // waggle dancer: figure-eight path, body vibrating at ~13 Hz
    {
      const w = 2.6, a = 0.0048, b = 0.0031;
      const x = 0.032 + a * Math.cos(t * w), y = -0.033 + b * Math.sin(2 * w * t) * 0.85;
      const vx = -a * w * Math.sin(t * w), vy = 2 * b * w * Math.cos(2 * w * t) * 0.85;
      const heading = Math.atan2(vx, -vy);
      dancer.mount.position.set(x + Math.sin(t * 13 * 6.2832) * 0.00010, y, 0.0079 + Math.abs(Math.sin(t * w)) * 0.0004);
      dancer.mount.rotation.z = heading + Math.sin(t * 13 * 6.2832) * 0.04;
      dancer.tilt.rotation.x = Math.PI / 2 + Math.sin(t * 2 * w) * 0.055;
      dancer.bee.update(t, { mode: 'crawl' });
    }
    // walker climbing slowly along the comb
    {
      const u = (t * 0.0075) % 1; const x = -0.056 + u * 0.021 + Math.sin(t * 0.5) * 0.0012, y = -0.034 + u * 0.018;
      walker.mount.position.set(x, y, 0.0078);
      walker.mount.rotation.z = Math.atan2(0.021, -0.018) + Math.sin(t * 1.1) * 0.3;
      walker.tilt.rotation.x = Math.PI / 2 + Math.sin(t * 1.6) * 0.04;
      walker.bee.update(t, { mode: 'crawl' });
    }
    [[feeder1, 0.064, -0.006], [feeder2, -0.060, 0.038]].forEach(([b, x, y], i) => {
      const ph = t * 0.9 + i * 2.3;
      b.mount.position.set(x + Math.sin(ph) * 0.0006, y + Math.sin(ph * 0.7) * 0.0005, 0.0079 + Math.sin(ph * 1.3) * 0.0004);
      b.mount.rotation.z = (i === 0 ? 0.6 : -2.2) + Math.sin(ph) * 0.15;
      b.tilt.rotation.x = Math.PI / 2 + 0.06 * Math.sin(ph * 1.5);
      b.bee.update(t, { mode: 'crawl' });
    });
  };
  update(0);

  return { scene, envMap, update, getAnchor, anchors, stats: { cells: totalCells, honey: buckets.honey.length, capped: buckets.capped.length, broodCap: buckets.broodCap.length, pollen: buckets.pollen.length, larvae: buckets.larva.length, granules: buckets.granules.length, rims: buckets.rims.length } };
}
