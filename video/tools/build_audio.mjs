// Procedural 24 s soundtrack for the square film. Node.js synthesis, no samples.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const AUDIO_DIR = path.join(ROOT, 'video', 'audio');
fs.mkdirSync(AUDIO_DIR, { recursive: true });
const SR = 48000, DUR = 24.0, N = Math.round(SR * DUR);
const L = new Float64Array(N), R = new Float64Array(N);
const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const panGain = (p) => [Math.cos((p + 1) * Math.PI / 4), Math.sin((p + 1) * Math.PI / 4)];
const NOTE = { C2: 65.41, D2: 73.42, E2: 82.41, F2: 87.31, G1: 49.0, G2: 98.0, A1: 55.0, A2: 110.0, B1: 61.74, B2: 123.47, C3: 130.81, D3: 146.83, E3: 164.81, Fs3: 185.0, G3: 196.0, A3: 220.0, B3: 246.94, Cs4: 277.18, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, A4: 440.0, B4: 493.88, Cs5: 554.37, D5: 587.33, E5: 659.25, Fs5: 739.99, G5: 783.99, A5: 880.0, B5: 987.77, C6: 1046.5, Cs6: 1108.73, D6: 1174.66, E6: 1318.51, Fs6: 1479.98, G6: 1567.98, A6: 1760.0, B6: 1975.53, D7: 2349.32 };

