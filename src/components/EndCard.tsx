import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {EpisodeData} from '../types/schema';
import {glow, palette, springs, typography} from '../styles/theme';

/**
 * EndCard
 * ───────
 * Bridge to the next part: episode label, cliffhanger, and a "next part"
 * prompt. Renders over the final scene so the Short never dead-ends.
 */
export const EndCard: React.FC<{episode: EpisodeData}> = ({episode}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const slam = spring({frame, fps, config: springs.slam});
  const fade = interpolate(frame, [0, 3, 64, 76], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(slam, [0, 1], [1.12, 1]);

  // The card must snap on, otherwise it cross-dissolves with the outgoing
  // kinetic type and both become unreadable.
  return (
    <AbsoluteFill
      style={{
        // Nearly opaque: the card must own the frame so the outgoing scene's
        // kinetic type does not double-expose underneath it.
        background:
          'radial-gradient(circle at 50% 48%, #1a0d26 0%, #0b0a10 46%, #07070a 100%)',
        boxShadow: 'inset 0 0 220px rgba(147,51,234,0.22)',
      }}
    >
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          paddingLeft: 72,
          paddingRight: 72,
          textAlign: 'center',
          fontFamily: typography.fontFamily,
          opacity: fade,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            marginBottom: 34,
            padding: '10px 22px',
            borderRadius: 999,
            border: `1px solid ${palette.purple}80`,
            background: 'rgba(147,51,234,0.12)',
            fontFamily: typography.chrome.family,
            fontSize: typography.chrome.size,
            fontWeight: typography.chrome.weight,
            letterSpacing: typography.chrome.letterSpacing,
            textTransform: 'uppercase',
            color: palette.textPrimary,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: 8,
              background: palette.violet,
              boxShadow: `0 0 14px ${palette.violet}`,
            }}
          />
          part {episode.partNumber} of {episode.totalParts}
        </div>

        <div
          style={{
            fontSize: 30,
            fontWeight: 600,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: palette.textMuted,
            marginBottom: 20,
          }}
        >
          {episode.title}
        </div>

        <div
          style={{
            fontSize: 92,
            fontWeight: 900,
            letterSpacing: '-0.045em',
            lineHeight: 0.94,
            textTransform: 'uppercase',
            color: palette.purple,
            textShadow: glow.triggerIntense,
            transform: `scale(${scale.toFixed(4)})`,
          }}
        >
          next part
        </div>

        <div
          style={{
            marginTop: 26,
            fontSize: 44,
            fontWeight: 600,
            letterSpacing: '-0.02em',
            color: palette.textPrimary,
            maxWidth: 820,
            lineHeight: 1.2,
          }}
        >
          tomorrow · same time
        </div>

        <div
          style={{
            marginTop: 46,
            width: interpolate(slam, [0, 1], [0, 180]),
            height: 4,
            borderRadius: 4,
            background: `linear-gradient(90deg, rgba(147,51,234,0) 0%, ${palette.violet} 50%, rgba(147,51,234,0) 100%)`,
            boxShadow: glow.soft,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
