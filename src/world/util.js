import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// ---------- deterministic random ----------
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function makeRng(seed) {
  const f = mulberry32(seed);
  const rng = () => f();
  rng.range = (a, b) => a + (b - a) * f();
  rng.int = (a, b) => Math.floor(a + (b - a + 1) * f());
  rng.sign = () => (f() < 0.5 ? -1 : 1);
  rng.pick = (arr) => arr[Math.floor(f() * arr.length)];
  rng.chance = (p) => f() < p;
  return rng;
}

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const fract = (x) => x - Math.floor(x);
export const smoothstep = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); };
export const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
export const mod = (x, n) => ((x % n) + n) % n;

// ---------- canvas / texture helpers ----------
export function makeCanvas(w, h = w) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}
export function canvasTexture(canvas, { srgb = true, repeat = null, anisotropy = 8, wrap = true, clampT = false, minFilter = null } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace; else tex.colorSpace = THREE.NoColorSpace;
  tex.anisotropy = anisotropy;
  if (wrap) { tex.wrapS = THREE.RepeatWrapping; tex.wrapT = clampT ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; }
  else { tex.wrapS = THREE.ClampToEdgeWrapping; tex.wrapT = THREE.ClampToEdgeWrapping; }
  if (repeat) tex.repeat.set(repeat[0], repeat[1]);
  tex.minFilter = minFilter || THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}
export function makeDataTexture(data, w, h, { srgb = false, repeat = true, aniso = 8 } = {}) {
  const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = aniso;
  tex.needsUpdate = true;
  return tex;
}
export function heightToNormalCanvas(height, w, h, strength = 2.0) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const at = (x, y) => height[((y + h) % h) * w + ((x + w) % w)];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      let nx = -dx, ny = dy, nz = 1;
      const l = Math.hypot(nx, ny, nz);
      nx /= l; ny /= l; nz /= l;
      const i = (y * w + x) * 4;
      d[i] = (nx * 0.5 + 0.5) * 255; d[i + 1] = (ny * 0.5 + 0.5) * 255; d[i + 2] = (nz * 0.5 + 0.5) * 255; d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}
export function rgb(r, g, b, a = 1) { return `rgba(${r | 0},${g | 0},${b | 0},${a})`; }
export function mixColor(c1, c2, t) { return [lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t)]; }

// ---------- geometry helpers ----------
export function setShadows(obj, cast = true, receive = true) {
  obj.traverse((o) => { if (o.isMesh) { o.castShadow = cast; o.receiveShadow = receive; } });
  return obj;
}

// Tapered tube following a Catmull-Rom curve through points.
export function makeTube(points, r0, r1, { radial = 8, segments = 24, rFn = null, closed = false } = {}) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => (p.isVector3 ? p : new THREE.Vector3(...p))), closed, 'catmullrom', 0.5);
  const frames = curve.computeFrenetFrames(segments, closed);
  const positions = [], normals = [], uvs = [], indices = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPointAt(closed ? t % 1 : t);
    const N = frames.normals[i], B = frames.binormals[i];
    const r = rFn ? rFn(t) : lerp(r0, r1, t);
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      const cx = Math.cos(a), sx = Math.sin(a);
      const nx = N.x * cx + B.x * sx, ny = N.y * cx + B.y * sx, nz = N.z * cx + B.z * sx;
      positions.push(p.x + nx * r, p.y + ny * r, p.z + nz * r);
      normals.push(r > 1e-9 ? nx : 0, r > 1e-9 ? ny : 1, r > 1e-9 ? nz : 0);
      uvs.push(j / radial, t);
    }
  }
  const row = radial + 1;
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * row + j, b = (i + 1) * row + j, c = (i + 1) * row + j + 1, d = i * row + j + 1;
      indices.push(a, b, d, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  return g;
}