// ---------- pad: detuned harmonic string/choir tone with slow tremolo ----------
function pad(freq, t0, t1, amp, p = 0, { attack = 0.7, release = 1.1, harm = 1.65, detune = 0.0038, trem = 0.07, harmonics = 5 } = {}) {
  const s0 = Math.max(0, Math.floor(t0 * SR)), s1 = Math.min(N, Math.ceil((t1 + release) * SR));
  const [gl, gr] = panGain(p), ph = freq * 0.011;
  const w = TAU * freq;
  for (let i = s0; i < s1; i++) {
    const t = i / SR;
    const env = smooth(t0, t0 + attack, t) * (1 - smooth(t1, t1 + release, t)) * (1 + trem * Math.sin(TAU * 0.115 * t + ph));
    let v = 0;
    for (let h = 1; h <= harmonics; h++) {
      const a = 1 / Math.pow(h, harm);
      const dt = 1 + detune * (h & 1 ? 1 : -1);
      v += a * (Math.sin(w * h * dt * t + ph * h) + 0.72 * Math.sin(w * h * (2 - dt) * t + ph * h + 1.37));
    }
    const o = amp * env * v * 0.5;
    L[i] += o * gl; R[i] += o * gr;
  }
}
// ---------- pluck / harp / music-box ----------
function pluck(freq, t0, dur, amp, p = 0, { bright = 0.5, decay = 4.4, inharm = 0.0 } = {}) {
  const s0 = Math.floor(t0 * SR), len = Math.floor(dur * SR); const [gl, gr] = panGain(p);
  for (let j = 0; j < len && s0 + j < N; j++) {
    const t = j / SR; const env = (1 - Math.exp(-t * 140)) * Math.exp(-t * decay); const w = TAU * freq * t;
    const v = Math.sin(w) + bright * Math.exp(-t * decay * 1.15) * 0.55 * Math.sin(2 * w + 0.3) + bright * 0.28 * Math.exp(-t * decay * 2.0) * Math.sin((3 + inharm) * w + 0.9) + bright * 0.12 * Math.exp(-t * decay * 2.8) * Math.sin(4.02 * w);
    const o = amp * env * v; L[s0 + j] += o * gl; R[s0 + j] += o * gr;
  }
}
function bell(freq, t0, amp, p = 0, dur = 2.6) {
  const parts = [[1, 1, 1.8], [2.0, 0.42, 2.6], [2.76, 0.24, 3.8], [4.07, 0.15, 5.2], [5.43, 0.08, 6.8]];
  const s0 = Math.floor(t0 * SR), len = Math.floor(dur * SR); const [gl, gr] = panGain(p);
  for (let j = 0; j < len && s0 + j < N; j++) {
    const t = j / SR; let v = 0;
    for (const [r, a, d] of parts) v += a * Math.exp(-t * d) * Math.sin(TAU * freq * r * t + r);
    const o = amp * (1 - Math.exp(-t * 420)) * v; L[s0 + j] += o * gl; R[s0 + j] += o * gr;
  }
}
function bass(freq, t0, dur, amp, p = 0, decay = 2.4) {
  const s0 = Math.floor(t0 * SR), len = Math.floor(dur * SR); const [gl, gr] = panGain(p);
  for (let j = 0; j < len && s0 + j < N; j++) {
    const t = j / SR; const env = (1 - Math.exp(-t * 160)) * Math.exp(-t * decay); const w = TAU * freq * t;
    const v = Math.sin(w) + 0.24 * Math.sin(2 * w + 0.4) * Math.exp(-t * decay * 0.8) + 0.08 * Math.sin(3 * w);
    const o = amp * env * v; L[s0 + j] += o * gl; R[s0 + j] += o * gr;
  }
}
// deterministic white noise
let seed = 0x9e3779b9;
function rnd() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296 * 2 - 1; }
function noiseSweep(t0, t1, amp, { p = 0, cut0 = 0.04, cut1 = 0.3, attack = 0.5, release = 0.4, peakPos = 0.7 } = {}) {
  const s0 = Math.max(0, Math.floor((t0 - 0.2) * SR)), s1 = Math.min(N, Math.floor((t1 + 0.4) * SR));
  const [gl, gr] = panGain(p); let lpL = 0, lpR = 0;
  for (let i = s0; i < s1; i++) {
    const t = i / SR; const f = clamp((t - t0) / (t1 - t0));
    const env = f < peakPos ? smooth(0, peakPos, f) : 1 - smooth(peakPos, 1, f);
    const cutL = cut0 + (cut1 - cut0) * f, cutR = cut0 + (cut1 - cut0) * clamp(f + 0.08);
    lpL += (rnd() - lpL) * cutL; lpR += (rnd() - lpR) * cutR;
    const o = amp * env;
    L[i] += (lpL * 1.6 + lpR * 0.3) * o * gl * 3.2; R[i] += (lpR * 1.6 + lpL * 0.3) * o * gr * 3.2;
  }
}
function windBed(t0, t1, amp, { cut = 0.028, p = 0 } = {}) {
  const s0 = Math.max(0, Math.floor(t0 * SR)), s1 = Math.min(N, Math.floor(t1 * SR)); let l = 0, r = 0;
  for (let i = s0; i < s1; i++) {
    const t = i / SR; const env = smooth(t0, t0 + 0.7, t) * (1 - smooth(t1 - 0.7, t1, t)) * (0.74 + 0.26 * Math.sin(TAU * 0.09 * t + 1.0) + 0.12 * Math.sin(TAU * 0.21 * t));
    const c = cut * (0.8 + 0.3 * Math.sin(TAU * 0.055 * t));
    l += (rnd() - l) * c; r += (rnd() - r) * c; const o = amp * env;
    L[i] += l * o * 6.0; R[i] += r * o * 6.0;
  }
}
function hum(t0, t1, amp, { p = 0, f = 146.8 } = {}) {
  const s0 = Math.floor(t0 * SR), s1 = Math.min(N, Math.floor(t1 * SR)); const [gl, gr] = panGain(p);
  for (let i = s0; i < s1; i++) {
    const t = i / SR; const env = smooth(t0, t0 + 0.5, t) * (1 - smooth(t1 - 0.5, t1, t)); const am = 0.58 + 0.26 * Math.sin(TAU * 4.6 * t) + 0.16 * Math.sin(TAU * 1.3 * t + 1.3);
    const v = 0.55 * Math.sin(TAU * f * t) + 0.28 * Math.sin(TAU * f * 1.5 * t + 0.4) + 0.14 * Math.sin(TAU * f * 2.0 * t + 1.2) + 0.08 * Math.sin(TAU * f * 2.5 * t);
    const o = amp * env * am * v; L[i] += o * gl; R[i] += o * gr;
  }
}
function chirp(t0, f0, f1, dur, amp, p = 0) {
  const s0 = Math.floor(t0 * SR), len = Math.floor(dur * SR); const [gl, gr] = panGain(p);
  for (let j = 0; j < len && s0 + j < N; j++) {
    const t = j / SR; const f = f0 + (f1 - f0) * (t / dur); const env = Math.sin(Math.PI * clamp(t / dur)) ** 1.4 * Math.exp(-t * 6);
    const o = amp * env * Math.sin(TAU * f * t + 2.2 * Math.sin(TAU * 34 * t)); L[s0 + j] += o * gl; R[s0 + j] += o * gr;
  }
}
function pulse(t0, amp, f = 54, p = 0, decay = 7) {
  const s0 = Math.floor(t0 * SR), len = Math.floor(0.55 * SR); const [gl, gr] = panGain(p);
  for (let j = 0; j < len && s0 + j < N; j++) { const t = j / SR; const v = Math.sin(TAU * f * t) * Math.exp(-t * decay) * (1 - Math.exp(-t * 300)); const o = amp * v; L[s0 + j] += o * gl; R[s0 + j] += o * gr; }
}

