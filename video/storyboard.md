# APIS — Honeybee POV
## Storyboard & production notes for the 1080 × 1080 square film

**Format:** 1080 × 1080 (1:1) · 24 fps · 24.0 s · 576 frames  
**Video:** H.264 High, yuv420p, BT.709 limited range, CRF 15, faststart  
**Audio:** procedural score, AAC 48 kHz stereo, −16 LUFS integrated, true peak ≤ −1.5 dBTP  
**Language:** English only — every overlay, subtitle, end-card line, metadata field and credits line is English (0 CJK characters in any frame)  
**Source project:** `honeybee-pov-en` (English edition of the interactive Three.js world)  
**Capture page:** `film.html` with deterministic `window.__FILM.setFrame(n)` / `setTime(t)`  
**Outputs:** `video/final/honeybee-pov-1080x1080-24s.mp4`, `video/poster.jpg`, `video/storyboard.jpg`, `video/contact-sheet.jpg`

---

## 1. The idea

A 24-second, sound-on, square film that turns the interactive honeybee world into a compact visual poem:

> **Wake in amber → find the way out → lift into the gold → borrow a bee's sky → land on a sunflower → read the 137.5° spiral → carry the evening home → watch the waggle dance → end on honey light.**

It is a first-person film: the camera is the bee. One lush square frame at a time, it moves from macro bee's-eye realism into a brief compound-eye transformation, then returns to warm honey for the closing card. On-screen copy is sparse, editorial and confident: nine shots, seven lower-thirds, one opening title card and one closing end card.

---

## 2. Visual system

- **Format & safe area:** square 1080 × 1080 stage; all overlay text sits inside a 6.4 vmin side margin and 7.4 vmin bottom margin. Top bar occupies the upper 11 vmin. No UI pills, timelines or cursors — only film graphics.
- **Palette:** house colours carried from the website — ink `#fff6e6`, amber-gold `#ffcf7a`, soft gold `#ffe1a9`, deep brown-black `#080503`; scene palettes switch between Amber Hive and Golden Hour meadow.
- **Typography:**
  - Display / titles: **Cormorant Garamond 600** (700 for the small APIS wordmark), italic 500 for emphasis ("POV", "em").
  - Supporting copy / kickers / HUD: **Manrope 500–600**, uppercase with generous tracking.
  - The giant stat "137.5°" uses lining numerals so the "1" reads as a numeral, not a small cap.
- **Lower-third layout:** kicker → 8.6 vmin gold rule → title (9.4 vmin) → sub-line (1.76 vmin uppercase). Sits bottom-left over a three-stop bottom gradient; a left-edge and top-edge gradient protect the chapter bar.
- **Chapter bar (body shots only):** top-left `hex mark + APIS / Honeybee POV`; top-right editorial chapter tag. Appears at 8–22 % and leaves at 90–100 % of each body shot; hidden during the title and end cards.
- **Camera language:** the film reuses the interactive world's Catmull-Rom-style Hermite camera paths, compressed into short ranges, so motion has momentum and ease rather than slideshow linearity. Flight shots keep high-frequency bee bob; macro shots stay almost still.
- **Vision:** shots 1–3, 5–9 use natural light. Shot 4 alone cuts to **compound vision** (hexagonal ommatidia, UV/blue/green colour remap, violet-blue sky, darker reds) to make the bee's-eye premise explicit.
- **Depth of field:** every shot is pre-graded with a direct focus pull (focus = subject distance) and a shot-specific aperture; macro shots lean on 28–30 px maximum blur.
- **Pace:** 3.00 s title → 2.25 s exit → 2.50 s lift-off → 2.75 s sky → 2.75 s approach → 3.00 s spiral → 2.75 s homecoming → 2.50 s dance → 2.50 s end card. Eight cuts, one light-flash transition, one fade-from-dark opening, one darkening ending.

---

## 3. Shot list

