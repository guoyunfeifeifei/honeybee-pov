import * as THREE from 'three';
import { clamp, lerp, smoothstep, mixColor, makeRng, makeCanvas, mergeGeos, colorize, xg, setShadows } from './util.js';
import { terrainHeight, HERO, HERO_H, HERO_FACE, HERO_RIGHT, HERO_UP, heroPoint, LAVENDER, POPPY, COSMOS, DAISY, CLOVER, FOXTAIL, SUNFLOWER_FIELD, SUN_DIR, ANCHORS } from './layout.js';
import { palettes } from '../config.js';
import { globalUniforms, patchFoliage, makeDewMaterial } from './materials.js';
import { createSkyMesh, createMountains, createTreeLine, createMeadowEnvMap } from './sky.js';
import { createLavenderSpikeGeo, createLavenderFoliageGeo, createPoppyGeo, createCosmosGeo, createDaisyGeo, createCloverGeo, createFoxtailGeo, createFieldSunflowerGeo, createGrassBladeGeometry } from './flowers.js';
import { createHeroSunflower } from './heroSunflower.js';
import { createBee, createButterfly } from './insects.js';
import { createMotes, createGodRays } from './particles.js';

const dummy = new THREE.Object3D();
const _col = new THREE.Color();

function makeInstanced(geo, mat, items, { cast = false, receive = true, name = '' } = {}) {
  if (!items.length) return null;
  const mesh = new THREE.InstancedMesh(geo, mat, items.length);
  mesh.name = name;
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    dummy.position.set(it.x, it.y, it.z);
    dummy.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0, it.order || 'YXZ');
    dummy.scale.set(it.sx ?? it.s ?? 1, it.sy ?? it.s ?? 1, it.sz ?? it.s ?? 1);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    if (it.c) { _col.setRGB(it.c[0], it.c[1], it.c[2]); mesh.setColorAt(i, _col); }
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.castShadow = cast; mesh.receiveShadow = receive;
  mesh.frustumCulled = false;
  return mesh;
}

const inLav = (x, z, pad = 0) => x > LAVENDER.xMin - pad && x < LAVENDER.xMax + pad && z > LAVENDER.zMin - pad && z < LAVENDER.zMax + pad;

function scatterFlower({ variants, counts, rect, rng, avoidLav = true, minR = 0.22, colors = null, scale = [0.85, 1.15], tilt = 0.055, name = 'flowers' }) {
  const items = variants.map(() => []);
  const total = counts.reduce((a, b) => a + b, 0);
  let placed = 0, guard = 0;
  while (placed < total && guard++ < total * 30) {
    const x = rng.range(rect.xMin, rect.xMax), z = rng.range(rect.zMin, rect.zMax);
    if (avoidLav && inLav(x, z, 0.25)) continue;
    const dh = Math.hypot(x - HERO.x, z - HERO.z);
    if (dh < minR) continue;
    // simple noise acceptance for natural drifts
    const acc = 0.70 + 0.30 * Math.sin(x * 0.7 + z * 0.45 + 1.7);
    if (rng() > acc) continue;
    let v = 0, accC = 0;
    const r = rng() * total; for (let i = 0; i < counts.length; i++) { accC += counts[i]; if (r < accC) { v = i; break; } }
    const s = rng.range(scale[0], scale[1]);
    const c = colors ? colors[v] : null;
    const k = 0.86 + rng() * 0.26;
    items[v].push({ x, y: terrainHeight(x, z) - 0.01, z, ry: rng() * Math.PI * 2, rx: rng.range(-tilt, tilt), rz: rng.range(-tilt, tilt), s, c: c ? [c[0] * k, c[1] * k, c[2] * k] : null });
    placed++;
  }
  return items.map((it, i) => ({ geo: variants[i], items: it }));
}

