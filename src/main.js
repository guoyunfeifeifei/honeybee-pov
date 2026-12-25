import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/700.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/cormorant-garamond/600-italic.css';
import './style.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { DofPass, LensPass } from './postfx.js';
import { chapters, palettes, TOTAL_DURATION, PREFIX, chapterIndex, chapterForTime, ANCHOR_POS } from './config.js';
import { clamp, lerp, smoothstep, SUN_DIR, HERO } from './world/layout.js';
import { globalUniforms } from './world/materials.js';
import { createTextures } from './world/textures.js';
import { createMeadowScene } from './world/meadow.js';
import { createHiveScene } from './world/hive.js';
import { createAudio } from './audio.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const STILL = params.get('freeze') === '1' || params.get('still') === '1' || params.get('ui') === '0';
const FREEZE = params.get('freeze') === '1';
const SKIP_INTRO = params.get('skipintro') === '1' || params.get('ui') === '0';
const WANT_UI = params.get('ui') !== '0';
const ADAPTIVE_OFF = params.get('adaptive') === '0' || params.has('dpr');
const VISION_START = params.get('vision') === 'natural' ? 'natural' : 'compound';
const LABELS_START = params.get('labels') !== '0' && WANT_UI;
const Q_CHAPTER = params.has('chapter') ? chapterIndex(params.get('chapter')) : 0;
const Q_HAS_POS = params.has('p') || params.has('t');
const Q_P = params.has('p') ? clamp(parseFloat(params.get('p')) || 0, 0, 1) : 0;
const Q_T = params.has('t') ? (parseFloat(params.get('t')) || 0) : 0;
const Q_OFFSET = params.has('p') && !params.has('t'); // p only: use worldTime 0

const WORLD_UP = new THREE.Vector3(0, 1, 0);
const VEIL_COLORS = ['#ffe8c5', '#ffe8c2', '#0c0805', '#f3c173'];

const state = {
  chapter: 0, p: 0, playing: false, frozen: false, entered: false, labels: LABELS_START, sound: false, ui: WANT_UI,
  vision: VISION_START, visionMix: VISION_START === 'compound' ? 1 : 0, worldTime: 6.0, lookYaw: 0, lookPitch: 0, zoom: 1,
  scrubbing: false, lastInteract: -1e9, introVisible: true, loaded: false,
};
let renderer, camera, composer, renderPass, dofPass, bloomPass, outputPass, lensPass;
let tex = null, meadowScene = null, hiveScene = null, audio = null;
let currentChapter = chapters[0], currentScene = null, keys = [], trans = null, scrubbingWasPlaying = false;
let dragging = false, lastPX = 0, lastPY = 0;
let lastFrame = performance.now();
let toastTimer = 0, readyFlag = false, loadT0 = performance.now();
let adaptiveDone = false, adaptiveFrames = 0, adaptiveTime = 0, adaptiveSlowFrames = 0;
let maxDpr = 1.5;
let pinRefs = [];
let coverTarget = { chapter: Q_CHAPTER, p: Q_HAS_POS ? Q_P : 0 };
const timings = {};
let lastTimeText = '', lastStateLabel = '', lastTrackChapter = -1, lastActivePinSig = '';

// DOM refs (resolved after DOMContentLoaded / module executes after parse)
const canvas = $('gl'), loader = $('loader'), intro = $('intro'), veil = $('veil'), pinsEl = $('pins');
const railEl = $('rail'), trackEl = $('track'), trackFill = $('trackFill'), trackKnob = $('trackKnob'), trackTicks = $('trackTicks');
const trackLabels = $('trackLabels'), captionEl = $('caption'), toastEl = $('toast');
const playBtn = $('playBtn'), timeNowEl = $('timeNow'), timeTotalEl = $('timeTotal');
let visionBtn, visionBtnLabel, visionStatus, visionStatusText, labelsBtn, soundBtn, fullBtn, hideBtn, playStateLabel;

function formatTime(sec) { const s = Math.max(0, Math.floor(sec + 0.0001)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function nextPaint() { return new Promise((res) => requestAnimationFrame(() => setTimeout(res, 24))); }
function showToast(text, ms = 2200) {
  if (!toastEl) return;
  toastEl.textContent = text; toastEl.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('show'), ms);
}
function fatal(msg) {
  const f = $('fatal'); if (f) { f.hidden = false; const m = $('fatalMsg'); if (m) m.textContent = String(msg); }
  if (loader) loader.hidden = true;
  if (window.__app) { window.__app.error = String(msg); window.__app.ready = true; }
  console.error('[fatal]', msg);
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
  if (params.has('dpr')) maxDpr = clamp(parseFloat(params.get('dpr')) || 1, 0.5, 2.2);
  else maxDpr = Math.min(window.devicePixelRatio || 1, 1.5);
  camera = new THREE.PerspectiveCamera(50, window.innerWidth / Math.max(1, window.innerHeight), 0.016, 800);
  const placeholder = new THREE.Scene(); placeholder.background = new THREE.Color(0.02, 0.014, 0.01);

  const depthTex = new THREE.DepthTexture(1, 1);
  depthTex.format = THREE.DepthFormat; depthTex.type = THREE.UnsignedIntType;
  depthTex.minFilter = THREE.NearestFilter; depthTex.magFilter = THREE.NearestFilter;
  const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 2, depthBuffer: true, depthTexture: depthTex });
  rt.texture.name = 'scene-hdr';
  composer = new EffectComposer(renderer, rt);
  renderPass = new RenderPass(placeholder, camera);
  dofPass = new DofPass();
  bloomPass = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.42, 0.55, 0.88);
  outputPass = new OutputPass();
  lensPass = new LensPass();
  composer.addPass(renderPass); composer.addPass(dofPass); composer.addPass(bloomPass); composer.addPass(outputPass); composer.addPass(lensPass);
  const post = params.get('post');
  if (post === 'raw') { dofPass.enabled = false; bloomPass.enabled = false; lensPass.enabled = false; }
  if (post === 'nodof') { dofPass.enabled = false; }
  if (post === 'nobloom') { bloomPass.enabled = false; }
  if (post === 'nolens') { lensPass.enabled = false; }
}

