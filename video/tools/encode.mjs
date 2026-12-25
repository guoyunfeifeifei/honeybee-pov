// Encode the 1080x1080 @ 24 fps frames + procedural soundtrack into the final square MP4.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const arg = (n, d) => { const h = args.find((a) => a.startsWith('--' + n + '=')); return h ? h.slice(n.length + 3) : d; };
const FFMPEG = process.env.FFMPEG_PATH || 'ffmpeg';
const FFPROBE = process.env.FFPROBE_PATH || 'ffprobe';
const framesDir = path.resolve(ROOT, arg('frames', 'video/frames'));
const audio = path.resolve(ROOT, arg('audio', 'video/audio/soundtrack_final.wav'));
const out = path.resolve(ROOT, arg('out', 'video/final/honeybee-pov-1080x1080-24s.mp4'));
const crf = arg('crf', '15');
const preset = arg('preset', 'slow');
fs.mkdirSync(path.dirname(out), { recursive: true });
const frameCount = fs.readdirSync(framesDir).filter((f) => /^f_\d{4}\.jpg$/.test(f)).length;
console.log('frames available:', frameCount);
if (frameCount < 576) throw new Error('Not enough frames: ' + frameCount + '/576');
if (!fs.existsSync(audio)) throw new Error('Missing audio: ' + audio);

// JPEG frames are full-range BT.601; convert explicitly to limited-range BT.709 yuv420p.
const vf = 'scale=in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv:flags=lanczos+accurate_rnd+full_chroma_int,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv';
const av = [
  '-y', '-hide_banner', '-loglevel', 'warning',
  '-framerate', '24', '-start_number', '0', '-i', path.join(framesDir, 'f_%04d.jpg'),
  '-i', audio,
  '-vf', vf,
  '-c:v', 'libx264', '-preset', preset, '-crf', String(crf), '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-level', '4.0',
  '-x264-params', 'keyint=48:min-keyint=24:bframes=2:ref=4:aq-mode=3:colorprim=bt709:transfer=bt709:colormatrix=bt709',
  '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
  '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2',
  '-t', '24', '-shortest', '-movflags', '+faststart',
  '-metadata', 'title=APIS - Honeybee POV',
  '-metadata', 'artist=APIS / Honeybee POV (procedural Three.js film)',
  '-metadata', 'comment=1080x1080 - 24 fps - 24 s - English edition - procedurally generated with Three.js',
  '-metadata', 'language=eng',
  out,
];
const t0 = Date.now();
const r = spawnSync(FFMPEG, av, { stdio: 'inherit' });
if (r.status !== 0) throw new Error('ffmpeg failed with code ' + r.status);
const probe = spawnSync(FFPROBE, ['-v', 'error', '-show_entries', 'format=duration,size,bit_rate:stream=index,codec_name,codec_type,profile,width,height,pix_fmt,r_frame_rate,avg_frame_rate,nb_frames,color_space,color_primaries,color_transfer,color_range,sample_rate,channels,bit_rate', '-of', 'default=nw=1', out], { encoding: 'utf8' });
console.log('ENCODED', out, 'in', ((Date.now() - t0) / 1000).toFixed(1) + 's', 'size=' + (fs.statSync(out).size / 1048576).toFixed(2) + 'MB');
console.log(probe.stdout.trim());
