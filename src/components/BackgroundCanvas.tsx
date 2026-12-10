import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import type {BgTheme} from '../types/schema';
import {palette, themeTokens} from '../styles/theme';
import {wave} from '../lib/motion';

interface Props {
  theme: BgTheme;
  /** Disable the texture/vignette for pure inversion beats (rare). */
  intensity?: number;
}

/**
 * BackgroundCanvas
 * ────────────────
 * Handles the three brand themes, the tactile leather/grain base layer, the
 * pulsing electric-purple spotlight, edge vignette and a hard-cut horizon line
 * for slate_shift "mental shift" beats.
 */
export const BackgroundCanvas: React.FC<Props> = ({theme, intensity = 1}) => {
  const frame = useCurrentFrame();
  const tokens = themeTokens(theme);

  // Slow 5s breath on the spotlight glow (Worksheet 1 §4B).
  const pulse = interpolate(wave(frame, 150), [-1, 1], [0.13, 0.25]) * intensity;

  return (
    <AbsoluteFill style={{backgroundColor: tokens.background, overflow: 'hidden'}}>
      {/* Slate shift: cool vertical gradient so greys read as a mental shift. */}
      {theme === 'slate_shift' && (
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, ${palette.slateStart} 0%, ${palette.slateEnd} 55%, ${palette.slateStart} 100%)`,
          }}
        />
      )}

      {/* Ash invert: bright field + soft paper falloff toward the corners. */}
      {theme === 'ash_invert' && (
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, #E4E4E7 0%, ${palette.ash} 45%, #B9B9C0 100%)`,
          }}
        />
      )}

      {/* Tactile leather / film grain — dark themes only. */}
      {theme !== 'ash_invert' && (
        <Img
          src={staticFile('textures/dark_leather.jpg')}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: tokens.grain,
            mixBlendMode: 'overlay',
            filter: 'contrast(1.15)',
          }}
        />
      )}

      {/* Ash keeps a faint paper grain so inversion does not look flat. */}
      {theme === 'ash_invert' && (
        <Img
          src={staticFile('textures/film_grain.png')}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.5,
            mixBlendMode: 'multiply',
          }}
        />
      )}

      {/* Electric purple radial spotlight. */}
      <AbsoluteFill
        style={{
          background:
            theme === 'ash_invert'
              ? 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.55) 0%, rgba(161,161,170,0.85) 100%)'
              : `radial-gradient(circle at 50% 45%, rgba(147, 51, 234, ${pulse.toFixed(
                  3,
                )}) 0%, rgba(9, 9, 11, 0.94) 78%)`,
        }}
      />

      {/* Corner vignette — pulls the eye to the centre column. */}
      <AbsoluteFill
        style={{
          background: tokens.inverted
            ? 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(9,9,11,0.28) 100%)'
            : 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 38%, rgba(0,0,0,0.72) 100%)',
        }}
      />

      {/* Film grain overlay on dark themes for physical texture. */}
      {theme !== 'ash_invert' && (
        <Img
          src={staticFile('textures/film_grain.png')}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.12,
            mixBlendMode: 'screen',
          }}
        />
      )}

      {/* Slate shift horizon — a thin purple seam splitting the frame. */}
      {theme === 'slate_shift' && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div
            style={{
              width: '100%',
              height: 2,
              background:
                'linear-gradient(90deg, rgba(147,51,234,0) 0%, rgba(168,85,247,0.55) 50%, rgba(147,51,234,0) 100%)',
              boxShadow: '0 0 30px rgba(168, 85, 247, 0.45)',
              opacity: 0.7,
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
