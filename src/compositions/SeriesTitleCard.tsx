import React from 'react';
import {AbsoluteFill} from 'remotion';
import {palette} from '../styles/theme';

/**
 * SeriesTitleCard
 * ───────────────
 * 3-second opener used at the head of the compilation: series wordmark,
 * premise line and the 8-part promise.
 */
export const SeriesTitleCard: React.FC<{
  seriesTitle: string;
  premise: string;
  totalParts: number;
}> = ({seriesTitle, premise, totalParts}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(circle at 50% 40%, rgba(147,51,234,0.22) 0%, ${palette.void} 62%)`,
      justifyContent: 'center',
      alignItems: 'center',
      paddingLeft: 76,
      paddingRight: 76,
      textAlign: 'center',
      fontFamily: '"Inter", sans-serif',
    }}
  >
    <div
      style={{
        fontSize: 26,
        fontWeight: 700,
        letterSpacing: '0.26em',
        textTransform: 'uppercase',
        color: palette.textMuted,
        marginBottom: 30,
      }}
    >
      series one · {totalParts} parts
    </div>
    <div
      style={{
        fontSize: 104,
        fontWeight: 900,
        letterSpacing: '-0.05em',
        lineHeight: 0.92,
        textTransform: 'uppercase',
        color: palette.purple,
        textShadow: '0 0 46px rgba(168,85,247,0.6)',
      }}
    >
      {seriesTitle}
    </div>
    <div
      style={{
        marginTop: 40,
        fontSize: 36,
        fontWeight: 500,
        lineHeight: 1.35,
        color: palette.textPrimary,
        maxWidth: 860,
      }}
    >
      {premise}
    </div>
  </AbsoluteFill>
);
