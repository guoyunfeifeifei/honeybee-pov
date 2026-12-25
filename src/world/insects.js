import * as THREE from 'three';
import { makeCanvas, canvasTexture, makeRng, makeTube, mergeGeos, colorize, xg, setShadows } from './util.js';
import { patchFoliage } from './materials.js';

// ============================================================ bee assets
function makeStripeTexture(variant = 0) {
  const W = 128, H = 256, c = makeCanvas(W, H), ctx = c.getContext('2d');
  const rng = makeRng(7 + variant * 13);
  const ambers = [['#d8952a', '#f2bb4c'], ['#e2a02f', '#f8ca62'], ['#c98724', '#e7ad3f']][variant % 3];
  ctx.fillStyle = ambers[0]; ctx.fillRect(0, 0, W, H);
  // fuzzy golden gradient patches
  for (let n = 0; n < 900; n++) {
    const x = rng() * W, y = rng() * H, r = 1 + rng() * 2.6;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255,224,140,0.16)' : 'rgba(70,40,12,0.12)';
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill();
  }
  // dark bands across the abdomen
  const bands = [[0.05, 0.22], [0.34, 0.50], [0.61, 0.75], [0.84, 1.0]];
  for (const [a, b] of bands) {
    const g = ctx.createLinearGradient(0, a * H, 0, b * H);
    g.addColorStop(0, 'rgba(24,15,8,0)'); g.addColorStop(0.16, 'rgba(22,14,8,0.96)'); g.addColorStop(0.84, 'rgba(22,14,8,0.96)'); g.addColorStop(1, 'rgba(24,15,8,0)');
    ctx.fillStyle = g; ctx.fillRect(0, a * H, W, (b - a) * H);
    // warm edge highlight
    ctx.fillStyle = 'rgba(255,205,110,0.22)'; ctx.fillRect(0, a * H - 2, W, 3);
  }
  // fine fuzz streaks over everything
  for (let n = 0; n < 600; n++) {
    const x = rng() * W, y = rng() * H;
    ctx.strokeStyle = rng() > 0.5 ? 'rgba(255,224,160,0.12)' : 'rgba(30,18,10,0.16)';
    ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + rng.range(-1.5, 1.5), y + 2 + rng() * 4); ctx.stroke();
  }
  return canvasTexture(c, { wrap: false, anisotropy: 4 });
}

