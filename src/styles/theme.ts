/**
 * Brand + motion tokens.
 * Single source of truth for the palette, typography scale and spring configs
 * defined in Worksheet 1 §1. Components must never hardcode a colour.
 */

export const palette = {
  /** Deep obsidian black — textured leather / grain base layer. */
  void: '#09090B',
  /** Cool charcoal / slate grey — "mental shift" hard cuts. */
  slateStart: '#27272A',
  slateEnd: '#3F3F46',
  /** Muted ash grey — rare high-impact inversion beats. */
  ash: '#D4D4D8',
  ashDeep: '#A1A1AA',
  /** Primary body copy. */
  textPrimary: '#F4F4F5',
  /** Secondary / muted context copy. */
  textMuted: '#A1A1AA',
  /** Electric royal purple — structural accents. */
  purple: '#9333EA',
  /** Neon violet glow — trigger words, spotlights, rim light. */
  violet: '#A855F7',
  /** Used on top of ash_invert for full inversion. */
  ink: '#09090B',
} as const;

export const typography = {
  fontFamily: '"Inter", "Montserrat", -apple-system, BlinkMacSystemFont, sans-serif',
  setup: {
    size: 50,
    weight: 600,
    letterSpacing: '-0.025em',
    lineHeight: 1.18,
  },
  highlight: {
    weight: 900,
    letterSpacing: '-0.045em',
    lineHeight: 0.92,
    /** Font size ladder — shorter words slam bigger. */
    scale: {
      hero: 132,
      long: 108,
      longer: 88,
      paragraph: 76,
    },
  },
  trailing: {
    size: 50,
    weight: 600,
    letterSpacing: '-0.025em',
    lineHeight: 1.2,
  },
  chrome: {
    family: '"Inter", sans-serif',
    size: 24,
    weight: 600,
    letterSpacing: '0.18em',
  },
} as const;

export const glow = {
  trigger: '0 0 32px rgba(168, 85, 247, 0.65), 0 6px 18px rgba(0, 0, 0, 0.9)',
  triggerIntense: '0 0 54px rgba(168, 85, 247, 0.85), 0 8px 22px rgba(0, 0, 0, 0.95)',
  soft: '0 0 28px rgba(147, 51, 234, 0.45)',
} as const;

export const springs = {
  /** Trigger-word slam: fast, overshoots, settles. */
  slam: { damping: 12, stiffness: 220, mass: 0.8 },
  /** Layout / subject rises. */
  rise: { damping: 16, stiffness: 120, mass: 0.9 },
  /** Small UI chips. */
  chip: { damping: 20, stiffness: 180, mass: 0.6 },
  /** Slow, weightless drift. */
  float: { damping: 200, stiffness: 40, mass: 1.2 },
} as const;

export const layout = {
  width: 1080,
  height: 1920,
  safeX: 64,
  /** Vertical band the kinetic type lives in. */
  textBandTop: 170,
  /** Space reserved under the type for the subject stage. */
  subjectSize: 800,
} as const;

/** Copy plus theme resolution helpers shared across components. */
export const themeTokens = (theme: 'void_leather' | 'slate_shift' | 'ash_invert') => {
  const inverted = theme === 'ash_invert';
  return {
    inverted,
    background:
      theme === 'void_leather'
        ? palette.void
        : theme === 'slate_shift'
          ? palette.slateStart
          : palette.ash,
    bodyText: inverted ? palette.ink : palette.textPrimary,
    mutedText: inverted ? '#3F3F46' : palette.textMuted,
    accent: inverted ? '#6D28D9' : palette.purple,
    grain: inverted ? 0.18 : 0.35,
  };
};
