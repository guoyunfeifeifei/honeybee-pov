import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/700.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/cormorant-garamond/600-italic.css';
import './film.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { DofPass, LensPass } from './postfx.js';
import { chapters, palettes, chapterIndex } from './config.js';
import { clamp, lerp, smoothstep, SUN_DIR } from './world/layout.js';
import { globalUniforms } from './world/materials.js';
import { createTextures } from './world/textures.js';
import { createMeadowScene } from './world/meadow.js';
import { createHiveScene } from './world/hive.js';
import { FILM } from './filmConfig.js';

const $ = (id) => document.getElementById(id);
const stage = $('stage'), canvas = $('film-gl');
const veilEl = $('film-veil'), scrimEl = $('film-scrim'), topEl = $('film-top'), chapterEl = $('filmChapter');
const copyEl = $('filmCopy'), kickerEl = $('fcKicker'), titleEl = $('fcTitle'), subEl = $('fcSub');
const titleCardEl = $('filmTitle'), endCardEl = $('filmEnd');
const FPS = FILM.fps, DURATION = FILM.duration, FRAMES = Math.round(FPS * DURATION);
const WORLD_UP = new THREE.Vector3(0, 1, 0);
const SHOTS = FILM.shots;

let renderer, camera, composer, renderPass, dofPass, bloomPass, outputPass, lensPass;
let tex = null, meadowScene = null, hiveScene = null;
let readyFlag = false, warmed = false;
let keysByChapter = {};
let uiPx = 10.8;
const timings = {};

// ============================================================ camera keyframe sampler (shared logic with the interactive app)
function hermite(a0, a1, m0, m1, u) { const u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a0 + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * a1 + (u3 - u2) * m1; }
function vecAt(keys, i, u, prop) {
  const k0 = keys[i], k1 = keys[i + 1], dt = k1.t - k0.t;
  const prev = keys[i - 1] || k0, next = keys[i + 2] || k1;
  const out = [0, 0, 0];
  for (let c = 0; c < 3; c++) {
    const v0 = k0[prop][c], v1 = k1[prop][c];
    const m0 = i > 0 ? (v1 - prev[prop][c]) / (k1.t - prev.t) * 0.72 : (v1 - v0) / dt * 0.72;
    const m1 = i + 2 < keys.length ? (next[prop][c] - v0) / (next.t - k0.t) * 0.72 : (v1 - v0) / dt * 0.72;
    out[c] = hermite(v0, v1, m0 * dt, m1 * dt, u);
  }
  return out;
}
function sampleKeys(keys, p) {
  const n = keys.length;
  if (p <= keys[0].t) { const k = keys[0]; return { pos: k.pos.slice(), target: k.target.slice(), fov: k.fov, aperture: k.aperture, roll: k.roll || 0, bob: k.bob ?? 0.01 }; }
  if (p >= keys[n - 1].t) { const k = keys[n - 1]; return { pos: k.pos.slice(), target: k.target.slice(), fov: k.fov, aperture: k.aperture, roll: k.roll || 0, bob: k.bob ?? 0.01 }; }
  let i = 0; while (i < n - 2 && p > keys[i + 1].t) i++;
  const k0 = keys[i], k1 = keys[i + 1]; const u = clamp((p - k0.t) / (k1.t - k0.t), 0, 1);
  const su = u * u * (3 - 2 * u);
  return {
    pos: vecAt(keys, i, u, 'pos'), target: vecAt(keys, i, u, 'target'),
    fov: lerp(k0.fov, k1.fov, su), aperture: lerp(k0.aperture || 0, k1.aperture || 0, su),
    roll: lerp(k0.roll || 0, k1.roll || 0, su), bob: lerp(k0.bob ?? 0.01, k1.bob ?? 0.01, su),
  };
}

// ============================================================ renderer & post pipeline
function setupRenderer() {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, stencil: false, depth: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x070504, 1);
  renderer.setPixelRatio(1);
  camera = new THREE.PerspectiveCamera(46, 1, 0.02, 800);
  const depthTex = new THREE.DepthTexture(1, 1);
  depthTex.format = THREE.DepthFormat; depthTex.type = THREE.UnsignedIntType;
  depthTex.minFilter = THREE.NearestFilter; depthTex.magFilter = THREE.NearestFilter;
  const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 2, depthBuffer: true, depthTexture: depthTex });
  rt.texture.name = 'film-hdr';
  composer = new EffectComposer(renderer, rt);
  renderPass = new RenderPass(new THREE.Scene(), camera);
  dofPass = new DofPass();
  bloomPass = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.4, 0.55, 1.08);
  outputPass = new OutputPass();
  lensPass = new LensPass();
  composer.addPass(renderPass); composer.addPass(dofPass); composer.addPass(bloomPass); composer.addPass(outputPass); composer.addPass(lensPass);
}
function resize() {
  const size = Math.round(stage.getBoundingClientRect().width) || 1080;
  renderer.setPixelRatio(1); renderer.setSize(size, size, false);
  composer.setPixelRatio(1); composer.setSize(size, size);
  camera.aspect = 1; camera.updateProjectionMatrix();
  lensPass.setSize(size, size);
  uiPx = size / 100;
}
window.addEventListener('resize', () => { if (renderer) { resize(); refresh(0); } });