function resize() {
  if (!renderer) return;
  const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
  composer.setPixelRatio(dpr); composer.setSize(w, h);
  camera.aspect = w / Math.max(1, h); camera.updateProjectionMatrix();
  if (lensPass) { lensPass.setSize(w * dpr, h * dpr); }
  requestAnimationFrame(measurePins);
}
window.addEventListener('resize', resize);

// ============================================================ camera sampling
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
  if (p <= keys[0].t) return { pos: keys[0].pos.slice(), target: keys[0].target.slice(), fov: keys[0].fov, aperture: keys[0].aperture, roll: keys[0].roll || 0, bob: keys[0].bob ?? 0.01 };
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
const _P = new THREE.Vector3(), _T = new THREE.Vector3(), _fwd = new THREE.Vector3(), _right = new THREE.Vector3(), _upv = new THREE.Vector3();
function updateCamera(dt, instant = false) {
  if (!keys.length || !currentScene) return;
  const pk = sampleKeys(keys, clamp(state.p, 0, 1));
  _P.set(pk.pos[0], pk.pos[1], pk.pos[2]); _T.set(pk.target[0], pk.target[1], pk.target[2]);
  _fwd.subVectors(_T, _P).normalize();
  _right.crossVectors(_fwd, WORLD_UP); if (_right.lengthSq() < 1e-8) _right.set(1, 0, 0); _right.normalize();
  _upv.crossVectors(_right, _fwd);
  // organic bee flight: high-frequency body bob + low-frequency drift, deterministic in worldTime
  const t = state.worldTime, b = pk.bob;
  const bx = (Math.sin(t * 7.1 + 0.3) * 0.55 + Math.sin(t * 12.7 + 1.1) * 0.25) * b;
  const by = (Math.sin(t * 9.3 + 0.5) * 0.65 + Math.sin(t * 15.1) * 0.2) * b;
  const bz = Math.sin(t * 3.3 + 0.7) * b * 0.32;
  _P.addScaledVector(_right, bx).addScaledVector(_upv, by).addScaledVector(_fwd, bz);
  _T.addScaledVector(_right, bx * 0.35).addScaledVector(_upv, by * 0.35);
  camera.position.copy(_P); camera.up.set(0, 1, 0); camera.lookAt(_T);
  const flightRoll = pk.roll + Math.sin(t * 1.7 + 0.4) * 0.010 * Math.min(1, b / 0.01) - state.lookYaw * 0.06;
  if (Math.abs(flightRoll) > 1e-5) camera.rotateZ(flightRoll);
  if (Math.abs(state.lookYaw) > 1e-5 || Math.abs(state.lookPitch) > 1e-5) {
    camera.rotateOnWorldAxis(WORLD_UP, state.lookYaw);
    camera.rotateX(state.lookPitch);
  }
  const effFov = clamp(pk.fov / state.zoom, 17, 92);
  if (Math.abs(camera.fov - effFov) > 0.001) { camera.fov = effFov; camera.updateProjectionMatrix(); }
  camera.updateMatrixWorld(true);
  const isHive = currentChapter.scene === 'hive';
  const focusDist = clamp(_P.distanceTo(_T), isHive ? 0.005 : 0.04, 300);
  const pal = palettes[currentChapter.theme];
  const targetAp = pk.aperture > 0 ? pk.aperture : (pal.dof.aperture || 0.008);
  dofPass.uniforms.uFocus.value = instant ? focusDist : lerp(dofPass.uniforms.uFocus.value, focusDist, 1 - Math.exp(-dt * 7.0));
  dofPass.uniforms.uAperture.value = instant ? targetAp : lerp(dofPass.uniforms.uAperture.value, targetAp, 1 - Math.exp(-dt * 4.5));
  dofPass.uniforms.uMaxBlur.value = pal.dof.maxblur;
  dofPass.uniforms.uNear.value = camera.near; dofPass.uniforms.uFar.value = camera.far;
}

