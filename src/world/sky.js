import * as THREE from 'three';
import { SUN_DIR } from './layout.js';
import { makeRng as rngOf, lerp as lerpU } from './util.js';
const makeRng = rngOf;

export const SKY_VERT = /* glsl */`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position.z = gl_Position.w * 0.99998;
  }
`;
export const SKY_FRAG = /* glsl */`
  precision highp float;
  varying vec3 vDir;
  uniform vec3 uTop, uMid, uHorizon, uHaze, uGround, uSunColor, uCloudLit, uCloudShadow, uSunDir;
  uniform float uTime, uSunInt, uSunAng, uCloud, uCirrus, uGlow;

  float hash21(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0, a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = rot * p * 2.03 + vec2(13.7, 7.1); a *= 0.5; }
    return s;
  }
  void main() {
    vec3 dir = normalize(vDir);
    float y = dir.y;
    vec3 sd3 = normalize(uSunDir);
    float sdot = clamp(dot(dir, sd3), 0.0, 1.0);

    // vertical sky gradient
    vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.17, y));
    col = mix(col, uTop, smoothstep(0.07, 0.70, y));
    // warm glow around the sun
    col += uSunColor * uGlow * (pow(sdot, 5.0) * 0.22 + pow(sdot, 28.0) * 0.62 + pow(sdot, 140.0) * 1.45);
    // horizon haze band
    col = mix(col, uHaze, exp(-max(y, 0.0) * 24.0) * 0.46);
    // below horizon: hazy ground tone
    col = mix(col, uGround, smoothstep(0.02, -0.12, y));

    // high cirrus streaks (stretched)
    if (y > 0.015) {
      vec2 cu = dir.xz / (y + 0.42);
      vec2 p = vec2(cu.x * 0.55, cu.y * 1.9) + vec2(uTime * 0.0032, uTime * 0.0014);
      float n = fbm(p + vec2(1.8, 4.0));
      float w = fbm(p * 2.3 + n * 1.4 + vec2(-3.2, 1.1));
      float streak = smoothstep(0.55, 0.86, n * 0.72 + w * 0.42);
      float fade = smoothstep(0.02, 0.17, y) * (0.45 + 0.55 * smoothstep(0.9, 0.2, y));
      vec3 cc = mix(mix(uCloudShadow, vec3(1.05, 0.55, 0.44), 0.55), mix(uCloudLit, vec3(1.3, 0.76, 0.6), 0.5), smoothstep(0.35, 0.8, w + pow(sdot, 2.0) * 0.55));
      col = mix(col, cc, streak * fade * uCirrus * 0.62);
    }
    // golden-hour cumulus layer
    if (y > 0.01) {
      vec2 cu = dir.xz / (y + 0.20);
      vec2 p = cu * 1.15 + vec2(uTime * 0.0070, uTime * 0.0022) + vec2(3.4, -1.2);
      float warp = fbm(p * 0.7 + 4.0);
      float n = fbm(p + vec2(warp, warp * 0.6));
      float n2 = fbm(p * 2.35 + n * 0.9 + vec2(-2.6, 5.2));
      float d = n * 0.72 + n2 * 0.38;
      float cover = smoothstep(0.66 - uCloud * 0.20, 0.78 - uCloud * 0.12, d);
      float edge = smoothstep(0.52 - uCloud * 0.16, 0.68, d) * (1.0 - cover * 0.55);
      // sun-facing shading: dense cores darker, edges & sun side bright
      float lit = smoothstep(0.42, 0.86, n2 * (0.72 + 0.55 * pow(sdot, 2.5)) + pow(sdot, 3.0) * 0.32);
      float topLight = smoothstep(0.1, 0.55, y) * 0.14;
      vec3 cloud = mix(uCloudShadow, uCloudLit, clamp(lit + topLight, 0.0, 1.0));
      cloud += uSunColor * edge * (0.22 + pow(sdot, 5.0) * 1.5);
      cloud += uSunColor * cover * pow(sdot, 9.0) * 0.65;
      float f = smoothstep(0.03, 0.15, y) * smoothstep(1.0, 0.86, y * 0.86);
      col = mix(col, cloud, cover * f * 0.90);
    }
    // sun disc (HDR, feeds bloom)
    float ang = acos(clamp(dot(dir, sd3), -1.0, 1.0));
    float disc = smoothstep(uSunAng + 0.0022, uSunAng - 0.0004, ang);
    float limb = 1.0 - 0.35 * smoothstep(uSunAng * 0.25, uSunAng, ang);
    col += uSunColor * disc * uSunInt * limb * vec3(1.0, 0.92, 0.72);

    gl_FragColor = vec4(max(col, 0.0), 1.0);
  }
`;

