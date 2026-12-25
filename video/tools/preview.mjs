import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const arg = (n, d) => { const h = args.find((a) => a.startsWith('--' + n + '=')); return h ? h.slice(n.length + 3) : d; };
const W = Number(arg('w', 1080)), H = Number(arg('h', 1080));
const outDir = path.resolve(ROOT, arg('out', 'video/preview'));
fs.mkdirSync(outDir, { recursive: true });
const times = (arg('times', '0.95,2.45,3.95,4.72,5.95,7.25,8.75,9.65,11.2,12.5,14.2,15.4,16.9,18.2,19.95,20.9,22.2,23.4')).split(',').map(Number);
const url = process.env.FILM_URL || 'http://127.0.0.1:5174/film.html';
const exe = [process.env.EDGE_PATH, process.env['ProgramFiles(x86)'] && path.join(process.env['ProgramFiles(x86)'], 'Microsoft/Edge/Application/msedge.exe'), process.env.ProgramFiles && path.join(process.env.ProgramFiles, 'Microsoft/Edge/Application/msedge.exe')].filter(Boolean).find((p) => fs.existsSync(p));
const browser = await chromium.launch({ executablePath: exe, headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-webgl', '--disable-gpu-sandbox', '--hide-scrollbars', '--mute-audio', '--force-device-scale-factor=1'] });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const logs = []; page.on('console', (m) => { if (m.type() === 'error') logs.push(m.text().slice(0, 300)); }); page.on('pageerror', (e) => logs.push('PAGEERROR: ' + String(e.stack || e).slice(0, 600)));
const t0 = Date.now();
await page.goto(url, { waitUntil: 'load', timeout: 180000 });
await page.waitForFunction(() => window.__FILM && (window.__FILM.ready === true || window.__FILM.error), null, { timeout: 300000 });
await page.evaluate(() => document.fonts.ready);
const meta = await page.evaluate(() => ({ err: window.__FILM.error, state: window.__FILM.state(), list: window.__FILM.shotList }));
console.log('READY', ((Date.now() - t0) / 1000).toFixed(1) + 's', JSON.stringify({ err: meta.err, state: meta.state }));
if (meta.err) { console.log(logs); await browser.close(); process.exit(1); }
for (const t of times) {
  const st = await page.evaluate((t) => window.__FILM.setTime(t), t);
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  const name = 'shot_' + t.toFixed(2).padStart(5, '0') + '.jpg';
  await page.screenshot({ path: path.join(outDir, name), type: 'jpeg', quality: 90, timeout: 120000 });
  const cjk = await page.evaluate(() => { const t = document.getElementById('stage').innerText; return (t.match(/[\u3000-\u303F\u4E00-\u9FFF\uFF00-\uFFEF]/g) || []).length; });
  console.log('PREVIEW', t.toFixed(2), JSON.stringify(st), 'cjk=' + cjk);
}
console.log('DONE errors=' + logs.length, logs.slice(0, 5));
await browser.close();