| # | Shot | Time (s) | Frames | Scene / camera | Look | On-screen English copy | Transition out |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | **First Light** | 0.00–3.00 | 0–71 (72) | Hive comb, macro. Chapter "hive" p 0.22 → 0.40: drift along honey cells and pollen cells as a worker bee enters frame right. | Natural | Title card: kicker `A THREE.JS FILM · 2026` / **Honeybee** *POV* / "See the world through the eyes of a worker honeybee." | Hard cut (title fully faded by 2.94 s) |
| 02 | **The Way Out** | 3.00–5.25 | 72–125 (54) | Hive entrance tunnel, macro. p 0.76 → 0.992: rise from the comb toward the blazing wax-rimmed doorway. | Natural | Top bar `APIS / Honeybee POV` · `01 — THE HIVE`; lower third: `AMBER TO GOLD` / **The Way Out** / `WARM WAX · LIQUID GOLD · ONE BRIGHT DOORWAY` | Warm cream veil rises from local 0.63 → 1.0 (flash into light) |
| 03 | **Lift-off** | 5.25–7.75 | 126–185 (60) | Meadow, low flight. Chapter "meadow" p 0.04 → 0.35: skim over daisies, clover and lavender toward poppies, field sunflowers and the horizon trees. | Natural | Top bar `APIS / Honeybee POV` · `02 — THE MEADOW`; lower third: `FIRST BREATH OF AIR` / **Lift-off** / `GRASS BECOMES FOREST` | Hard cut to compound vision |
| 04 | **A Different Sky** | 7.75–10.50 | 186–251 (66) | Meadow, compound vision. p 0.35 → 0.55: glide low past lavender and poppies, rising toward the hero sunflower under a violet-blue faceted sky. | **Compound** | Top bar `APIS / Honeybee POV` · `COMPOUND EYES`; lower third: `COMPOUND VISION` / **A Different Sky** / `ULTRAVIOLET · BLUE · GREEN — A WORLD WITHOUT RED` | Hard cut |
| 05 | **The Landing** | 10.50–13.25 | 252–317 (66) | Hero sunflower, approach. Chapter "sunflower" p 0.075 → 0.285: hover, settle toward the 45 cm head, leaves fill the lower frame. | Natural | Top bar `APIS / Honeybee POV` · `03 — THE SUNFLOWER`; lower third: `THE APPROACH` / **The Landing** / `HOVER · TOUCH DOWN · HOLD ON` | Hard cut (scale jump into macro) |
| 06 | **137.5°** | 13.25–16.25 | 318–389 (72) | Sunflower disc, macro. p 0.545 → 0.735: slow glide across anther columns, golden five-lobed corollas and the Fermat spiral; petals stream across the right side. | Natural | Top bar `APIS / Honeybee POV` · `03 — THE SUNFLOWER`; lower third: `THE GOLDEN ANGLE` / **137.5°** / `1,900 DISC FLORETS · ONE SPIRAL OF GOLD` | Hard cut |
| 07 | **Homecoming** | 16.25–19.00 | 390–455 (66) | Honeycomb interior. Chapter "honey" p 0.11 → 0.41: descend past pollen cells and capped honey under the wax entrance collar. | Natural | Top bar `APIS / Honeybee POV` · `04 — HONEY LIGHT`; lower third: `AMBER, CELL BY CELL` / **Homecoming** / `CARRY THE EVENING HOME` | Hard cut |
| 08 | **The Waggle Dance** | 19.00–21.50 | 456–515 (60) | Waggle dancer on the comb. p 0.555 → 0.668: frame the figure-eight worker from above, camera target lowered 11 mm so the dancer sits high and the copy stays clear of legs and wings. | Natural | Top bar `APIS / Honeybee POV` · `THE WAGGLE DANCE`; lower third: `A LIVING MAP` / **Written in Motion** / `ANGLE AND DURATION ENCODE DIRECTION AND DISTANCE` | Cut into a darkening dissolve |
| 09 | **Honey Light — End Card** | 21.50–24.00 | 516–575 (60) | Liquid-honey macro. p 0.79 → 0.955: settle over amber cells while a dark veil rises to 80 %. | Natural | Centered end card: hex mark / `APIS · HONEYBEE POV` / **Honeybee** *POV* / "A real-time world in Three.js — every petal, cell and wingbeat generated live." / `guoyunfeifeifei.github.io/honeybee-pov` / `1080 × 1080 · 24 FPS · PROCEDURAL FILM` | Final frame holds; sound fades by 24.0 s |