export function makeSkyMaterial(palette) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTop: { value: new THREE.Vector3(...palette.skyTop) },
      uMid: { value: new THREE.Vector3(...palette.skyMid) },
      uHorizon: { value: new THREE.Vector3(...palette.skyHorizon) },
      uHaze: { value: new THREE.Vector3(...palette.haze) },
      uGround: { value: new THREE.Vector3(...palette.skyGround) },
      uSunColor: { value: new THREE.Vector3(...palette.sunColor) },
      uCloudLit: { value: new THREE.Vector3(...palette.cloudLit) },
      uCloudShadow: { value: new THREE.Vector3(...palette.cloudShadow) },
      uSunDir: { value: new THREE.Vector3(...palette.sunDir) },
      uTime: { value: 0 },
      uSunInt: { value: palette.sunInt ?? 40 },
      uSunAng: { value: palette.sunAng ?? 0.0085 },
      uCloud: { value: palette.cloud ?? 0.55 },
      uCirrus: { value: palette.cirrus ?? 0.7 },
      uGlow: { value: palette.glow ?? 1.0 },
    },
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: true,
    fog: false,
  });
}
export function createSkyMesh(palette, radius = 600) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 24), makeSkyMaterial(palette));
  mesh.frustumCulled = false;
  mesh.renderOrder = -100;
  mesh.name = 'sky';
  return mesh;
}

export function createMeadowEnvMap(renderer, palette) {
  const envScene = new THREE.Scene();
  const sky = createSkyMesh(palette, 60);
  envScene.add(sky);
  // dark warm ground
  const ground = new THREE.Mesh(new THREE.CircleGeometry(50, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.075, 0.065, 0.03) }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.6; envScene.add(ground);
  // foliage / flower blobs for interesting reflection colour in dew and wings
  const rng = rngOf(91);
  const cols = [new THREE.Color(0.09, 0.16, 0.035), new THREE.Color(0.22, 0.24, 0.05), new THREE.Color(0.42, 0.28, 0.04), new THREE.Color(0.27, 0.12, 0.35)];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + rng.range(-0.12, 0.12);
    const r = 10 + rng.range(0, 7);
    const y = 0.5 + rng.range(0, 8);
    const sc = rng.range(1.2, 3.4);
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(sc, 1), new THREE.MeshBasicMaterial({ color: cols[i % cols.length].clone().multiplyScalar(rng.range(0.6, 1.4)) }));
    m.position.set(Math.cos(a) * r, y, Math.sin(a) * r); m.scale.y = rng.range(0.5, 1.2);
    envScene.add(m);
  }
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(envScene, 0.03, 0.1, 100);
  pmrem.dispose();
  sky.geometry.dispose(); sky.material.dispose(); ground.geometry.dispose(); ground.material.dispose();
  rt.texture.name = 'meadow-env';
  return rt.texture;
}