function makeFuzzGeometry({ count, rx, ry, rz, lenMin, lenMax, baseCol, tipCol, seed = 1, upBias = 0.25, offset = [0, 0, 0], body = model => model * 0.95 }) {
  const rng = makeRng(seed);
  const pos = [], col = [], idx = [];
  for (let n = 0; n < count; n++) {
    // random direction on the shell, swept backwards like real fur
    let dx = rng.range(-1, 1), dy = rng.range(-1, 1) + upBias, dz = rng.range(-1, 1) - 0.62;
    const dl = Math.hypot(dx, dy, dz) || 1; dx /= dl; dy /= dl; dz /= dl;
    const l = lenMin + (lenMax - lenMin) * Math.pow(rng(), 1.5);
    const bx = dx * rx * 0.96, by = dy * ry * 0.96, bz = dz * rz * 0.96;
    const tx = dx * (rx + l * 0.5) + rng.range(-0.22, 0.22) * l - 0.15 * l;
    const ty = dy * (ry + l * 0.62) + rng.range(-0.12, 0.2) * l;
    const tz = dz * (rz + l * 0.5) + rng.range(-0.2, 0.2) * l;
    // perpendicular for a thin double-sided blade (two tris)
    const px = -dz, pz = dx, pl = Math.hypot(px, pz) || 1;
    const w = l * 0.11;
    const ux = px / pl * w, uz = pz / pl * w;
    const base = pos.length / 3;
    pos.push(bx + ux + offset[0], by + offset[1], bz + uz + offset[2]);
    pos.push(bx - ux + offset[0], by + offset[1], bz - uz + offset[2]);
    pos.push(tx + offset[0], ty + offset[1], tz + offset[2]);
    pos.push(bx - ux + offset[0], by + offset[1], bz - uz + offset[2]);
    pos.push(bx + ux + offset[0], by + offset[1], bz + uz + offset[2]);
    pos.push(tx + offset[0], ty + offset[1], tz + offset[2]);
    const shade = 0.72 + rng() * 0.5;
    for (let k = 0; k < 6; k++) {
      const t = k % 3 === 2 ? 1 : 0;
      const c0 = t ? tipCol : baseCol;
      const f = (t ? 1.08 : 0.72) * shade;
      col.push(c0[0] * f, c0[1] * f, c0[2] * f);
    }
    idx.push(base, base + 1, base + 2, base + 3, base + 4, base + 5);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// wing outline shape in XY, root at (0,0), extending +X; chord in Y. Normalised ~1 long.
function wingShape(kind = 'fore', mirror = 1) {
  const s = new THREE.Shape();
  if (kind === 'fore') {
    s.moveTo(0, 0);
    s.bezierCurveTo(0.22, 0.19, 0.62, 0.21, 0.94, 0.1);
    s.bezierCurveTo(1.02, 0.06, 1.0, -0.04, 0.86, -0.11);
    s.bezierCurveTo(0.68, -0.19, 0.34, -0.16, 0.0, 0.0);
  } else {
    s.moveTo(0, 0);
    s.bezierCurveTo(0.22, 0.12, 0.56, 0.13, 0.72, 0.03);
    s.bezierCurveTo(0.76, -0.08, 0.52, -0.22, 0.24, -0.2);
    s.bezierCurveTo(0.1, -0.16, 0.02, -0.07, 0.0, 0.0);
  }
  const geo = new THREE.ShapeGeometry(s, 10);
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) { uv.setXY(i, pos.getX(i), pos.getY(i) * 0.5 + 0.5); }
  if (mirror < 0) geo.scale(-1, 1, 1);
  geo.computeVertexNormals();
  return geo;
}

function makeEyeBump() {
  const S = 128, c = makeCanvas(S), ctx = c.getContext('2d');
  ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, S, S);
  const r = 7, dx = r * 1.732, dy = r * 1.5;
  for (let row = -1; row < 12; row++) for (let col = -1; col < 12; col++) {
    const x = col * dx + (row & 1 ? dx / 2 : 0), y = row * dy;
    const g = ctx.createRadialGradient(x - 1.5, y - 1.5, 0, x, y, r * 1.05);
    g.addColorStop(0, '#f2f2f2'); g.addColorStop(0.72, '#b0b0b0'); g.addColorStop(1, '#3c3c3c');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 1.03, 0, 6.3); ctx.fill();
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); return t;
}

