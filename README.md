# APIS — Honeybee POV

> A first-person Three.js flight through the compound eyes of a worker honeybee.

**Live site:** [guoyunfeifeifei.github.io/honeybee-pov](https://guoyunfeifeifei.github.io/honeybee-pov/)

`honeybee-pov` is a real-time, fully procedural first-person world built with Three.js. A single 76-second tour carries you through four chapters — **The Hive → The Meadow → The Sunflower → Honey Light** — from the amber dark of a honeycomb to a golden-hour wildflower meadow and home again.

Geometry, albedo and normal textures, sky, clouds, depth of field, compound-eye vision, particles and ambience are all generated in the browser at runtime. There are no external models, textures, HDRIs or audio files.

![APIS — Honeybee POV cover](screenshots/00-cover.jpg)

![Golden meadow](screenshots/05-meadow-golden.jpg)

![Sunflower macro](screenshots/08-sunflower-macro.jpg)

---

## Quick start

Requires Node.js 18+ and a Chromium-based browser with WebGL 2 and hardware acceleration.

```bash
npm install          # only if node_modules is missing
npm run dev          # http://127.0.0.1:5174
npm run build        # production build -> docs/ (with .nojekyll and og-cover.jpg)
npm run preview      # http://127.0.0.1:4174
npm run shots        # deterministic desktop (1600x1000) + mobile (390x844) screenshots
npm run test:interaction
npm run bench        # frame-rate sample on the current GPU
```

- **First load** takes roughly 13–18 seconds on a Radeon Vega 7 integrated GPU: procedural texture synthesis, geometry generation, shader compilation for the cover view, then a background warm-up of the hive while the title is on screen. Reloads in the same browser session are much faster (about 7 seconds).
- Only two font families are bundled (Cormorant Garamond and Manrope, both SIL OFL via `@fontsource`), so the production build stays small.

---

## Controls

| Input | Action |
| --- | --- |
| **Enter the Hive** / `Space` / `Enter` on the cover | Start the flight at the hive |
| Drag on the scene (mouse / touch) | Look around from the bee's point of view; eases back after ~2.2 s of no input |
| Mouse wheel | Macro zoom 0.78×–1.45× |
| Double-click / `R` | Reset look and zoom |
| `Space` / play button | Pause or resume the tour (wind, flowers and bees keep moving) |
| `←` / `→` or the chapter rail | Previous / next chapter with a cinematic fade |
| Drag the bottom timeline | Scrub across the whole 1:16 tour, including chapter boundaries |
| `V` / **Compound / Natural** pill | Cross-fade between compound-eye vision and natural light |
| `L` / **Labels** pill | Toggle the 3D-tracked nature annotations |
| `M` / **Sound** pill | Toggle procedural ambience (Web Audio, no files) |
| `F` / fullscreen pill | Fullscreen |
| `H` / “−” pill | Hide / restore the interface |

Layouts exist for desktop, 1024 px laptops, portrait phones, landscape phones and short screens.

---

## The four chapters (76 s)

| # | Chapter | Scene | Length | What you see |
| --- | --- | --- | --- | --- |
| 01 | **The Hive** | Honeycomb interior, macro | 16 s | 3,190 hexagonal cells with thick overlapping wax walls; 839 glistening liquid-honey menisci, 1,119 parchment cappings, 234 pollen cells (8,424 faceted pollen grains), brood cells with C-shaped larvae, a slow worker and a blazing wax-rimmed entrance tunnel |
| 02 | **The Meadow** | Golden-hour meadow | 20 s | Low flight over ~49,000 wind-swept grass blades, ≈240 lavender bushes (≈3,200 spikes), poppies, cosmos, oxeye daisies, clover and foxtails; 54 field sunflowers and the 45 cm hero sunflower; 21 perimeter trees, layered mountain ridges, a cloud shader, 900 pollen motes, 4 butterflies and 7 flying bees |
| 03 | **The Sunflower** | Hero sunflower, macro | 22 s | Approach, landing and a close-up glide across the disc. The head has **1,900 disc florets** in a 137.5° golden-angle Fermat spiral (anther columns, five-lobed golden corollas, pollen caps and twinkling pollen grains), 39 striated ray petals with veins and normal maps, 3 rings of bracts, 7 veined leaves and 16 faux-dew beads; a sister worker crawls around the rim |
| 04 | **Honey Light** | Honeycomb interior, macro | 18 s | Glide down the comb past capped honey and the **waggle dancer** (figure-eight path, 13 Hz body vibration, translucent folded wings), push into a liquid-honey cell and close on amber light |

Each chapter is driven by 7–10 camera keyframes (position, target, FOV, aperture, roll and flight bob) interpolated with non-uniform Hermite curves and a deterministic world clock. Layered high-frequency body bob, drift, banking and roll keep the camera from feeling like a rail.

---

## Two ways of seeing

- **Natural light** — physically based lighting, ACES tone mapping, a warm golden-hour grade, shallow depth of field, bloom, a sun halo from the sky shader, subtle chromatic aberration and film grain.
- **Compound vision (default after entering)** — a custom full-screen lens pass partitions the frame into roughly 90–100 hexagonal **ommatidia** (about 10.5 px each at 1000 px tall, so more than a thousand facets are visible on screen). Each facet pulls its own samples toward the facet centre with slight per-channel prism dispersion, adds a hexagonal lattice with a violet fringe and per-facet sensitivity jitter, then remaps colour for a UV / blue / green trichromat: pale and blue surfaces pick up violet, ambers stay golden-olive, foliage deepens, pure reds fade, and an oval compound-eye vignette closes the frame.

**A note on the biology:** the compound filter is an *artistic simulation*. The renderer works in RGB, so UV reflectance cannot be measured; it is approximated from blue/violet energy and bright pale surfaces. Facet count and geometry are visual approximations, not a quantitative model of *Apis mellifera* optics.

---

## Selected frames

| | |
| --- | --- |
| ![Hive in natural light](screenshots/01-hive-amber.jpg) | ![Hive in compound vision](screenshots/02-hive-compound.jpg) |
| The comb, natural light | The comb, compound vision |
| ![Lavender](screenshots/04-meadow-lavender.jpg) | ![Meadow compound](screenshots/06-meadow-bee-vision.jpg) |
| Skimming the lavender | Golden meadow, compound vision |
| ![Approach](screenshots/07-sunflower-approach.jpg) | ![Sunflower compound](screenshots/09-sunflower-bee-vision.jpg) |
| Hovering before landing | Disc florets in compound vision |
| ![Honey macro](screenshots/10-honey-macro.jpg) | ![Waggle dance](screenshots/11-honey-dance.jpg) |
| Liquid honey, macro | The waggle dancer on the comb |
| ![UI meadow](screenshots/13-ui-meadow.jpg) | ![UI honey](screenshots/15-ui-honey.jpg) |
| Annotated tour, natural vision | Annotated tour, waggle-dance label |

More frames: `screenshots/03-hive-entrance.jpg`, `08-sunflower-macro.jpg`, `12-ui-hive.jpg`, `14-ui-sunflower.jpg`, and the mobile set `m00-cover.jpg` … `m04-honey.jpg` (390 × 844). Every frame is produced by `npm run shots`; per-frame state, annotations and console logs are recorded in `screenshots/shots-report.json`. The social preview image is `og-cover.jpg`.

---

## Square film — 1080 × 1080, 24 s, English only

A nine-shot, 24-second square film cut from this English edition: **First Light → The Way Out → Lift-off → A Different Sky → The Landing → 137.5° → Homecoming → The Waggle Dance → Honey Light**. It is rendered deterministically from `film.html` (frame-by-frame capture), scored with a procedural 24-second soundtrack and encoded as H.264 High / yuv420p / BT.709 + AAC 48 kHz stereo at −16 LUFS.

- **Storyboard:** [video/storyboard.md](video/storyboard.md) · **board:** [video/storyboard.jpg](video/storyboard.jpg) · **poster:** [video/poster.jpg](video/poster.jpg) · **contact sheet:** [video/contact-sheet.jpg](video/contact-sheet.jpg) · **notes & QA:** [video/README.md](video/README.md)
- **Final MP4 (local only, not committed):** `video/final/honeybee-pov-1080x1080-24s.mp4` — 1080 × 1080, 24 fps, 24.0 s, 576 frames, 69.59 MB, 16/16 QA checks pass, 0 CJK characters.

![Storyboard](video/storyboard.jpg)

---

## How it is built

```text
index.html, src/style.css, src/main.js      UI, cover, tour state machine, camera sampling, public API
src/config.js                               palettes, chapters, camera keyframes, annotation windows
src/postfx.js                               DofPass (18-tap gather) + LensPass (compound eye, grade, grain)
src/audio.js                                Web Audio wind / hive hum / bee buzz / birds / pad
src/world/layout.js                         shared terrain, hero placement, planting zones, anchors
src/world/textures.js                       procedural ground, bark, leaf, petal, wax, canopy, wing & butterfly atlases
src/world/sky.js                            sky dome shader, cumulus & cirrus, PMREM env maps, ridge rings, forest silhouette
src/world/flowers.js                        lavender, poppy, cosmos, daisy, clover, foxtail, field sunflower, grass geometry
src/world/heroSunflower.js                  1,900-floret hero head, ray petals, bracts, leaves, stem, dew, pollen
src/world/meadow.js                         instanced meadow, 21 trees, bees, butterflies, motes, god rays
src/world/hive.js                           3,190-cell comb, honey/wax/pollen/brood materials, entrance, 4 bees
src/world/insects.js                        fur-shaded honeybee (lathe abdomen, fuzz blades, four iridescent wings), butterflies
src/world/particles.js                      additive pollen motes and light shafts
src/world/materials.js, util.js             wind/translucency material patcher, deterministic RNG, geometry helpers
```

**Render pipeline:** `EffectComposer` → `RenderPass` into a half-float MSAA×2 HDR target with a depth texture → `DofPass` (18 rotated golden-angle taps at full resolution) → `UnrealBloomPass` → `OutputPass` (ACES Filmic + sRGB) → `LensPass` (compound eye, grade, grain; writes to screen). Shadows are rendered once per world as static shadow maps, so the multi-million-triangle meadow does not re-render shadow casters every frame.

**Material system:** a shared `patchFoliage` hook injects GPU wind (per-instance world-origin phase, gust envelope, quadratic bend), a world-position varying and sun-through-petal translucency into standard / physical materials. Materials are grouped under a small set of program keys to keep shader compilation manageable.

**Performance:** at 1600 × 1000, `dpr=1`, adaptive off, on the test machine's Radeon Vega 7 iGPU: hive 35–39 fps, meadow ~35–37 fps, sunflower natural ~32 fps, sunflower compound ~25 fps. When `adaptive=0` is not set and the first 150 frames average slower than 29 ms, the pixel-ratio cap drops to 0.9 once. A discrete GPU should run comfortably above that.

---

## URL parameters and `window.__app`

| Param | Values | Meaning |
| --- | --- | --- |
| `chapter` | `hive` / `meadow` / `sunflower` / `honey`, `01`–`04` or `0`–`3` | Initial chapter (also used after the cover) |
| `p` | 0–1 | Start progress inside the chapter |
| `t` | seconds | World animation time (wind, camera bob, grain) |
| `freeze=1` | — | Skip the cover; freeze progress and world clock on the requested frame |
| `skipintro=1` | — | Skip the cover and start playing |
| `ui=0` | — | Hide all UI (clean wallpaper mode; implies skipping the cover) |
| `labels=0` | — | Disable annotations |
| `vision=natural` | default `compound` | Initial vision mode |
| `dpr` | 0.5–2.2 | Fixed device pixel ratio (disables the adaptive fallback) |
| `adaptive=0` | — | Disable the one-time resolution fallback |
| `still=1` | — | Disable CSS transitions / animations |

```js
await page.waitForFunction(() => window.__app?.ready === true);
window.__app.seek('sunflower', 0.62, 6.3);  // jump and freeze
window.__app.setVision('natural');
window.__app.setUI(false);
window.__app.setLabels(false);
// or open directly:
// https://guoyunfeifeifei.github.io/honeybee-pov/?chapter=sunflower&p=0.62&t=6.3&freeze=1&skipintro=1&ui=0&labels=0&vision=natural&dpr=1&adaptive=0
```

API: `seek(ch, p, t)`, `seekFrame(frame, fps = 24)`, `setProgress(p)`, `setTime(t)`, `go(ch)`, `freeze(v)`, `play(v)`, `setLabels(v)`, `setUI(v)`, `setVision(mode)`, `setSound(v)`, `enter()`, `state()`, `theme()`, `probe(anchorName)`, `debug()`, `timings`, `meadowScene`, `hiveScene`, `secondaryWarmed`.

`debug()` returns draw calls, geometries, textures, program count, scene statistics (cell classification counts, plant counts, hero floret stats) and the current depth-of-field and vision uniforms. `probe(name)` projects anchors such as `heroHead`, `heroPetal`, `hiveBee` or `hiveEntrance` to screen pixels.

---

## Verification (this build)

- `npm run build` — passes; outputs `docs/` with relative asset paths, `.nojekyll` and `og-cover.jpg`.
- `npm run shots` — 16 desktop frames at 1600 × 1000 and 5 mobile frames at 390 × 844 in JPEG; **0 console errors / page errors**; state, pins and logs recorded in `screenshots/shots-report.json`.
- `npm run test:interaction` — cover → enter → chapter rail → Space pause / resume → drag look → double-click reset → wheel zoom → labels → vision cross-fade → procedural sound on / off → timeline scrub across chapters → arrow-key transition → hide UI → `go('sunflower')` / `go('honey')` → annotations; **all pass, 0 console errors**, report in `screenshots/interaction-report.json`.
- The page was scanned for visible text in the browser on desktop and mobile: **0 CJK characters** in the English interface.
- Annotations were checked at 2% progress steps in every chapter: every label appears on screen within its time window (Hexagonal cells, Worker honeybee, The entrance, Lavender, Sunflower, Ray florets, Disc florets, Pollen, A sister worker, Capped honey, Waggle dance, Ripening honey).
- Frame-rate sample (`npm run bench`) was measured on the integrated Radeon Vega 7 GPU; a dedicated-GPU run has not been benchmarked here.

### Repository layout

```text
main branch
  index.html, src/, scripts/, public/     source for the English edition
  docs/                                   production build served by GitHub Pages (built from main /docs)
  screenshots/                            final JPEG frames + shots-report.json + interaction-report.json
  public/og-cover.jpg                     social preview (copied to docs/og-cover.jpg on build)
  README.md
```

GitHub Pages is configured with **source: main branch, folder /docs**. To rebuild locally after editing sources: `npm run build` and commit the updated `docs/`.

---

## Honest limits

- This is a *procedural* photoreal-leaning world, not photogrammetry or a path-traced render. At macro distance the hero sunflower, honey surfaces, wax walls and bokeh hold up best; tree canopies, layered mountain silhouettes and the honeybee model still read as procedural or stylised on close inspection.
- The compound-eye filter is interpretive (see above); it is tuned for legibility and beauty rather than as a scientific simulator.
- First load on a slow iGPU is dominated by procedural texture synthesis and shader compilation; the loader reports each stage and the hive warm-up runs behind the cover.
- No HDRIs, scanned textures or audio files are used. There is no multiplayer, persistence or server component.
