import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type {BgTheme, TextAnimation} from '../types/schema';
import {glow, layout, springs, themeTokens, typography} from '../styles/theme';

interface Props {
  setupText?: string;
  highlightWord: string;
  trailingText?: string;
  animation: TextAnimation;
  theme: BgTheme;
  hasImage: boolean;
}

/**
 * KineticText
 * ───────────
 * Word-by-word spring typography. The trigger word is the only element allowed
 * to use the neon purple treatment (Worksheet 1 §1B hierarchy rules).
 */

/** Font size ladder driven by character count so long triggers never overflow. */
const highlightSize = (word: string): number => {
  const len = word.replace(/\s/g, '').length;
  if (len <= 5) return typography.highlight.scale.hero;
  if (len <= 8) return typography.highlight.scale.long;
  if (len <= 11) return typography.highlight.scale.longer;
  return typography.highlight.scale.paragraph;
};

/** Setup/trailing copy can be long — shrink it to keep 2–3 lines max. */
const contextSize = (text: string | undefined): number => {
  if (!text) return typography.setup.size;
  if (text.length > 70) return 38;
  if (text.length > 45) return 43;
  return typography.setup.size;
};

export const KineticText: React.FC<Props> = ({
  setupText,
  highlightWord,
  trailingText,
  animation,
  theme,
  hasImage,
}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const tokens = themeTokens(theme);

  const slam = spring({frame, fps, config: springs.slam});
  const rise = spring({frame: Math.max(0, frame - 2), fps, config: springs.rise});
  const chip = spring({frame: Math.max(0, frame - 6), fps, config: springs.chip});

  // Entrance / exit envelope so cuts feel deliberate rather than abrupt.
  const opacity = interpolate(
    frame,
    [0, 6, Math.max(durationInFrames - 8, 7), durationInFrames],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  // --- Trigger word transform per animation style -------------------------
  const isSlam = animation === 'pop_slam';
  const isSlide = animation === 'slide_up_mask';
  const isTypewriter = animation === 'typewriter_snap';
  const isSplit = animation === 'split_focus';

  const triggerScale = isSlam ? interpolate(slam, [0, 1], [1.45, 1]) : 1;
  const triggerOpacity = isTypewriter
    ? interpolate(frame, [6, 12], [0, 1], {extrapolateRight: 'clamp', extrapolateLeft: 'clamp'})
    : 1;

  // Clip-path mask reveal for slide_up_mask.
  const maskOffset = isSlide ? interpolate(rise, [0, 1], [100, 0]) : 0;
  const contentLift = isSlide ? interpolate(rise, [0, 1], [46, 0]) : 0;

  const setupSize = contextSize(setupText);
  const trailingSize = contextSize(trailingText);
  const isInverted = tokens.inverted;

  return (
    <AbsoluteFill
      style={{
        justifyContent: hasImage ? 'flex-start' : 'center',
        alignItems: 'center',
        paddingTop: hasImage ? layout.textBandTop : 0,
        paddingLeft: layout.safeX,
        paddingRight: layout.safeX,
        paddingBottom: hasImage ? 0 : 120,
        textAlign: 'center',
        fontFamily: typography.fontFamily,
        opacity,
        transform: `translateY(${contentLift.toFixed(2)}px)`,
      }}
    >
      {setupText && (
        <div
          style={{
            maxWidth: 900,
            fontSize: setupSize,
            fontWeight: typography.setup.weight,
            color: tokens.bodyText,
            letterSpacing: typography.setup.letterSpacing,
            lineHeight: typography.setup.lineHeight,
            textTransform: 'lowercase',
            textShadow: isInverted ? 'none' : '0 2px 14px rgba(0,0,0,0.85)',
            opacity: interpolate(chip, [0, 1], [0.35, 1]),
            transform: `translateY(${interpolate(chip, [0, 1], [18, 0]).toFixed(2)}px)`,
            marginBottom: isSplit ? 14 : 10,
          }}
        >
          {setupText}
        </div>
      )}

      <div
        style={{
          overflow: 'hidden',
          paddingBottom: 6,
          paddingTop: 4,
          marginBottom: trailingText ? 8 : 0,
        }}
      >
        <div
          style={{
            fontSize: highlightSize(highlightWord),
            fontWeight: typography.highlight.weight,
            color: tokens.accent,
            lineHeight: typography.highlight.lineHeight,
            letterSpacing: typography.highlight.letterSpacing,
            textTransform: 'uppercase',
            transform: `scale(${triggerScale.toFixed(4)}) translateY(${maskOffset.toFixed(2)}%)`,
            opacity: triggerOpacity,
            textShadow: isInverted ? 'none' : glow.trigger,
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            maxWidth: 950,
          }}
        >
          {highlightWord}
        </div>
      </div>

      {/* Purple underline that snaps in under the trigger word. */}
      <div
        style={{
          height: 5,
          width: interpolate(chip, [0, 1], [0, isSplit ? 260 : 150]),
          borderRadius: 3,
          background: `linear-gradient(90deg, rgba(147,51,234,0) 0%, ${tokens.accent} 50%, rgba(147,51,234,0) 100%)`,
          boxShadow: isInverted ? 'none' : `0 0 22px ${tokens.accent}`,
          marginBottom: trailingText ? 18 : 0,
          opacity: 0.9,
        }}
      />

      {trailingText && (
        <div
          style={{
            maxWidth: 900,
            fontSize: trailingSize,
            fontWeight: typography.trailing.weight,
            color: tokens.bodyText,
            letterSpacing: typography.trailing.letterSpacing,
            lineHeight: typography.trailing.lineHeight,
            textTransform: 'lowercase',
            textShadow: isInverted ? 'none' : '0 2px 14px rgba(0,0,0,0.85)',
            opacity: interpolate(chip, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(chip, [0, 1], [20, 0]).toFixed(2)}px)`,
          }}
        >
          {trailingText}
        </div>
      )}
    </AbsoluteFill>
  );
};