// ============================================================ UI scaffolding
function initUI() {
  visionBtn = $('visionBtn'); visionBtnLabel = $('visionBtnLabel'); visionStatus = $('visionStatus'); visionStatusText = $('visionStatusText');
  labelsBtn = $('labelsBtn'); soundBtn = $('soundBtn'); fullBtn = $('fullBtn'); hideBtn = $('hideBtn'); playStateLabel = $('playStateLabel');
  if (toastEl) document.body.appendChild(toastEl); // toast survives ui-hidden

  railEl.innerHTML = chapters.map((c, i) => `
    <button class="rail-item" data-i="${i}" type="button" aria-label="Chapter ${i + 1}: ${c.title}">
      <span class="rail-num">${c.num}</span>
      <span class="rail-line"><i></i></span>
      <span class="rail-copy"><span class="rail-cn">${c.short || c.title}</span><span class="rail-en">${c.displayEn}</span></span>
    </button>`).join('');
  railEl.querySelectorAll('.rail-item').forEach((el) => el.addEventListener('click', () => { if (!state.entered) return; goChapter(Number(el.dataset.i)); }));

  trackTicks.innerHTML = chapters.slice(1).map((c, i) => `<span class="track-tick" style="left:${((PREFIX[i + 1]) / TOTAL_DURATION * 100).toFixed(3)}%"></span>`).join('');
  trackLabels.innerHTML = chapters.map((c, i) => `<span class="track-label" data-i="${i}" style="left:${(PREFIX[i] / TOTAL_DURATION * 100).toFixed(3)}%">${c.num}<b>${c.title}</b></span>`).join('');
  timeTotalEl.textContent = formatTime(TOTAL_DURATION);

  $('enterBtn').addEventListener('click', () => enterExperience(true));
  playBtn.addEventListener('click', () => togglePlay());
  visionBtn.addEventListener('click', () => setVision(state.vision === 'compound' ? 'natural' : 'compound'));
  labelsBtn.addEventListener('click', () => setLabels(!state.labels));
  soundBtn.addEventListener('click', () => toggleSound());
  fullBtn.addEventListener('click', () => toggleFullscreen());
  hideBtn.addEventListener('click', () => toggleUI());
  trackEl.addEventListener('pointerdown', onTrackDown);
  trackEl.addEventListener('pointermove', onTrackMove);
  trackEl.addEventListener('pointerup', onTrackUp);
  trackEl.addEventListener('pointercancel', onTrackUp);
  window.addEventListener('keydown', onKeyDown);

  // pointer look on the canvas
  canvas.addEventListener('pointerdown', (e) => {
    if (!state.entered || trans) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging = true; lastPX = e.clientX; lastPY = e.clientY; state.lastInteract = performance.now();
    canvas.classList.add('is-dragging');
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastPX, dy = e.clientY - lastPY; lastPX = e.clientX; lastPY = e.clientY;
    state.lookYaw = clamp(state.lookYaw + dx * 0.0026, -2.0, 2.0);
    state.lookPitch = clamp(state.lookPitch + dy * 0.0020, -0.8, 0.8);
    state.lastInteract = performance.now();
  });
  const endDrag = (e) => { if (!dragging) return; dragging = false; canvas.classList.remove('is-dragging'); state.lastInteract = performance.now(); try { canvas.releasePointerCapture(e.pointerId); } catch (err) {} };
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('wheel', (e) => {
    if (!state.entered || trans) return;
    e.preventDefault();
    const k = Math.exp(-clamp(e.deltaY, -400, 400) * 0.0011);
    state.zoom = clamp(state.zoom * k, 0.78, 1.45); state.lastInteract = performance.now();
  }, { passive: false });
  canvas.addEventListener('dblclick', () => resetLook(true));

  document.addEventListener('fullscreenchange', () => { if (fullBtn) fullBtn.classList.toggle('is-on', !!document.fullscreenElement); });
}
function measurePins() { for (const p of pinRefs) { p.w = (p.card.offsetWidth || 210) + 60; p.h = p.card.offsetHeight || 60; } }

function updateChapterUI(ch, idx) {
  document.body.dataset.chapter = ch.id;
  railEl.querySelectorAll('.rail-item').forEach((el, i) => {
    const on = i === idx; el.classList.toggle('is-active', on); el.setAttribute('aria-current', on ? 'true' : 'false');
  });
  trackLabels.querySelectorAll('.track-label').forEach((el, i) => el.classList.toggle('is-active', i === idx));
  $('capNum').textContent = ch.num; $('capEn').textContent = ch.en; $('capTitle').textContent = ch.title;
  $('capDesc').textContent = ch.desc;
  $('capTags').innerHTML = ch.tags.map((t) => `<span>${t}</span>`).join('');
  $('capHud').textContent = ch.hud;
  captionEl.classList.remove('swap'); void captionEl.offsetWidth; captionEl.classList.add('swap');
  buildPins(ch);
  lastTrackChapter = -1;
}
function buildPins(ch) {
  pinsEl.innerHTML = ''; pinRefs = [];
  ch.labels.forEach((lab) => {
    const el = document.createElement('div'); el.className = 'pin'; el.dataset.side = lab.side;
    el.innerHTML = `<span class="pin-dot"></span><span class="pin-line"></span><div class="pin-card"><b>${lab.title}</b><span>${lab.sub}</span></div>`;
    pinsEl.appendChild(el);
    pinRefs.push({ el, card: el.querySelector('.pin-card'), side: lab.side, t0: lab.t0, t1: lab.t1, anchor: lab.anchor, w: 270, h: 60 });
  });
  measurePins();
}
const _pv = new THREE.Vector3();
function updatePins() {
  const W = window.innerWidth, H = window.innerHeight;
  const allowed = state.entered && state.labels && state.ui && !trans && !state.introVisible && W > 860 && pinRefs.length > 0;
  if (!allowed) { for (const p of pinRefs) p.el.classList.remove('is-on'); return; }
  for (const p of pinRefs) {
    const on = state.p >= p.t0 && state.p <= p.t1;
    if (!on) { p.el.classList.remove('is-on'); continue; }
    const wp = currentScene.getAnchor(p.anchor);
    _pv.copy(wp).project(camera);
    if (_pv.z > 1 || _pv.z < -1) { p.el.classList.remove('is-on'); continue; }
    let sx = (_pv.x * 0.5 + 0.5) * W, sy = (1 - (_pv.y * 0.5 + 0.5)) * H;
    if (sx < 4 || sx > W - 4 || sy < 4 || sy > H - 4) { p.el.classList.remove('is-on'); continue; }
    if (p.side === 'right') sx = clamp(sx, 24, W - 24 - p.w); else sx = clamp(sx, 24 + p.w, W - 24);
    sy = clamp(sy, 118, H - 190);
    p.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
    p.el.classList.add('is-on');
  }
}

