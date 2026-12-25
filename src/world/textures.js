import * as THREE from 'three';
import { makeCanvas, canvasTexture, heightToNormalCanvas, makeRng, clamp, lerp, smoothstep } from './util.js';

// ---------- periodic value noise (tileable textures) ----------
function pnoise(x, y, period, seed = 0) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const m = (n) => ((n % period) + period) % period;
  const h = (ix, iy) => {
    let q = Math.imul(m(ix) + 1, 374761393) ^ Math.imul(m(iy) + 1, 668265263) ^ Math.imul(seed + 1, 1442695041);
    q = Math.imul(q ^ (q >>> 13), 1274126177);
    return ((q ^ (q >>> 16)) >>> 0) / 4294967296;
  };
  const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}
function pfbm(u, v, basePeriod, oct = 4, seed = 0) {
  let s = 0, a = 0.5, n = 0, p = basePeriod;
  for (let i = 0; i < oct; i++) { s += a * pnoise(u * p, v * p, p, seed + i * 37); n += a; a *= 0.5; p *= 2; }
  return s / n;
}
const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const clamp01 = (x) => Math.min(1, Math.max(0, x));

function buildNormalFromCanvas(heightCanvas, strength = 2.0) {
  const w = heightCanvas.width, h = heightCanvas.height;
  const d = heightCanvas.getContext('2d').getImageData(0, 0, w, h).data;
  const hf = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) hf[i] = d[i * 4] / 255;
  return heightToNormalCanvas(hf, w, h, strength);
}

// ============================================================ ground
function makeGround() {
  const S = 1024;
  const c = makeCanvas(S), hc = makeCanvas(S);
  const ctx = c.getContext('2d'), hctx = hc.getContext('2d');
  const img = ctx.createImageData(S, S), himg = hctx.createImageData(S, S);
  const rng = makeRng(311);
  const soil = [92, 72, 45], moss = [72, 90, 38], grass = [98, 114, 50], dry = [142, 120, 66];
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S;
      const big = pfbm(u, v, 3, 4, 11), mid = pfbm(u, v, 9, 3, 23), fine = pnoise(u * 180, v * 180, 180, 5);
      let col = mix3(soil, moss, smoothstep(0.35, 0.68, big * 0.7 + mid * 0.3));
      col = mix3(col, grass, smoothstep(0.5, 0.8, mid) * 0.55);
      col = mix3(col, dry, smoothstep(0.55, 0.85, pfbm(u, v, 5, 3, 71)) * 0.35);
      const k = 0.74 + fine * 0.38 + (mid - 0.5) * 0.25;
      const i = (y * S + x) * 4;
      img.data[i] = clamp(col[0] * k, 0, 255); img.data[i + 1] = clamp(col[1] * k, 0, 255); img.data[i + 2] = clamp(col[2] * k, 0, 255); img.data[i + 3] = 255;
      const hv = clamp01(0.35 + fine * 0.25 + mid * 0.3) * 255;
      himg.data[i] = himg.data[i + 1] = himg.data[i + 2] = hv; himg.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0); hctx.putImageData(himg, 0, 0);
  // litter blades and tiny stones
  for (let n = 0; n < 5200; n++) {
    const x = rng() * S, y = rng() * S, len = 3 + rng() * 11, a = rng() * Math.PI;
    const g = ['#34401c', '#4f5a24', '#6d6836', '#8a7a48', '#3f2f1c', '#5e4d2e'][rng.int(0, 5)];
    ctx.strokeStyle = g; ctx.globalAlpha = 0.25 + rng() * 0.4; ctx.lineWidth = 0.7 + rng() * 0.9;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); ctx.stroke();
    hctx.strokeStyle = 'rgba(255,255,255,0.25)'; hctx.lineWidth = ctx.lineWidth; hctx.beginPath(); hctx.moveTo(x, y); hctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); hctx.stroke();
  }
  ctx.globalAlpha = 1;
  for (let n = 0; n < 90; n++) {
    const x = rng() * S, y = rng() * S, r = 1.5 + rng() * 4.5;
    ctx.fillStyle = 'rgba(120,108,92,0.35)'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.7, rng() * 3, 0, 6.3); ctx.fill();
  }
  return {
    map: canvasTexture(c, { repeat: [36, 36], anisotropy: 16 }),
    normalMap: canvasTexture(buildNormalFromCanvas(hc, 2.2), { srgb: false, repeat: [36, 36], anisotropy: 8 }),
  };
}