function createGrass(tex, rng) {
  const geo = createGrassBladeGeometry();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.64, metalness: 0.0, envMapIntensity: 0.28 });
  patchFoliage(mat, { wind: 'inst', windAmp: 0.16, windSpan: 1.0, windFreq: 1.15, translucency: 0.9, transColor: new THREE.Color(0.70, 0.88, 0.25), key: 'grass' });
  const items = [];
  const tints = [[0.72, 0.95, 0.48], [0.88, 1.0, 0.54], [1.0, 0.97, 0.58], [0.60, 0.80, 0.48], [1.12, 0.96, 0.62], [0.80, 0.9, 0.40], [0.52, 0.70, 0.40]];
  const pushBlade = (x, z, boost = 1) => {
    const hgt = (0.11 + Math.pow(rng(), 1.7) * 0.40) * boost;
    const wid = (0.0094 + rng() * 0.0084) * (0.8 + boost * 0.16);
    const t = tints[rng.int(0, tints.length - 1)]; const k = 0.80 + rng() * 0.34;
    items.push({ x, y: terrainHeight(x, z) - 0.012, z, ry: rng() * 6.283, s: 1, sx: wid, sy: hgt, sz: hgt, c: [t[0] * k, t[1] * k, t[2] * k] });
  };
  // core meadow around all camera lanes
  let n = 0, guard = 0;
  while (n < 33000 && guard++ < 180000) {
    const x = rng.range(-11.0, 11.0), z = rng.range(-14.0, 14.0);
    if (inLav(x, z, 0.05) && rng() > 0.16) continue;
    if (Math.hypot(x - HERO.x, z - HERO.z) < 0.30) continue;
    if (x > SUNFLOWER_FIELD.xMin - 0.3 && z < SUNFLOWER_FIELD.zMax + 0.5 && rng() > 0.5) continue;
    pushBlade(x, z, 1.0); n++;
  }
  // outer meadow
  n = 0; guard = 0;
  while (n < 16000 && guard++ < 100000) {
    const x = rng.range(-36, 36), z = rng.range(-40, 28);
    if (Math.abs(x) < 11.0 && z > -14.0 && z < 14.0) continue;
    pushBlade(x, z, 1.25 + rng() * 0.25); n++;
  }
  const mesh = makeInstanced(geo, mat, items, { cast: false, receive: true, name: 'grass' });
  return { mesh, count: items.length };
}

function createLavender(tex, rng) {
  const detailGeo = createLavenderSpikeGeo(true);
  const simpleGeo = createLavenderSpikeGeo(false);
  const leafGeo = createLavenderFoliageGeo(5);
  const leafMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, side: THREE.DoubleSide, envMapIntensity: 0.35 });
  patchFoliage(leafMat, { wind: 'inst', windAmp: 0.031, windSpan: 0.46, windFreq: 1.36, translucency: 0.55, transColor: new THREE.Color(0.55, 0.72, 0.72), key: 'lavender' });
  const spikeMat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.58, side: THREE.DoubleSide, sheen: 0.55, sheenColor: new THREE.Color(0.68, 0.55, 1.0), sheenRoughness: 0.5, envMapIntensity: 0.45 });
  patchFoliage(spikeMat, { wind: 'inst', windAmp: 0.031, windSpan: 0.46, windFreq: 1.36, translucency: 0.55, transColor: new THREE.Color(0.55, 0.72, 0.72), key: 'lavender' });
  const foliage = [], detailed = [], simple = [];
  const tints = [[0.92, 0.82, 1.08], [1.04, 0.84, 1.05], [0.85, 0.9, 1.12], [1.1, 0.86, 0.98], [0.98, 0.94, 1.1]];
  for (let x = LAVENDER.xMin; x <= LAVENDER.xMax; x += LAVENDER.rowGap) {
    for (let z = LAVENDER.zMin; z <= LAVENDER.zMax; z += LAVENDER.bushGap) {
      const bx = x + rng.range(-0.08, 0.08), bz = z + rng.range(-0.09, 0.09);
      if (rng() < 0.07) continue;
      if (Math.hypot(bx - HERO.x, bz - HERO.z) < 0.55) continue;
      const gy = terrainHeight(bx, bz);
      foliage.push({ x: bx, y: gy - 0.01, z: bz, ry: rng() * 6.283, s: 0.85 + rng() * 0.25, c: (() => { const k = 0.85 + rng() * 0.3; return [k, k * 0.98, k * 0.98]; })() });
      const isDetail = bx > -3.9 && bz < 2.8;
      const nSpikes = isDetail ? 8 : 12;
      for (let k = 0; k < nSpikes; k++) {
        const a = rng() * 6.283, rr = Math.sqrt(rng()) * 0.17;
        const sx = bx + Math.cos(a) * rr, sz = bz + Math.sin(a) * rr;
        const s = 0.92 + rng() * 0.18;
        const t = tints[rng.int(0, tints.length - 1)]; const tk = 0.86 + rng() * 0.26;
        const item = { x: sx, y: terrainHeight(sx, sz) + 0.005, z: sz, rx: rng.range(-0.11, 0.11), ry: rng() * 6.283, rz: rng.range(-0.11, 0.11), sx: s, sy: s * (0.86 + rng() * 0.24), sz: s, order: 'YXZ', c: [t[0] * tk, t[1] * tk, t[2] * tk] };
        (isDetail ? detailed : simple).push(item);
      }
    }
  }
  const group = new THREE.Group(); group.name = 'lavender';
  const folMesh = makeInstanced(leafGeo, leafMat, foliage, { cast: false, receive: true, name: 'lavender-foliage' }); group.add(folMesh);
  const detMesh = makeInstanced(detailGeo, spikeMat, detailed, { cast: false, receive: true, name: 'lavender-detail' }); group.add(detMesh);
  const simMesh = makeInstanced(simpleGeo, spikeMat, simple, { cast: false, receive: true, name: 'lavender-simple' }); group.add(simMesh);
  return { group, counts: { bushes: foliage.length, detail: detailed.length, simple: simple.length, leaves: leafGeo.index.count / 3, detailTris: detailGeo.index.count / 3, simpleTris: simpleGeo.index.count / 3 } };
}