function syncPlayUI() {
  const playingNow = state.playing && !state.frozen;
  playBtn.dataset.playing = playingNow ? 'true' : 'false';
  playBtn.setAttribute('aria-label', playingNow ? 'Pause' : 'Play');
  const label = playingNow ? 'In flight' : 'Paused';
  if (label !== lastStateLabel) { lastStateLabel = label; if (playStateLabel) playStateLabel.textContent = label; }
}
function syncVisionUI(silent = false) {
  const on = state.vision === 'compound';
  visionBtn.classList.toggle('is-on', on); visionBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  visionBtnLabel.textContent = on ? 'Compound' : 'Natural';
  visionStatus.classList.toggle('natural', !on);
  visionStatusText.textContent = on ? 'COMPOUND VISION · UV / BLUE / GREEN' : 'NATURAL LIGHT · HUMAN COLOUR';
  if (!silent) showToast(on ? 'Compound vision · UV / blue / green receptors' : 'Natural light · human colour');
}
function syncSoundUI() {
  soundBtn.classList.toggle('is-on', state.sound); soundBtn.setAttribute('aria-pressed', state.sound ? 'true' : 'false');
}
function syncLabelsUI(silent = false) {
  labelsBtn.classList.toggle('is-on', state.labels); labelsBtn.setAttribute('aria-pressed', state.labels ? 'true' : 'false');
  if (!silent) showToast(state.labels ? 'Annotations on' : 'Annotations off');
}

// ============================================================ chapter activation
function activateChapter(index, { p = 0, instant = true, resetLook = true, updateUI = true } = {}) {
  const idx = ((index % chapters.length) + chapters.length) % chapters.length;
  const ch = chapters[idx];
  const S = ch.scene === 'hive' ? hiveScene : meadowScene;
  const sameChapter = currentScene === S && currentChapter.id === ch.id && pinRefs.length > 0;
  state.chapter = idx; state.p = clamp(p, 0, 1); currentChapter = ch; currentScene = S;
  keys = ch.keys();
  if (resetLook) { state.lookYaw = 0; state.lookPitch = 0; state.zoom = 1; state.lastInteract = -1e9; }
  // camera clip planes per world scale
  if (ch.scene === 'hive') { camera.near = 0.0012; camera.far = 2.4; } else { camera.near = 0.016; camera.far = 800; }
  camera.updateProjectionMatrix();
  // palette & post
  const pal = palettes[ch.theme];
  renderer.toneMappingExposure = pal.exposure;
  bloomPass.strength = pal.bloom.strength; bloomPass.radius = pal.bloom.radius; bloomPass.threshold = pal.bloom.threshold;
  lensPass.uniforms.uNat.value.set(pal.grade.sat, pal.grade.contrast, pal.grade.vignette, pal.grade.ca);
  lensPass.uniforms.uBee.value.set(pal.grade.sat * 1.10, pal.grade.contrast * 1.055, Math.min(0.52, pal.grade.vignette + (ch.scene === 'hive' ? 0.11 : 0.12)), Math.max(0.0016, pal.grade.ca * 2.1));
  lensPass.uniforms.uGrain.value = pal.grade.grain;
  const targetV = state.vision === 'compound' ? 1 : 0;
  if (instant) state.visionMix = targetV;
  lensPass.uniforms.uVision.value = state.visionMix;
  dofPass.uniforms.uEnabled.value = 1;
  globalUniforms.uWind.value = pal.wind;
  if (ch.scene === 'meadow') globalUniforms.uSunDir.value.set(...SUN_DIR);
  if (audio) audio.setMode(ch.audio);
  renderPass.scene = S.scene; renderPass.camera = camera;
  if (updateUI && (!sameChapter || !state.entered)) updateChapterUI(ch, idx);
  lastTimeText = ''; lastStateLabel = '';
  updateCamera(0, true);
}

// ============================================================ tour transitions & veil
function startTransition(to, { play = true, dur = 1.05, onSwitch = null } = {}) {
  if (trans) return;
  const target = ((to % chapters.length) + chapters.length) % chapters.length;
  trans = { t: 0, dur, to: target, switched: false, onSwitch, veil: VEIL_COLORS[target] || '#0c0805' };
  if (play) { state.playing = true; state.frozen = false; }
  syncPlayUI();
}
function updateTransition(dt) {
  if (!trans) return;
  trans.t += dt;
  const half = trans.dur * 0.5;
  if (!trans.switched && trans.t >= half) {
    trans.switched = true;
    if (trans.onSwitch) trans.onSwitch();
    if (trans.to !== null) {
      activateChapter(trans.to, { p: 0, instant: true, resetLook: true });
      state.p = 0;
    }
  }
  if (trans.t >= trans.dur) { trans = null; }
}
function edgeFade() {
  if (!state.entered) return null;
  if (currentChapter.id === 'hive') { const o = smoothstep(0.935, 0.997, state.p); if (o > 0.002) return { color: '#ffe8c5', o }; }
  if (currentChapter.id === 'honey') { const o = smoothstep(0.94, 0.997, state.p); if (o > 0.002) return { color: '#f3c173', o }; }
  return null;
}
function updateVeil() {
  if (!veil) return;
  let o = 0, color = '#0c0805';
  const ef = edgeFade();
  if (ef) { o = ef.o; color = ef.color; }
  if (trans) {
    const half = trans.dur * 0.5;
    const op = trans.t < half ? smoothstep(0, half * 0.86, trans.t) : 1 - smoothstep(half, trans.dur, trans.t);
    if (op >= o) { o = op; color = trans.veil; }
  }
  veil.style.backgroundColor = color;
  veil.style.opacity = o.toFixed(3);
}