---

## 4. Shot-by-shot direction

### 01 · First Light — 0.00–3.00 s
- **Frame 0–8:** cut from black; a warm dark veil lifts (0.94 → 0 over 0.34 local) to reveal honey cells that are already moving.
- **Camera:** chapter "hive", p 0.22 → 0.40; an 84/16 linear-eased sweep. Honey domes with sharp clearcoat highlights shift from left to right while pollen cells pass through centre; the worker's antennae and striped abdomen edge in at frame right near 2.3 s, hinting at life without explaining it.
- **Graphics:** title card lower-left fades/slides in from local 0.16–0.54, holds, leaves 0.83–0.98. `Honeybee` is set in Cormorant Garamond 600 with a cream-to-amber gradient; *POV* is italic gold. Tagline sits beneath in Cormorant 500.
- **Sound:** D-major amber pad swells in under two soft music-box bells; a 110 Hz hive hum sits low in the mix. No percussion yet.

### 02 · The Way Out — 3.00–5.25 s
- **Camera:** chapter "hive", p 0.76 → 0.992; the camera rises and tips toward the glowing entrance. The oval wax collar grows until it fills the square; exit-light planes and bloom make the doorway feel like a sunrise.
- **Graphics:** chapter bar titles the section; lower-third `AMBER TO GOLD / The Way Out / WARM WAX · LIQUID GOLD · ONE BRIGHT DOORWAY` appears 0.16–0.36 local and has fully left by 0.78, before the cream veil floods the frame.
- **Sound:** chord lifts a fourth with added F#/A upper voices; hive hum thickens; a noise riser begins at 4.35 s and crests exactly on the cut; chimes at 5.08–5.13 s wash into shot 03.

### 03 · Lift-off — 5.25–7.75 s
- **Transition in:** the cream veil (same `#ffe8c5`, not a hard cut to black) dissolves over the first 22 % of the shot, matching the tunnel glow of shot 02.
- **Camera:** chapter "meadow", p 0.04 → 0.35; square-cropped, so grass blades, daisies and lavender feel tall and close. Poppies arrive mid-frame; the hero sunflower is a small sun in the distance; tree line and lavender-blue mountains hold the top third.
- **Graphics:** lower third enters 0.28–0.48, leaves 0.78–0.94.
- **Sound:** wind bed starts; bright D-add6 pad; harp arpeggio D5–A4–F#5–B5–A5–F#5–D6–A5; two tiny synthesized bird calls for air.

### 04 · A Different Sky — 7.75–10.50 s
- **Cut concept:** hard cut straight into compound vision at local 0.0. The colour jump is the point: familiar greens go deep and cool, whites and clouds pick up violet, the sky becomes an electric periwinkle dome covered in a hexagonal ommatidia lattice, reds sink toward maroon.
- **Camera:** chapter "meadow", p 0.35 → 0.55; continues the forward flight, now rising toward the hero sunflower as it grows from mid-distance to the centre of the frame.
- **Graphics:** top-right changes to `COMPOUND EYES`; lower third `COMPOUND VISION / A Different Sky / ULTRAVIOLET · BLUE · GREEN — A WORLD WITHOUT RED`.
- **Sound:** harmony slips to B minor / E minor colours with glassy E5–G5–F#5–B5 arpeggios and two high bells (F#6, B6). Bass moves B1 → E2 → B1.