// Warm dark hive environment with a blazing entrance plate and amber reflections.
export function createHiveEnvMap(renderer) {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0.018, 0.008, 0.003);
  const add = (w, h, color, pos, rot) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(...color), side: THREE.DoubleSide }));
    m.position.set(...pos); if (rot) m.rotation.set(...rot); envScene.add(m);
  };
  // bright entrance window (top/front) - primary specular source on honey
  add(7, 4.2, [6.4, 4.2, 2.1], [1.2, 3.6, 6.5], [-0.25, -0.2, 0]);
  add(3.2, 4.2, [1.9, 2.7, 4.4], [-5.2, 3.0, 3.2], [0, 1.15, 0]);
  add(2.0, 5.0, [2.6, 1.4, 0.45], [-6.5, 1.5, -1.0], [0, 1.4, 0]);
  add(3.0, 3.0, [1.5, 0.65, 0.16], [5.2, -2.4, 1.0], [0.2, -0.9, 0]);
  // dark amber walls
  add(18, 12, [0.12, 0.055, 0.018], [0, 0, -8], [0, 0, 0]);
  add(18, 12, [0.05, 0.022, 0.008], [0, 0, 8], [0, Math.PI, 0]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(envScene, 0.035, 0.1, 80);
  pmrem.dispose();
  rt.texture.name = 'hive-env';
  return rt.texture;
}

// ---------- distant ridgelines ----------
function ridgeRing({ radius, baseY, peak, rough, seed, bottom, top, sunTint, sunSide = 1 }) {
  const N = 220, rows = 6;
  const pos = [], col = [], idx = [];
  const rng = makeRng(seed); const off = rng() * 10;
  const sunDir = new THREE.Vector3(...SUN_DIR); const sunAz = Math.atan2(sunDir.x, -sunDir.z); // azimuth in x/z (0 = -z)
  const noise = (a, k) => {
    let s = 0, amp = 0.5, f = 1, n = 0;
    for (let o = 0; o < 4; o++) {
      const x = Math.abs(Math.sin(a * k * f + off * (o + 1) * 1.3 + o * 2.1 + 0.45 * Math.sin(a * k * f * 0.43 + 1.7 + o)));
      s += amp * Math.pow(x, 1.15); n += amp; amp *= 0.5; f *= 2.07;
    }
    return s / n;
  };
  const bottomC = new THREE.Color(...bottom), topC = new THREE.Color(...top), tintC = new THREE.Color(...sunTint);
  const heights = [];
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2;
    const hn = Math.pow(noise(a + 0.4, 3.0), rough) * (0.72 + 0.28 * noise(a, 1.0));
    heights.push(baseY + peak * (0.25 + 0.75 * hn));
  }
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2;
    const ca = Math.cos(a), sa = Math.sin(a);
    const az = Math.atan2(ca, -sa);
    const dAz = Math.atan2(Math.sin(az - sunAz), Math.cos(az - sunAz));
    const sunFace = Math.exp(-(dAz * dAz) / 0.85) * sunSide; // warm near sun azimuth
    for (let r = 0; r < rows; r++) {
      const f = r / (rows - 1);
      const y = lerp(baseY, heights[i], Math.pow(f, 0.85));
      const rad = radius * (1.0 - 0.05 * f * (0.5 + 0.5 * noise(a * 2.0, 2.0)));
      pos.push(ca * rad, y, sa * rad);
      // profile: hazy at base, darker/cooler toward ridge, warm sunlit wash near sun
      const c = bottomC.clone().lerp(topC, Math.pow(f, 0.72));
      c.lerp(tintC, sunFace * (0.22 + 0.42 * f));
      col.push(c.r, c.g, c.b);
    }
  }
  for (let i = 0; i < N; i++) {
    for (let r = 0; r < rows - 1; r++) {
      const a0 = i * rows + r, b0 = (i + 1) * rows + r;
      idx.push(a0, b0, a0 + 1, b0, b0 + 1, a0 + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  const m = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide, depthWrite: true });
  const mesh = new THREE.Mesh(g, m);
  mesh.name = 'ridge';
  mesh.renderOrder = -20;
  mesh.frustumCulled = false;
  return mesh;
}

