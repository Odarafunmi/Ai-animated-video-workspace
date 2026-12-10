# WORKSHEET 1: MASTER PRODUCTION ENGINE, STYLE GUIDE & REMOTION ARCHITECTURE
**Project:** Serialized Behavioral Psychology Shorts & Compilations  
**Target Environment:** Google Antigravity IDE + Node.js + Remotion (React/TypeScript)  
**Output Format:** 1080x1920 (9:16 Vertical), 30 FPS (or 60 FPS), MP4 (H.264)  
**Cross-Reference:** Syncs directly with `worksheet_2_series_scripts_and_assets.md` using standardized `SceneConfig` schema keys.

---

## 1. BRAND & VISUAL STYLE GUIDE

### A. Color Palette (Purple, Black & Grey System)
All components and AI-generated assets must strictly adhere to this high-contrast, dark-psychological palette:
* **Primary Void Background (`--bg-void`):** `#09090B` (Deep Obsidian Black — used for textured leather/grain base layers).
* **Secondary Shift Background (`--bg-slate`):** `#27272A` to `#3F3F46` (Cool Charcoal/Slate Grey — used for sudden "mental shift" hard cuts).
* **Light Contrast Background (`--bg-ash`):** `#D4D4D8` (Muted Ash Grey — used sparingly for high-impact inversion beats, paired with `#09090B` text).
* **Primary Body Text (`--text-primary`):** `#F4F4F5` (Crisp Off-White with subtle dark drop-shadow for legibility over textures).
* **Secondary/Muted Text (`--text-muted`):** `#A1A1AA` (Cool Silver Grey for supporting context words).
* **Accent / Psychological Trigger (`--accent-purple`):** `#9333EA` (Electric Royal Purple) & `#A855F7` (Neon Violet Glow — reserved strictly for highlighted trigger words, glowing visual elements, and radial spotlights).

### B. Typography System
* **Primary Display Font:** `Inter` or `Montserrat` (ExtraBold `800` / Black `900`, tight letter-spacing `-0.03em`).
* **Hierarchy Rules (Mirrors Reference Kinetic Style):**
  * **Setup Words:** Smaller scale (`48px–56px`), Regular/Medium weight (`500`), `#F4F4F5` or `#09090B` (on inverted backgrounds).
  * **Trigger/Anchor Words:** Massive scale (`96px–130px`), Black weight (`900`), `#9333EA` with subtle `0 0 25px rgba(168, 85, 247, 0.55)` outer glow.
  * **Background Watermark Glyphs:** Outlined (`-webkit-text-stroke: 2px rgba(255,255,255,0.08)`), oversized floating geometric symbols (`?`, `*`, chess grids, brainwaves, lock icons) drifting slowly in the background.

### C. Visual & Texture Rules
1. **Tactile Grain & Leather Base:** Every dark scene overlays a seamless dark pebble-leather or film-grain texture (`opacity: 0.35`, `mix-blend-mode: overlay`) so blacks look rich and physical rather than flat digital `#000`.
2. **Dynamic Spotlight Vignette:** A radial gradient (`radial-gradient(circle at 50% 45%, rgba(147, 51, 234, 0.18) 0%, rgba(9, 9, 11, 0.95) 75%)`) tracks behind focal subjects.
3. **Subject Silhouette & Cutout Rule:** AI-generated imagery must feature **isolated central subjects** (masks, chess pieces, puppets, mirrors, hourglasses, neural locks) against pure pitch-black (`#000000`) backgrounds so CSS `mix-blend-mode: lighten` or clean alpha cutouts integrate seamlessly onto the textured canvas.

---

## 2. TOOLS & EXTERNAL ASSET PIPELINE

1. **IDE & Execution:** Google Antigravity (manages local workspace, terminal commands, file edits, and live Remotion Studio preview).
2. **Video Engine:** Remotion (`@remotion/cli`, `remotion`, `@remotion/google-fonts`, `@remotion/transitions`).
3. **Voiceover Generation:** ElevenLabs
   * *Recommended Voice Profile:* Deep, calm, authoritative male or female narrator (e.g., *Adam*, *Marcus*, or *Serena* — Narrative/Suspense style).
   * *Settings:* Stability `38%`, Clarity + Similarity `78%`, Style Exaggeration `25%`.
   * *Export:* `.mp3` or `.wav` saved per episode (`s1_ep1_vo.mp3`).