// ============================================================ render at time t
const _P = new THREE.Vector3(), _T = new THREE.Vector3(), _fwd = new THREE.Vector3(), _right = new THREE.Vector3(), _up = new THREE.Vector3();
function env(local, inn, out) {
  const a = smoothstep(inn[0], inn[1], local);
  const b = out ? 1 - smoothstep(out[0], out[1], local) : 1;
  return { o: a * b, e: a };
}
function hideOverlays() {
  copyEl.style.opacity = '0'; titleCardEl.style.opacity = '0'; endCardEl.style.opacity = '0'; topEl.style.opacity = '0';
}
function setOverlay(shot, local, t) {
  hideOverlays();
  // --- veil (fades / flash cut / end darkening)
  let vo = 0, vc = '#080503';
  if (shot.variant === 'title') { vo = (1 - smoothstep(0, 0.34, local)) * 0.94; vc = '#080503'; }
  if (shot.id === 'way-out') { vo = smoothstep(0.63, 0.995, local); vc = '#ffe8c5'; }
  if (shot.id === 'lift-off') { vo = 1 - smoothstep(0.0, 0.22, local); vc = '#ffe8c5'; }
  if (shot.variant === 'end') { vo = smoothstep(0.0, 0.54, local) * 0.80; vc = '#080503'; }
  veilEl.style.backgroundColor = vc;
  veilEl.style.opacity = vo.toFixed(4);
  scrimEl.style.opacity = shot.variant === 'end' ? '0.25' : (shot.variant === 'title' ? '1' : '0.95');

  // --- persistent top bar (body shots only)
  if (shot.top) {
    const o = smoothstep(0.08, 0.22, local) * (1 - smoothstep(0.90, 1.0, local));
    topEl.style.opacity = (o * 0.96).toFixed(4);
    chapterEl.textContent = shot.topRight || '';
  }

  // --- opening title card
  if (shot.variant === 'title') {
    const { o, e } = env(local, shot.overlayIn, shot.overlayOut);
    titleCardEl.style.opacity = o.toFixed(4);
    titleCardEl.style.transform = `translateY(${((1 - e) * 2.6 * uiPx).toFixed(2)}px)`;
  }
  // --- lower third copy
  if (!shot.variant && shot.kicker) {
    const { o, e } = env(local, shot.overlayIn, shot.overlayOut);
    copyEl.style.opacity = o.toFixed(4);
    copyEl.style.transform = `translateY(${((1 - e) * 2.2 * uiPx).toFixed(2)}px)`;
    kickerEl.textContent = shot.kicker;
    titleEl.textContent = shot.title;
    titleEl.className = shot.stat ? 'fc-title stat' : 'fc-title';
    subEl.textContent = shot.sub || '';
    subEl.style.display = shot.sub ? 'block' : 'none';
  }
  // --- closing end card
  if (shot.variant === 'end') {
    const { o, e } = env(local, shot.overlayIn, shot.overlayOut);
    endCardEl.style.opacity = o.toFixed(4);
    endCardEl.style.transform = `translateY(${((1 - e) * 2.4 * uiPx).toFixed(2)}px)`;
  }
}

function configureLook(sceneKey) {
  const pal = sceneKey === 'hive' ? palettes.hive : palettes.meadow;
  renderer.toneMappingExposure = pal.exposure;
  bloomPass.strength = pal.bloom.strength; bloomPass.radius = pal.bloom.radius; bloomPass.threshold = pal.bloom.threshold;
  lensPass.uniforms.uNat.value.set(pal.grade.sat, pal.grade.contrast, pal.grade.vignette, pal.grade.ca);
  lensPass.uniforms.uBee.value.set(pal.grade.sat * 1.10, pal.grade.contrast * 1.055, Math.min(0.52, pal.grade.vignette + (sceneKey === 'hive' ? 0.11 : 0.12)), Math.max(0.0016, pal.grade.ca * 2.1));
  lensPass.uniforms.uGrain.value = pal.grade.grain;
  dofPass.uniforms.uEnabled.value = 1;
  dofPass.uniforms.uMaxBlur.value = pal.dof.maxblur;
  globalUniforms.uWind.value = pal.wind;
  if (sceneKey === 'meadow') globalUniforms.uSunDir.value.set(...SUN_DIR);
}