// ============================================================ controls
function hideIntroImmediate() {
  state.introVisible = false;
  if (intro) { intro.classList.add('out'); intro.hidden = true; }
  document.body.classList.add('entered');
}
function hideIntroAnimated() {
  state.introVisible = false;
  if (intro) { intro.classList.add('out'); setTimeout(() => { if (state.introVisible === false) intro.hidden = true; }, 1000); }
  document.body.classList.add('entered');
}
function enterExperience(fromButton = false) {
  if (state.entered) return;
  if (!window.__app.secondaryWarmed && typeof window.__warmHive === 'function') { try { window.__warmHive(); } catch (err) {} }
  hideIntroAnimated();
  state.entered = true; state.frozen = false; state.playing = true; state.worldTime = 0;
  state.lookYaw = 0; state.lookPitch = 0; state.zoom = 1;
  state.labels = LABELS_START; state.ui = WANT_UI;
  document.body.classList.toggle('ui-hidden', !WANT_UI);
  activateChapter(coverTarget.chapter, { p: coverTarget.p, instant: true });
  state.worldTime = Q_T; updateCamera(0, true);
  syncPlayUI(); syncLabelsUI(true); syncVisionUI(true);
  lastFrame = performance.now();
  setTimeout(() => { if (state.entered) showToast('Drag to look around · Scroll to zoom · Press M for ambient sound', 3000); }, 1100);
}
function goChapter(to) {
  if (!state.entered) { coverTarget = { chapter: to, p: 0 }; enterExperience(); return; }
  if (trans) return;
  state.frozen = false; state.playing = true;
  startTransition(to, { play: true });
}
function togglePlay() {
  if (!state.entered) { enterExperience(); return; }
  if (state.frozen) { state.frozen = false; state.playing = true; }
  else state.playing = !state.playing;
  syncPlayUI();
}
function resetLook(announce = false) {
  state.lookYaw = 0; state.lookPitch = 0; state.zoom = 1; state.lastInteract = -1e9;
  if (announce) showToast('View reset', 1200);
}
function setLabels(v, silent = false) {
  state.labels = !!v && state.ui;
  syncLabelsUI(silent);
  if (!state.labels) for (const p of pinRefs) p.el.classList.remove('is-on');
}
function setVision(mode, silent = false) {
  state.vision = mode === 'natural' ? 'natural' : 'compound';
  syncVisionUI(silent);
  if (state.frozen) { state.visionMix = state.vision === 'compound' ? 1 : 0; lensPass.uniforms.uVision.value = state.visionMix; }
}
async function toggleSound(force) {
  const want = force !== undefined ? !!force : !state.sound;
  state.sound = want;
  if (want) { await audio.setEnabled(true); audio.setMode(currentChapter.audio); } else { await audio.setEnabled(false); }
  syncSoundUI();
  showToast(want ? 'Ambient sound on · wind, birds and hive hum' : 'Ambient sound off');
}
function toggleFullscreen() {
  if (!document.fullscreenElement) { document.documentElement.requestFullscreen?.().catch(() => {}); } else { document.exitFullscreen?.().catch(() => {}); }
}
function toggleUI() {
  state.ui = !state.ui;
  document.body.classList.toggle('ui-hidden', !state.ui);
  if (!state.ui) showToast('Interface hidden · press H to restore', 1800);
  else showToast('Interface restored', 1400);
}
function toggleVisionKey() { setVision(state.vision === 'compound' ? 'natural' : 'compound'); }

function onKeyDown(e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const code = e.code;
  const introOn = !state.entered;
  if (introOn) {
    if (code === 'Space' || code === 'Enter' || code === 'NumpadEnter') {
      if (document.activeElement && document.activeElement.id === 'enterBtn' && code === 'Enter') return;
      e.preventDefault(); enterExperience(true);
    }
    return;
  }
  switch (code) {
    case 'Space': e.preventDefault(); togglePlay(); break;
    case 'ArrowRight': e.preventDefault(); goChapter((state.chapter + 1) % chapters.length); break;
    case 'ArrowLeft': e.preventDefault(); goChapter((state.chapter + chapters.length - 1) % chapters.length); break;
    case 'KeyL': setLabels(!state.labels); break;
    case 'KeyV': toggleVisionKey(); break;
    case 'KeyM': toggleSound(); break;
    case 'KeyF': toggleFullscreen(); break;
    case 'KeyH': toggleUI(); break;
    case 'KeyR': resetLook(true); break;
    default: break;
  }
}

// ----- timeline scrubbing
function onTrackDown(e) {
  if (!state.entered || trans) return;
  e.preventDefault(); e.stopPropagation();
  state.scrubbing = true; scrubbingWasPlaying = state.playing; state.playing = false;
  trackEl.classList.add('is-scrubbing'); syncPlayUI();
  try { trackEl.setPointerCapture(e.pointerId); } catch (err) {}
  scrubToEvent(e);
}
function onTrackMove(e) { if (!state.scrubbing) return; scrubToEvent(e); }
function onTrackUp(e) {
  if (!state.scrubbing) return;
  state.scrubbing = false; trackEl.classList.remove('is-scrubbing');
  state.playing = scrubbingWasPlaying && !state.frozen; syncPlayUI();
  state.lastInteract = performance.now();
  try { trackEl.releasePointerCapture(e.pointerId); } catch (err) {}
}
function scrubToEvent(e) {
  const r = trackEl.getBoundingClientRect();
  const ratio = clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
  scrubToTime(ratio * TOTAL_DURATION);
}
function scrubToTime(time, instant = true) {
  const cf = chapterForTime(clamp(time, 0, TOTAL_DURATION - 0.0001));
  if (cf.index !== state.chapter) activateChapter(cf.index, { p: cf.p, instant, resetLook: false });
  else { state.p = cf.p; updateCamera(0, true); }
  updateVeil();
}