// ============================================================ bark
function makeBark() {
  const W = 512, H = 1024;
  const c = makeCanvas(W, H), hc = makeCanvas(W, H);
  const ctx = c.getContext('2d'), hctx = hc.getContext('2d');
  const img = ctx.createImageData(W, H), himg = hctx.createImageData(W, H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const u = x / W, v = y / H;
      const furrow = pfbm(u * 1.0, v * 0.22, 8, 4, 5);       // stretched vertically via fewer y periods
      const fine = pnoise(u * 64, v * 28, 64, 12);
      const ridge = Math.pow(clamp01(furrow * 1.25 - 0.18), 1.4);
      const crack = smoothstep(0.38, 0.28, furrow);
      let col = mix3([42, 33, 25], [122, 100, 76], ridge);
      col = mix3(col, [30, 24, 19], crack * 0.85);
      col = mix3(col, [112, 112, 86], smoothstep(0.62, 0.8, pfbm(u, v, 3, 3, 44)) * 0.22); // lichen tint
      const k = 0.8 + fine * 0.35;
      const i = (y * W + x) * 4;
      img.data[i] = clamp(col[0] * k, 0, 255); img.data[i + 1] = clamp(col[1] * k, 0, 255); img.data[i + 2] = clamp(col[2] * k, 0, 255); img.data[i + 3] = 255;
      const hv = clamp01(ridge * 0.85 + fine * 0.12 - crack * 0.4) * 255;
      himg.data[i] = himg.data[i + 1] = himg.data[i + 2] = hv; himg.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0); hctx.putImageData(himg, 0, 0);
  // long vertical fibres
  const rng = makeRng(51);
  for (let n = 0; n < 420; n++) {
    let x = rng() * W, y = rng() * H; const len = 30 + rng() * 150;
    const dark = rng() > 0.45;
    ctx.strokeStyle = dark ? 'rgba(26,20,15,0.28)' : 'rgba(160,140,110,0.16)';
    ctx.lineWidth = 0.6 + rng() * 1.8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + rng.range(-4, 4), y + len); ctx.stroke();
    hctx.strokeStyle = dark ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.22)'; hctx.lineWidth = ctx.lineWidth; hctx.beginPath(); hctx.moveTo(x, y); hctx.lineTo(x, y + len); hctx.stroke();
  }
  return {
    map: canvasTexture(c, { repeat: [2, 2.2], anisotropy: 8 }),
    normalMap: canvasTexture(buildNormalFromCanvas(hc, 2.6), { srgb: false, repeat: [2, 2.2] }),
  };
}

