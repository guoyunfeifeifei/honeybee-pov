// Render all 576 deterministic frames of the 1080x1080 film to JPEG from film.html.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const arg = (n, d) => { const h = args.find((a) => a.startsWith('--' + n + '=')); return h ? h.slice(n.length + 3) : d; };
const W = Number(arg('w', 1080)), H = Number(arg('h', 1080));
const quality = Number(arg('quality', 96));
const outDir = path.resolve(ROOT, arg('out', 'video/frames'));
const start = Number(arg('start', 0));
const end = Number(arg('end', 576));
const step = Number(arg('step', 1));
const overwrite = args.includes('--overwrite');
const url = process.env.FILM_URL || 'http://127.0.0.1:5174/film.html';
fs.mkdirSync(outDir, { recursive: true });
const exe = [process.env.EDGE_PATH, process.env['ProgramFiles(x86)'] && path.join(process.env['ProgramFiles(x86)'], 'Microsoft/Edge/Application/msedge.exe'), process.env.ProgramFiles && path.join(process.env.ProgramFiles, 'Microsoft/Edge/Application/msedge.exe'), process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Microsoft/Edge/Application/msedge.exe')].filter(Boolean).find((p) => fs.existsSync(p));
if (!exe) throw new Error('Edge / Chromium not found. Set EDGE_PATH.');
const browser = await chromium.launch({ executablePath: exe, headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-webgl', '--disable-gpu-sandbox', '--hide-scrollbars', '--mute-audio', '--force-device-scale-factor=1', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 500)); });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + String(e.stack || e).slice(0, 900)));
page.on('requestfailed', (r) => errors.push('REQFAIL: ' + r.url().slice(0, 200)));
const tLoad = Date.now();
await page.goto(url, { waitUntil: 'load', timeout: 180000 });
await page.waitForFunction(() => window.__FILM && (window.__FILM.ready === true || window.__FILM.error), null, { timeout: 300000 });
await page.evaluate(() => document.fonts.ready);
const meta = await page.evaluate(() => ({ state: window.__FILM.state(), frames: window.__FILM.frames, duration: window.__FILM.duration, err: window.__FILM.error, shots: window.__FILM.shotList, gl: (() => { const c = document.getElementById('film-gl'); return [c.width, c.height]; })() }));
if (meta.err) throw new Error('film error: ' + meta.err);
console.log('READY', ((Date.now() - tLoad) / 1000).toFixed(1) + 's', JSON.stringify({ frames: meta.frames, duration: meta.duration, viewport: [W, H], canvas: meta.gl, shots: meta.shots.length }));
if (meta.gl[0] !== W || meta.gl[1] !== H) console.warn('WARN canvas mismatch', meta.gl, W, H);
const frames = [];
for (let f = start; f < Math.min(end, meta.frames); f += step) frames.push(f);
const nameOf = (f) => 'f_' + String(f).padStart(4, '0') + '.jpg';
let done = 0, skipped = 0;
const t0 = Date.now();
for (const f of frames) {
  const out = path.join(outDir, nameOf(f));
  if (!overwrite && fs.existsSync(out) && fs.statSync(out).size > 8000) { skipped++; continue; }
  let ok = false;
  for (let attempt = 0; attempt < 2 && !ok; attempt++) {
    try {
      await page.evaluate((f) => { window.__FILM.setFrame(f); }, f);
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      await page.screenshot({ path: out, type: 'jpeg', quality, timeout: 180000 });
      ok = fs.existsSync(out) && fs.statSync(out).size > 8000;
    } catch (err) { errors.push('FRAME ' + f + ' attempt ' + attempt + ': ' + String(err).slice(0, 300)); }
  }
  done++;
  if (done % 24 === 0 || done === 1) {
    const el = (Date.now() - t0) / 1000; const rate = done / Math.max(el, 0.001); const remaining = frames.length - skipped - done;
    console.log('frame', f, '(' + (done + skipped) + '/' + frames.length + ')', 'elapsed=' + el.toFixed(0) + 's', 'rate=' + rate.toFixed(2) + 'fps', 'eta=' + (remaining / Math.max(rate, 0.001)).toFixed(0) + 's', 'errors=' + errors.length);
  }
  if (errors.length >= 8) break;
}
const total = (Date.now() - t0) / 1000;
const good = fs.readdirSync(outDir).filter((n) => /^f_\d{4}\.jpg$/.test(n)).length;
console.log('DONE rendered=' + done + ' skipped=' + skipped + ' totalFiles=' + good + ' in ' + total.toFixed(1) + 's errors=' + errors.length, errors.slice(0, 4).join(' | '));
await browser.close();
if (good < 576 || errors.length) process.exitCode = 1;