// ============================================================ per-frame UI
function updateTrackUI() {
  const abs = PREFIX[state.chapter] + state.p * currentChapter.duration;
  const pct = clamp(abs / TOTAL_DURATION, 0, 1) * 100;
  trackFill.style.width = pct.toFixed(3) + '%';
  trackKnob.style.left = pct.toFixed(3) + '%';
  const sec = Math.floor(abs + 0.0001);
  const txt = formatTime(sec); if (txt !== lastTimeText) { lastTimeText = txt; timeNowEl.textContent = txt; trackEl.setAttribute('aria-valuenow', String(sec)); trackEl.setAttribute('aria-valuetext', `${currentChapter.title} ${txt}`); }
  trackKnob.style.opacity = state.p >= 0.999 ? '0.4' : '1';
  if (lastTrackChapter !== state.chapter) lastTrackChapter = state.chapter;
  railEl.querySelectorAll('.rail-item').forEach((el, i) => {
    const fill = el.querySelector('.rail-line i'); if (!fill) return;
    const p = i < state.chapter ? 1 : i === state.chapter ? state.p : 0;
    fill.style.transform = `scaleX(${p.toFixed(3)})`;
    el.classList.toggle('is-done', i < state.chapter);
  });
}

// ============================================================ main loop
const _sz = new THREE.Vector2();
function frame(now) {
  requestAnimationFrame(frame);
  const tnow = now === undefined ? performance.now() : now;
  let dt = (tnow - lastFrame) / 1000; lastFrame = tnow;
  if (!(dt > 0)) dt = 0.016; if (dt > 0.05) dt = 0.05;
  if (!state.loaded) return;

  // adaptive resolution safety net (once)
  if (!adaptiveDone && !ADAPTIVE_OFF && state.entered && !FREEZE && !state.frozen) {
    adaptiveFrames++; adaptiveTime += dt; if (dt > 0.034) adaptiveSlowFrames++;
    if (adaptiveFrames >= 150) {
      adaptiveDone = true;
      if (adaptiveTime / adaptiveFrames > 0.029 && maxDpr > 0.9) { maxDpr = Math.min(maxDpr, 0.9); resize(); }
    }
  }

  // time advances for ambient life
  if (!state.entered) {
    if (!state.frozen) state.worldTime += dt * 0.45; // cover: flower breathes slowly
  } else if (!state.frozen) {
    state.worldTime += dt;
  }
  // tour progression
  if (state.entered && state.playing && !state.frozen && !state.scrubbing && !trans) {
    state.p += dt / currentChapter.duration;
    if (state.p >= 1) {
      state.p = 1;
      startTransition((state.chapter + 1) % chapters.length, { play: true });
    }
  }
  if (trans) updateTransition(dt);

  // look recentering after idle
  if (state.entered && !dragging && !state.frozen && !trans) {
    const idle = (performance.now() - state.lastInteract) / 1000;
    if (idle > 2.2 && (Math.abs(state.lookYaw) > 1e-4 || Math.abs(state.lookPitch) > 1e-4)) {
      const k = 1 - Math.exp(-dt * 1.8);
      state.lookYaw = lerp(state.lookYaw, 0, k); state.lookPitch = lerp(state.lookPitch, 0, k);
      if (Math.abs(state.lookYaw) < 2e-4) state.lookYaw = 0; if (Math.abs(state.lookPitch) < 2e-4) state.lookPitch = 0;
    }
  }
  // vision cross-fade (the cover backdrop stays in natural light so the sunflower reads clearly)
  const tv = (!state.entered || state.introVisible) ? 0 : (state.vision === 'compound' ? 1 : 0);
  if (state.frozen) state.visionMix = tv; else state.visionMix = lerp(state.visionMix, tv, 1 - Math.exp(-dt * 4.2));
  lensPass.uniforms.uVision.value = state.visionMix;
  lensPass.uniforms.uTime.value = state.frozen ? (state.worldTime % 1000) : state.worldTime;

  if (currentScene) {
    currentScene.update(state.worldTime, camera, dt);
    renderPass.scene = currentScene.scene; renderPass.camera = camera;
    updateCamera(dt, false);
  }
  updateVeil();
  if (renderer && composer) composer.render(dt);
  updatePins();
  updateTrackUI();
  syncPlayUI();
  if (!readyFlag) {
    readyFlag = true; timings.firstFrame = +(performance.now() - loadT0).toFixed(0);
    window.__app.timings = timings; window.__app.ready = true;
  }
}

