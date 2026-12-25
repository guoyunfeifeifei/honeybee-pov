import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

// Curated deterministic capture set (English edition). Requires the dev server on 127.0.0.1:5174.
// Usage: node scripts/shots.mjs
// Env: W, H, OUTDIR, BASE_URL, SHOTS (JSON subset of DESKTOP), MOBILE=0 to skip mobile pass.
const W = Number(process.env.W || 1600), H = Number(process.env.H || 1000);
const outDir = process.env.OUTDIR ? path.resolve(process.env.OUTDIR) : path.resolve(process.cwd(), 'screenshots');
fs.mkdirSync(outDir, { recursive: true });
const BASE = process.env.BASE_URL || 'http://127.0.0.1:5174/';
const edgeCandidates = [
  process.env.EDGE_PATH,
  process.env['ProgramFiles(x86)'] && path.join(process.env['ProgramFiles(x86)'], 'Microsoft/Edge/Application/msedge.exe'),
  process.env.ProgramFiles && path.join(process.env.ProgramFiles, 'Microsoft/Edge/Application/msedge.exe'),
  process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Microsoft/Edge/Application/msedge.exe'),
  process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Thorium/Application/thorium.exe'),
].filter(Boolean);
const exe = edgeCandidates.find((p) => fs.existsSync(p));
if (!exe) throw new Error('No Chromium browser found. Set EDGE_PATH.');
const launchArgs = ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-webgl', '--disable-gpu-sandbox', '--hide-scrollbars', '--mute-audio', '--force-device-scale-factor=1'];

const DESKTOP = [
  { out: '00-cover.jpg', cover: true, wait: 1800 },
  { out: '01-hive-amber.jpg', chapter: 'hive', p: 0.29, t: 6.3, vision: 'natural', ui: false, wait: 700 },
  { out: '02-hive-compound.jpg', chapter: 'hive', p: 0.29, t: 6.3, vision: 'compound', ui: false, wait: 700 },
  { out: '03-hive-entrance.jpg', chapter: 'hive', p: 0.855, t: 6.3, vision: 'natural', ui: false, wait: 700 },
  { out: '04-meadow-lavender.jpg', chapter: 'meadow', p: 0.335, t: 6.3, vision: 'natural', ui: false, wait: 700 },
  { out: '05-meadow-golden.jpg', chapter: 'meadow', p: 0.655, t: 6.3, vision: 'natural', ui: false, wait: 700 },
  { out: '06-meadow-bee-vision.jpg', chapter: 'meadow', p: 0.655, t: 6.3, vision: 'compound', ui: false, wait: 700 },
  { out: '07-sunflower-approach.jpg', chapter: 'sunflower', p: 0.27, t: 6.3, vision: 'natural', ui: false, wait: 700 },
  { out: '08-sunflower-macro.jpg', chapter: 'sunflower', p: 0.62, t: 6.3, vision: 'natural', ui: false, wait: 700 },
  { out: '09-sunflower-bee-vision.jpg', chapter: 'sunflower', p: 0.62, t: 6.3, vision: 'compound', ui: false, wait: 700 },
  { out: '10-honey-macro.jpg', chapter: 'honey', p: 0.80, t: 6.3, vision: 'natural', ui: false, wait: 700 },
  { out: '11-honey-dance.jpg', chapter: 'honey', p: 0.63, t: 6.3, vision: 'natural', ui: false, wait: 700 },
  { out: '12-ui-hive.jpg', chapter: 'hive', p: 0.215, t: 6.3, vision: 'compound', ui: true, labels: true, play: true, wait: 260, settle: 180 },
  { out: '13-ui-meadow.jpg', chapter: 'meadow', p: 0.635, t: 11.5, vision: 'natural', ui: true, labels: true, play: true, wait: 420, settle: 320 },
  { out: '14-ui-sunflower.jpg', chapter: 'sunflower', p: 0.50, t: 10.5, vision: 'natural', ui: true, labels: true, play: true, wait: 420, settle: 320 },
  { out: '15-ui-honey.jpg', chapter: 'honey', p: 0.575, t: 10.5, vision: 'natural', ui: true, labels: true, play: true, wait: 420, settle: 320 },
];
const MOBILE = [
  { out: 'm00-cover.jpg', cover: true, wait: 1700 },
  { out: 'm01-hive.jpg', chapter: 'hive', p: 0.25, t: 6.3, vision: 'compound', ui: true, labels: true, play: true, wait: 420, settle: 320 },
  { out: 'm02-meadow.jpg', chapter: 'meadow', p: 0.64, t: 11.5, vision: 'natural', ui: true, labels: true, play: true, wait: 420, settle: 320 },
  { out: 'm03-sunflower.jpg', chapter: 'sunflower', p: 0.55, t: 10.5, vision: 'natural', ui: true, labels: true, play: true, wait: 420, settle: 320 },
  { out: 'm04-honey.jpg', chapter: 'honey', p: 0.58, t: 10.5, vision: 'natural', ui: true, labels: true, play: true, wait: 420, settle: 320 },
];

