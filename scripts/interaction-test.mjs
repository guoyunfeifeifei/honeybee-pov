import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
const outDir = path.resolve(process.cwd(), 'screenshots');
fs.mkdirSync(outDir, { recursive: true });
const edgeCandidates = [process.env.EDGE_PATH, process.env['ProgramFiles(x86)'] && path.join(process.env['ProgramFiles(x86)'], 'Microsoft/Edge/Application/msedge.exe'), process.env.ProgramFiles && path.join(process.env.ProgramFiles, 'Microsoft/Edge/Application/msedge.exe'), process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Microsoft/Edge/Application/msedge.exe')].filter(Boolean);
const exe = edgeCandidates.find((p) => fs.existsSync(p));
const BASE = process.env.BASE_URL || 'http://127.0.0.1:5174/';
const browser = await chromium.launch({ executablePath: exe, headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-webgl', '--disable-gpu-sandbox', '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const logs = [];
page.on('console', (m) => { if (m.type() === 'error') logs.push('ERROR: ' + m.text().slice(0, 500)); });
page.on('pageerror', (e) => logs.push('PAGEERROR: ' + String(e.stack || e).slice(0, 800)));
await page.goto(BASE + '?dpr=1&adaptive=0', { waitUntil: 'load' });
await page.waitForFunction(() => window.__app?.ready === true || window.__app?.error, null, { timeout: 180000 });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1600);
const results = {};
results.initial = await page.evaluate(() => ({ entered: window.__app.state().entered, introHidden: document.getElementById('intro').hidden, btnDisabled: document.getElementById('enterBtn').disabled, loaderHidden: document.getElementById('loader').hidden }));
await page.screenshot({ path: path.join(outDir, 'ui-00-cover.jpg'), type: 'jpeg', quality: 90 });
await page.click('#enterBtn');
await page.waitForTimeout(2600);
results.afterEnter = await page.evaluate(() => ({ ...window.__app.state(), introHidden: document.getElementById('intro').hidden, uiOpacity: getComputedStyle(document.getElementById('ui')).opacity }));
await page.screenshot({ path: path.join(outDir, 'ui-01-hive.jpg'), type: 'jpeg', quality: 90 });
// advance to honey view with little progress so an annotation is visible
await page.evaluate(() => window.__app.seek('hive', 0.2, 7));
await page.waitForTimeout(500);
results.labelsHive = await page.evaluate(() => ({ labels: window.__app.state().labels, pins: [...document.querySelectorAll('.pin.is-on')].map((p) => ({ t: p.querySelector('b').textContent, tr: p.style.transform })) }));
await page.evaluate(() => { window.__app.play(true); });
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(outDir, 'ui-02-hive-pin.jpg'), type: 'jpeg', quality: 90 });
// meadow + drag
await page.evaluate(() => window.__app.seek('meadow', 0.68, 9));
await page.waitForTimeout(600);
await page.screenshot({ path: path.join(outDir, 'ui-03-meadow-pin.jpg'), type: 'jpeg', quality: 90 });
results.labelsMeadow = await page.evaluate(() => ({ pins: [...document.querySelectorAll('.pin.is-on')].map((p) => ({ t: p.querySelector('b').textContent, tr: p.style.transform })) }));
await page.evaluate(() => window.__app.play(true));
await page.waitForTimeout(300);
await page.mouse.move(760, 420); await page.mouse.down(); await page.mouse.move(920, 380, { steps: 10 }); await page.mouse.up();
await page.waitForTimeout(250);
results.afterDrag = await page.evaluate(() => ({ lookYaw: window.__app.state().lookYaw, lookPitch: window.__app.state().lookPitch }));
await page.mouse.dblclick(760, 420); await page.waitForTimeout(400);
results.afterReset = await page.evaluate(() => ({ lookYaw: window.__app.state().lookYaw, lookPitch: window.__app.state().lookPitch, zoom: window.__app.state().zoom }));
await page.mouse.move(760, 420); await page.mouse.wheel(0, -260); await page.waitForTimeout(300);
results.afterWheel = await page.evaluate(() => ({ zoom: window.__app.state().zoom, fov: window.__app.state().fov }));
await page.mouse.dblclick(760, 420); await page.waitForTimeout(200);
// pause / resume via keyboard
await page.keyboard.press('Space'); await page.waitForTimeout(250);
results.afterPause = await page.evaluate(() => ({ playing: window.__app.state().playing, label: document.getElementById('playStateLabel').textContent }));
await page.keyboard.press('Space'); await page.waitForTimeout(250);
results.afterResume = await page.evaluate(() => ({ playing: window.__app.state().playing, label: document.getElementById('playStateLabel').textContent }));
// labels toggle button (seek into an annotation window first)
await page.evaluate(() => window.__app.seek('meadow', 0.64, 11.5)); await page.waitForTimeout(400); await page.evaluate(() => window.__app.play(true)); await page.waitForTimeout(200);
await page.click('#labelsBtn'); await page.waitForTimeout(350);
results.labelsOff = await page.evaluate(() => ({ labels: window.__app.state().labels, pinsOn: document.querySelectorAll('.pin.is-on').length }));
await page.click('#labelsBtn'); await page.waitForTimeout(900);
results.labelsOn = await page.evaluate(() => ({ labels: window.__app.state().labels, pinsOn: document.querySelectorAll('.pin.is-on').length }));
// vision toggle
await page.click('#visionBtn'); await page.waitForTimeout(1200);
results.visionNat = await page.evaluate(() => ({ vision: window.__app.state().vision, mix: window.__app.state().visionMix, label: document.getElementById('visionBtnLabel').textContent }));
await page.screenshot({ path: path.join(outDir, 'ui-04-meadow-natural.jpg'), type: 'jpeg', quality: 90 });
await page.click('#visionBtn'); await page.waitForTimeout(900);
results.visionBee = await page.evaluate(() => ({ vision: window.__app.state().vision, mix: window.__app.state().visionMix }));
// sound
await page.click('#soundBtn'); await page.waitForTimeout(700);
results.soundOn = await page.evaluate(() => ({ sound: window.__app.state().sound, cls: document.getElementById('soundBtn').className }));
await page.waitForTimeout(1000);
await page.click('#soundBtn'); await page.waitForTimeout(500);
results.soundOff = await page.evaluate(() => ({ sound: window.__app.state().sound, cls: document.getElementById('soundBtn').className }));
// scrub to ~62%
await page.evaluate(() => window.__app.play(true));
const tr = await page.locator('#track').boundingBox();
await page.mouse.move(tr.x + tr.width * 0.15, tr.y + 12); await page.mouse.down();
await page.mouse.move(tr.x + tr.width * 0.63, tr.y + 12, { steps: 12 });
await page.screenshot({ path: path.join(outDir, 'ui-05-scrub.jpg'), type: 'jpeg', quality: 90 });
await page.mouse.up(); await page.waitForTimeout(500);
results.afterScrub = await page.evaluate(() => ({ ...window.__app.state(), title: document.getElementById('capTitle').textContent }));
// arrow right with transition
await page.keyboard.press('ArrowRight'); await page.waitForTimeout(2300);
results.afterArrow = await page.evaluate(() => ({ chapter: window.__app.state().chapter, id: window.__app.state().id, playing: window.__app.state().playing, transition: window.__app.state().transition, title: document.getElementById('capTitle').textContent }));
await page.screenshot({ path: path.join(outDir, 'ui-06-after-arrow.jpg'), type: 'jpeg', quality: 90 });
// H hide UI
await page.keyboard.press('h'); await page.waitForTimeout(500);
results.uiHidden = await page.evaluate(() => ({ ui: window.__app.state().ui, toast: document.getElementById('toast').textContent, toastVisible: document.getElementById('toast').classList.contains('show') }));
await page.keyboard.press('h'); await page.waitForTimeout(300);
// go() to sunflower mid and honey
await page.evaluate(() => window.__app.go('sunflower')); await page.waitForTimeout(1900);
results.goSunflower = await page.evaluate(() => ({ id: window.__app.state().id, playing: window.__app.state().playing, p: window.__app.state().p }));
await page.evaluate(() => window.__app.seek('sunflower', 0.55, 11)); await page.waitForTimeout(500); await page.evaluate(() => window.__app.play(true)); await page.waitForTimeout(250);
await page.screenshot({ path: path.join(outDir, 'ui-07-sunflower.jpg'), type: 'jpeg', quality: 90 });
await page.evaluate(() => window.__app.go('honey')); await page.waitForTimeout(1900);
await page.evaluate(() => window.__app.seek('honey', 0.56, 11)); await page.waitForTimeout(500); await page.evaluate(() => window.__app.play(true)); await page.waitForTimeout(250);
await page.screenshot({ path: path.join(outDir, 'ui-08-honey.jpg'), type: 'jpeg', quality: 90 });
results.logs = logs;
fs.writeFileSync(path.join(outDir, 'interaction-report.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
await browser.close();