function renderAt(t) {
  if (!readyFlag && !warmed) return;
  t = clamp(t, 0, DURATION - 0.0001);
  let shot = SHOTS[SHOTS.length - 1];
  for (const s of SHOTS) { if (t >= s.start && t < s.end) { shot = s; break; } }
  const local = clamp((t - shot.start) / (shot.end - shot.start), 0, 1);
  // --- camera sampling along the storyboard's chapter range
  const keys = keysByChapter[shot.chapter] || (keysByChapter[shot.chapter] = chapters[chapterIndex(shot.chapter)].keys());
  const u = 0.84 * local + 0.16 * (local * local * (3 - 2 * local));
  const p = lerp(shot.p0, shot.p1, u);
  const pk = sampleKeys(keys, p);
  const S = shot.scene === 'hive' ? hiveScene : meadowScene;
  const isHive = shot.scene === 'hive';
  camera.near = isHive ? 0.0012 : 0.016; camera.far = isHive ? 2.4 : 800;
  _P.set(pk.pos[0], pk.pos[1], pk.pos[2]);
  const ts = shot.targetShift || [0, 0, 0];
  _T.set(pk.target[0] + ts[0], pk.target[1] + ts[1], pk.target[2] + ts[2]);
  _fwd.subVectors(_T, _P).normalize();
  _right.crossVectors(_fwd, WORLD_UP); if (_right.lengthSq() < 1e-8) _right.set(1, 0, 0); _right.normalize();
  _up.crossVectors(_right, _fwd);
  const wt = 6.2 + t;
  const b = pk.bob;
  const bx = (Math.sin(wt * 7.1 + 0.3) * 0.55 + Math.sin(wt * 12.7 + 1.1) * 0.25) * b;
  const by = (Math.sin(wt * 9.3 + 0.5) * 0.65 + Math.sin(wt * 15.1) * 0.2) * b;
  const bz = Math.sin(wt * 3.3 + 0.7) * b * 0.32;
  _P.addScaledVector(_right, bx).addScaledVector(_up, by).addScaledVector(_fwd, bz);
  _T.addScaledVector(_right, bx * 0.35).addScaledVector(_up, by * 0.35);
  camera.position.copy(_P); camera.up.set(0, 1, 0); camera.lookAt(_T);
  const roll = pk.roll + Math.sin(wt * 1.7 + 0.4) * 0.010 * Math.min(1, b / 0.01);
  if (Math.abs(roll) > 1e-5) camera.rotateZ(roll);
  camera.fov = clamp(pk.fov * (shot.fovScale || 1), 8, 100);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld(true);
  // --- DoF
  const focusDist = clamp(_P.distanceTo(_T), isHive ? 0.006 : 0.05, 300);
  dofPass.uniforms.uFocus.value = focusDist;
  dofPass.uniforms.uAperture.value = pk.aperture > 0 ? pk.aperture : 0.008;
  dofPass.uniforms.uNear.value = camera.near; dofPass.uniforms.uFar.value = camera.far;
  // --- look & vision
  configureLook(shot.scene);
  const tv = shot.vision === 'compound' ? 1 : 0;
  lensPass.uniforms.uVision.value = tv;
  lensPass.uniforms.uTime.value = wt;
  renderPass.scene = S.scene; renderPass.camera = camera;
  // --- world & frame
  globalUniforms.uTime.value = wt;
  S.update(wt, camera, 1 / FPS);
  composer.render(1 / FPS);
  setOverlay(shot, local, t);
  return { shot: shot.id, local: +local.toFixed(4), p: +p.toFixed(4), t: +t.toFixed(4) };
}
function refresh(dt) { /* reserved for interactive preview; captures call renderAt explicitly */ }

// ============================================================ boot
async function boot() {
  const t0 = performance.now();
  try {
    setupRenderer();
    resize();
    let t = performance.now();
    tex = createTextures(); timings.textures = +(performance.now() - t).toFixed(0);
    t = performance.now();
    meadowScene = createMeadowScene(renderer, tex); timings.meadow = +(performance.now() - t).toFixed(0);
    t = performance.now();
    hiveScene = createHiveScene(renderer, tex); timings.hive = +(performance.now() - t).toFixed(0);
    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]);
    resize();
    // warm up both worlds + both vision modes + macro DoF before exposing the API
    warmed = true;
    t = performance.now();
    for (const wt of [2.2, 4.1, 6.2, 9.1, 11.6, 14.6, 17.5, 20.2, 22.8]) { try { renderAt(wt); } catch (err) { console.warn('[film-warm]', err); } }
    timings.warmup = +(performance.now() - t).toFixed(0);
    readyFlag = true;
    renderAt(0);
    timings.boot = +(performance.now() - t0).toFixed(0);
    window.__FILM.timings = timings;
    window.__FILM.ready = true;
  } catch (err) {
    console.error('[film-fatal]', err);
    const f = $('film-fatal'); if (f) { f.hidden = false; f.textContent = 'Film could not start: ' + (err?.message || String(err)); }
    window.__FILM.error = String(err?.message || err); window.__FILM.ready = true;
  }
}

window.__FILM = {
  ready: false, error: null, frames: FRAMES, fps: FPS, duration: DURATION, timings,
  shotList: SHOTS.map((s) => ({ id: s.id, label: s.label, start: s.start, end: s.end, scene: s.scene, chapter: s.chapter, p0: s.p0, p1: s.p1, vision: s.vision })),
  setTime(t) { return renderAt(t); },
  setFrame(f) { return renderAt(f / FPS); },
  state() { return { ready: readyFlag, frames: FRAMES, fps: FPS, duration: DURATION, timings }; },
  debug() { const sz = new THREE.Vector2(); renderer.getDrawingBufferSize(sz); return { buffer: [sz.x, sz.y], programs: renderer.info.programs?.length, timings }; },
};
boot();