const _beeAssets = new Map();
function getBeeAssets(variant = 0) {
  if (_beeAssets.has(variant)) return _beeAssets.get(variant);
  const stripe = makeStripeTexture(variant);
  const eyeBump = makeEyeBump();
  const furMat = new THREE.MeshPhysicalMaterial({ map: stripe, roughness: 0.58, sheen: 1.0, sheenColor: new THREE.Color(1.0, 0.76, 0.38), sheenRoughness: 0.45, clearcoat: 0.16, clearcoatRoughness: 0.5, envMapIntensity: 0.7 });
  const thoraxMat = new THREE.MeshPhysicalMaterial({ color: 0x8a5a24, roughness: 0.84, sheen: 1.0, sheenColor: new THREE.Color(0.95, 0.7, 0.36), sheenRoughness: 0.42, envMapIntensity: 0.45 });
  const headMat = new THREE.MeshPhysicalMaterial({ color: 0x2c1b0e, roughness: 0.78, sheen: 0.85, sheenColor: new THREE.Color(0.8, 0.56, 0.3), sheenRoughness: 0.5, envMapIntensity: 0.45 });
  const darkMat = new THREE.MeshPhysicalMaterial({ color: 0x1a110a, roughness: 0.34, clearcoat: 0.65, clearcoatRoughness: 0.3, envMapIntensity: 1.0 });
  const eyeMat = new THREE.MeshPhysicalMaterial({ color: 0x0d0b09, roughness: 0.10, metalness: 0.1, clearcoat: 1.0, clearcoatRoughness: 0.05, envMapIntensity: 2.0, bumpMap: eyeBump, bumpScale: 0.12 });
  const pollenMat = new THREE.MeshPhysicalMaterial({ color: 0xe7a226, roughness: 0.75, sheen: 0.6, sheenColor: new THREE.Color(1.0, 0.8, 0.35), envMapIntensity: 0.5 });
  const fuzzMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, side: THREE.DoubleSide, envMapIntensity: 0.35 });
  const antMat = new THREE.MeshPhysicalMaterial({ color: 0x1b120c, roughness: 0.36, clearcoat: 0.5, envMapIntensity: 0.8 });

  // teardrop abdomen: lathe profile, front at +Z, pointed rear at -Z
  const abdPts = [];
  for (let i = 0; i <= 18; i++) {
    const t = 0.015 + (i / 18) * 0.985;
    const r = (0.55 + 0.45 * Math.sin(Math.PI * Math.pow(t, 0.55))) * (1 - 0.985 * Math.pow(t, 5.2));
    abdPts.push(new THREE.Vector2(Math.max(0.012, r), t));
  }
  const abdGeo = new THREE.LatheGeometry(abdPts, 28);
  abdGeo.rotateX(-Math.PI / 2); // profile runs toward -Z, tip at z=-1
  const thoraxGeo = new THREE.SphereGeometry(1, 22, 16);
  const headGeo = new THREE.SphereGeometry(1, 20, 14);
  const eyeGeo = new THREE.SphereGeometry(1, 16, 12);

  // thorax fuzz + head fuzz (merged with their own vertex colours -> one mesh)
  const thoraxFuzz = makeFuzzGeometry({ count: 760, rx: 0.0036, ry: 0.0034, rz: 0.0043, lenMin: 0.00042, lenMax: 0.00122, baseCol: [0.26, 0.16, 0.06], tipCol: [0.86, 0.64, 0.32], seed: 21 + variant, offset: [0, 0.0005, 0.0034], upBias: 0.32 });
  const headFuzz = makeFuzzGeometry({ count: 170, rx: 0.0027, ry: 0.0029, rz: 0.0023, lenMin: 0.00032, lenMax: 0.00085, baseCol: [0.12, 0.08, 0.045], tipCol: [0.64, 0.5, 0.32], seed: 33 + variant, offset: [0, 0.0003, 0.0076], upBias: 0.18 });
  const fuzzGeo = mergeGeos([thoraxFuzz, headFuzz]);

  // antennae + legs merged (dark)
  const tubes = [];
  for (const side of [-1, 1]) {
    tubes.push(makeTube([
      new THREE.Vector3(side * 0.0008, 0.0015, 0.0086), new THREE.Vector3(side * 0.0014, 0.0030, 0.0102),
      new THREE.Vector3(side * 0.0019, 0.0030, 0.0122), new THREE.Vector3(side * 0.0024, 0.0020, 0.0138),
    ], 0.000115, 0.00005, { radial: 5, segments: 10 }));
  }
  const legSpec = [
    { z: 0.0060, out: 0.0032, dy: -0.0044, fz: 0.0022 },
    { z: 0.0040, out: 0.0038, dy: -0.0056, fz: 0.0002 },
    { z: 0.0022, out: 0.0038, dy: -0.0061, fz: -0.0028 },
  ];
  for (const side of [-1, 1]) {
    for (const l of legSpec) {
      tubes.push(makeTube([
        new THREE.Vector3(side * 0.0022, -0.0016, l.z),
        new THREE.Vector3(side * l.out, -0.0018, l.z + l.fz * 0.25),
        new THREE.Vector3(side * (l.out + 0.0010), l.dy, l.z + l.fz * 0.72),
        new THREE.Vector3(side * (l.out + 0.0005), l.dy - 0.0003, l.z + l.fz),
      ], 0.00017, 0.000065, { radial: 5, segments: 10 }));
    }
  }
  const darkGeo = mergeGeos(tubes);

  const wingTex = (() => {
    const c = makeCanvas(256, 512); const ctx = c.getContext('2d'); return null; // replaced by textures.beeWing passed in
  })();
  const assets = { furMat, thoraxMat, headMat, darkMat, eyeMat, pollenMat, fuzzMat, antMat, abdGeo, thoraxGeo, headGeo, eyeGeo, fuzzGeo, darkGeo, eyeBump, wingShapes: { foreR: wingShape('fore', 1), foreL: wingShape('fore', -1), hindR: wingShape('hind', 1), hindL: wingShape('hind', -1) } };
  _beeAssets.set(variant, assets);
  return assets;
}

