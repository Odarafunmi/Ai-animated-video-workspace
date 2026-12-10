import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import type {BgTheme, WatermarkGlyph} from '../types/schema';
import {themeTokens} from '../styles/theme';
import {hashNoise, wave} from '../lib/motion';

interface Props {
  glyph: WatermarkGlyph;
  theme: BgTheme;
}

/**
 * WatermarkLayer
 * ──────────────
 * Oversized outlined background glyphs drifting slowly behind the subject.
 * Strictly decorative: 6–11% opacity, never competing with the trigger word.
 */

interface Placed {
  key: string;
  x: number;
  y: number;
  size: number;
  rotate: number;
  drift: number;
  opacity: number;
  phase: number;
}

const PLACEMENTS: Record<Exclude<WatermarkGlyph, 'NONE'>, Placed[]> = {
  '?': [
    {key: 'q1', x: 12, y: 18, size: 620, rotate: -12, drift: 26, opacity: 0.09, phase: 0},
    {key: 'q2', x: 68, y: 62, size: 380, rotate: 8, drift: -20, opacity: 0.055, phase: 1.7},
    {key: 'q3', x: 40, y: 88, size: 260, rotate: 22, drift: 14, opacity: 0.04, phase: 3.1},
  ],
  '*': [
    {key: 'a1', x: 30, y: 14, size: 560, rotate: 14, drift: 22, opacity: 0.08, phase: 0.6},
    {key: 'a2', x: 74, y: 58, size: 340, rotate: -18, drift: -18, opacity: 0.05, phase: 2.2},
    {key: 'a3', x: 8, y: 74, size: 240, rotate: 6, drift: 12, opacity: 0.035, phase: 4.4},
  ],
  GRID: [
    {key: 'g1', x: 0, y: 8, size: 1080, rotate: 0, drift: 10, opacity: 0.07, phase: 0},
    {key: 'g2', x: 6, y: 58, size: 620, rotate: -7, drift: -12, opacity: 0.045, phase: 2.9},
  ],
  RINGS: [
    {key: 'r1', x: 48, y: 34, size: 1040, rotate: 0, drift: 16, opacity: 0.075, phase: 0},
    {key: 'r2', x: 6, y: 66, size: 520, rotate: 0, drift: -14, opacity: 0.045, phase: 1.9},
    {key: 'r3', x: 62, y: 8, size: 380, rotate: 0, drift: 9, opacity: 0.035, phase: 3.6},
  ],
};

const GlyphShape: React.FC<{glyph: string; size: number; stroke: string}> = ({
  glyph,
  size,
  stroke,
}) => {
  if (glyph === 'GRID') {
    const step = size / 10;
    const lines = Array.from({length: 11}, (_, i) => i * step);
    return (
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
        {lines.map((p) => (
          <React.Fragment key={`v${p}`}>
            <line x1={p} y1={0} x2={p} y2={size} stroke={stroke} strokeWidth={2} />
            <line x1={0} y1={p} x2={size} y2={p} stroke={stroke} strokeWidth={2} />
          </React.Fragment>
        ))}
        <rect
          x={step * 2}
          y={step * 2}
          width={step * 6}
          height={step * 6}
          stroke={stroke}
          strokeWidth={3}
        />
      </svg>
    );
  }

  if (glyph === 'RINGS') {
    const c = size / 2;
    const rings = [0.18, 0.28, 0.38, 0.48, 0.5].map((r) => r * size);
    return (
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
        {rings.map((r, i) => (
          <circle
            key={r}
            cx={c}
            cy={c}
            r={r}
            stroke={stroke}
            strokeWidth={i === rings.length - 1 ? 4 : 2}
            strokeDasharray={i === 2 ? '14 22' : undefined}
          />
        ))}
        <line x1={c - size * 0.54} y1={c} x2={c + size * 0.54} y2={c} stroke={stroke} strokeWidth={2} />
        <line x1={c} y1={c - size * 0.54} x2={c} y2={c + size * 0.54} stroke={stroke} strokeWidth={2} />
      </svg>
    );
  }

  // '?' and '*' are set in Inter so they share the typographic voice.
  return (
    <div
      style={{
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '"Inter", sans-serif',
        fontWeight: 900,
        fontSize: glyph === '*' ? size * 1.05 : size * 0.95,
        lineHeight: 1,
        color: 'transparent',
        WebkitTextStroke: `2px ${stroke}`,
      }}
    >
      {glyph}
    </div>
  );
};

export const WatermarkLayer: React.FC<Props> = ({glyph, theme}) => {
  const frame = useCurrentFrame();

  if (!glyph || glyph === 'NONE') {
    return null;
  }

  const tokens = themeTokens(theme);
  const strokeBase = tokens.inverted ? 'rgba(9, 9, 11, 0.55)' : 'rgba(255, 255, 255, 0.85)';
  // Normalise stroke alpha against the per-placement opacity below.
  const stroke = tokens.inverted ? 'rgba(9, 9, 11, 1)' : 'rgba(255, 255, 255, 1)';
  void strokeBase;

  return (
    <AbsoluteFill style={{overflow: 'hidden', pointerEvents: 'none'}}>
      {PLACEMENTS[glyph].map((p) => {
        const t = frame + p.phase * 40;
        const y = wave(t, 260 + hashNoise(p.size) * 90, p.phase) * p.drift;
        const x = wave(t, 380, p.phase + 1.2) * p.drift * 0.6;
        const rot = p.rotate + wave(t, 320, p.phase) * 2.4;

        return (
          <div
            key={p.key}
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              marginLeft: -p.size / 2,
              marginTop: -p.size / 2,
              opacity: tokens.inverted ? p.opacity * 1.9 : p.opacity,
              mixBlendMode: tokens.inverted ? 'multiply' : 'normal',
              transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${rot.toFixed(
                2,
              )}deg)`,
            }}
          >
            <GlyphShape glyph={glyph} size={p.size} stroke={stroke} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
