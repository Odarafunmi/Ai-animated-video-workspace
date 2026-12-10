# Psychology Shorts Engine

Remotion production engine for the serialized behavioral-psychology Shorts described in
[`docs/worksheet_1_production_engine.md`](docs/worksheet_1_production_engine.md) and
[`docs/worksheet_2_series_scripts_and_assets.md`](docs/worksheet_2_series_scripts_and_assets.md).

* **Format:** 1080 × 1920 (9:16), 30 fps
* **Series 1:** *The Invisible Architects* — Part 1/8 **“The Silence Trap”** fully populated (`S1-EP1`, 27.0 s / 810 frames)
* **Series 2:** *Glitches in the Mind* — Part 1/8 **“The Anchoring Trap”** also populated (`S2-EP1`, 23.0 s / 690 frames)
* **Everything renders today:** un-produced images and audio are generated as
  clearly-labelled placeholder assets, so the composition compiles and previews on a clean checkout

---

## Quick start

```bash
npm install          # first time only
npm start            # Remotion Studio → http://localhost:3000
npm run render:ep1   # → out/S1_EP1.mp4
```

That is the whole path from clone to mp4. The placeholder assets are already
committed, so nothing needs generating first — `npm run assets` / `npm run audio`
exist to (re)build them and are safe to skip.

### Rendering

| Command | Output |
| :-- | :-- |
| `npm run render:ep1` | `out/S1_EP1.mp4` — Series 1, Part 1 (27.0 s) |
| `npm run render:ep2` | `out/S2_EP1.mp4` — Series 2, Part 1 (23.0 s) |
| `npm run render:series1` | `out/S1_COMPILATION.mp4` — long-form cut |
| `npm run render:series2` | `out/S2_COMPILATION.mp4` |
| `npm run render:all` | all four of the above |
| `npm run render:stills` | one 1080×1920 PNG at frame 30 |

Any composition can also be rendered directly, with extras Remotion supports:

```bash
npx remotion render src/index.ts S1-EP1 out/S1_EP1_60fps.mp4 --fps=60
npx remotion render src/index.ts S1-EP1 out/preview.mp4 --scale=0.5
npx remotion render src/index.ts S1-EP1 out/frames --sequence --image-format=png
npx remotion still  src/index.ts S1-EP1 out/thumb.png --frame=520
```

**Requirements:** Node 18+ and ~2 GB free disk. On first render Remotion downloads
its own headless Chrome (~150 MB) from `remotion.media` — if that host is blocked,
point it at a local browser once instead:

```bash
npx remotion browser ensure                    # normal case, downloads once
export REMOTION_BROWSER_EXECUTABLE=/path/to/chrome   # or use a system Chrome
```

If you set `REMOTION_BROWSER_EXECUTABLE`, every `npm run render:*` picks it up.
Linux also needs the usual Chrome shared libs (`libnss3`, `libnspr4`,
`libatk-1.0`, `libgbm`); Remotion prints exactly which one is missing if not.

Renders are deterministic — the same commit always produces the same frames — so
`--concurrency` only affects speed. `remotion.config.ts` pins it to 2 for this
sandbox's 2-core box; raise it on a bigger machine.

## Compositions

| ID | What it is | Duration |
| :-- | :-- | :-- |
| `S1-EP1` | Part 1 — *The Silence Trap* | 810 frames (27.0 s) |
| `S2-EP1` | Series 2, Part 1 — *The Anchoring Trap* | 690 frames (23.0 s) |
| `S1-COMPILATION` | Every Series 1 part chained with a 15-frame crossfade | grows as parts are added |
| `S2-COMPILATION` | The Series 2 equivalent | grows as parts are added |
| `S1-TITLE-CARD` | 3-second series opener for the compilation head | 90 frames |

Episode composition ids are derived from the worksheet ids (`S1_EP1` → `S1-EP1`) so
`npx remotion render src/index.ts S1-EP1` works exactly as Worksheet 1 §5 specifies.

---

## Project layout

```text
src/
├── index.ts                     # registerRoot entry point
├── Root.tsx                     # registers Shorts + Compilation + Title Card
├── styles/
│   ├── theme.ts                 # palette, type ladder, springs, layout tokens
│   └── global.css               # local Inter (via @fontsource), base styles
├── types/schema.ts              # SceneConfig schema shared with Worksheet 2
├── data/
│   ├── series1Data.ts           # S1_EP1 scene table + Parts 2–8 narrative map
│   ├── series2Data.ts           # S2_EP1 scene table + Parts 2–8 narrative map
│   └── assetManifest.json       # auto-generated: which files are placeholders
├── lib/
│   ├── timing.ts                # frame maths, scene offsets
│   ├── motion.ts                # pure motion functions (no Math.random)
│   └── assets.ts                # placeholder registry
├── components/
│   ├── BackgroundCanvas.tsx     # void / slate / ash themes, leather, spotlight
│   ├── KineticText.tsx          # 4 text animations, purple trigger words
│   ├── SubjectStage.tsx         # 6 image motions + SVG fallback art
│   ├── WatermarkLayer.tsx       # drifting `?` `*` GRID RINGS glyphs
│   ├── EpisodeChrome.tsx        # slug, scene counter, progress rail
│   └── EndCard.tsx              # "next part" bridge
└── compositions/
    ├── EpisodeShort.tsx         # master template: any EpisodeData → a Short
    ├── SeriesCompilation.tsx    # Part 1..8 → long-form cut
    └── SeriesTitleCard.tsx      # series opener
```

---

## Data model

`src/types/schema.ts` mirrors Worksheet 1 §4A exactly.

