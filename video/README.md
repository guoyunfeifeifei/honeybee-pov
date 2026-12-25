# APIS — Honeybee POV · 1080 × 1080 film (24 s, English)

A square, sound-on, all-English short film cut from the English edition of the interactive Three.js world. Nine shots, eight cuts, one opening title card, seven lower-thirds and a closing end card carry the viewer from the amber hive to a compound-eye meadow, a macro sunflower, the waggle dance and the final honey-light end card.

## Deliverables

| File | What it is |
| --- | --- |
| `video/final/honeybee-pov-1080x1080-24s.mp4` | Final film — 1080 × 1080, 24.0 s, 576 frames @ 24 fps, H.264 High / yuv420p / BT.709 limited range, faststart, CRF 15 slow; AAC-LC 48 kHz stereo 192 kbps; 69.59 MB |
| `video/storyboard.md` | Full written storyboard: idea, visual system, shot list with timecodes/frames/copy, shot-by-shot direction, camera map, sound design, QA checklist |
| `video/storyboard.jpg` | 3 × 3 visual storyboard built from the final rendered frames (1840 px wide) + `video/storyboard.html` source |
| `video/poster.jpg` | 1080 × 1080 key-art poster = opening title frame (t = 2.5 s) |
| `video/contact-sheet.jpg` | 12-frame contact sheet sampled from the finished MP4 (4 × 3 tiles) |
| `video/qa/` | Nine stills extracted from the final MP4 + `qa-report.json` |
| `video/audio/` | `score_raw.wav` (Node synthesis) and `soundtrack_final.wav` (two-pass loudnorm to −16 LUFS) |
| `video/frames/` | 576 JPEG frames (f_0000.jpg … f_0575.jpg, q96) — intermediate, not for git |
| `video/tools/` | `preview.mjs`, `render_frames.mjs`, `build_audio.mjs`, `encode.mjs`, `qa.mjs`, `make_sheets.mjs` |
| `film.html`, `src/film.js`, `src/film.css`, `src/filmConfig.js` | Deterministic film capture page: `window.__FILM.setFrame(n)` / `setTime(t)` renders any frame in isolation |

The MP4, frame sequence, preview grabs, WAVs and QA stills are intentionally kept out of git / GitHub Pages (large media). Storyboard (MD + JPG), poster, contact sheet, QA report, audio tools and the film source are small and tracked; `video/storyboard.html` references `frames/f_*.jpg`, so the board image is committed while its source stills stay local.

## Film structure

| # | Shot | Time | Frames | Vision | Main English copy |
| --- | --- | --- | --- | --- | --- |
| 01 | First Light | 0.00–3.00 | 0–71 | Natural | `A THREE.JS FILM · 2026` / **Honeybee** *POV* / "See the world through the eyes of a worker honeybee." |
| 02 | The Way Out | 3.00–5.25 | 72–125 | Natural | `AMBER TO GOLD` / **The Way Out** / `WARM WAX · LIQUID GOLD · ONE BRIGHT DOORWAY` → cream veil |
| 03 | Lift-off | 5.25–7.75 | 126–185 | Natural | `FIRST BREATH OF AIR` / **Lift-off** / `GRASS BECOMES FOREST` |
| 04 | A Different Sky | 7.75–10.50 | 186–251 | **Compound** | `COMPOUND VISION` / **A Different Sky** / `ULTRAVIOLET · BLUE · GREEN — A WORLD WITHOUT RED` |
| 05 | The Landing | 10.50–13.25 | 252–317 | Natural | `THE APPROACH` / **The Landing** / `HOVER · TOUCH DOWN · HOLD ON` |
| 06 | 137.5° | 13.25–16.25 | 318–389 | Natural | `THE GOLDEN ANGLE` / **137.5°** / `1,900 DISC FLORETS · ONE SPIRAL OF GOLD` |
| 07 | Homecoming | 16.25–19.00 | 390–455 | Natural | `AMBER, CELL BY CELL` / **Homecoming** / `CARRY THE EVENING HOME` |
| 08 | The Waggle Dance | 19.00–21.50 | 456–515 | Natural | `A LIVING MAP` / **Written in Motion** / `ANGLE AND DURATION ENCODE DIRECTION AND DISTANCE` |
| 09 | Honey Light — End Card | 21.50–24.00 | 516–575 | Natural | `APIS · HONEYBEE POV` / **Honeybee** *POV* / "A real-time world in Three.js — every petal, cell and wingbeat generated live." / `guoyunfeifeifei.github.io/honeybee-pov` / `1080 × 1080 · 24 FPS · PROCEDURAL FILM` |

See `storyboard.md` for the full shot-by-shot direction, camera ranges, sound cues and QA checklist.

## How it is rendered