// ============================================================ SCORE
// S1 First Light (0.0 - 3.0): amber pad + music-box bells
pad(NOTE.D2, 0.10, 2.95, 0.10, -0.18, { attack: 1.1, release: 1.0, harm: 1.55 });
pad(NOTE.A2, 0.10, 2.95, 0.075, 0.22, { attack: 1.2, release: 1.0 });
pad(NOTE.D3, 0.15, 2.95, 0.06, 0.05, { attack: 1.0, release: 1.0 });
pad(NOTE.Fs3, 0.25, 2.95, 0.05, -0.3, { attack: 1.2, release: 1.0 });
pad(NOTE.A3, 0.45, 2.90, 0.04, 0.35, { attack: 1.0, release: 1.0 });
pad(NOTE.D4, 0.7, 2.85, 0.035, -0.1, { attack: .8, release: 1.0, harm: 1.9 });
bell(NOTE.A4, 0.55, 0.048, -0.35, 2.4); bell(NOTE.D5, 1.05, 0.055, 0.28, 2.4); bell(NOTE.Fs5, 1.55, 0.040, -0.15, 2.2); bell(NOTE.A5, 2.05, 0.036, 0.3, 2.0);
hum(0.15, 3.05, 0.030, { f: 110 });
pluck(NOTE.D4, 1.3, 1.5, 0.065, -0.2, { bright: .45, decay: 3.6 }); pluck(NOTE.A4, 1.75, 1.4, 0.05, 0.25, { bright: .45, decay: 3.8 });
quiet: {
// S2 The Way Out (3.0 - 5.25): rising warmth + flash into light
pad(NOTE.D2, 3.0, 5.15, 0.085, 0.05, { attack: .4, release: 1.3, harm: 1.6 });
pad(NOTE.A2, 3.0, 5.15, 0.075, -0.22, { attack: .5, release: 1.2 });
pad(NOTE.D3, 3.0, 5.15, 0.06, 0.25, { attack: .45, release: 1.2 });
pad(NOTE.Fs3, 3.2, 5.15, 0.055, -0.1, { attack: .6, release: 1.2 });
pad(NOTE.A3, 3.4, 5.15, 0.05, 0.3, { attack: .6, release: 1.2 });
pad(NOTE.D4, 3.6, 5.15, 0.045, -0.25, { attack: .5, release: 1.2, harm: 1.9 });
pad(NOTE.Fs4, 4.0, 5.2, 0.04, 0.1, { attack: .4, release: 1.0, harm: 2.0 });
pad(NOTE.A4, 4.25, 5.2, 0.038, -0.3, { attack: .35, release: 1.0, harm: 2.1, trem: 0.2 });
hum(3.05, 5.15, 0.036, { f: 146.8 });
bell(NOTE.A5, 4.25, 0.036, 0.3, 1.8); bell(NOTE.D6, 5.08, 0.07, 0.0, 2.4); bell(NOTE.A5, 5.13, 0.05, -0.25, 2.0);
noiseSweep(4.35, 5.42, 0.075, { cut0: 0.025, cut1: 0.38, peakPos: 0.86 });
bass(NOTE.D2, 3.05, 1.4, 0.055, 0, 2.2); bass(NOTE.A2, 4.0, 1.2, 0.05, 0.1, 2.4);
for (const [t, n, p, a] of [[3.35, NOTE.A4, -0.3, .055], [3.72, NOTE.D5, 0.2, .055], [4.05, NOTE.Fs5, -0.15, .06], [4.4, NOTE.A5, 0.25, .06], [4.72, NOTE.D6, 0.0, .065], [4.98, NOTE.A5, -0.25, .05]]) pluck(n, t, 1.1, a, p, { bright: .52, decay: 4.2 });

// S3 Lift-off (5.25 - 7.75): open golden meadow
windBed(5.2, 10.55, 0.032, { cut: 0.03 });
pad(NOTE.D2, 5.22, 7.6, 0.10, -0.1, { attack: .45, release: .9, harm: 1.6 });
pad(NOTE.A2, 5.22, 7.6, 0.08, 0.25, { attack: .5, release: .9 });
pad(NOTE.D3, 5.22, 7.6, 0.06, -0.3, { attack: .5, release: .9 });
pad(NOTE.Fs3, 5.3, 7.6, 0.05, 0.15, { attack: .55, release: .9 });
pad(NOTE.A3, 5.4, 7.6, 0.045, 0.35, { attack: .55, release: .9 });
pad(NOTE.B3, 5.5, 7.6, 0.038, -0.2, { attack: .6, release: .9, harm: 1.9 });
pad(NOTE.Fs4, 5.65, 7.55, 0.032, 0.05, { attack: .6, release: .9, harm: 2.0 });
bass(NOTE.D2, 5.28, 1.0, 0.065, 0, 2.1); bass(NOTE.A2, 6.15, 1.0, 0.055, 0.1, 2.3);
const harp3 = [[5.55, NOTE.D5, -0.25], [5.82, NOTE.A4, 0.15], [6.09, NOTE.Fs5, -0.1], [6.36, NOTE.B5, 0.25], [6.63, NOTE.A5, -0.2], [6.90, NOTE.Fs5, 0.1], [7.15, NOTE.D6, -0.05], [7.4, NOTE.A5, 0.25]];
for (const [t, n, p] of harp3) pluck(n, t, 1.5, 0.075, p, { bright: .55, decay: 3.6 });
chirp(6.25, 3100, 3650, 0.11, 0.018, 0.45); chirp(6.42, 3400, 2900, 0.09, 0.014, 0.45); chirp(7.05, 2800, 3300, 0.1, 0.015, -0.4);

// S4 A Different Sky (7.75 - 10.5): compound vision, glassy E-minor colour
pad(NOTE.B2, 7.72, 10.35, 0.095, 0.1, { attack: .55, release: 1.0, harm: 1.6 });
pad(NOTE.E3, 7.72, 10.35, 0.075, -0.25, { attack: .6, release: 1.0 });
pad(NOTE.B3, 7.75, 10.35, 0.055, 0.25, { attack: .6, release: 1.0 });
pad(NOTE.G3, 7.85, 10.3, 0.05, -0.1, { attack: .6, release: 1.0 });
pad(NOTE.Fs4, 8.0, 10.3, 0.04, 0.32, { attack: .6, release: 1.0, harm: 2.0, trem: 0.18 });
pad(NOTE.B4, 8.25, 10.3, 0.034, -0.3, { attack: .55, release: 1.0, harm: 2.1, trem: 0.24 });
pad(NOTE.E4, 8.4, 10.25, 0.034, 0.05, { attack: .6, release: 1.0, harm: 2.0 });
bass(NOTE.B1, 7.82, 1.0, 0.07, 0, 2.0); bass(NOTE.E2, 8.7, 1.0, 0.06, 0.05, 2.2); bass(NOTE.B1, 9.55, 1.0, 0.055, 0, 2.3);
const glass = [[7.98, NOTE.B5, 0.25], [8.17, NOTE.E5, -0.2], [8.36, NOTE.G5, 0.3], [8.55, NOTE.Fs5, -0.3], [8.75, NOTE.B5, 0.15], [8.95, NOTE.E6, -0.1], [9.16, NOTE.D5, 0.3], [9.38, NOTE.Fs5, -0.25], [9.58, NOTE.B5, 0.15], [9.8, NOTE.E6, 0.0], [10.04, NOTE.G5, -0.2]];
for (const [t, n, p] of glass) pluck(n, t, 1.35, 0.066, p, { bright: .82, decay: 3.9 });
bell(NOTE.Fs6, 8.25, 0.026, -0.3, 2.0); bell(NOTE.B6, 9.0, 0.02, 0.25, 1.8); bell(NOTE.E6, 9.72, 0.028, -0.1, 2.3);
noiseSweep(7.74, 8.2, 0.028, { cut0: 0.15, cut1: 0.35, peakPos: 0.25 });

// S5 The Landing (10.5 - 13.25): warmth returns, slow pulse as she settles
pad(NOTE.D2, 10.46, 13.1, 0.10, 0.0, { attack: .55, release: 1.0, harm: 1.6 });
pad(NOTE.A2, 10.46, 13.1, 0.08, 0.22, { attack: .55, release: 1.0 });
pad(NOTE.E3, 10.5, 13.1, 0.06, -0.25, { attack: .6, release: 1.0 });
pad(NOTE.Fs3, 10.55, 13.1, 0.052, 0.1, { attack: .6, release: 1.0 });
pad(NOTE.A3, 10.65, 13.1, 0.045, 0.3, { attack: .6, release: 1.0 });
pad(NOTE.D4, 10.8, 13.05, 0.04, -0.3, { attack: .6, release: 1.0, harm: 2.0 });
pad(NOTE.E4, 11.1, 13.0, 0.032, 0.12, { attack: .7, release: 1.0, harm: 2.0 });
for (const t of [10.72, 11.46, 12.2, 12.9]) pulse(t, 0.11, 54, 0, 6.5);
bass(NOTE.D2, 10.54, 1.2, 0.07, 0, 2.0); bass(NOTE.A2, 11.6, 1.1, 0.06, 0.1, 2.2); bass(NOTE.D3, 12.45, 1.0, 0.05, -0.1, 2.4);
const landMel = [[10.95, NOTE.Fs5, -0.25], [11.25, NOTE.A5, 0.15], [11.55, NOTE.D5, -0.1], [11.85, NOTE.Fs5, 0.25], [12.15, NOTE.A5, -0.2], [12.42, NOTE.D6, 0.1], [12.7, NOTE.B5, -0.15], [12.95, NOTE.A5, 0.22]];
for (const [t, n, p] of landMel) pluck(n, t, 1.4, 0.07, p, { bright: .55, decay: 3.7 });
bell(NOTE.A5, 11.25, 0.03, 0.2, 2.2); bell(NOTE.D6, 12.42, 0.032, -0.15, 2.2);

// S6 The Golden Angle (13.25 - 16.25): bright, kaleidoscopic arpeggio
pad(NOTE.D3, 13.2, 16.1, 0.085, -0.05, { attack: .5, release: 1.0, harm: 1.6 });
pad(NOTE.A3, 13.2, 16.1, 0.07, 0.25, { attack: .5, release: 1.0 });
pad(NOTE.Fs4, 13.25, 16.1, 0.055, -0.28, { attack: .55, release: 1.0, harm: 1.9 });
pad(NOTE.B4, 13.35, 16.05, 0.045, 0.12, { attack: .6, release: 1.0, harm: 2.0, trem: 0.16 });
pad(NOTE.D5, 13.5, 16.0, 0.04, -0.15, { attack: .6, release: 1.0, harm: 2.1, trem: 0.2 });
pad(NOTE.E5, 13.9, 16.0, 0.03, 0.3, { attack: .6, release: 1.0, harm: 2.1, trem: 0.2 });
bass(NOTE.D2, 13.26, 1.2, 0.075, 0, 2.1); bass(NOTE.A2, 14.3, 1.0, 0.06, 0.1, 2.2); bass(NOTE.D3, 15.25, 1.0, 0.055, -0.08, 2.3);
const spiral = [[13.52, NOTE.D5, -0.25], [13.71, NOTE.Fs5, 0.15], [13.91, NOTE.A5, -0.1], [14.12, NOTE.B5, 0.25], [14.34, NOTE.D6, -0.2], [14.58, NOTE.Fs5, 0.1], [14.84, NOTE.A5, -0.3], [15.11, NOTE.D6, 0.2], [15.4, NOTE.B5, -0.12], [15.7, NOTE.D6, 0.22]];
for (const [t, n, p] of spiral) pluck(n, t, 1.5, 0.08, p, { bright: .72, decay: 3.4, inharm: 0.004 });
bell(NOTE.Fs6, 14.34, 0.032, 0.25, 2.2); bell(NOTE.A6, 15.11, 0.022, -0.25, 2.0); bell(NOTE.D6, 15.78, 0.04, 0.0, 2.4);
noiseSweep(13.23, 13.75, 0.035, { cut0: 0.14, cut1: 0.4, peakPos: 0.3, p: 0.1 });

// S7 Homecoming (16.25 - 19.0): B minor -> G -> A turn toward home
pad(NOTE.B2, 16.22, 17.75, 0.095, -0.08, { attack: .5, release: .85, harm: 1.6 });
pad(NOTE.Fs3, 16.22, 17.75, 0.065, 0.25, { attack: .5, release: .85 }); pad(NOTE.B3, 16.25, 17.7, 0.05, -0.25, { attack: .55, release: .85 }); pad(NOTE.D4, 16.3, 17.7, 0.045, 0.15, { attack: .55, release: .85, harm: 1.95 });
pad(NOTE.G2, 17.45, 18.7, 0.095, 0.08, { attack: .5, release: .8, harm: 1.6 });
pad(NOTE.D3, 17.45, 18.7, 0.065, -0.25, { attack: .5, release: .8 }); pad(NOTE.G3, 17.5, 18.65, 0.05, 0.25, { attack: .55, release: .8 }); pad(NOTE.B3, 17.55, 18.65, 0.045, -0.1, { attack: .55, release: .8, harm: 1.95 }); pad(NOTE.D4, 17.6, 18.6, 0.04, 0.2, { attack: .55, release: .8, harm: 2.0 });
pad(NOTE.A2, 18.4, 19.15, 0.095, 0.0, { attack: .5, release: .75, harm: 1.6 });
pad(NOTE.E3, 18.4, 19.15, 0.065, 0.25, { attack: .5, release: .75 }); pad(NOTE.A3, 18.45, 19.1, 0.05, -0.25, { attack: .55, release: .75 }); pad(NOTE.Cs4, 18.5, 19.1, 0.045, 0.15, { attack: .55, release: .75, harm: 1.95 });
hum(16.3, 19.0, 0.028, { f: 110 });
bass(NOTE.B1, 16.28, 1.1, 0.07, 0, 2.0); bass(NOTE.G1, 17.5, 1.0, 0.07, 0.05, 2.1); bass(NOTE.A1, 18.45, 1.0, 0.065, 0.0, 2.3);
const home = [[16.5, NOTE.B3, -0.2], [16.82, NOTE.Fs4, 0.15], [17.12, NOTE.D5, -0.1], [17.45, NOTE.B4, 0.22], [17.78, NOTE.G4, -0.25], [18.08, NOTE.D5, 0.12], [18.38, NOTE.E4, -0.15], [18.66, NOTE.A4, 0.2], [18.92, NOTE.Cs5, -0.1]];
for (const [t, n, p] of home) pluck(n, t, 1.5, 0.072, p, { bright: .5, decay: 3.5 });
bell(NOTE.Fs5, 17.12, 0.026, -0.15, 2.1); bell(NOTE.D5, 18.08, 0.026, 0.15, 2.1);

// S8 The Waggle Dance (19.0 - 21.5): playful figure-eight plucks, pulse quickens
pad(NOTE.D3, 18.98, 21.4, 0.085, 0.0, { attack: .35, release: .8, harm: 1.6 });
pad(NOTE.A3, 18.98, 21.4, 0.065, -0.25, { attack: .35, release: .8 }); pad(NOTE.D4, 19.0, 21.35, 0.05, 0.25, { attack: .4, release: .8, harm: 1.95 }); pad(NOTE.Fs4, 19.05, 21.35, 0.04, -0.1, { attack: .45, release: .8, harm: 2.0 });
hum(19.05, 21.45, 0.03, { f: 146.8 });
for (const [t, n, p, a] of [[19.08, NOTE.D2, 0, .095], [19.66, NOTE.A2, 0.08, .07], [20.24, NOTE.D2, 0, .085], [20.82, NOTE.A2, -0.06, .07], [21.36, NOTE.D2, 0, .06]]) bass(n, t, 0.58, a, p, 4.0);
const wag = [[19.12, NOTE.D4, -0.22], [19.3, NOTE.Fs4, 0.18], [19.48, NOTE.A4, -0.1], [19.66, NOTE.D5, 0.25], [19.84, NOTE.Fs4, -0.18], [20.02, NOTE.A4, 0.12], [20.2, NOTE.B4, -0.25], [20.38, NOTE.D5, 0.2], [20.56, NOTE.E5, -0.12], [20.74, NOTE.Fs5, 0.26], [20.92, NOTE.A5, -0.2], [21.1, NOTE.B5, 0.15], [21.26, NOTE.D6, 0.0], [21.4, NOTE.D5, -0.15]];
for (const [t, n, p] of wag) pluck(n, t, 1.0, 0.075, p, { bright: .62, decay: 4.8 });
for (let k = 0; k < 10; k++) { const t = 19.15 + k * 0.235; pluck(NOTE.A5 * (k % 2 ? 1 : 0.75), t, 0.22, 0.018, k % 2 ? 0.35 : -0.35, { bright: 0.2, decay: 18 }); }

// S9 End Card (21.5 - 24.0): full warm D major resolve
pad(NOTE.D2, 21.45, 23.55, 0.105, 0.0, { attack: .35, release: 1.2, harm: 1.55 });
pad(NOTE.A2, 21.45, 23.55, 0.08, 0.22, { attack: .4, release: 1.2 }); pad(NOTE.D3, 21.45, 23.55, 0.065, -0.25, { attack: .4, release: 1.2 }); pad(NOTE.Fs3, 21.5, 23.55, 0.055, 0.12, { attack: .45, release: 1.2 });
pad(NOTE.A3, 21.5, 23.55, 0.045, 0.3, { attack: .5, release: 1.2 }); pad(NOTE.D4, 21.6, 23.55, 0.04, -0.15, { attack: .55, release: 1.2, harm: 2.0 });
pad(NOTE.Fs4, 21.7, 23.55, 0.034, 0.22, { attack: .6, release: 1.2, harm: 2.0, trem: 0.16 }); pad(NOTE.A4, 21.8, 23.55, 0.03, -0.28, { attack: .6, release: 1.2, harm: 2.05, trem: 0.18 });
bass(NOTE.D2, 21.52, 2.2, 0.10, 0, 1.25); bass(NOTE.A1, 21.9, 2.0, 0.05, 0, 1.3);
bell(NOTE.D5, 21.78, 0.06, -0.15, 2.8); bell(NOTE.A5, 22.08, 0.042, 0.2, 2.7); bell(NOTE.Fs5, 22.38, 0.04, -0.25, 2.5); bell(NOTE.D6, 22.7, 0.036, 0.1, 2.8); bell(NOTE.A5, 23.12, 0.03, -0.1, 2.6);
pluck(NOTE.D5, 22.62, 1.8, 0.06, -0.2, { bright: .45, decay: 2.8 }); pluck(NOTE.Fs5, 22.92, 1.7, 0.05, 0.15, { bright: .45, decay: 2.9 }); pluck(NOTE.A5, 23.2, 1.4, 0.042, 0.0, { bright: .45, decay: 3.2 });
}