export function createBee({ tex = null, seed = 1, variant = 0, scale = 1.0 } = {}) {
  const A = getBeeAssets(variant);
  const group = new THREE.Group(); group.name = 'honeybee';
  const wingMat = new THREE.MeshPhysicalMaterial({
    map: tex, color: 0xffffff, roughness: 0.12, metalness: 0.0, transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthWrite: false,
    clearcoat: 1.0, clearcoatRoughness: 0.08, envMapIntensity: 1.9, iridescence: 0.7, iridescenceIOR: 1.32, iridescenceThicknessRange: [130, 420],
  });
  const body = new THREE.Group(); body.name = 'bee-body'; group.add(body);
  const addMesh = (geo, mat, pos, scl, rot) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...pos); m.scale.set(...scl); if (rot) m.rotation.set(...rot);
    body.add(m); return m;
  };
  // teardrop abdomen (forward +Z): lathe profile unit radius, z from 0 (front) to -1 (tip)
  addMesh(A.abdGeo, A.furMat, [0, 0.0, 0.0010], [0.00405, 0.00415, 0.0062]);
  // thorax
  addMesh(A.thoraxGeo, A.thoraxMat, [0, 0.0005, 0.0035], [0.0036, 0.0034, 0.0043]);
  // stinger
  addMesh(new THREE.ConeGeometry(0.0005, 0.0016, 6), A.darkMat, [0, -0.0001, -0.0058], [1, 1, 1], [-Math.PI / 2, 0, 0]);
  // head
  addMesh(A.headGeo, A.headMat, [0, 0.0003, 0.0076], [0.00265, 0.00295, 0.0023]);
  // compound eyes (almond-shaped, glossy)
  for (const side of [-1, 1]) {
    addMesh(A.eyeGeo, A.eyeMat, [side * 0.00208, 0.00065, 0.00765], [0.00072, 0.00145, 0.00128], [0, side * 0.28, 0]);
  }
  // ocelli (three tiny dots on top of head) - merge into dark geometry? simple tiny spheres
  // fuzz & legs/antennae
  const fuzz = new THREE.Mesh(A.fuzzGeo, A.fuzzMat); body.add(fuzz);
  const dark = new THREE.Mesh(A.darkGeo, A.darkMat); body.add(dark);
  // pollen baskets on hind legs
  for (const side of [-1, 1]) {
    const p = addMesh(A.headGeo, A.pollenMat, [side * 0.0044, -0.0047, -0.0009], [0.00095, 0.00125, 0.0010]);
    p.name = 'pollen-basket';
  }
  // proboscis (glossy dark tube under head, mostly hidden; extends in crawl pose)
  const probGeo = makeTube([new THREE.Vector3(0, -0.0020, 0.0082), new THREE.Vector3(0, -0.0033, 0.0106), new THREE.Vector3(0, -0.0038, 0.0124)], 0.00026, 0.0001, { radial: 5, segments: 6 });
  const prob = new THREE.Mesh(probGeo, A.darkMat); prob.visible = false; body.add(prob);

  // wings: four pivots
  const wings = [];
  const mkPivot = (side, kind, sclW, pivotPos, baseYaw) => {
    const pivot = new THREE.Group(); pivot.position.set(...pivotPos);
    const geo = kind === 'fore' ? (side > 0 ? A.wingShapes.foreR : A.wingShapes.foreL) : (side > 0 ? A.wingShapes.hindR : A.wingShapes.hindL);
    const m = new THREE.Mesh(geo, wingMat); m.scale.set(sclW, sclW, sclW); m.renderOrder = 4; m.userData.isWing = true; pivot.add(m);
    pivot.userData = { side, kind, baseYaw }; body.add(pivot); wings.push(pivot);
  };
  for (const side of [-1, 1]) {
    mkPivot(side, 'fore', 0.0096, [side * 0.0017, 0.0036, 0.0048], side * Math.PI * 0.5);
    mkPivot(side, 'hind', 0.0064, [side * 0.0015, 0.0032, 0.0040], side * Math.PI * 0.5);
  }

  body.traverse((o) => { if (o.isMesh && !o.userData.isWing) { o.castShadow = true; o.receiveShadow = false; } });
  group.scale.setScalar(scale);

  // update: mode 'fly' | 'crawl' | 'dance'
  const update = (t, { mode = 'fly', speed = 62, seedPhase = seed * 1.7 } = {}) => {
    const w = wings;
    if (mode === 'fly') {
      for (const p of w) {
        const { side, kind, baseYaw } = p.userData;
        const ph = t * speed + side * 0.25 + (kind === 'hind' ? 0.5 : 0) + seedPhase;
        const flap = 0.22 + Math.sin(ph) * 1.02;
        p.rotation.order = 'YXZ';
        p.rotation.y = baseYaw - side * 0.10; // sweep slightly back
        p.rotation.z = -side * flap;
        p.rotation.x = Math.cos(ph) * 0.16;
      }
    } else {
      // folded along the abdomen, gently trembling
      for (const p of w) {
        const { side, kind, baseYaw } = p.userData;
        const ph = t * 38 + seedPhase + (kind === 'hind' ? 0.6 : 0);
        p.rotation.order = 'YXZ';
        p.rotation.y = baseYaw - side * 0.10;
        p.rotation.z = -side * (0.085 + Math.sin(ph) * 0.022);
        p.rotation.x = 0.10 + (kind === 'hind' ? -0.04 : 0);
      }
    }
    prob.visible = mode !== 'fly';
  };
  update(0, { mode: 'fly' });
  return { group, body, wings, update, materials: A, wingMat };
}

