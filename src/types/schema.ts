/**
 * Standardized data schema — the exact bridge between Worksheet 1
 * (production engine) and Worksheet 2 (scene breakdowns).
 *
 * Keep every field name byte-identical to the worksheets so a scene table can
 * be pasted straight into a data file.
 */

export type BgTheme = 'void_leather' | 'slate_shift' | 'ash_invert';

export type TextAnimation =
  | 'pop_slam' // Fast scale-in with spring overshoot on trigger word
  | 'slide_up_mask' // Clean upward reveal from invisible baseline
  | 'typewriter_snap' // Rapid word-by-word appearance synced to voiceover
  | 'split_focus'; // Small muted setup text above huge purple trigger word

export type ImageMotion =
  | 'slow_push_in' // Subtle 1.0 -> 1.15 scale zoom
  | 'float_hover' // Sine-wave vertical levitation
  | 'reveal_from_bottom' // Rises from bottom shadow into purple spotlight
  | 'pulse_beat' // Rhythmic scale thump synced to bass hit
  | 'shake_tension' // High-frequency micro-jitter for psychological tension
  | 'none';

export type TransitionType =
  | 'hard_cut' // Instant frame cut (high energy)
  | 'purple_flash' // 4-frame #9333EA flash overlay
  | 'zoom_whip'; // Rapid scale-up blur into next scene

export type WatermarkGlyph = '?' | '*' | 'GRID' | 'RINGS' | 'NONE';

export type SfxName = 'sub_hit' | 'whoosh' | 'tick' | 'none';

export interface SceneItem {
  id: string;
  durationInFrames: number; // At 30fps: 90 frames = 3.0 seconds
  bgTheme: BgTheme;
  watermarkGlyph?: WatermarkGlyph;
  setupText?: string; // Smaller top/context text (e.g., "here's the secret")
  highlightWord: string; // Massive focal word (e.g., "NOBODY")
  trailingText?: string; // Bottom context text (e.g., "tells you")
  textAnimation: TextAnimation;
  imageFile?: string; // Path relative to /public (e.g., "images/series1/ep1_s2.png")
  imageMotion: ImageMotion;
  transitionIn: TransitionType;
  playSfx?: SfxName;

  /* ---- Optional production metadata (not required to render) ---- */
  /** Visual metaphor note from Worksheet 2 — shown in the asset manifest. */
  visual?: string;
  /**
   * Portion of the voiceover this scene covers, 1–5. Used by
   * `matchVoiceoverTiming()` to re-time scenes against the real ElevenLabs mp3.
   */
  voWeight?: number;
}

export interface EpisodeData {
  episodeId: string; // e.g., "S1_EP1"
  seriesTitle: string;
  partNumber: number;
  totalParts: number;
  title: string;
  voiceoverFile: string; // e.g., "audio/series1/s1_ep1_vo.mp3"
  scenes: SceneItem[];
  /** Optional: cliffhanger line used by compilation chapter cards. */
  cliffhanger?: string;
  /** Optional: the full ElevenLabs script for this part. */
  script?: string;
}

/** A part that has a narrative map but no finalized scene table yet. */
export interface UpcomingPart {
  partNumber: number;
  episodeId: string;
  title: string;
  coreConcept: string;
  cliffhanger: string;
}

export interface SeriesData {
  seriesId: string;
  seriesTitle: string;
  premise: string;
  episodes: EpisodeData[];
  upcoming: UpcomingPart[];
}
