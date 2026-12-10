import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import type {EpisodeData} from '../types/schema';
import {EpisodeShort} from './EpisodeShort';
import {palette} from '../styles/theme';

/** 15-frame purple crossfade between parts (Worksheet 1 §4E). */
export const COMPILATION_CROSSFADE = 15;

/**
 * SeriesCompilation
 * ─────────────────
 * Chains every EpisodeShort inside a TransitionSeries with a 15-frame fade
 * between parts, producing the long-form YouTube cut with zero extra animation
 * work. Adding a part to series1Data extends the compilation automatically.
 */
export const SeriesCompilation: React.FC<{episodes: EpisodeData[]}> = ({episodes}) => (
  <AbsoluteFill style={{backgroundColor: palette.void}}>
    <TransitionSeries>
      {episodes.flatMap((episode, index) => {
        const nodes: React.ReactNode[] = [
          <TransitionSeries.Sequence
            key={episode.episodeId}
            durationInFrames={episode.scenes.reduce((s, x) => s + x.durationInFrames, 0)}
            name={`${episode.episodeId} · ${episode.title}`}
          >
            <EpisodeShort episode={episode} />
          </TransitionSeries.Sequence>,
        ];

        if (index < episodes.length - 1) {
          nodes.push(
            <TransitionSeries.Transition
              key={`${episode.episodeId}-fade`}
              presentation={fade({shouldFadeOutExitingScene: true})}
              timing={linearTiming({durationInFrames: COMPILATION_CROSSFADE})}
            />,
          );
        }

        return nodes;
      })}
    </TransitionSeries>
    <CompilationSlate />
  </AbsoluteFill>
);

/** Persistent bottom-left chapter slate so a 10-minute cut stays navigable. */
const CompilationSlate: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20], [0, 0.55], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'flex-start',
        paddingLeft: 58,
        paddingBottom: 96,
        opacity,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          fontFamily: '"Inter", sans-serif',
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'rgba(244,244,245,0.75)',
        }}
      >
        series 1 · full arc
      </div>
    </AbsoluteFill>
  );
};
