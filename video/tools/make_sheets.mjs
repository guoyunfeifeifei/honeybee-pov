// Build storyboard.jpg, poster.jpg and contact-sheet.jpg from the rendered frames + finished MP4.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const VIDEO = path.join(ROOT, 'video');
const FRAMES = path.join(VIDEO, 'frames');
const args = process.argv.slice(2);
const arg = (n, d) => { const h = args.find((a) => a.startsWith('--' + n + '=')); return h ? h.slice(n.length + 3) : d; };
const FFMPEG = process.env.FFMPEG_PATH || 'ffmpeg';
const mp4 = path.resolve(ROOT, arg('mp4', 'video/final/honeybee-pov-1080x1080-24s.mp4'));

const SHOTS = [
  { n: '01', act: 'AMBER', title: 'First Light', time: '0.00 – 3.00 s', frame: 60, look: 'Hive comb · macro · natural light', copy: 'Title card — A THREE.JS FILM · 2026 / "Honeybee POV" / "See the world through the eyes of a worker honeybee."', note: 'Dark-to-amber fade in; honey cells glide past while a worker enters frame right.' },
  { n: '02', act: 'AMBER', title: 'The Way Out', time: '3.00 – 5.25 s', frame: 95, look: 'Entrance tunnel · macro · natural light', copy: 'AMBER TO GOLD / The Way Out / WARM WAX · LIQUID GOLD · ONE BRIGHT DOORWAY', note: 'Camera rises into the blazing wax-rimmed doorway; warm cream veil flashes to the cut.' },
  { n: '03', act: 'GOLD', title: 'Lift-off', time: '5.25 – 7.75 s', frame: 173, look: 'Meadow · low flight · natural light', copy: 'FIRST BREATH OF AIR / Lift-off / GRASS BECOMES FOREST', note: 'Cream veil dissolves over meadow; daisies, lavender, poppies, field sunflowers and mountains.' },
  { n: '04', act: 'GOLD', title: 'A Different Sky', time: '7.75 – 10.50 s', frame: 210, look: 'Meadow · rising glide · COMPOUND VISION', copy: 'COMPOUND VISION / A Different Sky / ULTRAVIOLET · BLUE · GREEN — A WORLD WITHOUT RED', note: 'Hard cut into hexagonal ommatidia and UV / blue / green colour remap; the sky turns violet-blue.' },
  { n: '05', act: 'GOLD', title: 'The Landing', time: '10.50 – 13.25 s', frame: 283, look: 'Hero sunflower · approach · natural light', copy: 'THE APPROACH / The Landing / HOVER · TOUCH DOWN · HOLD ON', note: 'Back to natural gold; the 45 cm head grows from one third to two thirds of the square.' },
  { n: '06', act: 'GOLD', title: '137.5°', time: '13.25 – 16.25 s', frame: 338, look: 'Disc florets · macro · natural light', copy: 'THE GOLDEN ANGLE / 137.5° / 1,900 DISC FLORETS · ONE SPIRAL OF GOLD', note: 'Scale jump into the Fermat spiral: anther columns left, striated ray petals streaming right.' },
  { n: '07', act: 'HONEY', title: 'Homecoming', time: '16.25 – 19.00 s', frame: 413, look: 'Honeycomb · glide · natural light', copy: 'AMBER, CELL BY CELL / Homecoming / CARRY THE EVENING HOME', note: 'Descends past pollen cells and capped honey under the wax entrance collar.' },
  { n: '08', act: 'HONEY', title: 'The Waggle Dance', time: '19.00 – 21.50 s', frame: 501, look: 'Comb · dancer · natural light', copy: 'A LIVING MAP / Written in Motion / ANGLE AND DURATION ENCODE DIRECTION AND DISTANCE', note: 'Figure-eight dancer framed high with an 11 mm target shift; copy stays clear of wings and legs.' },
  { n: '09', act: 'HONEY', title: 'Honey Light — End Card', time: '21.50 – 24.00 s', frame: 562, look: 'Liquid honey · end card · natural light', copy: 'APIS · HONEYBEE POV / Honeybee POV / "A real-time world in Three.js — every petal, cell and wingbeat generated live." / guoyunfeifeifei.github.io/honeybee-pov', note: 'Deep brown veil ramps to 80 % over honey; centred end card holds to the final frame.' },
];
for (const s of SHOTS) { const fp = path.join(FRAMES, 'f_' + String(s.frame).padStart(4, '0') + '.jpg'); if (!fs.existsSync(fp)) throw new Error('Missing frame ' + fp + ' (render frames first)'); }