// ============================================================ leaf (light-toned detail map, multiplied by vertex green)
function makeLeaf(seed = 3) {
  const W = 512, H = 768;
  const c = makeCanvas(W, H), hc = makeCanvas(W, H);
  const ctx = c.getContext('2d'), hctx = hc.getContext('2d');
  const img = ctx.createImageData(W, H), himg = hctx.createImageData(W, H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const u = x / W, v = 1 - y / H; // v=0 base at bottom
      const mott = pfbm(u, v, 4, 4, seed), fine = pnoise(u * 128, v * 180, 128, seed + 4), pore = pnoise(u * 64 + 3, v * 96, 64, 9);
      const edgeDry = smoothstep(0.44, 0.5, Math.abs(u - 0.5)) * (1 - v * 0.4) * (pnoise(u * 20, v * 40, 20, 8) * 0.7 + 0.3);
      let col = mix3([186, 204, 128], [222, 226, 150], mott);
      col = mix3(col, [160, 182, 100], Math.max(0, mott - 0.56) * 1.6);
      col = mix3(col, [225, 196, 112], edgeDry * 0.55);
      // pores / cell speckle
      const sp = pore > 0.78 ? 0.9 : 1.0;
      const k = (0.88 + fine * 0.2) * sp;
      const i = (y * W + x) * 4;
      img.data[i] = clamp(col[0] * k, 0, 255); img.data[i + 1] = clamp(col[1] * k, 0, 255); img.data[i + 2] = clamp(col[2] * k, 0, 255); img.data[i + 3] = 255;
      const hv = clamp01(0.5 + fine * 0.16 + (pore - 0.5) * 0.3) * 255;
      himg.data[i] = himg.data[i + 1] = himg.data[i + 2] = hv; himg.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0); hctx.putImageData(himg, 0, 0);
  hctx.lineCap = ctx.lineCap = 'round';
  // midrib
  const midrib = (c2, col, w) => {
    c2.strokeStyle = col; c2.lineWidth = w; c2.beginPath(); c2.moveTo(W * 0.5, H); c2.quadraticCurveTo(W * 0.5 + 4, H * 0.5, W * 0.5, 8); c2.stroke();
  };
  midrib(ctx, 'rgba(214,226,160,0.85)', 5); midrib(hctx, 'rgba(255,255,255,0.95)', 7);
  // lateral veins
  for (let k = 0; k < 7; k++) {
    const y0 = H * (0.86 - k * 0.115);
    for (const s of [-1, 1]) {
      ctx.strokeStyle = 'rgba(206,220,148,0.72)'; hctx.strokeStyle = 'rgba(235,235,235,0.8)';
      ctx.lineWidth = 2.6 - k * 0.15; hctx.lineWidth = 4;
      const ex = W * (0.5 + s * 0.5), ey = y0 - H * (0.06 + k * 0.012);
      ctx.beginPath(); ctx.moveTo(W * 0.5, y0); ctx.quadraticCurveTo(W * (0.5 + s * 0.28), y0 - 20, ex, ey); ctx.stroke();
      hctx.beginPath(); hctx.moveTo(W * 0.5, y0); hctx.quadraticCurveTo(W * (0.5 + s * 0.28), y0 - 20, ex, ey); hctx.stroke();
      // secondary veinlets
      for (let q = 1; q <= 5; q++) {
        const f = q / 6; const px = W * 0.5 + s * f * 0.5 * W, py = y0 - f * H * 0.045;
        const sx = px + s * (12 + (k * 3) % 7), sy = py - H * 0.035;
        ctx.strokeStyle = 'rgba(205,218,150,0.36)'; hctx.strokeStyle = 'rgba(210,210,210,0.4)';
        ctx.lineWidth = 1.0; hctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + s * 5, py - 8, sx, sy); ctx.stroke();
        hctx.beginPath(); hctx.moveTo(px, py); hctx.quadraticCurveTo(px + s * 5, py - 8, sx, sy); hctx.stroke();
      }
    }
  }
  return {
    map: canvasTexture(c, { repeat: [1, 1], wrap: false, anisotropy: 16 }),
    normalMap: canvasTexture(buildNormalFromCanvas(hc, 2.2), { srgb: false, wrap: false, anisotropy: 8 }),
  };
}

// ============================================================ sunflower ray petal
function makePetal() {
  const W = 256, H = 512;
  const c = makeCanvas(W, H), hc = makeCanvas(W, H);
  const ctx = c.getContext('2d'), hctx = hc.getContext('2d');
  const img = ctx.createImageData(W, H), himg = hctx.createImageData(W, H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const u = x / W, v = 1 - y / H; // v=0 base
      const streak = pfbm(u * 1.6, v * 0.42, 14, 3, 27);
      const fine = pnoise(u * 120, v * 64, 120, 4);
      const vein = Math.pow(Math.abs(Math.sin((u * 18.0 + 0.32 * Math.sin(v * 6.0)) * Math.PI)), 10.0);
      let col = mix3([246, 228, 170], [255, 243, 196], smoothstep(0.2, 0.8, v));
      const streakT = smoothstep(0.52, 0.8, streak) * (1 - v * 0.4);
      col = mix3(col, [236, 172, 82], streakT * 0.62);
      col = mix3(col, [220, 150, 56], vein * 0.34);
      col = mix3(col, [232, 190, 96], smoothstep(0.64, 0.48, u) * 0.16); // central crease shadow tone
      const k = 0.9 + fine * 0.2;
      const i = (y * W + x) * 4;
      img.data[i] = clamp(col[0] * k, 0, 255); img.data[i + 1] = clamp(col[1] * k, 0, 255); img.data[i + 2] = clamp(col[2] * k, 0, 255); img.data[i + 3] = 255;
      const hv = clamp01(0.45 + vein * 0.42 + streak * 0.22 + fine * 0.12) * 255;
      himg.data[i] = himg.data[i + 1] = himg.data[i + 2] = hv; himg.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0); hctx.putImageData(himg, 0, 0);
  return {
    map: canvasTexture(c, { wrap: false, anisotropy: 16 }),
    normalMap: canvasTexture(buildNormalFromCanvas(hc, 2.4), { srgb: false, wrap: false }),
  };
}