export function createMountains() {
  const group = new THREE.Group(); group.name = 'mountains';
  // far, highest, hazy blue-violet with warm sunlit ridges near the sun
  group.add(ridgeRing({ radius: 430, baseY: -12, peak: 98, rough: 1.2, seed: 11, bottom: [0.74, 0.43, 0.28], top: [0.25, 0.28, 0.50], sunTint: [1.08, 0.58, 0.28] }));
  group.add(ridgeRing({ radius: 305, baseY: -11, peak: 58, rough: 1.4, seed: 23, bottom: [0.68, 0.40, 0.27], top: [0.13, 0.17, 0.33], sunTint: [0.98, 0.49, 0.22] }));
  group.add(ridgeRing({ radius: 208, baseY: -9, peak: 30, rough: 1.55, seed: 41, bottom: [0.55, 0.34, 0.24], top: [0.055, 0.085, 0.135], sunTint: [0.74, 0.35, 0.14] }));
  return group;
}

// Continuous far forest silhouette hugging the terrain, two layers.
export function createTreeLine() {
  const group = new THREE.Group(); group.name = 'treeline';
  const sunDir = new THREE.Vector3(...SUN_DIR); const sunAz = Math.atan2(sunDir.x, -sunDir.z);
  const build = ({ radius, baseH, amp, seed, bottom, top, warm }) => {
    const N = 260, rows = 4; const pos = [], col = [], idx = [];
    const rng = makeRng(seed); const off = rng() * 10;
    const treeNoise = (a) => {
      const big = 0.5 + 0.38 * Math.sin(a * 4 + off) + 0.22 * Math.sin(a * 9 + off * 2.3) + 0.12 * Math.sin(a * 17 + off * 0.7);
      const spikes = Math.pow(Math.max(0, Math.sin(a * 57 + off) * 0.5 + 0.5), 2.2) * 0.38
        + Math.pow(Math.max(0, Math.sin(a * 113 + off * 3.1) * 0.5 + 0.5), 3.0) * 0.34
        + Math.pow(Math.max(0, Math.sin(a * 211 + off * 1.3) * 0.5 + 0.5), 4.0) * 0.26;
      return 0.22 + 0.55 * Math.max(0, big) + 0.62 * spikes;
    };
    const bot = new THREE.Color(...bottom), tp = new THREE.Color(...top), wm = new THREE.Color(...warm);
    for (let i = 0; i <= N; i++) {
      const a = (i / N) * Math.PI * 2; const ca = Math.cos(a), sa = Math.sin(a);
      const az = Math.atan2(ca, -sa); const dAz = Math.atan2(Math.sin(az - sunAz), Math.cos(az - sunAz));
      const sunFace = Math.exp(-(dAz * dAz) / 1.0);
      const h = baseH + amp * treeNoise(a);
      for (let r = 0; r < rows; r++) {
        const f = r / (rows - 1); const rad = radius + (1 - f) * 3.5 - f * 2.2;
        pos.push(ca * rad, -2 + f * (h + 2), sa * rad);
        const c = bot.clone().lerp(tp, Math.pow(f, 1.2)); c.lerp(wm, sunFace * f * 0.55);
        col.push(c.r, c.g, c.b);
      }
    }
    for (let i = 0; i < N; i++) for (let r = 0; r < rows - 1; r++) { const a0 = i * rows + r, b0 = (i + 1) * rows + r; idx.push(a0, b0, a0 + 1, b0, b0 + 1, a0 + 1); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: true, side: THREE.DoubleSide }));
    mesh.frustumCulled = false; mesh.renderOrder = -10;
    return mesh;
  };
  group.add(build({ radius: 122, baseH: 5.2, amp: 7.4, seed: 5, bottom: [0.016, 0.03, 0.011], top: [0.038, 0.064, 0.024], warm: [0.11, 0.085, 0.025] }));
  group.add(build({ radius: 98, baseH: 3.4, amp: 5.6, seed: 17, bottom: [0.011, 0.022, 0.009], top: [0.027, 0.048, 0.017], warm: [0.085, 0.07, 0.02] }));
  return group;
}

export function lerp(a, b, t) { return a + (b - a) * t; }