### 05 · The Landing — 10.50–13.25 s
- **Cut concept:** hard cut back to natural light and a whole-flower portrait. The 45 cm sunflower sits lower-centre, leaves frame the bottom edge, grass and field sunflowers recede into soft depth-of-field.
- **Camera:** chapter "sunflower", p 0.075 → 0.285; the head grows from a third of the frame to roughly two-thirds as the bee closes in.
- **Graphics:** `THE APPROACH / The Landing / HOVER · TOUCH DOWN · HOLD ON`.
- **Sound:** D-add9 warmth returns; a soft low pulse every 0.74 s (54 Hz) evokes the bee slowing down; descending/rising plucks F#5–A5–D5–F#5–A5–D6–B5–A5.

### 06 · 137.5° — 13.25–16.25 s
- **Cut concept:** scale jump into macro. Honey-brown disc florets with antler-like anther columns fill the left two-thirds; striated golden ray petals stream diagonally across the right. Camera drifts from the outer spiral toward the heart of the disc so the viewer can read the pattern.
- **Graphics:** kicker `THE GOLDEN ANGLE`; the title is the number itself — `137.5°` at 14.4 vmin in a cream-to-amber gradient with lining numerals; sub `1,900 DISC FLORETS · ONE SPIRAL OF GOLD`.
- **Sound:** the score's most sparkling passage — ten bright plucks spaced along a loose spiral rhythm (0.20 s, widening to 0.30 s), three high bells (F#6, A6, D6), full D major pad and a short airy whoosh on entry.