// ============================================================ wax / comb
function makeWax() {
  const S = 512;
  const c = makeCanvas(S), hc = makeCanvas(S);
  const ctx = c.getContext('2d'), hctx = hc.getContext('2d');
  const img = ctx.createImageData(S, S), himg = hctx.createImageData(S, S);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S;
      const big = pfbm(u, v, 3, 4, 61), fine = pnoise(u * 140, v * 140, 140, 17), grain = pnoise(u * 46, v * 46, 46, 3);
      let col = mix3([202, 160, 92], [244, 214, 146], smoothstep(0.28, 0.72, big));
      col = mix3(col, [154, 106, 48], smoothstep(0.62, 0.86, grain) * 0.42);
      col = mix3(col, [255, 236, 178], smoothstep(0.7, 0.9, pnoise(u * 28, v * 28, 28, 7)) * 0.2);
      const k = 0.86 + fine * 0.28;
      const i = (y * S + x) * 4;
      img.data[i] = clamp(col[0] * k, 0, 255); img.data[i + 1] = clamp(col[1] * k, 0, 255); img.data[i + 2] = clamp(col[2] * k, 0, 255); img.data[i + 3] = 255;
      const hv = clamp01(0.35 + big * 0.35 + fine * 0.2 + (grain - 0.5) * 0.35) * 255;
      himg.data[i] = himg.data[i + 1] = himg.data[i + 2] = hv; himg.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0); hctx.putImageData(himg, 0, 0);
  // tiny pores / dents
  const rng = makeRng(71);
  for (let n = 0; n < 130; n++) {
    const x = rng() * S, y = rng() * S, r = 0.6 + rng() * 2.0;
    ctx.fillStyle = 'rgba(120,84,40,0.22)'; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill();
    hctx.fillStyle = 'rgba(20,20,20,0.35)'; hctx.beginPath(); hctx.arc(x, y, r, 0, 6.3); hctx.fill();
  }
  return {
    map: canvasTexture(c, { repeat: [3, 3], anisotropy: 8 }),
    normalMap: canvasTexture(buildNormalFromCanvas(hc, 2.0), { srgb: false, repeat: [3, 3] }),
  };
}

// ============================================================ tree canopy leaf-cluster card (RGBA)
function makeLeafCluster(seed = 5, palette = 'green') {
  const S = 512;
  const c = makeCanvas(S), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  const rng = makeRng(seed);
  const palettes = {
    green: [[52, 83, 30], [84, 116, 38], [124, 148, 56], [162, 166, 70], [48, 70, 26]],
    olive: [[72, 82, 32], [108, 116, 42], [148, 144, 60], [178, 156, 82], [58, 68, 28]],
    dark: [[32, 52, 26], [48, 74, 32], [72, 96, 40], [96, 112, 50], [28, 42, 22]],
  };
  const P = palettes[palette] || palettes.green;
  const drawLeaf = (x, y, ang, len, col, alpha = 0.95, shade = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    // pointed oval leaf, base at origin
    const w = len * 0.34;
    const g = ctx.createLinearGradient(0, -w, 0, w);
    g.addColorStop(0, `rgba(${col[0] * shade | 0},${col[1] * shade | 0},${col[2] * shade | 0},${alpha})`);
    g.addColorStop(0.55, `rgba(${Math.min(255, col[0] * 1.12 * shade) | 0},${Math.min(255, col[1] * 1.1 * shade) | 0},${Math.min(255, col[2] * 1.05 * shade) | 0},${alpha})`);
    g.addColorStop(1, `rgba(${col[0] * 0.8 * shade | 0},${col[1] * 0.8 * shade | 0},${col[2] * 0.8 * shade | 0},${alpha})`);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(len * 0.25, -w, len * 0.78, -w * 0.72, len, 0); ctx.bezierCurveTo(len * 0.78, w * 0.72, len * 0.25, w, 0, 0); ctx.fill();
    ctx.strokeStyle = `rgba(${Math.min(255, col[0] * 1.6) | 0},${Math.min(255, col[1] * 1.5) | 0},${Math.min(255, col[2] * 1.3) | 0},0.5)`;
    ctx.lineWidth = Math.max(1, len * 0.035); ctx.beginPath(); ctx.moveTo(len * 0.04, 0); ctx.lineTo(len * 0.94, 0); ctx.stroke();
    ctx.restore();
  };
  // several dense sub-clusters
  const clusters = [];
  for (let i = 0; i < 12; i++) {
    const a = rng() * Math.PI * 2, r = i === 0 ? 0 : 0.11 + rng() * 0.21;
    clusters.push([S * (0.5 + Math.cos(a) * r * 1.08), S * (0.5 + Math.sin(a) * r * 0.98)]);
  }
  for (let n = 0; n < 460; n++) {
    const cl = clusters[Math.floor(rng() * clusters.length)];
    const x = cl[0] + (rng() - 0.5) * S * 0.29, y = cl[1] + (rng() - 0.5) * S * 0.27;
    const d = Math.hypot(x - S / 2, y - S / 2) / (S * 0.5);
    if (d > 0.95) continue;
    const col = P[rng.int(0, P.length - 1)];
    const shade = 0.72 + rng() * 0.5;
    drawLeaf(x, y, rng() * Math.PI * 2, 30 + rng() * 34, col, 0.9 + rng() * 0.1, shade);
  }
  const t = canvasTexture(c, { wrap: false, anisotropy: 4 });
  return t;
}

