import * as THREE from 'three';
import { makeRng } from './util.js';
import { globalUniforms } from './materials.js';

// ============================================================ volumetric light shafts
const RAY_VERT = /* glsl */`
  varying vec2 vUv; varying float vSeed;
  void main() { vUv = uv; vSeed = float(gl_InstanceID); gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }
`;
const RAY_FRAG = /* glsl */`
  precision highp float;
  varying vec2 vUv; varying float vSeed;
  uniform vec3 uColor; uniform float uTime, uOpacity, uSeed;
  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  float n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash(i), hash(i + 1.0), f); }
  void main() {
    float across = abs(vUv.x - 0.5) * 2.0;
    float width = exp(-across * across * 3.2) * smoothstep(1.02, 0.72, across);
    float top = smoothstep(1.0, 0.82, vUv.y);
    float bottom = smoothstep(0.0, 0.5, vUv.y);
    float along = top * bottom * (0.45 + 0.55 * vUv.y);
    float s = uSeed * 7.3;
    float streak = 0.66 + 0.34 * n1(vUv.x * 9.0 + s + sin(vUv.x * 31.0 + s) * 0.6) * (0.7 + 0.3 * sin(vUv.x * 23.0 + s * 2.0 + uTime * 0.06));
    float dust = 0.82 + 0.18 * sin(vUv.y * 26.0 + uTime * 0.22 + s * 2.0) * sin(vUv.y * 11.0 - s);
    float a = clamp(width * along * streak * dust * uOpacity, 0.0, 1.0);
    gl_FragColor = vec4(uColor * a, 1.0);
  }
`;
export function createGodRays({ count = 9, color = 0xffc47a, opacity = 0.16, seed = 3 } = {}) {
  const rng = makeRng(seed);
  const geo = new THREE.PlaneGeometry(1, 1, 1, 1);
  // plane has Y up, v=1 at top; instance transforms orient shafts from sky to ground
  const mat = new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(color) }, uTime: globalUniforms.uTime, uOpacity: { value: opacity }, uSeed: { value: 0.5 } },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: RAY_FRAG,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
  });
  // use a variant that encodes per-instance seed through uv offset? Simpler: build individual meshes (9 only)
  const group = new THREE.Group(); group.name = 'god-rays';
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < count; i++) {
    const dir = new THREE.Vector3(rng.range(-0.45, -0.16), rng.range(-0.9, -0.68), rng.range(-0.25, 0.2)).normalize();
    const start = new THREE.Vector3(rng.range(-16, 9), rng.range(11, 17), rng.range(-22, -2));
    const length = rng.range(26, 44); const width = rng.range(2.6, 7.5);
    const m = new THREE.Mesh(geo, mat.clone());
    m.material.uniforms.uColor.value = new THREE.Color(color); m.material.uniforms.uOpacity.value = opacity * rng.range(0.55, 1.2);
    m.material.uniforms.uSeed.value = rng() * 10;
    m.material.uniforms.uTime = globalUniforms.uTime;
    m.position.copy(start).addScaledVector(dir, length * 0.5);
    m.quaternion.setFromUnitVectors(up, dir);
    m.scale.set(width, length, width);
    m.renderOrder = 6; m.frustumCulled = false;
    group.add(m);
  }
  return group;
}

