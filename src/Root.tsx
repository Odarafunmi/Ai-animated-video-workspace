import React from 'react';
import {Composition, Folder} from 'remotion';
import './styles/global.css';
import {series1Data} from './data/series1Data';
import {series2Data} from './data/series2Data';
import {EpisodeShort} from './compositions/EpisodeShort';
import {SeriesCompilation, COMPILATION_CROSSFADE} from './compositions/SeriesCompilation';
import {SeriesTitleCard} from './compositions/SeriesTitleCard';
import {episodeDuration, seriesDuration} from './lib/timing';
import {layout} from './styles/theme';

/**
 * Root
 * ────
 * Registers every renderable composition. Episode ids map 1:1 to worksheet
 * ids (S1-EP1 → S1_EP1) so `npx remotion render src/index.ts S1-EP1` works.
 *
 * `defaultProps` inlines the episode data so each composition is
 * self-contained (this is also what lets the Studio metadata calculate).
 */

const FPS = 30;
const WIDTH = layout.width;
const HEIGHT = layout.height;

export const RemotionRoot: React.FC = () => {
  const series = series1Data;
  const episodes = series.episodes;
  const titleCardFrames = 90;

  const compilationFramesFor = (count: number) =>
    titleCardFrames +
    seriesDuration(episodes) -
    COMPILATION_CROSSFADE * Math.max(count - 1, 0);

  const series2Episodes = series2Data.episodes;
  const series2Frames =
    series2Episodes.reduce((sum, ep) => sum + episodeDuration(ep), 0) || 1;

  return (
    <>
      <Folder name="Series-1-Invisible-Architects">
        {episodes.map((episode) => (
          <Composition
            key={episode.episodeId}
            id={episode.episodeId.replace('_', '-')}
            component={EpisodeShort}
            durationInFrames={episodeDuration(episode)}
            fps={FPS}
            width={WIDTH}
            height={HEIGHT}
            defaultProps={{episode}}
          />
        ))}

        <Composition
          id="S1-COMPILATION"
          component={SeriesCompilation}
          durationInFrames={Math.max(compilationFramesFor(episodes.length), 1)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{episodes}}
        />

        <Composition
          id="S1-TITLE-CARD"
          component={SeriesTitleCard}
          durationInFrames={titleCardFrames}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            seriesTitle: series.seriesTitle,
            premise: series.premise,
            totalParts: episodes[0]?.totalParts ?? 8,
          }}
        />
      </Folder>

      <Folder name="Series-2-Glitches-In-The-Mind">
        {series2Episodes.map((episode) => (
          <Composition
            key={episode.episodeId}
            id={episode.episodeId.replace('_', '-')}
            component={EpisodeShort}
            durationInFrames={episodeDuration(episode)}
            fps={FPS}
            width={WIDTH}
            height={HEIGHT}
            defaultProps={{episode}}
          />
        ))}

        <Composition
          id="S2-COMPILATION"
          component={SeriesCompilation}
          durationInFrames={Math.max(series2Frames, 1)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{episodes: series2Episodes}}
        />
      </Folder>
    </>
  );
};