// ============================================================ bee wing membrane (RGBA, veins)
function makeBeeWing() {
  const W = 256, H = 512;
  const c = makeCanvas(W, H), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  // membrane tint
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, 'rgba(236,244,252,0.42)'); g.addColorStop(0.5, 'rgba(222,236,250,0.30)'); g.addColorStop(1, 'rgba(214,228,246,0.20)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // fine hair texture
  const rng = makeRng(9);
  for (let n = 0; n < 900; n++) {
    const x = rng() * W, y = rng() * H, l = 3 + rng() * 8, a = rng() * 6.3;
    ctx.strokeStyle = `rgba(255,255,255,${0.03 + rng() * 0.07})`; ctx.lineWidth = 0.7;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke();
  }
  // veins: root bottom-left, fanning upward/right (wing geometry maps root to u=0, v=0.5 region roughly)
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const vein = (pts, w, alpha = 0.85) => {
    ctx.strokeStyle = `rgba(92,62,30,${alpha})`; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(pts[0][0] * W, (1 - pts[0][1]) * H);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] * W, (1 - pts[i][1]) * H);
    ctx.stroke();
  };
  const curve = (pts, w, alpha) => {
    ctx.strokeStyle = `rgba(92,62,30,${alpha})`; ctx.lineWidth = w; ctx.beginPath();
    ctx.moveTo(pts[0][0] * W, (1 - pts[0][1]) * H);
    ctx.quadraticCurveTo(pts[1][0] * W, (1 - pts[1][1]) * H, pts[2][0] * W, (1 - pts[2][1]) * H); ctx.stroke();
  };
  vein([[0.06, 0.5], [0.35, 0.64], [0.62, 0.82], [0.92, 0.9]], 5.0);
  vein([[0.06, 0.5], [0.3, 0.55], [0.58, 0.58], [0.9, 0.62]], 3.6);
  vein([[0.12, 0.54], [0.36, 0.76], [0.68, 0.94]], 2.6, 0.7);
  curve([[0.36, 0.64], [0.5, 0.5], [0.62, 0.38]], 2.4, 0.7);
  curve([[0.58, 0.72], [0.7, 0.6], [0.78, 0.46]], 2.2, 0.66);
  curve([[0.62, 0.82], [0.78, 0.78], [0.92, 0.8]], 2.0, 0.62);
  curve([[0.3, 0.55], [0.3, 0.38], [0.38, 0.25]], 2.2, 0.62);
  curve([[0.58, 0.58], [0.62, 0.42], [0.72, 0.3]], 1.8, 0.55);
  // pterostigma
  ctx.fillStyle = 'rgba(78,48,22,0.72)'; ctx.beginPath(); ctx.ellipse(W * 0.76, H * 0.32, 12, 5, 0.5, 0, 6.3); ctx.fill();
  const t = canvasTexture(c, { wrap: false, anisotropy: 4 });
  return t;
}