`src/data/series1Data.ts` and `src/data/series2Data.ts` hold the `S1_EP1` / `S2_EP1`
scene tables transcribed 1:1 from Worksheet 2, plus two optional production fields:

* `visual` — the visual-metaphor note from the worksheet (shown in `npm run manifest`)
* `voWeight` (1–5) — how much of the voiceover a scene covers, used by
  `npm run timing` to propose durations once the real mp3 exists

To add a part: append an `EpisodeData` to `series1Data.episodes` (or `series2Data`).
It is picked up automatically by `Root.tsx` — its own composition, a new
`render:ep2`-style script if you add one, and the series compilation.

---

## Assets & placeholders

Every file the engine references exists on disk today:

| Path | Placeholder |
| :-- | :-- |
| `public/textures/dark_leather.jpg` | procedural pebble-leather + grain, 1600² |
| `public/textures/film_grain.png` | procedural noise tile |
| `public/images/series1/ep1_s2.png` … `ep1_s7.png` | charcoal silhouettes of the worksheet metaphor, `PLACEHOLDER` tag + filename |
| `public/images/series2/ep1_s2.png` … `ep1_s6.png` | same treatment for Series 2 |
| `public/audio/series1/s1_ep1_vo.mp3` | 27 s low room-tone bed (real mp3, so audio timing is honest) |
| `public/audio/series2/s2_ep1_vo.mp3` | 23 s room-tone bed |
| `public/sfx/{sub_hit,whoosh,tick}.mp3` | synthesised bass impact / sweep / click |

**Replacing a placeholder**

1. Drop the real file at the same path (Midjourney/Flux PNG for images, ElevenLabs mp3 for VO).
2. Run `npm run assets` and `npm run audio` (or just `npm run manifest` to check status).
   The script never overwrites a file it did not generate, and the entry drops out of
   `src/data/assetManifest.json`.
3. `SubjectStage` automatically switches to `<Img mixBlendMode="lighten">` treatment.

The generated scene art is intentionally styled like the target composition (purple rim
light on pitch black), so lighting, layout and legibility can be judged before the real
render exists. If a referenced image is missing entirely, `SubjectStage` falls back to an
inline SVG marked `MISSING FILE` instead of crashing the render.

---

## Design system (Worksheet 1 §1)

All tokens live in `src/styles/theme.ts`; components never hardcode a colour.

| Token | Value | Use |
| :-- | :-- | :-- |
| `void` | `#09090B` | textured leather base |
| `slateStart` → `slateEnd` | `#27272A` → `#3F3F46` | "mental shift" hard cuts |
| `ash` | `#D4D4D8` | high-impact inversion beats |
| `textPrimary` | `#F4F4F5` | setup / trailing copy |
| `textMuted` | `#A1A1AA` | chrome, support text |
| `purple` | `#9333EA` | trigger words, rails |
| `violet` | `#A855F7` | glows, spotlights |

Type ladder: setup/trailing `50px / 600`; trigger `132 → 108 → 88 → 76px / 900`
depending on word length, `-0.045em` tracking, `0 0 32px rgba(168,85,247,.65)` glow.
Inter is bundled locally via `@fontsource/inter`, so renders never hit the network.

---

## Scene animation reference

| `textAnimation` | Behaviour |
| :-- | :-- |
| `pop_slam` | 1.45 → 1 scale spring with overshoot (damping 12, stiffness 220) |
| `slide_up_mask` | clipped upward reveal from an invisible baseline |
| `typewriter_snap` | rapid word appearance (short fade ramp) |
| `split_focus` | muted setup line above a huge trigger, longer accent rule |

| `imageMotion` | Behaviour |
| :-- | :-- |
| `slow_push_in` | 1.0 → 1.14 over the scene |
| `float_hover` | 120-frame sine levitation + faint scale breath |
| `reveal_from_bottom` | rises 320 → 40 px into the purple spotlight pool |
| `pulse_beat` | three decaying heartbeat thumps per scene |
| `shake_tension` | two-frequency jitter + deterministic hash noise |
| `none` | static |

| `transitionIn` | Behaviour |
| :-- | :-- |
| `hard_cut` | instant cut + 5-frame purple flare |
| `purple_flash` | 7-frame `#9333EA` screen-blend flash |
| `zoom_whip` | 1.24 → 1 scale with a 16 → 0 px blur ramp |

All motion is pure frame maths (no `Math.random`), so renders are deterministic
and Studio scrubbing matches the exported video frame for frame.

---

## Timing against the real voiceover

```bash
# after replacing public/audio/series1/s1_ep1_vo.mp3 with the ElevenLabs export
npm run timing
npm run timing -- --out=out/timing/s1_ep1.json
```

It distributes the mp3 duration across scenes by `voWeight`, absorbs rounding into
the longest scene, and prints current vs proposed `durationInFrames`. Nothing is
rewritten automatically — apply the numbers you like to `series1Data.ts`, since
cut placement is a creative call.

---

## Production checklist

1. `npm run assets && npm run audio` — confirm the placeholder set.
2. Generate the `ep1_*.png` images from the prompts in Worksheet 2 (prepend the
   master style prefix) and drop them into `public/images/series1/` (and `series2/`).
3. Export the ElevenLabs VO (`Stability 38% / Clarity 78% / Style 25%`) to
   `public/audio/series1/s1_ep1_vo.mp3`.
4. `npm run timing` → adjust durations → `npm start` to preview in Studio.
5. `npm run render:ep1` → upload; `npm run render:series1` when Parts 2–8 land.
6. `npm run manifest` at any time to see exactly which files are still placeholders.