// ============================================================ pollen / dust motes
const MOTE_VERT = /* glsl */`
  uniform float uTime, uViewH, uWorldSize, uNear, uFar, uTwinkle, uBokeh;
  attribute vec4 aSeed; attribute float aSize;
  varying float vAlpha; varying float vWarm; varying float vHue;
  void main() {
    vec3 p = position;
    float ph = aSeed.y * 6.2831 + aSeed.x * 3.0;
    float sp = aSeed.x;
    float dr = aSeed.z;
    p.x += sin(uTime * 0.21 * sp + ph) * dr + sin(uTime * 0.07 + ph * 2.0) * dr * 0.45 + uTime * 0.045 * sp;
    p.y += sin(uTime * 0.27 * sp + ph * 1.7) * dr * 0.55 + cos(uTime * 0.13 + ph) * dr * 0.3;
    p.z += cos(uTime * 0.19 * sp + ph * 1.3) * dr + sin(uTime * 0.05 + ph * 3.0) * dr * 0.35;
    // wrap horizontally in a soft window
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float dist = max(-mv.z, 0.003);
    gl_Position = projectionMatrix * mv;
    float px = uWorldSize * aSize * uViewH * projectionMatrix[1][1] * 0.5 / dist;
    gl_PointSize = clamp(px, 1.0, uBokeh);
    float fadeIn = smoothstep(uNear * 0.4, uNear * 1.6, dist);
    float fadeOut = 1.0 - smoothstep(uFar * 0.55, uFar, dist);
    float tw = 0.62 + 0.38 * sin(uTime * (0.8 + sp * 0.9) * uTwinkle + ph * 4.0);
    vAlpha = fadeIn * fadeOut * tw;
    vWarm = fract(aSeed.y * 7.31 + aSeed.x);
    vHue = aSeed.w;
  }
`;
const MOTE_FRAG = /* glsl */`
  precision highp float;
  uniform vec3 uColor, uColor2, uColor3; uniform float uOpacity, uHard, uRing;
  varying float vAlpha, vWarm, vHue;
  void main() {
    vec2 q = gl_PointCoord - 0.5; float r = length(q) * 2.0;
    if (r > 1.0) discard;
    float g = pow(max(0.0, 1.0 - r), uHard);
    float core = smoothstep(0.52, 0.0, r);
    float ring = smoothstep(0.50, 0.40, r) * smoothstep(0.0, 0.12, r) * 0.06 * uRing;
    vec3 col = mix(uColor, uColor2, vWarm);
    col = mix(col, uColor3, smoothstep(0.55, 1.0, vHue) * 0.8);
    float a = (g * 0.72 + core * 0.55 + ring) * vAlpha * uOpacity;
    col *= 0.85 + core * 0.9;
    gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
  }
`;
let _moteGeoCache = null;
export function createMotes({
  count = 500, area = null, positions = null, color = 0xffe6b0, color2 = 0xffc878, color3 = 0xf6f0ff,
  worldSize = 0.0022, sizeVar = [0.35, 1.5], opacity = 0.8, seed = 1, drift = 0.35, near = 0.12, far = 16,
  twinkle = 1.0, hard = 2.3, ring = 0.0, additive = true, bokehMax = 48,
} = {}) {
  const rng = makeRng(seed);
  const pos = positions || new Float32Array(count * 3);
  const seeds = new Float32Array(count * 4);
  const sizes = new Float32Array(count);
  if (!positions) {
    for (let i = 0; i < count; i++) {
      pos[i * 3] = rng.range(area.x0, area.x1); pos[i * 3 + 1] = rng.range(area.y0, area.y1); pos[i * 3 + 2] = rng.range(area.z0, area.z1);
    }
  }
  const n = positions ? positions.length / 3 : count;
  for (let i = 0; i < n; i++) {
    seeds[i * 4] = rng.range(0.35, 1.4); seeds[i * 4 + 1] = rng(); seeds[i * 4 + 2] = drift * rng.range(0.25, 1.0); seeds[i * 4 + 3] = rng();
    sizes[i] = rng.range(sizeVar[0], sizeVar[1]);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: globalUniforms.uTime, uViewH: { value: 1000 }, uWorldSize: { value: worldSize }, uNear: { value: near }, uFar: { value: far },
      uTwinkle: { value: twinkle }, uBokeh: { value: bokehMax },
      uColor: { value: new THREE.Color(color) }, uColor2: { value: new THREE.Color(color2) }, uColor3: { value: new THREE.Color(color3) },
      uOpacity: { value: opacity }, uHard: { value: hard }, uRing: { value: ring },
    },
    vertexShader: MOTE_VERT, fragmentShader: MOTE_FRAG,
    transparent: true, depthWrite: false, depthTest: true,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false; points.renderOrder = 7; points.name = 'motes';
  const _sz = new THREE.Vector2();
  points.onBeforeRender = (renderer) => { renderer.getDrawingBufferSize(_sz); mat.uniforms.uViewH.value = _sz.y; };
  return points;
}