1. **Capture page** — `film.html` loads `src/film.js`, warms both worlds and all nine looks, then exposes `window.__FILM.setFrame(n)` / `setTime(t)`. There is no animation loop, no wall-clock dependency and no input: changing parameters of the film (`src/filmConfig.js`) and calling `setTime` fully determines the image.
2. **Frame render** — Playwright (Edge headless, 1080 × 1080 viewport) calls `setFrame(f)`, waits two animation frames, and saves `video/frames/f_%04d.jpg` at JPEG q96. Actual run: 576 / 576 frames in 49.7 s at ~11.6 fps, 0 errors (plus ~20 s page warm-up).
3. **Soundtrack** — `build_audio.mjs` synthesizes the 24 s score in pure Node (additive pads, inharmonic bells, plucks, sine basses, noise wind/risers, hive hum, pulses, chirps, Schroeder stereo reverb), writes 48 kHz 16-bit stereo WAV, then measures with ffmpeg `loudnorm` and applies a linear second pass to −16 LUFS / −1.5 dBTP target.
4. **Encode** — `encode.mjs` converts full-range BT.601 JPEG frames explicitly to limited-range BT.709 yuv420p, H.264 High level 4.0, CRF 15, slow preset, 2 B-frames, closed GOP, AAC 192k 48 kHz stereo, 24.0 s, `+faststart`, English-only metadata. Actual encode time: 27.0 s.
5. **QA** — `qa.mjs` probes container/stream tags, EBU R128 loudness, per-frame `signalstats`, black-segment detection, extracts nine stills from the MP4 and scans film text sources for CJK characters.
6. **Sheets** — `make_sheets.mjs` builds the storyboard board with Playwright from final frames, copies the poster frame and tiles a 12-frame contact sheet from the MP4.

## Rebuild commands

Requires Node.js 18+, ffmpeg/ffprobe and Edge/Chromium.

```bash
# 1) start the English edition dev server (port 5174)
npm run dev

# 2) in another terminal, from the project root
node video/tools/preview.mjs                      # optional: 17 look-dev stills -> video/preview/
node video/tools/render_frames.mjs --overwrite    # 576 frames -> video/frames/ (~50 s after ~20 s warm-up)
node video/tools/build_audio.mjs                  # synth + loudnorm -> video/audio/soundtrack_final.wav
node video/tools/encode.mjs                       # -> video/final/honeybee-pov-1080x1080-24s.mp4
node video/tools/qa.mjs                           # 16 checks + 9 stills -> video/qa/qa-report.json
node video/tools/make_sheets.mjs                  # storyboard.jpg, poster.jpg, contact-sheet.jpg
```

To re-render only a section: `node video/tools/render_frames.mjs --start=318 --end=390 --overwrite` (frame indices 0–575; shot boundaries at frames 72, 126, 186, 252, 318, 390, 456, 516).

## QA results (final MP4)

All 16 checks pass (`video/qa/qa-report.json`):

- Video: **H.264 High**, **1080 × 1080**, **24/1 fps**, **576 frames**, **yuv420p**, **bt709 / bt709 / bt709 / tv**, **24.000 s**, ~24.1 Mbps, 69.59 MB.
- Faststart: `moov` atom at byte 36, `mdat` at byte 16,899.
- Audio: **AAC-LC, 2 channels, 48 kHz, ~194 kbps**.
- Loudness: **−16 LUFS integrated** (EBU R128 on the encoded AAC), **−3.3 dBTP** true peak.
- Frame health: 576 / 576 frames measured; per-frame average luma **26.3 – 217.0**; **no black segments ≥ 0.08 s**; cuts at frames 72, 126, 186, 252, 318, 390, 456, 516.
- Per-second soundtrack RMS spans −24.9 dB (opening fade) to −15.6 dB (golden-angle peak), with no silent sections; final second is −19.6 dB.
- English-only: **0 CJK characters** in `film.html`, `src/film.js`, `src/film.css`, `src/filmConfig.js`, `video/storyboard.md`, and in the browser text of sampled preview frames; every frame of the final film was rendered from that interface.
- Render log: **576 / 576 frames, 0 errors**; preview pass **0 console errors / 0 failed requests** after adding the favicon data URI.
- Browser QA was run on headless Edge with the integrated Radeon Vega 7 GPU. The MP4 is local-only in this workspace (not pushed to GitHub Pages).

## Soundtrack detail

Instruments are all synthesized from sine/noise primitives: 8-voice-like additive pads (detuned harmonics with slow tremolo), inharmonic FM-style bells (5 partials), plucked harp/music-box voices (4 partials with exponential decay), sine basses, band-limited noise risers, filtered wind beds, a 110 Hz / 146.8 Hz amplitude-modulated hive hum, low landing pulses and tiny synthesized bird chirps. A six-comb, three-allpass Schroeder reverberator provides the stereo space. No third-party samples or libraries are used.

## English-only policy

Every piece of on-screen and metadata text is English. The film capture UI contains no interactive labels; all visible copy lives in `src/filmConfig.js` / `film.html` and is scanned by `qa.mjs` and the preview tool. The film uses the English edition fonts: Cormorant Garamond and Manrope. No CJK glyphs are bundled into `film.html` (unlike the Chinese-first edition, which is a separate local project).

## Notes

- The capture page can also be opened at `http://127.0.0.1:5174/film.html` for manual scrubbing through the browser console: `window.__FILM.setTime(14.1)`.
- If frame rendering is interrupted, run `node video/tools/render_frames.mjs` again without `--overwrite`: existing valid frames are skipped automatically.
- The star of shot 08 is framed with an −11 mm target offset so the lower-third never crosses the dancer's body; shot 06 uses lining numerals so "137.5°" reads correctly in Cormorant Garamond.
