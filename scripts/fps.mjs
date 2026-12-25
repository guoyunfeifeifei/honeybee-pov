import { chromium } from 'playwright-core';
import fs from 'node:fs'; import path from 'node:path';
const exe = [process.env['ProgramFiles(x86)'] && path.join(process.env['ProgramFiles(x86)'], 'Microsoft/Edge/Application/msedge.exe'), process.env.ProgramFiles && path.join(process.env.ProgramFiles, 'Microsoft/Edge/Application/msedge.exe')].find((p) => p && fs.existsSync(p));
const browser = await chromium.launch({ executablePath: exe, headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-webgl', '--disable-gpu-sandbox', '--mute-audio', '--force-device-scale-factor=1'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
await page.goto('http://127.0.0.1:5174/?skipintro=1&dpr=1&adaptive=0&labels=0&ui=0', { waitUntil: 'load' });
await page.waitForFunction(() => window.__app?.ready === true || window.__app?.error, null, { timeout: 180000 });
await page.waitForFunction(() => window.__app?.secondaryWarmed === true, null, { timeout: 30000 }).catch(() => {});
const res = await page.evaluate(async () => {
  const out = { gpu: null };
  try { const gl = window.__app.renderer.getContext(); const dbg = gl.getExtension('WEBGL_debug_renderer_info'); out.gpu = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'unknown'; } catch (e) {}
  const sample = async (label, chapter, p, t, vision) => {
    window.__app.setVision(vision); window.__app.seek(chapter, p, t); window.__app.setUI(false); window.__app.setLabels(false); window.__app.play(true);
    await new Promise((r) => setTimeout(r, 1500));
    const times = await new Promise((resolve) => { const arr = []; let last = performance.now(); let n = 0; const tick = (now) => { arr.push(now - last); last = now; if (++n < 90) requestAnimationFrame(tick); else resolve(arr.slice(5)); }; requestAnimationFrame(tick); });
    const avg = times.reduce((a, b) => a + b, 0) / times.length;
    out[label] = { fps: +(1000 / avg).toFixed(1), ms: +avg.toFixed(1), p95: +times.slice().sort((a, b) => a - b)[Math.floor(times.length * 0.95)].toFixed(1) };
  };
  await sample('hiveNat', 'hive', 0.3, 6, 'natural');
  await sample('hiveBee', 'hive', 0.3, 6, 'compound');
  await sample('honeyNat', 'honey', 0.79, 6, 'natural');
  await sample('meadow035Nat', 'meadow', 0.34, 6, 'natural');
  await sample('meadow068Nat', 'meadow', 0.68, 6, 'natural');
  await sample('meadow068Bee', 'meadow', 0.68, 6, 'compound');
  await sample('sunflower062Nat', 'sunflower', 0.62, 6, 'natural');
  await sample('sunflower062Bee', 'sunflower', 0.62, 6, 'compound');
  out.timings = window.__app.timings;
  return out;
});
console.log(JSON.stringify(res, null, 2));
await browser.close();