// ============================================================ butterflies
function butterflyWingGeo(kind, mirror) {
  const s = new THREE.Shape();
  if (kind === 'fore') {
    s.moveTo(0.0, 0.0);
    s.bezierCurveTo(0.25, 0.34, 0.72, 0.44, 0.98, 0.28);
    s.bezierCurveTo(1.03, 0.1, 0.86, -0.2, 0.62, -0.22);
    s.bezierCurveTo(0.36, -0.24, 0.12, -0.12, 0.0, 0.0);
  } else {
    s.moveTo(0.0, 0.0);
    s.bezierCurveTo(0.34, 0.1, 0.74, 0.04, 0.8, -0.14);
    s.bezierCurveTo(0.86, -0.42, 0.5, -0.58, 0.28, -0.46);
    s.bezierCurveTo(0.12, -0.36, 0.02, -0.16, 0.0, 0.0);
  }
  const g = new THREE.ShapeGeometry(s, 10);
  g.rotateX(Math.PI / 2); // chord (+Y) -> +Z (forward)
  if (mirror < 0) g.scale(-1, 1, 1);
  g.computeVertexNormals();
  const pos = g.attributes.position, uv = g.attributes.uv;
  // planar UVs over the canonical (unmirrored) bounding range
  const x0 = 0, x1 = 1.02, z0 = -0.58, z1 = 0.44;
  for (let i = 0; i < pos.count; i++) { const x = Math.abs(pos.getX(i)); uv.setXY(i, (x - x0) / (x1 - x0), (pos.getZ(i) - z0) / (z1 - z0)); }
  return g;
}
export function createButterfly({ map, kind = 'monarch', size = 0.064, seed = 1 }) {
  const group = new THREE.Group(); group.name = 'butterfly';
  const mat = new THREE.MeshStandardMaterial({ map, roughness: 0.68, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 0.5, emissive: new THREE.Color(0x140b02), emissiveIntensity: 0.25 });
  patchFoliage(mat, { wind: 'none', translucency: 0.55, transColor: new THREE.Color(1.0, 0.75, 0.42), key: 'bfly' + kind });
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x231811, roughness: 0.7 });
  const body = new THREE.Mesh(makeTube([new THREE.Vector3(0, 0, 0.028), new THREE.Vector3(0, 0, 0.0), new THREE.Vector3(0, -0.001, -0.03)], 0.0038, 0.0022, { radial: 6, segments: 8 }), bodyMat);
  group.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.0042, 10, 8), bodyMat); head.position.set(0, 0, 0.03); group.add(head);
  const wings = [];
  for (const side of [-1, 1]) {
    for (const wk of ['fore', 'hind']) {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.003, 0.004, wk === 'fore' ? 0.012 : -0.001);
      const m = new THREE.Mesh(butterflyWingGeo(wk, side), mat);
      m.scale.setScalar(size * (wk === 'fore' ? 1 : 0.82));
      m.renderOrder = 3;
      pivot.add(m); group.add(pivot); wings.push({ pivot, side, wk });
    }
  }
  // antennae
  const ant = mergeGeos([-1, 1].map((s) => makeTube([new THREE.Vector3(s * 0.0015, 0.001, 0.031), new THREE.Vector3(s * 0.007, 0.016, 0.05), new THREE.Vector3(s * 0.014, 0.024, 0.058)], 0.0006, 0.0003, { radial: 4, segments: 6 })));
  group.add(new THREE.Mesh(ant, bodyMat));
  const update = (t, { flapHz = 5.4, glide = 0.25 } = {}) => {
    for (const { pivot, side, wk } of wings) {
      const ph = t * flapHz * Math.PI * 2 + seed * 1.3 - (wk === 'hind' ? 0.55 : 0);
      const amp = 1.08 * (1 - glide * 0.4);
      // sweep wings upward (rotation about Z: side* positive lifts ±X tips)
      pivot.rotation.z = side * (0.18 + glide + Math.sin(ph) * amp);
      pivot.rotation.x = Math.cos(ph) * 0.10 * (wk === 'fore' ? 1 : -0.4);
    }
  };
  update(0);
  return { group, update, wings };
}