const actColor = { AMBER: '#ffb45a', GOLD: '#ffd27a', HONEY: '#f6b04a' };
const boardHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>APIS — Honeybee POV · Storyboard</title>
<style>
@font-face{font-family:'CG';src:url('../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2') format('woff2');font-weight:600;font-style:normal}
@font-face{font-family:'CG';src:url('../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-normal.woff2') format('woff2');font-weight:700;font-style:normal}
@font-face{font-family:'CG';src:url('../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2') format('woff2');font-weight:500;font-style:italic}
@font-face{font-family:'Man';src:url('../node_modules/@fontsource/manrope/files/manrope-latin-500-normal.woff2') format('woff2');font-weight:500;font-style:normal}
@font-face{font-family:'Man';src:url('../node_modules/@fontsource/manrope/files/manrope-latin-600-normal.woff2') format('woff2');font-weight:600;font-style:normal}
@font-face{font-family:'Man';src:url('../node_modules/@fontsource/manrope/files/manrope-latin-700-normal.woff2') format('woff2');font-weight:700;font-style:normal}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#0b0704;}
body{width:1840px;color:#fff6e6;font-family:'Man',sans-serif;-webkit-font-smoothing:antialiased;padding:60px 64px 54px;background:radial-gradient(130% 70% at 20% 0%, #20140a 0%, #0b0704 58%, #070403 100%);}
.top{display:flex;justify-content:space-between;align-items:flex-end;gap:40px;padding-bottom:30px;margin-bottom:32px;border-bottom:1px solid rgba(255,220,160,.18);position:relative;}
.top::after{content:'';position:absolute;left:0;bottom:-1px;width:150px;height:2px;background:linear-gradient(90deg,#ffcf7a,transparent);}
.kicker{display:flex;align-items:center;gap:14px;font-size:12px;font-weight:700;letter-spacing:.28em;color:#ffcf7a;text-transform:uppercase;margin-bottom:16px;}
.kicker i{display:inline-block;width:44px;height:1px;background:linear-gradient(90deg,#ffcf7a,transparent);}
h1{font-family:'CG',serif;font-weight:600;font-size:82px;line-height:.96;letter-spacing:-.015em;color:#fff6e6;}
h1 em{font-family:'CG',serif;font-style:italic;font-weight:500;color:#ffcf7a;font-size:.72em;margin-left:10px;}
.right{text-align:right;font-size:11px;font-weight:600;letter-spacing:.16em;line-height:2.05;color:rgba(255,238,212,.74);text-transform:uppercase;white-space:nowrap;}
.right b{color:#ffcf7a;font-weight:700;}
.acts{display:flex;gap:10px;justify-content:flex-end;margin-bottom:12px;}
.act{font-size:10px;font-weight:700;letter-spacing:.2em;padding:5px 12px;border-radius:99px;border:1px solid rgba(255,220,160,.28);}
.act.a1{color:#ffc47c;border-color:rgba(255,180,90,.45);}
.act.a2{color:#ffe09a;border-color:rgba(255,215,130,.45);}
.act.a3{color:#ffc878;border-color:rgba(255,190,90,.45);}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:30px 28px;}
.card{background:rgba(20,13,7,.82);border:1px solid rgba(255,220,160,.14);border-radius:8px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 22px 50px rgba(0,0,0,.35);}
.shot{position:relative;aspect-ratio:1/1;overflow:hidden;background:#080503;}
.shot img{width:100%;height:100%;display:block;object-fit:cover;}
.badge{position:absolute;left:14px;top:14px;display:flex;align-items:center;gap:9px;padding:6px 11px 6px 8px;border-radius:99px;background:rgba(8,5,3,.72);border:1px solid rgba(255,220,160,.26);backdrop-filter:blur(8px);}
.badge b{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:linear-gradient(140deg,#ffe2a6,#e9a54b);color:#1a0f06;font-family:'CG',serif;font-weight:700;font-size:16px;letter-spacing:.02em;}
.badge span{font-size:10px;font-weight:700;letter-spacing:.18em;color:#ffe4b0;}
.badge em{margin-left:4px;font-size:10px;letter-spacing:.14em;color:rgba(255,238,212,.72);font-style:normal;}
.body{padding:17px 20px 18px;display:flex;flex-direction:column;gap:9px;flex:1;}
.head{display:flex;justify-content:space-between;align-items:baseline;gap:10px;}
.head h2{font-family:'CG',serif;font-weight:600;font-size:33px;line-height:1;letter-spacing:-.01em;color:#fff6e6;}
.head time{font-size:10px;font-weight:600;letter-spacing:.12em;color:#ffd893;white-space:nowrap;font-variant-numeric:tabular-nums;}
.look{font-size:9px;font-weight:600;letter-spacing:.17em;text-transform:uppercase;color:rgba(255,206,128,.85);}
.copy{font-family:'CG',serif;font-weight:500;font-size:18.5px;line-height:1.27;color:rgba(255,246,232,.94);letter-spacing:.003em;}
.note{font-size:10.5px;font-weight:500;line-height:1.52;letter-spacing:.015em;color:rgba(255,239,214,.6);margin-top:auto;padding-top:5px;border-top:1px solid rgba(255,225,180,.1);}
.foot{display:flex;justify-content:space-between;gap:20px;margin-top:30px;padding-top:17px;border-top:1px solid rgba(255,220,160,.16);font-size:10px;font-weight:600;letter-spacing:.19em;color:rgba(255,236,208,.55);text-transform:uppercase;}
.foot b{color:#ffcf7a;font-weight:700;}
</style></head><body>
<div class="top">
 <div>
  <div class="kicker"><i></i>APIS · HONEYBEE POV <span style="color:rgba(255,238,212,.55)">/</span> STORYBOARD</div>
  <h1>Twenty-four seconds<em>of honey light.</em></h1>
 </div>
 <div class="right">
  <div class="acts"><span class="act a1">I · AMBER</span><span class="act a2">II · GOLD</span><span class="act a3">III · HONEY</span></div>
  <div><b>1080 × 1080</b> · 1:1 SQUARE · <b>24 FPS</b> · <b>24.0 s</b> · 576 FRAMES</div>
  <div>H.264 HIGH · YUV420P · BT.709 · AAC 48 kHz STEREO · −16 LUFS</div>
  <div>ENGLISH ONLY · PROCEDURAL THREE.JS FILM · <b>9 SHOTS</b> · 8 CUTS</div>
 </div>
</div>
<div class="grid">
${SHOTS.map((s) => `<article class="card">
  <div class="shot"><img src="frames/f_${String(s.frame).padStart(4, '0')}.jpg" alt="Shot ${s.n}">
   <div class="badge"><b>${s.n}</b><span>${s.act}</span><em>· ${s.time}</em></div>
  </div>
  <div class="body">
   <div class="head"><h2>${s.title}</h2><time>${s.time}</time></div>
   <div class="look">${s.look}</div>
   <div class="copy">${s.copy}</div>
   <div class="note">${s.note}</div>
  </div>
 </article>`).join('')}
</div>
<div class="foot">
 <div><b>APIS / Honeybee POV</b> — storyboard for the 1080 × 1080 square film · frames shown are final rendered stills</div>
 <div>Source: <b>honeybee-pov-en</b> · Live world: <b>guoyunfeifeifei.github.io/honeybee-pov</b></div>
</div>
</body></html>`;
const boardPath = path.join(VIDEO, 'storyboard.html');
fs.writeFileSync(boardPath, boardHtml);
const exe = [process.env.EDGE_PATH, process.env['ProgramFiles(x86)'] && path.join(process.env['ProgramFiles(x86)'], 'Microsoft/Edge/Application/msedge.exe'), process.env.ProgramFiles && path.join(process.env.ProgramFiles, 'Microsoft/Edge/Application/msedge.exe')].filter(Boolean).find((p) => fs.existsSync(p));
const browser = await chromium.launch({ executablePath: exe, headless: true, args: ['--allow-file-access-from-files', '--hide-scrollbars', '--force-device-scale-factor=1'] });
const page = await browser.newPage({ viewport: { width: 1840, height: 1200 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(boardPath).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(VIDEO, 'storyboard.jpg'), type: 'jpeg', quality: 92, fullPage: true, timeout: 120000 });
await browser.close();
console.log('storyboard.html + storyboard.jpg written');

// poster.jpg = opening title-card frame
fs.copyFileSync(path.join(FRAMES, 'f_0060.jpg'), path.join(VIDEO, 'poster.jpg'));
console.log('poster.jpg written from frame 60');

// contact sheet from the finished MP4: 12 frames (1,3,...,23 s), 4x3 tiles of 540 px
if (fs.existsSync(mp4)) {
  const r = spawnSync(FFMPEG, ['-y', '-hide_banner', '-loglevel', 'error', '-i', mp4, '-vf', 'fps=1/2:start_time=0.6,scale=540:540:flags=lanczos,tile=4x3:padding=6:margin=6:color=0x0b0704', '-frames:v', '1', '-q:v', '2', path.join(VIDEO, 'contact-sheet.jpg')], { encoding: 'utf8' });
  if (r.status !== 0) console.log('contact-sheet ffmpeg error', (r.stderr || '').slice(0, 400)); else console.log('contact-sheet.jpg written');
} else console.log('MP4 not found yet — skipping contact sheet');