function createTrees(tex, rng) {
  const group = new THREE.Group(); group.name = 'trees';
  const barkMat = new THREE.MeshStandardMaterial({ map: tex.bark.map, normalMap: tex.bark.normalMap, normalScale: new THREE.Vector2(1.5, 1.5), roughness: 0.86, metalness: 0, envMapIntensity: 0.35 });
  barkMat.color.setRGB(1.55, 1.36, 1.12);
  const clusterMats = ['clusterGreen', 'clusterOlive', 'clusterDark'].map((k, i) => {
    const m = new THREE.MeshStandardMaterial({ map: tex[k], alphaTest: 0.34, side: THREE.DoubleSide, roughness: 0.8, metalness: 0, envMapIntensity: 0.3 });
    patchFoliage(m, { wind: 'card', windAmp: 0.038, windSpan: 2.8, windFreq: 0.90, translucency: 0.55, transColor: new THREE.Color(0.78, 0.9, 0.3), key: 'treecard' });
    return m;
  });
  const cardGeo = new THREE.PlaneGeometry(1, 1, 2, 2);
  // Perimeter trees only: the centre of the meadow stays open for sunflowers and sky.
  const specs = [
    [-17, 3.2, 11.5, 0], [-22.5, -7, 12.5, 1], [-26, 9, 11, 2], [-15, -12.5, 10.5, 0], [-31, -16, 12, 1], [-20, -25, 11.5, 2], [-35, 3, 12, 0],
    [18.5, 4, 11, 1], [23.5, -6, 12.5, 0], [17, 12, 10.5, 2], [28, -15, 12, 1], [21, -22, 11, 0], [34, 8, 11.5, 2],
    [9.5, -31, 11, 0], [-6.5, -34, 12.5, 2], [22, -30, 11.5, 1], [-25, -32, 12, 0], [37, -18, 12, 2], [-37, -9, 12, 1],
    [12, 20, 11, 0], [-10, 21, 11.5, 1],
  ];
  specs.forEach(([x, z, h, ki], ti) => {
    const base = new THREE.Vector3(x, terrainHeight(x, z) - 0.25, z);
    const trng = makeRng(1000 + ti * 37);
    const leanX = trng.range(-0.7, 0.7), leanZ = trng.range(-0.7, 0.7);
    const top = base.clone().add(new THREE.Vector3(leanX, h, leanZ));
    const pts = [base, base.clone().add(new THREE.Vector3(leanX * 0.3, h * 0.3, leanZ * 0.35)), base.clone().add(new THREE.Vector3(leanX * 0.8, h * 0.64, leanZ * 0.8)), top];
    const curve = new THREE.CatmullRomCurve3(pts);
    const trunkGeo = new THREE.TubeGeometry(curve, 12, 0.46, 10, false);
    const tp = trunkGeo.attributes.position;
    for (let i = 0; i < tp.count; i++) {
      const ring = Math.floor(i / 11); const t = ring / 12;
      const c = curve.getPointAt(Math.min(1, t));
      const k = lerp(1.08, 0.34, Math.pow(t, 0.8));
      const nx = tp.getX(i) - c.x, ny = tp.getY(i) - c.y, nz = tp.getZ(i) - c.z;
      tp.setXYZ(i, c.x + nx * k, c.y + ny * k, c.z + nz * k);
    }
    trunkGeo.computeVertexNormals();
    const trunk = new THREE.Mesh(trunkGeo, barkMat); trunk.frustumCulled = false; group.add(trunk);
    const tips = [];
    const nB = 6;
    for (let b = 0; b < nB; b++) {
      const f = 0.42 + b * 0.085 + trng.range(-0.025, 0.025);
      const p0 = curve.getPointAt(Math.min(0.98, f));
      const ang = b * 2.39 + trng.range(-0.45, 0.45), reach = trng.range(0.20, 0.36) * h;
      const p1 = p0.clone().add(new THREE.Vector3(Math.cos(ang) * reach * 0.52, reach * 0.48, Math.sin(ang) * reach * 0.52));
      const p2 = p0.clone().add(new THREE.Vector3(Math.cos(ang + trng.range(-0.25, 0.25)) * reach, reach * 0.92, Math.sin(ang) * reach));
      const bc = new THREE.CatmullRomCurve3([p0, p1, p2]);
      group.add(new THREE.Mesh(new THREE.TubeGeometry(bc, 6, 0.115, 6, false), barkMat));
      tips.push(p2.clone()); tips.push(p1.clone());
      // a secondary twig for a fuller crown silhouette
      const p3 = p1.clone().add(new THREE.Vector3(Math.cos(ang + 0.85) * reach * 0.5, reach * 0.42, Math.sin(ang + 0.85) * reach * 0.5));
      group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p1, p1.clone().lerp(p3, 0.5).add(new THREE.Vector3(0, 0.2, 0)), p3]), 5, 0.07, 5, false), barkMat));
      tips.push(p3);
    }
    tips.push(top.clone());
    const byMat = [[], [], []];
    const nCards = 64;
    for (let c = 0; c < nCards; c++) {
      const ctr = tips[c % tips.length];
      const jx = trng.range(-1, 1) * h * 0.11, jy = trng.range(-0.75, 0.95) * h * 0.12, jz = trng.range(-1, 1) * h * 0.11;
      const size = trng.range(0.36, 0.54) * h * 0.82;
      const k = 0.62 + trng() * 0.5;
      byMat[(c + ki) % 3].push({ x: ctr.x + jx, y: ctr.y + jy + h * 0.03, z: ctr.z + jz, rx: trng.range(-0.55, 0.55), ry: trng() * 6.283, rz: trng.range(-0.5, 0.5), sx: size, sy: size * trng.range(0.78, 1.02), sz: 1, order: 'YXZ', c: [k * 1.04, k, k * 0.92] });
    }
    byMat.forEach((items, mi) => {
      if (!items.length) return;
      const m = makeInstanced(cardGeo, clusterMats[mi], items, { cast: false, receive: false, name: 'tree-canopy' });
      m.renderOrder = -1;
      group.add(m);
    });
  });
  return group;
}