// ============================================================ boot
async function boot() {
  loadT0 = performance.now();
  document.body.classList.toggle('still', STILL);
  document.body.classList.toggle('ui-hidden', !WANT_UI);
  setupRenderer();
  resize();
  setLoader(6, 'Spreading the evening sky…');
  await nextPaint();
  let t = performance.now();
  tex = createTextures(); timings.textures = +(performance.now() - t).toFixed(0);
  setLoader(24, 'Sowing seventy thousand blades of grass and a field of lavender…');
  await nextPaint();
  t = performance.now();
  meadowScene = createMeadowScene(renderer, tex); timings.meadow = +(performance.now() - t).toFixed(0);
  setLoader(64, 'Raising an amber honeycomb…');
  await nextPaint();
  t = performance.now();
  hiveScene = createHiveScene(renderer, tex); timings.hive = +(performance.now() - t).toFixed(0);
  window.__app.meadowScene = meadowScene; window.__app.hiveScene = hiveScene;
  setLoader(86, 'Calibrating ommatidia and the 137.5° spiral…');
  await nextPaint();
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]);
  initUI();
  audio = createAudio();
  resize();
  setLoader(94, 'Lighting the first sunbeam…');
  await nextPaint();
  // --- warm-up strategy: direct deep links compile both worlds before ready; the normal cover only blocks on
  // its own meadow view, then quietly compiles the hive in the background while the title is on screen.
  const direct = FREEZE || SKIP_INTRO;
  const runWarmUp = (which) => {
    try {
      const palM = palettes.meadow, palH = palettes.hive;
      if (which === 'cover' || which === 'meadow') {
        const savedV = state.vision; state.vision = 'natural'; state.visionMix = 0;
        activateChapter(2, { p: 0.275, instant: true, updateUI: false });
        state.vision = savedV;
        globalUniforms.uTime.value = 6.6; globalUniforms.uWind.value = palM.wind; globalUniforms.uSunDir.value.set(...SUN_DIR);
        lensPass.uniforms.uVision.value = 0;
        meadowScene.update(6.6, camera, 0.016); composer.render(0.016);
      }
      if (which === 'hive') {
        camera.near = 0.0012; camera.far = 2.4; camera.fov = 44; camera.updateProjectionMatrix();
        camera.position.set(-0.03, -0.02, 0.06); camera.lookAt(0, -0.01, 0); camera.updateMatrixWorld(true);
        renderPass.scene = hiveScene.scene; renderPass.camera = camera;
        dofPass.uniforms.uEnabled.value = 1; dofPass.uniforms.uFocus.value = 0.06; dofPass.uniforms.uAperture.value = 0.03; dofPass.uniforms.uMaxBlur.value = 30; dofPass.uniforms.uNear.value = 0.0012; dofPass.uniforms.uFar.value = 2.4;
        lensPass.uniforms.uVision.value = 0; lensPass.uniforms.uNat.value.set(palH.grade.sat, palH.grade.contrast, palH.grade.vignette, palH.grade.ca); lensPass.uniforms.uBee.value.set(palH.grade.sat * 1.06, palH.grade.contrast * 1.03, Math.min(0.5, palH.grade.vignette + 0.10), 0.0016); lensPass.uniforms.uGrain.value = palH.grade.grain;
        bloomPass.strength = palH.bloom.strength; bloomPass.radius = palH.bloom.radius; bloomPass.threshold = palH.bloom.threshold;
        renderer.toneMappingExposure = palH.exposure; globalUniforms.uWind.value = palH.wind;
        hiveScene.update(0, camera, 0.016); composer.render(0.016);
      }
    } catch (err) { console.warn('[warmup]', err); }
  };
  t = performance.now();
  if (direct) { runWarmUp('meadow'); runWarmUp('hive'); }
  else runWarmUp('cover');
  timings.warmup = +(performance.now() - t).toFixed(0);
  setLoader(100, 'Ready');
  await nextPaint();

  state.loaded = true;
  state.labels = LABELS_START; state.ui = WANT_UI; state.vision = VISION_START;
  syncVisionUI(true); syncLabelsUI(true); syncSoundUI();

  if (direct) {
    hideIntroImmediate();
    if (loader) { loader.classList.add('is-done'); loader.hidden = true; }
    document.body.classList.add('entered'); if (!WANT_UI) document.body.classList.add('ui-hidden');
    state.entered = true;
    state.frozen = FREEZE; state.playing = !FREEZE; state.worldTime = Q_T;
    state.visionMix = state.vision === 'compound' ? 1 : 0;
    activateChapter(Q_CHAPTER, { p: Q_P, instant: true });
    state.worldTime = Q_T; updateCamera(0, true);
    if (!state.frozen) state.playing = true;
    setVision(state.vision, true); setLabels(state.labels, true);
    updateChapterUI(currentChapter, state.chapter);
  } else {
    // cover backdrop: the hero sunflower in natural light, while the HUD's own mode starts in compound vision
    state.entered = false; state.introVisible = true; state.frozen = false; state.playing = false; state.worldTime = 6.6;
    state.visionMix = 0;
    activateChapter(2, { p: 0.275, instant: true });
    state.entered = false; state.visionMix = 0; lensPass.uniforms.uVision.value = 0;
    if (loader) { loader.classList.add('is-done'); setTimeout(() => { loader.hidden = true; }, 1000); }
  }
  const warmSecondary = () => {
    if (window.__app.secondaryWarmed) return;
    const tw = performance.now();
    runWarmUp('hive');
    timings.warmupSecondary = +(performance.now() - tw).toFixed(0);
    window.__app.timings = timings; window.__app.secondaryWarmed = true;
  };
  window.__warmHive = warmSecondary;
  if (direct) { window.__app.secondaryWarmed = true; }
  else {
    window.__app.secondaryWarmed = false;
    setTimeout(() => { if (!state.entered && !window.__app.secondaryWarmed) warmSecondary(); }, 380);
  }
  timings.boot = +(performance.now() - loadT0).toFixed(0);
  window.__app.timings = timings;
  lastFrame = performance.now();
  requestAnimationFrame(frame);
}
function setLoader(pct, text) {
  const bar = $('loaderBar'), st = $('loaderStage'), pc = $('loaderPct');
  if (bar) bar.style.width = pct + '%'; if (st) st.textContent = text; if (pc) pc.textContent = pct + '%';
}

