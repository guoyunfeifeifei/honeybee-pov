// QA for the finished square film: container specs, loudness, frame health, sampled stills, English-only overlay scan.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const arg = (n, d) => { const h = args.find((a) => a.startsWith('--' + n + '=')); return h ? h.slice(n.length + 3) : d; };
const FFMPEG = process.env.FFMPEG_PATH || 'ffmpeg';
const FFPROBE = process.env.FFPROBE_PATH || 'ffprobe';
const mp4 = path.resolve(ROOT, arg('mp4', 'video/final/honeybee-pov-1080x1080-24s.mp4'));
const qaDir = path.resolve(ROOT, arg('out', 'video/qa'));
fs.mkdirSync(qaDir, { recursive: true });
const checks = []; let failed = 0;
const check = (name, pass, detail) => { checks.push({ name, pass: !!pass, detail }); if (!pass) failed++; console.log((pass ? 'PASS' : 'FAIL') + '  ' + name + (detail !== undefined ? ' — ' + detail : '')); };
if (!fs.existsSync(mp4)) throw new Error('Missing MP4: ' + mp4);

// 1) container & stream specs
const probe = spawnSync(FFPROBE, ['-v', 'error', '-show_format', '-show_streams', '-of', 'json', mp4], { encoding: 'utf8' });
const info = JSON.parse(probe.stdout || '{}');
const v = (info.streams || []).find((s) => s.codec_type === 'video') || {};
const a = (info.streams || []).find((s) => s.codec_type === 'audio') || {};
const fmt = info.format || {};
check('video codec H.264 High', v.codec_name === 'h264' && v.profile === 'High', (v.codec_name || '?') + ' / ' + (v.profile || '?'));
check('resolution 1080x1080', v.width === 1080 && v.height === 1080, v.width + 'x' + v.height);
check('frame rate 24 fps', v.r_frame_rate === '24/1' && v.avg_frame_rate === '24/1', v.r_frame_rate + ' / ' + v.avg_frame_rate);
check('576 frames', Number(v.nb_frames) === 576, String(v.nb_frames));
check('pixel format yuv420p', v.pix_fmt === 'yuv420p', String(v.pix_fmt));
check('BT.709 tags + limited range', v.color_space === 'bt709' && v.color_primaries === 'bt709' && v.color_transfer === 'bt709' && v.color_range === 'tv', [v.color_space, v.color_primaries, v.color_transfer, v.color_range].join(' / '));
check('duration 24.0 s (+/-0.08)', Math.abs(Number(fmt.duration) - 24.0) <= 0.08, Number(fmt.duration).toFixed(3) + ' s');
check('audio AAC stereo 48 kHz', a.codec_name === 'aac' && Number(a.channels) === 2 && Number(a.sample_rate) === 48000, [a.codec_name, a.channels + 'ch', a.sample_rate + ' Hz', a.bit_rate].join(' / '));
const head = fs.readFileSync(mp4).subarray(0, 64).toString('latin1');
// faststart: moov atom before mdat
const moovPos = head.indexOf('moov') >= 0 ? head.indexOf('moov') : -1;
const mdatPos = head.indexOf('mdat') >= 0 ? head.indexOf('mdat') : -1;
check('faststart (moov before mdat)', moovPos >= 0 && (mdatPos < 0 || moovPos < mdatPos), 'moov@' + moovPos + ' mdat@' + mdatPos);

// 2) loudness
const lr = spawnSync(FFMPEG, ['-hide_banner', '-nostats', '-i', mp4, '-map', '0:a:0', '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' });
const lt = (lr.stderr || '') + (lr.stdout || '');
const mi = lt.match(/Integrated loudness:\s*I:\s*(-?[\d.]+)\s*LUFS/);
const mtp = lt.match(/True peak:\s*Peak:\s*(-?[\d.]+)\s*dBFS/);
const lufs = mi ? Number(mi[1]) : null, tp = mtp ? Number(mtp[1]) : null;
check('loudness -16 LUFS (+/-1)', lufs !== null && Math.abs(lufs + 16) <= 1.0, lufs === null ? 'not parsed' : lufs + ' LUFS');
check('true peak <= -1 dBTP', tp !== null && tp <= -1.0, tp === null ? 'not parsed' : tp + ' dBTP');

// 3) frames: black / freeze health via signalstats
const stats = spawnSync(FFMPEG, ['-hide_banner', '-nostats', '-i', mp4, '-vf', 'signalstats,metadata=print:file=-', '-an', '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const st = stats.stdout || '';
const yavg = [...st.matchAll(/lavfi\.signalstats\.YAVG=([\d.]+)/g)].map((m) => Number(m[1]));
const ymin = Math.min(...yavg), ymax = Math.max(...yavg);
check('frame statistics present (>= 570 frames)', yavg.length >= 570, yavg.length + ' frames');
check('no black frames (min YAVG > 8)', ymin > 8, 'min YAVG=' + ymin.toFixed(1) + ', max=' + ymax.toFixed(1));
// blackdetect at a threshold that would catch true black only
const bd = spawnSync(FFMPEG, ['-hide_banner', '-nostats', '-i', mp4, '-vf', 'blackdetect=d=0.08:pix_th=0.035', '-an', '-f', 'null', '-'], { encoding: 'utf8' });
const blacks = [...((bd.stderr || '') + (bd.stdout || '')).matchAll(/black_start:([\d.]+)\s+black_end:([\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
check('no black segments >= 0.08 s', blacks.length === 0, blacks.length ? JSON.stringify(blacks) : 'none');

// 4) sampled stills from the finished MP4 (at each shot midpoint-ish)
const times = arg('times', '2.5,3.95,6.5,8.8,11.8,14.2,17.2,20.9,23.4').split(',').map(Number);
for (const t of times) {
  const out = path.join(qaDir, 'still_' + t.toFixed(2).padStart(5, '0') + '.jpg');
  const r = spawnSync(FFMPEG, ['-y', '-hide_banner', '-loglevel', 'error', '-ss', String(t), '-i', mp4, '-frames:v', '1', '-q:v', '2', out], { encoding: 'utf8' });
  if (r.status !== 0) check('extract still ' + t + 's', false, (r.stderr || '').slice(0, 200));
}
const stills = fs.readdirSync(qaDir).filter((f) => f.startsWith('still_'));
check('nine QA stills extracted', stills.length >= 9, stills.length + ' files');

// 5) English-only source scan for film files
const textFiles = ['film.html', 'src/film.js', 'src/film.css', 'src/filmConfig.js', 'video/storyboard.md'];
let cjkTotal = 0;
for (const rel of textFiles) {
  const p = path.join(ROOT, rel); if (!fs.existsSync(p)) continue;
  const t = fs.readFileSync(p, 'utf8'); const c = (t.match(/[\u3000-\u303F\u4E00-\u9FFF\uFF00-\uFFEF]/g) || []).length; cjkTotal += c;
}
check('English-only film sources (0 CJK)', cjkTotal === 0, cjkTotal + ' CJK characters');

const report = { file: mp4, sizeMB: +(fs.statSync(mp4).size / 1048576).toFixed(2), format: fmt, video: v, audio: a, loudness: { lufs, truePeak: tp }, frameStats: { count: yavg.length, minYAVG: ymin, maxYAVG: ymax }, blackSegments: blacks, checks, failed };
fs.writeFileSync(path.join(qaDir, 'qa-report.json'), JSON.stringify(report, null, 2));
console.log('QA DONE failed=' + failed + ' of ' + checks.length + '; report: ' + path.join(qaDir, 'qa-report.json'));
process.exitCode = failed ? 1 : 0;
