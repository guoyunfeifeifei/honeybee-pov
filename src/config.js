import * as THREE from 'three';
import { terrainHeight, heroPoint, HERO_H, HERO_FACE, SUN_DIR, HERO, ANCHORS } from './world/layout.js';

const g = (x, z, y) => [x, terrainHeight(x, z) + y, z];

export const palettes = {
  meadow: {
    name: 'GOLDEN HOUR',
    skyTop: [0.022, 0.062, 0.23], skyMid: [0.13, 0.28, 0.62], skyHorizon: [1.22, 0.52, 0.20], haze: [1.06, 0.48, 0.22], skyGround: [0.24, 0.16, 0.10],
    sunColor: [1.0, 0.50, 0.18], sunDir: SUN_DIR, cloudLit: [1.30, 0.78, 0.46], cloudShadow: [0.15, 0.15, 0.28],
    cloud: 0.52, cirrus: 0.55, glow: 1.18, sunInt: 46, sunAng: 0.0085,
    fogColor: [0.80, 0.52, 0.34], fogDensity: 0.0030,
    sunLight: [1.0, 0.70, 0.42], sunIntensity: 3.15,
    hemiSky: [0.40, 0.54, 0.92], hemiGround: [0.24, 0.18, 0.10], hemiIntensity: 0.62,
    exposure: 0.88, bloom: { strength: 0.36, radius: 0.52, threshold: 1.08 },
    dof: { maxblur: 28 },
    grade: { sat: 1.09, contrast: 1.055, vignette: 0.30, grain: 0.022, ca: 0.0007, lift: [0.006, 0.002, -0.006], gain: [1.035, 1.0, 0.945] },
    wind: 1.0,
  },
  hive: {
    name: 'AMBER HIVE',
    skyTop: [0.02, 0.01, 0.004], skyMid: [0.05, 0.025, 0.01], skyHorizon: [0.20, 0.10, 0.03], haze: [0.25, 0.12, 0.04], skyGround: [0.03, 0.015, 0.006],
    sunColor: [1.0, 0.62, 0.28], sunDir: [0.15, 0.6, 0.78], cloudLit: [0.4, 0.25, 0.12], cloudShadow: [0.05, 0.025, 0.01],
    cloud: 0, cirrus: 0, glow: 0.4, sunInt: 20, sunAng: 0.02,
    fogColor: [0.08, 0.04, 0.018], fogDensity: 1.7,
    exposure: 0.94, bloom: { strength: 0.46, radius: 0.58, threshold: 1.12 },
    dof: { maxblur: 30 },
    grade: { sat: 1.10, contrast: 1.065, vignette: 0.40, grain: 0.026, ca: 0.0012, lift: [0.008, 0.002, -0.007], gain: [1.05, 1.0, 0.93] },
    wind: 0.0,
  },
};

const K = (t, pos, target, fov, aperture, roll = 0, bob = 0.01) => ({ t, pos, target, fov, aperture, roll, bob });