// ============================================================ public API
function currentState() {
  const playingNow = state.playing && !state.frozen;
  const abs = PREFIX[state.chapter] + state.p * currentChapter.duration;
  return {
    chapter: state.chapter, index: state.chapter, id: currentChapter.id, title: currentChapter.title, theme: currentChapter.theme,
    p: +state.p.toFixed(5), playing: playingNow, frozen: state.frozen, entered: state.entered, labels: state.labels, sound: state.sound,
    vision: state.vision, visionMix: +state.visionMix.toFixed(3), worldTime: +state.worldTime.toFixed(3), time: +abs.toFixed(3),
    fov: +camera.fov.toFixed(2), cameraPos: camera.position.toArray().map((v) => +v.toFixed(4)), focus: +dofPass.uniforms.uFocus.value.toFixed(4),
    aperture: +dofPass.uniforms.uAperture.value.toFixed(4), lookYaw: +state.lookYaw.toFixed(4), lookPitch: +state.lookPitch.toFixed(4), zoom: +state.zoom.toFixed(3),
    ui: state.ui, transition: !!trans, dpr: renderer.getPixelRatio(), introHidden: !state.introVisible,
  };
}
function apiSeek(ch, p = 0, t = 0) {
  const idx = chapterIndex(ch);
  hideIntroImmediate();
  state.entered = true; state.frozen = true; state.playing = false; trans = null;
  if (veil) veil.style.opacity = '0';
  state.worldTime = t; state.visionMix = state.vision === 'compound' ? 1 : 0;
  activateChapter(idx, { p: clamp(p, 0, 1), instant: true, resetLook: true });
  state.worldTime = t; updateCamera(0, true);
  updateVeil();
  return currentState();
}
function apiSeekFrame(frameNo, fps = 24) {
  const t = clamp(frameNo / fps, 0, TOTAL_DURATION - 0.0001);
  const cf = chapterForTime(t);
  return apiSeek(cf.index, cf.p, t);
}
window.__app = {
  ready: false, error: null, timings,
  state: currentState,
  seek: (ch, p, t) => apiSeek(ch, p, t ?? 0),
  seekFrame: (frameNo, fps = 24) => apiSeekFrame(frameNo, fps),
  setProgress: (p) => { state.p = clamp(p, 0, 1); updateCamera(0, true); updateVeil(); return currentState(); },
  setTime: (t) => { state.worldTime = t; updateCamera(0, true); return currentState(); },
  go: (ch) => { if (!state.entered) { const idx = chapterIndex(ch); hideIntroImmediate(); state.entered = true; state.worldTime = 0; state.frozen = false; state.playing = true; activateChapter(idx, { p: 0, instant: true }); syncPlayUI(); return currentState(); } state.frozen = false; state.playing = true; startTransition(chapterIndex(ch), { play: true }); return currentState(); },
  freeze: (v = true) => { state.frozen = !!v; state.visionMix = tvMix(); syncPlayUI(); return currentState(); },
  play: (v = true) => { if (v && !state.entered) { enterExperience(); return currentState(); } state.frozen = false; state.playing = !!v; if (!v && state.scrubbing) state.scrubbing = false; syncPlayUI(); return currentState(); },
  setLabels: (v) => { setLabels(v, true); return currentState(); },
  setUI: (v) => { state.ui = !!v; document.body.classList.toggle('ui-hidden', !state.ui); return currentState(); },
  setVision: (mode) => { setVision(mode, true); return currentState(); },
  setSound: async (v) => { await toggleSound(v); return currentState(); },
  enter: () => { enterExperience(false); return currentState(); },
  theme: () => palettes[currentChapter.theme].name,
  probe: (name) => {
    if (!currentScene || !currentScene.getAnchor) return null;
    const pos = currentScene.getAnchor(name); const v = pos.clone().project(camera);
    return { anchor: name, pos: pos.toArray().map((n) => +n.toFixed(5)), screen: [Math.round((v.x * 0.5 + 0.5) * window.innerWidth), Math.round((1 - (v.y * 0.5 + 0.5)) * window.innerHeight)], ndcZ: +v.z.toFixed(4), camera: camera.position.toArray().map((n) => +n.toFixed(4)), chapter: currentChapter.id };
  },
  debug: () => {
    const info = renderer ? renderer.info : null;
    renderer.getDrawingBufferSize(_sz);
    return { calls: info?.render.calls, triangles: info?.render.triangles, points: info?.render.points, geometries: info?.memory.geometries, textures: info?.memory.textures, programs: info?.programs?.length, buffer: [_sz.x, _sz.y], dpr: renderer.getPixelRatio(), scene: currentChapter.scene, stats: currentScene?.stats, hero: currentScene?.hero?.stats || null, dof: { focus: +dofPass.uniforms.uFocus.value.toFixed(4), aperture: +dofPass.uniforms.uAperture.value.toFixed(4), enabled: dofPass.uniforms.uEnabled.value }, vision: +lensPass.uniforms.uVision.value.toFixed(3), trans: !!trans };
  },
  camera, renderer,
};
function tvMix() { return state.vision === 'compound' ? 1 : 0; }

window.addEventListener('error', (e) => console.error('[app-error]', e.message || e.error));
window.addEventListener('unhandledrejection', (e) => console.error('[app-rejection]', e.reason));
document.addEventListener('visibilitychange', () => { if (!document.hidden) lastFrame = performance.now(); });

boot().catch((err) => { console.error(err); fatal(err?.message || String(err)); });