4. **AI Image Generation:** Midjourney v6 / Flux.1 / Leonardo AI (using prompts from Worksheet 2, exported as `1024x1024` or `1080x1920` PNGs).
5. **Sound Design (SFX):** Free/royalty-free low-end bass hits (`sub_drop.mp3`), subtle riser sweeps (`riser.mp3`), and crisp kinetic text ticks (`tick.mp3`).

---

## 3. DIRECTORY ARCHITECTURE (FOR ANTIGRAVITY SETUP)

Instruct Antigravity to scaffold the project with this exact folder tree:

```text
psychology-shorts-engine/
├── package.json
├── tsconfig.json
├── public/
│   ├── textures/
│   │   ├── dark_leather.jpg       # Seamless dark leather texture
│   │   └── film_grain.png         # Subtle noise overlay
│   ├── sfx/
│   │   ├── sub_hit.mp3            # Deep bass impact for trigger words
│   │   ├── whoosh.mp3             # Fast transition sweep
│   │   └── tick.mp3               # Subtle kinetic word pop
│   ├── audio/
│   │   └── series1/
│   │       ├── s1_ep1_vo.mp3
│   │       └── ...
│   └── images/
│       └── series1/
│           ├── ep1_scene1.png
│           └── ...
└── src/
    ├── index.ts                   # Remotion entry point
    ├── Root.tsx                   # Registers individual Shorts + Full Series Compilations
    ├── types/
    │   └── schema.ts              # Shared TypeScript interfaces synced with Worksheet 2
    ├── data/
    │   ├── series1Data.ts         # Structured scene data for Series 1 (Parts 1-8)
    │   └── series2Data.ts         # Structured scene data for Series 2 (Parts 1-8)
    ├── components/
    │   ├── BackgroundCanvas.tsx   # Handles void/slate/ash themes, leather texture & purple spotlight
    │   ├── KineticText.tsx        # Word-by-word spring animations & purple highlight typography
    │   ├── SubjectStage.tsx       # Animates AI images (zoom, float, pulse, shake, glitch)
    │   └── WatermarkLayer.tsx     # Floating background symbols (?, *, grids, rings)
    └── compositions/
        ├── EpisodeShort.tsx       # Master template rendering any single Short from data
        └── SeriesCompilation.tsx  # Stitches Parts 1-8 automatically for long-form YouTube
```

---

## 4. CORE REMOTION CODE BLUEPRINT

Antigravity can generate the entire codebase directly from these specifications.

### A. Standardized Data Schema (`src/types/schema.ts`)
This schema is the exact bridge between **Worksheet 1** and **Worksheet 2**.

```typescript
export type BgTheme = 'void_leather' | 'slate_shift' | 'ash_invert';

export type TextAnimation = 
  | 'pop_slam'        // Fast scale-in with spring overshoot on trigger word
  | 'slide_up_mask'   // Clean upward reveal from invisible baseline
  | 'typewriter_snap' // Rapid word-by-word appearance synced to voiceover
  | 'split_focus';    // Small muted setup text above huge purple trigger word

export type ImageMotion = 
  | 'slow_push_in'    // Subtle 1.0 -> 1.15 scale zoom
  | 'float_hover'     // Sine-wave vertical levitation
  | 'reveal_from_bottom' // Rises from bottom shadow into purple spotlight
  | 'pulse_beat'      // Rhythmic scale thump synced to bass hit
  | 'shake_tension'   // High-frequency micro-jitter for psychological tension
  | 'none';

export type TransitionType = 
  | 'hard_cut'        // Instant frame cut (high energy)
  | 'purple_flash'    // 4-frame #9333EA flash overlay
  | 'zoom_whip';      // Rapid scale-up blur into next scene

export interface SceneItem {
  id: string;
  durationInFrames: number;       // At 30fps: 90 frames = 3.0 seconds
  bgTheme: BgTheme;
  watermarkGlyph?: '?' | '*' | 'GRID' | 'RINGS' | 'NONE';
  setupText?: string;             // Smaller top/context text (e.g., "here's the secret")
  highlightWord: string;          // Massive focal word (e.g., "NOBODY")
  trailingText?: string;          // Bottom context text (e.g., "tells you")
  textAnimation: TextAnimation;
  imageFile?: string;             // Path relative to /public (e.g., "images/series1/ep1_s2.png")
  imageMotion: ImageMotion;
  transitionIn: TransitionType;
  playSfx?: 'sub_hit' | 'whoosh' | 'tick' | 'none';
}

export interface EpisodeData {
  episodeId: string;              // e.g., "S1_EP1"
  seriesTitle: string;
  partNumber: number;
  totalParts: number;
  title: string;
  voiceoverFile: string;          // e.g., "audio/series1/s1_ep1_vo.mp3"
  scenes: SceneItem[];
}
```