// Grid surface: fn(u, v) -> [x, y, z]; u,v in 0..1 (v=0..1 across width, maps to -1..1 when needed).
export function makeGridGeometry(nu, nv, fn, { uvFn = null, colorFn = null } = {}) {
  const positions = [], uvs = [], colors = [], indices = [];
  for (let j = 0; j <= nv; j++) {
    for (let i = 0; i <= nu; i++) {
      const u = i / nu, v = j / nv;
      const p = fn(u, v);
      positions.push(p[0], p[1], p[2]);
      const uv = uvFn ? uvFn(u, v) : [u, v];
      uvs.push(uv[0], uv[1]);
      if (colorFn) { const c = colorFn(u, v); colors.push(c[0], c[1], c[2]); }
    }
  }
  const row = nu + 1;
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const a = j * row + i, b = a + 1, c = a + row, d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  if (colors.length) g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  // drop degenerate triangles so normals never become NaN
  const pos = g.attributes.position;
  const idx = g.index.array;
  const keep = [];
  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), AB = new THREE.Vector3(), AC = new THREE.Vector3();
  for (let k = 0; k < idx.length; k += 3) {
    A.fromBufferAttribute(pos, idx[k]); B.fromBufferAttribute(pos, idx[k + 1]); C.fromBufferAttribute(pos, idx[k + 2]);
    if (AB.subVectors(B, A).cross(AC.subVectors(C, A)).lengthSq() > 1e-18) keep.push(idx[k], idx[k + 1], idx[k + 2]);
  }
  g.setIndex(keep);
  g.computeVertexNormals();
  // sanitize normals
  const n = g.attributes.normal;
  for (let i = 0; i < n.count; i++) {
    const x = n.getX(i), y = n.getY(i), z = n.getZ(i);
    if (!Number.isFinite(x + y + z) || x * x + y * y + z * z < 1e-12) n.setXYZ(i, 0, 1, 0);
  }
  return g;
}

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
export function xg(geo, pos, rotOrQuat, scl = [1, 1, 1], color = null) {
  const g = geo.clone();
  if (rotOrQuat && rotOrQuat.isQuaternion) _q.copy(rotOrQuat);
  else if (rotOrQuat) _q.setFromEuler(_e.set(rotOrQuat[0], rotOrQuat[1], rotOrQuat[2], 'XYZ'));
  else _q.identity();
  _m.compose(_v.set(pos[0], pos[1], pos[2]), _q, _s.set(scl[0], scl[1], scl[2]));
  g.applyMatrix4(_m);
  if (color) colorize(g, color);
  return g;
}
export function colorize(geo, colorFn) {
  const pos = geo.attributes.position, n = pos.count, arr = new Float32Array(n * 3);
  const uv = geo.attributes.uv;
  for (let i = 0; i < n; i++) {
    let c;
    if (typeof colorFn === 'function') c = colorFn(pos.getX(i), pos.getY(i), pos.getZ(i), i, uv);
    else c = colorFn;
    arr[i * 3] = c[0]; arr[i * 3 + 1] = c[1]; arr[i * 3 + 2] = c[2];
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}
export function ensureColor(geo, color = [1, 1, 1]) {
  if (!geo.attributes.color) colorize(geo, color);
  return geo;
}
export function cleanGeo(geo) { // make indexed, only keep position/normal/uv/color
  const g = geo.index ? geo : geo.toNonIndexed();
  for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
  if (!g.index) { const n = g.attributes.position.count; const idx = []; for (let i = 0; i < n; i++) idx.push(i); g.setIndex(idx); }
  return g;
}
export function mergeGeos(geos) {
  const cleaned = [];
  for (const g of geos) {
    if (!g) continue;
    let gg = g.clone();
    if (!gg.attributes.normal) gg.computeVertexNormals();
    if (!gg.attributes.uv) { const n = gg.attributes.position.count; gg.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); }
    if (!gg.attributes.color) colorize(gg, [1, 1, 1]);
    gg = cleanGeo(gg);
    cleaned.push(gg);
  }
  const out = mergeGeometries(cleaned, false);
  if (!out) throw new Error('mergeGeometries failed');
  return out;
}

export function makeGlowTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = makeCanvas(128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, inner);
  g.addColorStop(0.22, inner.replace(/[\d.]+\)$/, '0.86)'));
  g.addColorStop(0.55, inner.replace(/[\d.]+\)$/, '0.26)'));
  g.addColorStop(1, outer);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function disposeObject(obj) {
  obj.traverse?.((o) => { if (o.geometry) o.geometry.dispose(); });
}

// min/max clamp for radians
export function angleDelta(a, b) {
  let d = (a - b) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}