async function run(browser, viewport, spec, label) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  const logs = [];
  page.on('console', (m) => { if (m.type() === 'error') logs.push('ERROR: ' + m.text().slice(0, 500)); });
  page.on('pageerror', (e) => logs.push('PAGEERROR: ' + String(e.stack || e).slice(0, 900)));
  const t0 = Date.now();
  await page.goto(BASE + '?dpr=1&adaptive=0', { waitUntil: 'load' });
  await page.waitForFunction(() => window.__app?.ready === true || window.__app?.error, null, { timeout: 180000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1700);
  const initMs = Date.now() - t0;
  // let the background hive warm-up finish before switching worlds (covers + interactive flow already works without waiting)
  if (spec.some((x) => !x.cover)) { try { await page.waitForFunction(() => window.__app?.secondaryWarmed === true, null, { timeout: 30000 }); } catch (e) {} }
  const results = [];
  for (const s of spec) {
    if (!s.cover) {
      await page.evaluate((s) => {
        const a = window.__app;
        a.seek(s.chapter, s.p, s.t);
        a.setVision(s.vision || 'natural');
        if (s.ui) { a.setUI(true); a.setLabels(!!s.labels); }
        else { a.setUI(false); a.setLabels(false); document.getElementById('intro').hidden = true; }
        if (s.play) a.play(true);
      }, s);
      await page.waitForTimeout(s.wait || 600);
      if (s.settle) await page.waitForTimeout(s.settle);
    }
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    await page.screenshot({ path: path.join(outDir, s.out), type: 'jpeg', quality: 92, timeout: 120000 });
    const st = await page.evaluate(() => ({ s: window.__app.state(), d: { calls: window.__app.debug().calls, programs: window.__app.debug().programs, stats: window.__app.debug().stats }, err: window.__app.error }));
    results.push({ out: s.out, id: st.s.id, p: st.s.p, playing: st.s.playing, vision: st.s.vision, pins: await page.evaluate(() => [...document.querySelectorAll('.pin.is-on')].map((el) => el.querySelector('b').textContent)) });
    console.log('SHOT', label, s.out, JSON.stringify(results[results.length - 1]));
  }
  const timings = await page.evaluate(() => window.__app.timings);
  await page.close();
  return { label, initMs, timings, logs, results };
}

const browser = await chromium.launch({ executablePath: exe, headless: true, args: launchArgs });
const main = await run(browser, { width: W, height: H }, process.env.SHOTS ? JSON.parse(process.env.SHOTS) : DESKTOP, 'desktop');
const mob = (process.env.MOBILE === '0' || process.env.SHOTS) ? null : await run(browser, { width: 390, height: 844 }, MOBILE, 'mobile');
await browser.close();
const summary = { desktop: main, mobile: mob };
fs.writeFileSync(path.join(outDir, 'shots-report.json'), JSON.stringify(summary, null, 2));
console.log('SUMMARY', JSON.stringify({ desktop: { initMs: main.initMs, timings: main.timings, logs: main.logs, count: main.results.length }, mobile: mob ? { initMs: mob.initMs, logs: mob.logs, count: mob.results.length } : null }));