// ============================================================ butterflies
function makeButterfly(kind = 'monarch') {
  const S = 512, c = makeCanvas(S), ctx = c.getContext('2d');
  const rng = makeRng(kind.length * 97 + 3);
  ctx.clearRect(0, 0, S, S);
  const cx = 38, cy = S * 0.5;
  if (kind === 'monarch') {
    const g = ctx.createRadialGradient(cx, cy, 10, S * 0.55, cy, S * 0.62);
    g.addColorStop(0, '#e26d0a'); g.addColorStop(0.55, '#ff8f1c'); g.addColorStop(1, '#f6a327');
    ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
    // black veins radiating from root
    ctx.strokeStyle = '#1b120c'; ctx.lineCap = 'round';
    for (let i = 0; i < 13; i++) {
      const a = -1.15 + (i / 12) * 2.3;
      ctx.lineWidth = 12 - Math.abs(Math.sin(a)) * 3;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.quadraticCurveTo(cx + 180, cy + Math.sin(a) * 130, cx + 400, cy + Math.sin(a) * 250); ctx.stroke();
    }
    // black outer border
    ctx.strokeStyle = '#150e0a'; ctx.lineWidth = 36; ctx.beginPath(); ctx.arc(cx, cy, S * 0.49, 0.58, 1.31); ctx.stroke();
    // white marginal dots
    ctx.fillStyle = '#fff6e2'; ctx.font = 'bold 13px sans-serif';
    for (let i = 0; i < 16; i++) {
      const a = 0.62 + (i / 15) * 1.28;
      const x = cx + Math.cos(a) * S * 0.483, y = cy + Math.sin(a) * S * 0.483;
      ctx.beginPath(); ctx.arc(x, y, 3.6, 0, 6.3); ctx.fill();
    }
  } else if (kind === 'cabbage') {
    const g = ctx.createLinearGradient(cx, cy, S, cy);
    g.addColorStop(0, '#f2efd8'); g.addColorStop(0.6, '#fffbea'); g.addColorStop(1, '#ece6c8');
    ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
    // dark apex
    const tip = ctx.createLinearGradient(S * 0.72, 0, S, 0);
    tip.addColorStop(0, 'rgba(44,42,36,0)'); tip.addColorStop(1, 'rgba(38,36,32,0.92)');
    ctx.fillStyle = tip; ctx.fillRect(S * 0.7, 0, S * 0.3, S);
    ctx.fillStyle = '#292722';
    ctx.beginPath(); ctx.arc(S * 0.62, S * 0.24, 15, 0, 6.3); ctx.fill();
    ctx.beginPath(); ctx.arc(S * 0.7, S * 0.72, 11, 0, 6.3); ctx.fill();
    // veins faint
    ctx.strokeStyle = 'rgba(150,148,120,0.45)'; ctx.lineWidth = 3;
    for (let i = 0; i < 8; i++) { const a = -0.9 + i * 0.25; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.quadraticCurveTo(cx + 160, cy + Math.sin(a) * 110, cx + 340, cy + Math.sin(a) * 220); ctx.stroke(); }
    // yellow dust at base
    const base = ctx.createRadialGradient(cx, cy, 5, cx, cy, 150); base.addColorStop(0, 'rgba(240,202,70,0.55)'); base.addColorStop(1, 'rgba(240,202,70,0)');
    ctx.fillStyle = base; ctx.fillRect(0, 0, S, S);
  } else { // blue morpho
    const g = ctx.createLinearGradient(cx, cy, S, S);
    g.addColorStop(0, '#2a66f0'); g.addColorStop(0.45, '#3d8bff'); g.addColorStop(1, '#1b3eb8');
    ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
    ctx.strokeStyle = '#0a102b'; ctx.lineWidth = 46; ctx.beginPath(); ctx.arc(cx, cy, S * 0.48, 0.58, 1.31); ctx.stroke();
    ctx.strokeStyle = 'rgba(10,16,43,0.85)'; ctx.lineWidth = 8;
    for (let i = 0; i < 9; i++) { const a = -0.95 + i * 0.23; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.quadraticCurveTo(cx + 170, cy + Math.sin(a) * 120, cx + 370, cy + Math.sin(a) * 235); ctx.stroke(); }
    ctx.fillStyle = '#fff'; for (let i = 0; i < 10; i++) { const a = 0.64 + (i / 9) * 1.22; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * S * 0.478, cy + Math.sin(a) * S * 0.478, 3.2, 0, 6.3); ctx.fill(); }
  }
  return canvasTexture(c, { wrap: false, anisotropy: 8 });
}

// ============================================================ assemble
export function createTextures() {
  const ground = makeGround();
  const bark = makeBark();
  const leaf = makeLeaf();
  const petal = makePetal();
  const wax = makeWax();
  return {
    ground, bark, leaf, petal, wax,
    clusterGreen: makeLeafCluster(5, 'green'),
    clusterOlive: makeLeafCluster(9, 'olive'),
    clusterDark: makeLeafCluster(14, 'dark'),
    beeWing: makeBeeWing(),
    butterflyMonarch: makeButterfly('monarch'),
    butterflyCabbage: makeButterfly('cabbage'),
    butterflyBlue: makeButterfly('blue'),
  };
}