### B. Master Background & Spotlight Component (`src/components/BackgroundCanvas.tsx`)
```tsx
import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { BgTheme } from '../types/schema';

export const BackgroundCanvas: React.FC<{ theme: BgTheme }> = ({ theme }) => {
  const frame = useCurrentFrame();
  const pulse = interpolate(Math.sin(frame * 0.08), [-1, 1], [0.14, 0.24]);

  const bgColors: Record<BgTheme, string> = {
    void_leather: '#09090B',
    slate_shift: '#27272A',
    ash_invert: '#D4D4D8',
  };

  return (
    <AbsoluteFill style={{ backgroundColor: bgColors[theme], overflow: 'hidden' }}>
      {/* Tactile Leather/Grain Texture for Dark Themes */}
      {theme !== 'ash_invert' && (
        <Img
          src={staticFile('textures/dark_leather.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.35,
            mixBlendMode: 'overlay',
          }}
        />
      )}

      {/* Electric Purple Radial Spotlight */}
      <AbsoluteFill
        style={{
          background:
            theme === 'ash_invert'
              ? 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.6) 0%, rgba(161,161,170,0.9) 100%)'
              : `radial-gradient(circle at 50% 45%, rgba(147, 51, 234, ${pulse}) 0%, rgba(9, 9, 11, 0.94) 78%)`,
        }}
      />
    </AbsoluteFill>
  );
};
```

### C. Kinetic Typography Component (`src/components/KineticText.tsx`)
```tsx
import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BgTheme, TextAnimation } from '../types/schema';

interface Props {
  setupText?: string;
  highlightWord: string;
  trailingText?: string;
  animation: TextAnimation;
  theme: BgTheme;
  hasImage: boolean;
}

export const KineticText: React.FC<Props> = ({
  setupText,
  highlightWord,
  trailingText,
  animation,
  theme,
  hasImage,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slamProgress = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.8 },
  });

  const scale =
    animation === 'pop_slam'
      ? interpolate(slamProgress, [0, 1], [1.45, 1])
      : 1;

  const opacity = interpolate(frame, [0, 5], [0, 1], { extrapolateRight: 'clamp' });
  const translateY =
    animation === 'slide_up_mask'
      ? interpolate(slamProgress, [0, 1], [45, 0])
      : 0;

  const isInverted = theme === 'ash_invert';
  const secondaryColor = isInverted ? '#18181B' : '#F4F4F5';

  return (
    <AbsoluteFill
      style={{
        justifyContent: hasImage ? 'flex-start' : 'center',
        alignItems: 'center',
        paddingTop: hasImage ? 210 : 0,
        paddingLeft: 60,
        paddingRight: 60,
        textAlign: 'center',
        fontFamily: 'Inter, sans-serif',
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      {setupText && (
        <div
          style={{
            fontSize: 48,
            fontWeight: 600,
            color: secondaryColor,
            letterSpacing: '-0.02em',
            marginBottom: 8,
            textTransform: 'lowercase',
          }}
        >
          {setupText}
        </div>
      )}

      <div
        style={{
          fontSize: highlightWord.length > 10 ? 92 : 118,
          fontWeight: 900,
          color: '#9333EA',
          lineHeight: 0.95,
          letterSpacing: '-0.04em',
          transform: `scale(${scale})`,
          textShadow: isInverted
            ? 'none'
            : '0 0 32px rgba(168, 85, 247, 0.65), 0 4px 12px rgba(0,0,0,0.9)',
        }}
      >
        {highlightWord}
      </div>

      {trailingText && (
        <div
          style={{
            fontSize: 48,
            fontWeight: 600,
            color: secondaryColor,
            letterSpacing: '-0.02em',
            marginTop: 12,
            textTransform: 'lowercase',
          }}
        >
          {trailingText}
        </div>
      )}
    </AbsoluteFill>
  );
};
```