### 07 · Homecoming — 16.25–19.00 s
- **Cut concept:** hard cut to the hive; after the macro petals, the hexagonal cells feel like a second kind of spiral. Camera slides down a diagonal bank of liquid honey, pollen-filled cells and pale cappings; the wax entrance collar clips the top-right corner as a reminder of where the light comes from.
- **Graphics:** `AMBER, CELL BY CELL / Homecoming / CARRY THE EVENING HOME`.
- **Sound:** B minor → G → A progression, each chord lasting ~1.1 s; low hive hum returns; plucks in the middle register (B3–F#4–D5–B4–G4–D5–E4–A4–C#5).

### 08 · The Waggle Dance — 19.00–21.50 s
- **Camera:** chapter "honey", p 0.555 → 0.668, with a −11 mm world-Y target shift so the dancer moves from centre to the upper-middle of the square. She completes roughly one figure-eight pass across the shot, abdomen stripes and translucent folded wings catching the key light.
- **Graphics:** top-right `THE WAGGLE DANCE`; lower third `A LIVING MAP / Written in Motion / ANGLE AND DURATION ENCODE DIRECTION AND DISTANCE` clears the dancer's body thanks to the framing shift.
- **Sound:** playful bass plucks on D2/A2 every 0.29 s, a running D-major pluck figure (D4 → D5 → E5 → A5 → D6), and a quiet high tick-tick pattern at 4.25 Hz like counting steps in the dance.

### 09 · Honey Light · End Card — 21.50–24.00 s
- **Cut concept:** the dance gives way to a slow honey-pool close-up. A deep brown-black veil (`#080503`) ramps smoothly to 80 % over the first 54 % of the shot; the comb never fully disappears — it becomes the amber texture behind the credits.
- **Graphics:** centered end card, sliding up 2.4 vmin as it fades in between local 0.08 and 0.36: hex mark, `APIS · HONEYBEE POV`, **Honeybee** *POV*, the one-line description, an 11 vmin gold rule, the URL `guoyunfeifeifei.github.io/honeybee-pov` and the technical footer `1080 × 1080 · 24 FPS · PROCEDURAL FILM`. It holds to the final frame.
- **Sound:** full D-major pad resolves with a low D2/A1 bass swell; bells D5–A5–F#5–D6–A5 roll out; three final plucks D5–F#5–A5; fade to true silence at 24.0 s.

---

## 5. Camera map (chapter keyframe ranges)

| Shot | World | Chapter keys used | p range | Notes |
| --- | --- | --- | --- | --- |
| 01 First Light | Hive | `hive` (chapter index 0) | 0.22 → 0.40 | Honey / pollen macro, worker enters frame right |
| 02 The Way Out | Hive | `hive` | 0.76 → 0.992 | Rises into the entrance glow |
| 03 Lift-off | Meadow | `meadow` (index 1) | 0.04 → 0.35 | Square crop keeps daisies and lavender close |
| 04 A Different Sky | Meadow | `meadow` | 0.35 → 0.55 | Compound vision; rises toward the hero sunflower |
| 05 The Landing | Meadow | `sunflower` (index 2) | 0.075 → 0.285 | Whole flower to two-thirds frame |
| 06 137.5° | Meadow | `sunflower` | 0.545 → 0.735 | Macro across disc florets and ray petals |
| 07 Homecoming | Hive | `honey` (index 3) | 0.11 → 0.41 | Comb glide under the entrance collar |
| 08 The Waggle Dance | Hive | `honey` | 0.555 → 0.668 | −11 mm target shift for headroom |
| 09 End Card | Hive | `honey` | 0.79 → 0.955 | Honey-pool background under the dark veil |

Camera interpolation: 84 % linear + 16 % smoothstep in local shot time, then the interactive sampler's Hermite keyframe interpolation; FOV, roll, aperture and bee-bob come from the same keys. Focus is set to the live camera-to-target distance each frame.

Deterministic world clock for the film is `worldTime = 6.2 + t`; every image depends only on `t`, never on wall-clock time or input.

---

## 6. Sound design

- **Instrumentation (all synthesized in Node, no samples):** detuned harmonic pads, FM-ish inharmonic bells, plucked harp/music-box voices, soft sine basses, noise sweeps and wind beds, a 110/146.8 Hz hive hum, four tiny bird chirps, low landing pulses.
- **Reverb:** six-comb / three-allpass Schroeder network per channel, 30 % wet in the stereo mix.
- **Mastering:** measured by ffmpeg `loudnorm` and re-rendered in linear mode to **−16 LUFS integrated, −1.5 dBTP target**; output WAV 48 kHz / 24 s, then encoded AAC 192 kbps stereo 48 kHz into the MP4.
- **Cue sheet:** 0.0 pad + bells → 3.0 lift + hum → 4.35 riser → 5.1 chime flash → 5.25 meadow wind/harp → 7.75 E-minor glass arpeggio → 10.5 D-add9 + pulse → 13.25 spiral arpeggio + F#6 bell → 16.25 Bm→G→A → 19.0 dance plucks + step ticks → 21.5 D-major resolve → 23.45 fade.

---

## 7. QA checklist

- [ ] Resolution exactly 1080 × 1080; 24.0 s; 576 frames @ 24 fps; H.264 High; yuv420p; BT.709 primaries/transfer/matrix; limited range; faststart.
- [ ] Audio AAC 48 kHz stereo; integrated loudness −16 ± 1 LUFS; true peak < −1 dBTP.
- [ ] All on-screen text English; 0 CJK characters at sampled frames and in `film.html` / `src/film*.js/css`.
- [ ] Text never collides with top bar or subject face; lower-thirds fully out before each cut.
- [ ] No black / corrupted frames across all 576 frames; cuts hit at frames 72, 126, 186, 252, 318, 390, 456, 516.
- [ ] Soft cut at 02→03 (cream veil), dark ramp at 08→09, clean holds at start and end.
- [ ] No NaN/blank frames in DoF or bloom; first and last frame valid.

---

## 8. Deliverables

```text
video/
  storyboard.md                      this document
  storyboard.jpg                     3 × 3 visual storyboard (1080-wide base, labelled, English)
  poster.jpg                         key art still (sunflower regime / title or 137.5°)
  contact-sheet.jpg                  contact sheet pulled from the finished MP4
  final/honeybee-pov-1080x1080-24s.mp4
  audio/score_raw.wav, soundtrack_final.wav
  preview/shot_*.jpg                 pre-render look tests
  tools/preview.mjs, render_frames.mjs, build_audio.mjs, encode.mjs, make_sheets.mjs, qa.mjs
```