function createBeesAndButterflies(tex, scene) {
  const bees = [];
  const mk = (variant, seed, scale = 1.12) => { const b = createBee({ tex: tex.beeWing, seed, variant, scale }); b.group.traverse((o) => { if (o.isMesh) o.frustumCulled = false; }); return b; };
  // flying bees: path functions (t) => Vector3
  const gh = terrainHeight;
  const flySpecs = [
    { c: heroPoint({ fwd: 0.42, up: 0.08, right: 0.1 }), ax: 0.42, ay: 0.22, az: 0.32, w: 0.78, ph: 0.4, sp: 58, v: 0, seed: 2, scale: 1.16 },
    { c: [-3.0, gh(-3.0, -1.0) + 0.72, -1.0], ax: 0.8, ay: 0.26, az: 0.6, w: 0.62, ph: 2.1, sp: 56, v: 1, seed: 4, scale: 1.05 },
    { c: [3.3, gh(3.3, 4.8) + 0.95, 4.8], ax: 1.3, ay: 0.3, az: 0.9, w: 0.5, ph: 4.2, sp: 54, v: 2, seed: 6, scale: 1.1 },
    { c: [5.8, gh(5.8, -10.2) + 2.05, -10.2], ax: 1.6, ay: 0.34, az: 1.0, w: 0.42, ph: 1.1, sp: 55, v: 0, seed: 8, scale: 1.25 },
    { c: [-1.2, gh(-1.2, 4.4) + 1.15, 4.4], ax: 1.9, ay: 0.36, az: 1.3, w: 0.38, ph: 3.3, sp: 60, v: 1, seed: 10, scale: 1.25 },
    { c: heroPoint({ fwd: 0.9, up: 0.42, right: -0.5 }), ax: 0.85, ay: 0.3, az: 0.65, w: 0.56, ph: 5.0, sp: 57, v: 2, seed: 12, scale: 1.05 },
    { c: [7.4, gh(7.4, -3.2) + 1.5, -3.2], ax: 1.4, ay: 0.4, az: 1.5, w: 0.47, ph: 0.9, sp: 52, v: 1, seed: 14, scale: 1.2 },
  ];
  for (const sp of flySpecs) {
    const b = mk(sp.v, sp.seed, sp.scale);
    scene.add(b.group);
    bees.push({ bee: b, kind: 'fly', sp });
  }
  // hero crawling bee on the sunflower head
  const crawler = mk(1, 5, 1.2);
  const cGroup = crawler.group;
  cGroup.position.set(0, 0.012, 0);
  // will be added by caller after hero exists (needs headGroup)
  return { bees, crawler };
}