export const chapters = [
  {
    id: 'hive', num: '01', scene: 'hive', theme: 'hive', duration: 16, audio: 'hive',
    title: 'The Hive', short: 'Hive', en: 'Amber Awakening', displayEn: 'Amber',
    desc: 'Wake in the amber dark of the comb. Every hexagonal cell holds a small window of honey; above, the entrance is already glowing.',
    tags: ['Hexagonal comb', 'Liquid amber', 'Workers 12–15 mm'],
    hud: '34.8 °C · CELL 5.2 MM ACROSS FLATS · 58% RH',
    keys: () => [
      K(0.00, [-0.050, -0.034, 0.062], [-0.034, -0.026, 0.0], 46, 0.030, 0.03, 0.0018),
      K(0.17, [-0.042, -0.022, 0.047], [-0.022, -0.014, 0.0], 43, 0.034, -0.02, 0.0018),
      K(0.34, [-0.014, -0.032, 0.047], [0.007, -0.026, 0.0], 42, 0.036, 0.03, 0.0016),
      K(0.48, [0.011, -0.020, 0.058], [0.004, -0.011, 0.0], 44, 0.034, -0.015, 0.0016),
      K(0.61, [-0.004, -0.006, 0.064], [-0.026, 0.002, 0.0], 46, 0.031, 0.02, 0.0015),
      K(0.75, [0.006, 0.013, 0.071], [0.0, 0.036, 0.0], 48, 0.026, 0.0, 0.0018),
      K(0.88, [0.0, 0.045, 0.080], [0.0, 0.060, -0.02], 52, 0.022, 0.02, 0.0020),
      K(1.00, [0.0, 0.061, 0.030], [0.0, 0.062, -0.12], 58, 0.020, 0.0, 0.0020),
    ],
    labels: [
      { t0: 0.13, t1: 0.37, anchor: 'hiveHoney', side: 'right', title: 'Hexagonal cells', sub: '5.2 mm across flats · built from beeswax' },
      { t0: 0.46, t1: 0.64, anchor: 'hiveWalker', side: 'left', title: 'Worker honeybee', sub: 'Apis mellifera · 12–15 mm long' },
      { t0: 0.80, t1: 0.94, anchor: 'hiveEntrance', side: 'left', title: 'The entrance', sub: 'A tunnel of light toward the flowers' },
    ],
  },
  {
    id: 'meadow', num: '02', scene: 'meadow', theme: 'meadow', duration: 20, audio: 'meadow',
    title: 'The Meadow', short: 'Meadow', en: 'Golden Flight', displayEn: 'Flight',
    desc: 'Grass grows into forest; lavender becomes violet towers. Fly against the low gold of the sun, through the whole wind.',
    tags: ['Lavender', 'Poppies', 'Cosmos', 'Backlight'],
    hud: 'ALT 0.9 M · SUN 12° · WIND 2.1 M/S · ~6,900 OMMATIDIA PER EYE',
    keys: () => [
      K(0.00, g(-3.3, 10.2, 1.12), g(-1.7, 3.8, 1.00), 58, 0.006, 0.012, 0.022),
      K(0.16, g(-2.75, 6.6, 1.28), g(-1.0, 1.8, 0.94), 55, 0.007, -0.05, 0.024),
      K(0.34, g(-1.6, 3.35, 0.72), g(0.25, -0.2, 0.90), 54, 0.012, 0.04, 0.018),
      K(0.50, g(0.15, 1.1, 1.36), heroPoint({ fwd: 0.12, up: -0.05 }), 52, 0.009, -0.03, 0.014),
      K(0.68, g(0.95, -0.55, 1.80), heroPoint({ fwd: 0.34, up: -0.06 }), 48, 0.007, 0.03, 0.011),
      K(0.85, g(2.75, -1.55, 2.26), g(-1.4, -6.2, 2.02), 45, 0.006, -0.04, 0.010),
      K(1.00, heroPoint({ fwd: 2.35, right: 0.64, up: 0.16 }), heroPoint({ fwd: 0.0, up: 0.06 }), 44, 0.008, 0.0, 0.010),
    ],
    labels: [
      { t0: 0.20, t1: 0.38, anchor: 'lavenderNear', side: 'right', title: 'Lavender', sub: 'Lavandula · violet-blue that bees adore' },
      { t0: 0.60, t1: 0.84, anchor: 'heroHead', side: 'right', title: 'Sunflower', sub: 'Helianthus annuus · a 45 cm head of gold' },
    ],
  },
  {
    id: 'sunflower', num: '03', scene: 'meadow', theme: 'meadow', duration: 22, audio: 'sunflower',
    title: 'The Sunflower', short: 'Sunflower', en: 'The Landing', displayEn: 'Landing',
    desc: 'Land. One thousand nine hundred disc florets spiral at 137.5°, and every one of them is offering pollen.',
    tags: ['137.5° golden angle', 'Disc florets', 'Pollen', 'Macro'],
    hud: '21 CM FROM THE DISC · HEAD ⌀ 45 CM · 1,900 FLORETS · 137.5°',
    keys: () => [
      K(0.00, heroPoint({ fwd: 2.38, right: 0.72, up: 0.18 }), heroPoint({ fwd: 0.0, up: 0.06 }), 44, 0.008, 0.02, 0.010),
      K(0.13, heroPoint({ fwd: 1.38, right: 0.56, up: 0.20 }), heroPoint({ fwd: 0.0, up: 0.045, right: 0.02 }), 40, 0.013, -0.03, 0.009),
      K(0.27, heroPoint({ fwd: 0.70, right: 0.33, up: 0.16 }), heroPoint({ fwd: 0.02, up: 0.042, right: 0.016 }), 38, 0.022, 0.03, 0.006),
      K(0.39, heroPoint({ fwd: 0.36, right: 0.145, up: 0.095 }), heroPoint({ fwd: 0.03, up: 0.03, right: 0.028 }), 35, 0.030, 0.01, 0.0028),
      K(0.50, heroPoint({ fwd: 0.262, right: 0.10, up: 0.068 }), heroPoint({ fwd: 0.034, up: 0.027, right: 0.032 }), 33, 0.036, -0.006, 0.0016),
      K(0.62, heroPoint({ fwd: 0.238, right: 0.03, up: 0.042 }), heroPoint({ fwd: 0.03, up: 0.036, right: 0.07 }), 31, 0.038, 0.008, 0.0012),
      K(0.72, heroPoint({ fwd: 0.222, right: -0.04, up: 0.038 }), heroPoint({ fwd: 0.03, up: 0.04, right: 0.032 }), 30, 0.040, -0.004, 0.0010),
      K(0.82, heroPoint({ fwd: 0.31, right: 0.078, up: 0.068 }), heroPoint({ fwd: 0.032, up: 0.04, right: 0.02 }), 34, 0.034, 0.006, 0.0014),
      K(0.91, heroPoint({ fwd: 0.82, right: 0.42, up: 0.28 }), heroPoint({ fwd: 0.032, up: 0.04 }), 40, 0.020, 0.04, 0.009),
      K(1.00, heroPoint({ fwd: 2.05, right: -0.75, up: 0.66 }), heroPoint({ fwd: 0.25, up: 0.32, right: 0.12 }), 46, 0.010, -0.05, 0.012),
    ],
    labels: [
      { t0: 0.10, t1: 0.27, anchor: 'heroPetal', side: 'right', title: 'Ray florets', sub: 'The billboard that calls pollinators in' },
      { t0: 0.44, t1: 0.60, anchor: 'heroFloret', side: 'right', title: 'Disc florets', sub: '1,900 tiny flowers at the 137.5° golden angle' },
      { t0: 0.65, t1: 0.79, anchor: 'heroDisc', side: 'left', title: 'Pollen', sub: "A forager's main source of protein" },
      { t0: 0.84, t1: 0.92, anchor: 'beeFriend', side: 'left', title: 'A sister worker', sub: 'Another Apis mellifera · about 13 mm' },
    ],
  },
  {
    id: 'honey', num: '04', scene: 'hive', theme: 'hive', duration: 18, audio: 'honey',
    title: 'Honey Light', short: 'Honey', en: 'Homecoming', displayEn: 'Return',
    desc: 'Carry the evening home. Hexagon by hexagon, the light comes on — the coordinates a bee writes with her own body.',
    tags: ['Homecoming', 'Waggle dance', 'Ripening honey', 'Amber'],
    hud: '35.1 °C · HONEY STORES 43% · WAGGLE DANCE 13 HZ',
    keys: () => [
      K(0.00, [0.0, 0.064, 0.074], [0.002, 0.045, 0.0], 52, 0.028, 0.02, 0.0020),
      K(0.15, [-0.018, 0.030, 0.062], [-0.022, 0.018, 0.0], 46, 0.030, -0.02, 0.0018),
      K(0.31, [-0.034, 0.004, 0.060], [-0.026, -0.012, 0.0], 44, 0.034, 0.03, 0.0016),
      K(0.47, [0.000, -0.012, 0.058], [0.010, -0.021, 0.0], 42, 0.034, -0.02, 0.0014),
      K(0.63, [0.020, -0.004, 0.050], [0.031, -0.032, 0.0], 40, 0.036, 0.02, 0.0012),
      K(0.79, [0.005, -0.021, 0.050], [0.001, -0.037, 0.0], 38, 0.040, -0.01, 0.0010),
      K(0.92, [0.005, -0.018, 0.036], [0.003, -0.030, 0.0], 36, 0.044, 0.0, 0.0008),
      K(1.00, [0.004, -0.021, 0.026], [0.002, -0.031, 0.0], 34, 0.046, 0.0, 0.0006),
    ],
    labels: [
      { t0: 0.26, t1: 0.44, anchor: 'hiveHoney2', side: 'right', title: 'Capped honey', sub: 'Sealed wax · ripened below 18% moisture' },
      { t0: 0.50, t1: 0.70, anchor: 'hiveBee', side: 'right', title: 'Waggle dance', sub: 'Angle and duration encode direction and distance' },
      { t0: 0.81, t1: 0.93, anchor: 'honeyFinal', side: 'left', title: 'Ripening honey', sub: 'Nectar turning into amber, cell by cell' },
    ],
  },
];

export const TOTAL_DURATION = chapters.reduce((a, c) => a + c.duration, 0);
export const PREFIX = chapters.map((_, i) => chapters.slice(0, i).reduce((a, c) => a + c.duration, 0));
export const ANCHOR_POS = ANCHORS;

export function chapterIndex(id) {
  if (typeof id === 'number') return clampInt(id, 0, chapters.length - 1);
  const s = String(id ?? '').toLowerCase();
  let i = chapters.findIndex((c) => c.id === s || c.num === s);
  if (i < 0 && /^[1-4]$/.test(s)) i = Number(s) - 1;
  return i < 0 ? 0 : i;
}
function clampInt(v, a, b) { return Math.max(a, Math.min(b, v)); }
export function chapterForTime(t) {
  let acc = 0;
  for (let i = 0; i < chapters.length; i++) {
    const d = chapters[i].duration;
    if (t < acc + d || i === chapters.length - 1) return { index: i, p: Math.max(0, Math.min(1, (t - acc) / d)) };
    acc += d;
  }
  return { index: 0, p: 0 };
}