// ============================================================ reverb (Schroeder comb + allpass, stereo)
function reverbChannel(x, seedShift) {
  const n = x.length; const out = new Float64Array(n);
  const combs = [1557, 1617, 1491, 1422, 1277, 1356].map((d, i) => d + seedShift + i * 3);
  const combSum = new Float64Array(n);
  for (const D of combs) {
    const buf = new Float64Array(D); let idx = 0, lp = 0;
    for (let i = 0; i < n; i++) { const y = buf[idx]; lp = y * 0.72 + lp * 0.28; buf[idx] = x[i] + lp * 0.82; idx++; if (idx >= D) idx = 0; combSum[i] += y * 0.1667; }
  }
  let cur = combSum;
  for (const [D, g] of [[225, 0.5], [556, 0.5], [441, 0.5]]) {
    const nxt = new Float64Array(n); const buf = new Float64Array(D); let idx = 0;
    for (let i = 0; i < n; i++) { const b = buf[idx]; const y = -g * cur[i] + b; buf[idx] = cur[i] + g * y; idx++; if (idx >= D) idx = 0; nxt[i] = y; }
    cur = nxt;
  }
  return cur;
}
const wetL = reverbChannel(L, 0), wetR = reverbChannel(R, 23);
// ============================================================ master & write 16-bit WAV
let peak = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const fade = smooth(0.0, 0.06, t) * (1 - smooth(23.45, 24.0, t));
  L[i] = (L[i] + wetL[i] * 0.30 + wetR[i] * 0.05) * 0.82 * fade;
  R[i] = (R[i] + wetR[i] * 0.30 + wetL[i] * 0.05) * 0.82 * fade;
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
console.log('raw peak', peak.toFixed(4));
const rawPath = path.join(AUDIO_DIR, 'score_raw.wav');
const pcm = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) {
  pcm.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(L[i] * 32767))), i * 4);
  pcm.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(R[i] * 32767))), i * 4 + 2);
}
const header = Buffer.alloc(44);
header.write('RIFF', 0); header.writeUInt32LE(36 + pcm.length, 4); header.write('WAVE', 8); header.write('fmt ', 12); header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20); header.writeUInt16LE(2, 22); header.writeUInt32LE(SR, 24); header.writeUInt32LE(SR * 4, 28); header.writeUInt16LE(4, 32); header.writeUInt16LE(16, 34); header.write('data', 36); header.writeUInt32LE(pcm.length, 40);
fs.writeFileSync(rawPath, Buffer.concat([header, pcm]));
console.log('wrote', rawPath);