export function createMeadowScene(renderer, tex) {
  const pal = palettes.meadow;
  const rng = makeRng(20261225);
  const scene = new THREE.Scene();
  scene.name = 'meadow';
  scene.background = new THREE.Color(0.05, 0.07, 0.12);
  scene.fog = new THREE.FogExp2(new THREE.Color(...pal.fogColor), pal.fogDensity);

  // environment map
  const envMap = createMeadowEnvMap(renderer, pal);
  scene.environment = envMap;
  scene.environmentIntensity = 0.82;

  // ---------- sky, mountains, forest silhouette ----------
  const sky = createSkyMesh(pal, 600); scene.add(sky);
  scene.add(createMountains());
  scene.add(createTreeLine());

  // ---------- lights ----------
  const sunDir = new THREE.Vector3(...SUN_DIR);
  const sun = new THREE.DirectionalLight(new THREE.Color(...pal.sunLight), pal.sunIntensity);
  sun.position.copy(sunDir).multiplyScalar(45).add(new THREE.Vector3(0, 0, -3));
  sun.target.position.set(0, 0, -3); scene.add(sun.target);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera;
  sc.left = -13; sc.right = 13; sc.top = 15; sc.bottom = -10; sc.near = 2; sc.far = 110;
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.022;
  sun.shadow.autoUpdate = false; sun.shadow.needsUpdate = true; // static meadow: one shadow pass at load
  scene.add(sun);
  const hemi = new THREE.HemisphereLight(new THREE.Color(...pal.hemiSky), new THREE.Color(...pal.hemiGround), pal.hemiIntensity);
  scene.add(hemi);
  // soft warm bounce from the sunlit flowers/low sun
  const bounce = new THREE.DirectionalLight(new THREE.Color(1.0, 0.62, 0.36), 0.34);
  bounce.position.set(8, 5, 16); scene.add(bounce);

  // ---------- terrain ----------
  tex.ground.map.repeat.set(44, 44); tex.ground.normalMap.repeat.set(44, 44);
  const terrGeo = new THREE.PlaneGeometry(260, 260, 150, 150);
  terrGeo.rotateX(-Math.PI / 2);
  const tp = terrGeo.attributes.position, tcol = new Float32Array(tp.count * 3);
  for (let i = 0; i < tp.count; i++) {
    const x = tp.getX(i), z = tp.getZ(i);
    tp.setY(i, terrainHeight(x, z));
    // colour modulation: lush greens near the lanes, drier/golden far away
    const d = Math.hypot(x, z + 2);
    const n = 0.5 + 0.5 * Math.sin(x * 0.21 + z * 0.17 + Math.sin(x * 0.07) * 2.0);
    const lush = clamp(1.0 - d / 55, 0.15, 1);
    tcol[i * 3] = 0.86 + 0.2 * n + 0.22 * (1 - lush); tcol[i * 3 + 1] = 0.94 + 0.1 * n + 0.05 * (1 - lush); tcol[i * 3 + 2] = 0.74 + 0.1 * n;
  }
  terrGeo.setAttribute('color', new THREE.BufferAttribute(tcol, 3));
  terrGeo.computeVertexNormals();
  const terrainMat = new THREE.MeshStandardMaterial({ map: tex.ground.map, normalMap: tex.ground.normalMap, normalScale: new THREE.Vector2(1.1, 1.1), vertexColors: true, roughness: 0.96, metalness: 0, envMapIntensity: 0.25 });
  const terrain = new THREE.Mesh(terrGeo, terrainMat); terrain.receiveShadow = true; terrain.name = 'terrain'; scene.add(terrain);

  // ---------- grass ----------
  const grass = createGrass(tex, rng); scene.add(grass.mesh);

  // ---------- lavender ----------
  const lavender = createLavender(tex, rng); scene.add(lavender.group);

  // ---------- trees ----------
  scene.add(createTrees(tex, rng));

  // ---------- hero sunflower ----------
  const hero = createHeroSunflower({ tex, seed: 7 });
  scene.add(hero.group);

  // ---------- wildflower drifts (instanced) ----------
  const flowerMats = {
    petal: (() => {
      const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.58, side: THREE.DoubleSide, sheen: 0.55, sheenColor: new THREE.Color(1.0, 0.78, 0.55), sheenRoughness: 0.45, envMapIntensity: 0.42 });
      patchFoliage(m, { wind: 'inst', windAmp: 0.035, windSpan: 0.75, windFreq: 1.25, translucency: 0.62, transColor: new THREE.Color(0.86, 0.86, 0.5), key: 'wildflower' });
      return m;
    })(),
    green: (() => {
      const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, side: THREE.DoubleSide, envMapIntensity: 0.35 });
      patchFoliage(m, { wind: 'inst', windAmp: 0.035, windSpan: 0.75, windFreq: 1.25, translucency: 0.62, transColor: new THREE.Color(0.86, 0.86, 0.5), key: 'wildflower' });
      return m;
    })(),
  };
  const addScatter = (entries, mat, name, cast = false) => {
    entries.forEach(({ geo, items }, vi) => {
      if (!items.length) return;
      const mesh = makeInstanced(geo, mat, items, { cast, receive: true, name: name + '-' + vi });
      scene.add(mesh);
    });
  };
  // poppies
  {
    const variants = [createPoppyGeo(0, 3).geometry, createPoppyGeo(1, 5).geometry, createPoppyGeo(2, 8).geometry];
    const entries = scatterFlower({ variants, counts: [92, 42, 26], rect: POPPY, rng, minR: 0.52, name: 'poppies', scale: [1.02, 1.34], colors: [[1.0, 0.96, 0.94], [1.04, 0.99, 0.9], [1.0, 0.98, 1.0]] });
    addScatter(entries, flowerMats.petal, 'poppies');
  }
  // cosmos
  {
    const variants = [createCosmosGeo(0, 2).geometry, createCosmosGeo(1, 4).geometry, createCosmosGeo(2, 6).geometry];
    const entries = scatterFlower({ variants, counts: [56, 46, 42], rect: COSMOS, rng, minR: 0.52, name: 'cosmos', scale: [0.98, 1.28], colors: [[1.0, 0.98, 1.0], [1.02, 0.96, 1.02], [1.0, 0.99, 0.96]] });
    addScatter(entries, flowerMats.petal, 'cosmos');
  }
  // daisies
  {
    const variants = [createDaisyGeo(0, 4).geometry, createDaisyGeo(1, 6).geometry];
    const entries = scatterFlower({ variants, counts: [104, 72], rect: DAISY, rng, avoidLav: false, minR: 0.25, name: 'daisies', scale: [1.0, 1.36], colors: [[1.0, 0.99, 0.96], [1.0, 0.94, 0.85]] });
    addScatter(entries, flowerMats.petal, 'daisies');
  }
  // clover
  {
    const variants = [createCloverGeo(0, 3).geometry, createCloverGeo(1, 7).geometry];
    const entries = scatterFlower({ variants, counts: [180, 110], rect: CLOVER, rng, minR: 0.3, name: 'clover', scale: [0.95, 1.36], colors: [[1.0, 0.95, 0.98], [1.0, 0.99, 0.95]] });
    addScatter(entries, flowerMats.petal, 'clover');
  }
  // foxtail seed heads
  {
    const variants = [createFoxtailGeo(1).geometry, createFoxtailGeo(2).geometry];
    const items = [[], []];
    for (let i = 0; i < 170; i++) {
      const x = rng.range(FOXTAIL.xMin, FOXTAIL.xMax), z = rng.range(FOXTAIL.zMin, FOXTAIL.zMax);
      if (inLav(x, z, 0.1) && rng() > 0.25) continue;
      if (Math.hypot(x - HERO.x, z - HERO.z) < 0.4) continue;
      const s = rng.range(0.78, 1.12), k = 0.82 + rng() * 0.32;
      items[i % 2].push({ x, y: terrainHeight(x, z) - 0.01, z, ry: rng() * 6.283, rx: rng.range(-0.08, 0.08), rz: rng.range(-0.08, 0.08), s, c: [k * 1.04, k, k * 0.82] });
    }
    variants.forEach((g, i) => { if (items[i].length) { const m = makeInstanced(g, flowerMats.green, items[i], { receive: true, name: 'foxtail-' + i }); scene.add(m); } });
  }
  // sunflower field + a few satellite giants framing the left
  {
    const variants = [createFieldSunflowerGeo(0, 11).geometry, createFieldSunflowerGeo(1, 13).geometry, createFieldSunflowerGeo(2, 17).geometry];
    const items = [[], [], []];
    const cols = 8, rows = 6, w = (SUNFLOWER_FIELD.xMax - SUNFLOWER_FIELD.xMin) / cols, d = (SUNFLOWER_FIELD.zMax - SUNFLOWER_FIELD.zMin) / rows;
    let idx = 0;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      if (rng() < 0.08) continue;
      const x = SUNFLOWER_FIELD.xMin + (c + 0.5 + rng.range(-0.36, 0.36)) * w;
      const z = SUNFLOWER_FIELD.zMin + (r + 0.5 + rng.range(-0.36, 0.36)) * d;
      const v = idx++ % 3; const s = 0.92 + rng() * 0.22; const k = 0.86 + rng() * 0.25;
      items[v].push({ x, y: terrainHeight(x, z) - 0.02, z, ry: rng.range(-0.42, 0.14), rx: rng.range(-0.04, 0.04), rz: rng.range(-0.05, 0.05), s, c: [k * 1.03, k, k * 0.95] });
    }
    const extras = [[-2.8, -6.6, 1, 0.92], [-5.2, -8.4, 2, 0.86], [-1.9, -9.4, 0, 0.9], [-7.6, -7.4, 0, 0.84], [-10.2, -11.8, 2, 0.9], [-4.2, -12.8, 1, 0.88], [14.4, -5.6, 1, 0.86], [15.8, -8.6, 0, 0.84], [-13.5, -8.2, 1, 0.88], [8.8, -5.0, 2, 0.82]];
    for (const [x, z, v, s] of extras) items[v].push({ x, y: terrainHeight(x, z) - 0.02, z, ry: rng.range(-0.38, 0.08), s, c: [1.0, 0.98, 0.94] });
    variants.forEach((g, i) => { if (items[i].length) { const m = makeInstanced(g, flowerMats.green, items[i], { cast: false, receive: true, name: 'field-sunflowers-' + i }); scene.add(m); } });
  }

  // ---------- insects ----------
  const { bees, crawler } = createBeesAndButterflies(tex, scene);
  hero.headGroup.add(crawler.group);
  // butterflies
  const butterflies = [];
  const bfSpecs = [
    { kind: 'cabbage', map: tex.butterflyCabbage, c: [1.4, terrainHeight(1.4, 5.2) + 1.15, 5.2], ax: 2.0, ay: 0.32, az: 1.5, w: 0.31, ph: 0.3, flap: 5.8, size: 0.054, seed: 1 },
    { kind: 'monarch', map: tex.butterflyMonarch, c: [-2.5, terrainHeight(-2.5, 0.2) + 1.3, 0.2], ax: 1.7, ay: 0.36, az: 1.25, w: 0.27, ph: 2.4, flap: 4.9, size: 0.058, seed: 2 },
    { kind: 'blue', map: tex.butterflyBlue, c: [4.8, terrainHeight(4.8, -8.2) + 2.25, -8.2], ax: 2.3, ay: 0.4, az: 1.6, w: 0.36, ph: 4.6, flap: 6.4, size: 0.055, seed: 3 },
    { kind: 'cabbage', map: tex.butterflyCabbage, c: [-5.2, terrainHeight(-5.2, 5.8) + 1.35, 5.8], ax: 1.6, ay: 0.25, az: 1.8, w: 0.24, ph: 1.3, flap: 6.0, size: 0.05, seed: 4 },
  ];
  for (const sp of bfSpecs) {
    const b = createButterfly({ map: sp.map, kind: sp.kind, size: sp.size, seed: sp.seed });
    b.group.traverse((o) => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = false; } });
    scene.add(b.group);
    butterflies.push({ b, sp });
  }

  // ---------- pollen / motes / god rays ----------
  const motes = createMotes({
    count: 900, area: { x0: -8.5, x1: 10.0, y0: 0.25, y1: 4.0, z0: -8.0, z1: 12.0 },
    color: 0xffe2a8, color2: 0xffbe6e, color3: 0xfff3dc, worldSize: 0.0023, sizeVar: [0.4, 1.6], opacity: 0.9,
    seed: 21, drift: 0.55, near: 0.10, far: 15, twinkle: 1.2, hard: 2.0, ring: 0.5, additive: true,
  });
  scene.add(motes);
  const heroMotesPos = new Float32Array(150 * 3);
  for (let i = 0; i < 150; i++) {
    const a = rng() * 6.283, rr = Math.sqrt(rng()) * 0.24, up = rng.range(-0.08, 0.22);
    heroMotesPos[i * 3] = HERO_H[0] + Math.cos(a) * rr; heroMotesPos[i * 3 + 1] = HERO_H[1] + up; heroMotesPos[i * 3 + 2] = HERO_H[2] + Math.sin(a) * rr + 0.05;
  }
  const heroMotes = createMotes({ positions: heroMotesPos, count: 150, color: 0xffcf78, color2: 0xffe4a8, color3: 0xffffff, worldSize: 0.00125, sizeVar: [0.35, 1.25], opacity: 0.9, seed: 33, drift: 0.035, near: 0.015, far: 2.2, twinkle: 0.8, hard: 2.0, additive: true, bokehMax: 22 });
  scene.add(heroMotes);
  scene.add(createGodRays({ count: 8, color: 0xffc27c, opacity: 0.15, seed: 5 }));

  // ---------- anchors ----------
  const v3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);
  const staticAnchors = {
    heroHead: v3(ANCHORS.heroHead), heroDisc: v3(ANCHORS.heroDisc), heroPetal: v3(ANCHORS.heroPetal), heroFloret: v3(ANCHORS.heroFloret),
    lavender: v3(ANCHORS.lavender), lavenderNear: v3(ANCHORS.lavenderNear), poppy: v3(ANCHORS.poppy), cosmos: v3(ANCHORS.cosmos),
    sunflowerField: v3(ANCHORS.sunflowerField), mountain: v3(ANCHORS.mountain),
  };
  const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _tmp = new THREE.Vector3();
  const getAnchor = (name) => {
    if (name === 'beeFriend') return crawler.group.getWorldPosition(new THREE.Vector3());
    if (name === 'heroFront') return new THREE.Vector3(...heroPoint({ fwd: 0.02, up: 0.02 }));
    const a = staticAnchors[name]; return Array.isArray(a) ? new THREE.Vector3(a[0], a[1], a[2]) : a.clone();
  };

  // ---------- animation ----------
  const flyPos = (b, t) => {
    const s = b.sp, w = s.w, ph = s.ph;
    _v.set(s.c[0] + Math.cos(t * w + ph) * s.ax + Math.cos(t * w * 2.3 + ph * 1.7) * s.ax * 0.22,
      s.c[1] + Math.sin(t * w * 1.7 + ph * 0.6) * s.ay + Math.sin(t * w * 3.1 + ph) * s.ay * 0.18,
      s.c[2] + Math.sin(t * w + ph) * s.az + Math.sin(t * w * 2.1 + ph * 0.7) * s.az * 0.25);
    return _v;
  };
  const bfPos = (b, t) => {
    const s = b.sp, w = s.w, ph = s.ph;
    return _v.set(s.c[0] + Math.cos(t * w + ph) * s.ax + Math.cos(t * w * 2.7 + ph) * s.ax * 0.28,
      s.c[1] + Math.sin(t * w * 1.9 + ph * 0.8) * s.ay + Math.sin(t * w * 4.1 + ph) * 0.07,
      s.c[2] + Math.sin(t * w + ph + 0.5) * s.az + Math.sin(t * w * 2.2 + ph) * s.az * 0.3);
  };

  let stat = { grass: grass.count, lavender: lavender.counts };
  const update = (t, camera, dt) => {
    sky.material.uniforms.uTime.value = t;
    hero.update(t);
    // crawling sister bee on the rim of the disc
    const theta = -2.42 + 0.22 * Math.sin(t * 0.10);
    const rr = 0.098 + 0.0038 * Math.sin(t * 0.21);
    const lx = Math.cos(theta) * rr, lz = Math.sin(theta) * rr;
    const domeYAt = 0.004 + 0.036 * Math.sqrt(Math.max(0, 1 - Math.pow(rr / 0.108, 2)));
    crawler.group.position.set(lx, domeYAt + 0.0028 + 0.0005 * Math.sin(t * 5.0), lz);
    crawler.group.rotation.set(0.04 * Math.sin(t * 0.8), -theta + 0.45 + 0.18 * Math.sin(t * 0.27), 0, 'YXZ');
    crawler.update(t, { mode: 'crawl' });
    // flying bees
    for (const b of bees) {
      const p0 = flyPos(b, t).clone();
      const p1 = flyPos(b, t + 0.03).clone();
      b.bee.group.position.copy(p0);
      _tmp.copy(p0).add(_v2.subVectors(p1, p0).multiplyScalar(12));
      b.bee.group.lookAt(_tmp);
      b.bee.group.rotateZ(Math.sin(t * b.sp.w + b.sp.ph) * 0.22);
      b.bee.update(t, { mode: 'fly', speed: b.sp.sp, seedPhase: b.sp.ph });
    }
    // butterflies
    for (const b of butterflies) {
      const p0 = bfPos(b, t).clone();
      const p1 = bfPos(b, t + 0.03).clone();
      b.b.group.position.copy(p0);
      _tmp.copy(p0).add(_v2.subVectors(p1, p0).multiplyScalar(10));
      b.b.group.lookAt(_tmp);
      b.b.group.rotateZ(Math.sin(t * b.sp.w * 2 + b.sp.ph) * 0.24);
      b.b.update(t, { flapHz: b.sp.flap, glide: 0.25 + 0.22 * Math.sin(t * 0.7 + b.sp.ph) });
    }
  };
  update(0);

  return {
    scene, envMap, hero, sky, sun, hemi, update, getAnchor, staticAnchors,
    stats: { ...stat, pollenMotes: 900, heroMotes: 150, bees: bees.length + 1, butterflies: butterflies.length, sunflowers: 44 + 10 },
  };
}
