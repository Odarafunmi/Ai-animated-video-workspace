import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import type {BgTheme} from '../types/schema';
import {themeTokens} from '../styles/theme';

interface Props {
  index: number;
  total: number;
  theme: BgTheme;
  seriesSlug?: string;
}

/**
 * EpisodeChrome
 * ─────────────
 * Persistent Short furniture: series slug + part counter at the top, and a
 * segment progress rail along the bottom. Small, muted, and always legible
 * against the current theme.
 */
export const EpisodeChrome: React.FC<Props> = ({
  index,
  total,
  theme,
  seriesSlug = 'the invisible architects',
}) => {
  const frame = useCurrentFrame();
  const tokens = themeTokens(theme);
  const ink = tokens.inverted ? 'rgba(9,9,11,0.62)' : 'rgba(244,244,245,0.62)';
  const rail = tokens.inverted ? 'rgba(9,9,11,0.16)' : 'rgba(244,244,245,0.16)';
  const inOpacity = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <>
      <AbsoluteFill
        style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 56}}
      >
        <div
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingLeft: 58,
            paddingRight: 58,
            fontFamily: '"Inter", sans-serif',
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: ink,
            opacity: inOpacity,
          }}
        >
          <span style={{display: 'flex', alignItems: 'center', gap: 12, minWidth: 0}}>
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: 9,
                background: tokens.accent,
                boxShadow: `0 0 14px ${tokens.accent}`,
                display: 'inline-block',
                flexShrink: 0,
              }}
            />
            <span
              style={{
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                maxWidth: 620,
              }}
            >
              {seriesSlug}
            </span>
          </span>
          <span
            style={{
              fontVariantNumeric: 'tabular-nums',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <span style={{opacity: 0.55}}>scene</span>
            {String(index + 1).padStart(2, '0')}
            <span style={{opacity: 0.35}}>/</span>
            {String(total).padStart(2, '0')}
          </span>
        </div>
      </AbsoluteFill>

      <AbsoluteFill
        style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 54}}
      >
        <div
          style={{
            display: 'flex',
            gap: 8,
            width: '100%',
            paddingLeft: 58,
            paddingRight: 58,
            opacity: inOpacity,
          }}
        >
          {Array.from({length: total}).map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 3,
                borderRadius: 3,
                background: i <= index ? tokens.accent : rail,
                boxShadow: i === index ? `0 0 12px ${tokens.accent}` : 'none',
                opacity: i <= index ? 1 : 0.7,
              }}
            />
          ))}
        </div>
      </AbsoluteFill>
    </>
  );
};