// two-pass loudness normalisation with ffmpeg -> -16 LUFS, -1.5 dBTP
const finalPath = path.join(AUDIO_DIR, 'soundtrack_final.wav');
const ff = process.env.FFMPEG_PATH || 'ffmpeg';
const m1 = spawnSync(ff, ['-hide_banner', '-i', rawPath, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], { encoding: 'utf8' });
const txt = (m1.stderr || '') + (m1.stdout || '');
const grab = (k) => { const m = txt.match(new RegExp('"' + k + '"\\s*:\\s*"([^"]+)"')); return m ? m[1] : null; };
const mi = grab('input_i'), mtp = grab('input_tp'), mlra = grab('input_lra'), mth = grab('input_thresh'), moff = grab('target_offset');
console.log('measure', { input_i: mi, input_tp: mtp, input_lra: mlra, input_thresh: mth, target_offset: moff });
if (mi) {
  const af = `loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=${mi}:measured_TP=${mtp}:measured_LRA=${mlra}:measured_thresh=${mth}:offset=${moff}:linear=true:print_format=summary`;
  const m2 = spawnSync(ff, ['-y', '-hide_banner', '-i', rawPath, '-af', af, '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', finalPath], { encoding: 'utf8' });
  console.log((m2.stderr || '').split('\n').filter((l) => /Input|Output|Normalization|Target|integrated|peak/i.test(l)).join('\n'));
  console.log('wrote', finalPath, fs.existsSync(finalPath) ? (fs.statSync(finalPath).size / 1048576).toFixed(2) + ' MB' : 'MISSING');
} else { console.log('loudnorm measure failed', txt.slice(0, 800)); }