### D. Subject Stage Component (`src/components/SubjectStage.tsx`)
```tsx
import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { ImageMotion } from '../types/schema';

export const SubjectStage: React.FC<{ imageFile: string; motion: ImageMotion }> = ({
  imageFile,
  motion,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const riseSpring = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });

  let transform = 'scale(1)';
  if (motion === 'slow_push_in') {
    const s = interpolate(frame, [0, 120], [1.0, 1.14], { extrapolateRight: 'clamp' });
    transform = `scale(${s})`;
  } else if (motion === 'float_hover') {
    const y = Math.sin(frame * 0.1) * 14;
    transform = `translateY(${y}px)`;
  } else if (motion === 'reveal_from_bottom') {
    const y = interpolate(riseSpring, [0, 1], [320, 40]);
    transform = `translateY(${y}px)`;
  } else if (motion === 'pulse_beat') {
    const beat = frame < 8 ? interpolate(frame, [0, 4, 8], [1, 1.12, 1]) : 1;
    transform = `scale(${beat})`;
  } else if (motion === 'shake_tension') {
    const x = Math.sin(frame * 1.7) * 4;
    transform = `translateX(${x}px)`;
  }

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 140,
      }}
    >
      <Img
        src={staticFile(imageFile)}
        style={{
          width: 780,
          height: 780,
          objectFit: 'contain',
          mixBlendMode: 'lighten', // Seamlessly drops pure black AI backgrounds
          transform,
          filter: 'drop-shadow(0 0 28px rgba(147, 51, 234, 0.45))',
        }}
      />
    </AbsoluteFill>
  );
};
```

### E. Episode & Compilation Assembly (`src/compositions/EpisodeShort.tsx` & `SeriesCompilation.tsx`)
* **`EpisodeShort.tsx`** loops through `episode.scenes`, calculating cumulative `startFrame` offsets via `<Series>` or `<Sequence>`, playing `episode.voiceoverFile` via `<Audio>`, and triggering `playSfx` at the exact start frame of each scene.
* **`SeriesCompilation.tsx`** imports `series1Data` (all 8 episodes) and chains `<EpisodeShort />` components inside a master `<Series>` sequence with a 15-frame purple crossfade between episodes—automatically producing a 10–14 minute long-form YouTube video with zero extra animation work.

---

## 5. STEP-BY-STEP EXECUTION WORKFLOW IN GOOGLE ANTIGRAVITY

1. **Initialize Project:** Open Antigravity, create folder `psychology-shorts-engine`, and run:
   ```bash
   npx create-video@latest . --blank --typescript
   npm install @remotion/google-fonts
   ```
2. **Load Worksheets:** Upload `worksheet_1_production_engine.md` and `worksheet_2_series_scripts_and_assets.md` into Antigravity's workspace context.
3. **Prompt Antigravity:** Tell Antigravity: *"Build the exact folder structure and TypeScript components specified in Worksheet 1, and populate `src/data/series1Data.ts` using the scene breakdowns in Worksheet 2."*
4. **Drop In Assets:** Place your generated ElevenLabs `.mp3` files and AI `.png` images into `public/audio/` and `public/images/` matching the exact filenames in Worksheet 2.
5. **Sync Timings & Preview:** Run `npm start` to open Remotion Studio. Adjust `durationInFrames` on each scene so the kinetic text cuts land cleanly on your ElevenLabs voiceover beats.
6. **Batch Render:** Run:
   ```bash
   npx remotion render src/index.ts S1-EP1 out/S1_EP1.mp4
   ```