import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import type {EpisodeData, SceneItem} from '../types/schema';
import {BackgroundCanvas} from '../components/BackgroundCanvas';
import {KineticText} from '../components/KineticText';
import {SubjectStage} from '../components/SubjectStage';
import {WatermarkLayer} from '../components/WatermarkLayer';
import {EndCard} from '../components/EndCard';
import {EpisodeChrome} from '../components/EpisodeChrome';
import {cameraDrift} from '../lib/motion';
import {sceneOffsets} from '../lib/timing';
import {palette, themeTokens} from '../styles/theme';

/* ────────────────────────────────────────────────────────────────────────────
 * transitionIn treatments — applied to the first frames of a scene so the
 * neighbour scene is never affected.
 * ──────────────────────────────────────────────────────────────────────────── */

const entryTransform = (scene: SceneItem, frame: number): React.CSSProperties => {
  switch (scene.transitionIn) {
    case 'zoom_whip': {
      const scale = interpolate(frame, [0, 10], [1.24, 1], {extrapolateRight: 'clamp'});
      const blur = interpolate(frame, [0, 9], [16, 0], {extrapolateRight: 'clamp'});
      return {transform: `scale(${scale.toFixed(4)})`, filter: `blur(${blur.toFixed(2)}px)`};
    }
    case 'purple_flash': {
      const scale = interpolate(frame, [0, 9], [1.06, 1], {extrapolateRight: 'clamp'});
      const opacity = interpolate(frame, [0, 4], [0, 1], {extrapolateRight: 'clamp'});
      return {transform: `scale(${scale.toFixed(4)})`, opacity};
    }
    case 'hard_cut':
    default: {
      const scale = interpolate(frame, [0, 4], [1.015, 1], {extrapolateRight: 'clamp'});
      return {transform: `scale(${scale.toFixed(4)})`};
    }
  }
};

const TransitionOverlay: React.FC<{scene: SceneItem}> = ({scene}) => {
  const frame = useCurrentFrame();

  if (scene.transitionIn === 'purple_flash') {
    const opacity = interpolate(frame, [0, 2, 7], [1, 0.6, 0], {extrapolateRight: 'clamp'});
    return (
      <AbsoluteFill
        style={{
          background: palette.purple,
          opacity,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
        }}
      />
    );
  }

  if (scene.transitionIn === 'hard_cut') {
    const opacity = interpolate(frame, [0, 5], [0.18, 0], {extrapolateRight: 'clamp'});
    return (
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(168,85,247,0.9) 0%, rgba(9,9,11,0) 62%)',
          opacity,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
        }}
      />
    );
  }

  const opacity = interpolate(frame, [0, 6], [0.2, 0], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill
      style={{background: palette.violet, opacity, mixBlendMode: 'screen', pointerEvents: 'none'}}
    />
  );
};

/* ────────────────────────────────────────────────────────────────────────────
 * SceneRenderer
 * ──────────────────────────────────────────────────────────────────────────── */

export const SceneRenderer: React.FC<{
  scene: SceneItem;
  index: number;
  total: number;
  seriesTitle?: string;
}> = ({scene, index, total, seriesTitle}) => {
  const frame = useCurrentFrame();
  const tokens = themeTokens(scene.bgTheme);

  return (
    <AbsoluteFill style={{backgroundColor: tokens.background, overflow: 'hidden'}}>
      <AbsoluteFill style={entryTransform(scene, frame)}>
        <AbsoluteFill style={{transform: cameraDrift(frame, scene.bgTheme)}}>
          <BackgroundCanvas theme={scene.bgTheme} />
          <WatermarkLayer glyph={scene.watermarkGlyph ?? 'NONE'} theme={scene.bgTheme} />
        </AbsoluteFill>

        <SubjectStage
          imageFile={scene.imageFile}
          motion={scene.imageMotion}
          inverted={tokens.inverted}
        />

        <KineticText
          setupText={scene.setupText}
          highlightWord={scene.highlightWord}
          trailingText={scene.trailingText}
          animation={scene.textAnimation}
          theme={scene.bgTheme}
          hasImage={Boolean(scene.imageFile)}
        />

        <EpisodeChrome
          index={index}
          total={total}
          theme={scene.bgTheme}
          seriesSlug={(seriesTitle ?? 'the invisible architects').toLowerCase()}
        />
      </AbsoluteFill>

      <TransitionOverlay scene={scene} />

      {scene.playSfx && scene.playSfx !== 'none' ? (
        <Audio src={staticFile(`sfx/${scene.playSfx}.mp3`)} volume={0.6} />
      ) : null}
    </AbsoluteFill>
  );
};

export const SceneSequence: React.FC<{
  scene: SceneItem;
  index: number;
  total: number;
  from: number;
  seriesTitle?: string;
}> = ({scene, index, total, from, seriesTitle}) => (
  <Sequence
    from={from}
    durationInFrames={scene.durationInFrames}
    name={`${String(index + 1).padStart(2, '0')} ${scene.highlightWord}`}
  >
    <SceneRenderer scene={scene} index={index} total={total} seriesTitle={seriesTitle} />
  </Sequence>
);

/* ────────────────────────────────────────────────────────────────────────────
 * EpisodeShort — the master template: any EpisodeData renders a complete Short
 * ──────────────────────────────────────────────────────────────────────────── */

export const EpisodeShort: React.FC<{episode: EpisodeData}> = ({episode}) => {
  const offsets = sceneOffsets(episode);
  const total = episode.scenes.length;
  const totalFrames = episode.scenes.reduce((sum, scene) => sum + scene.durationInFrames, 0);
  const outroFrom = Math.max(totalFrames - 78, 0);

  return (
    <AbsoluteFill style={{backgroundColor: palette.void}}>
      {episode.voiceoverFile ? (
        <Audio src={staticFile(episode.voiceoverFile)} volume={1} />
      ) : null}

      {episode.scenes.map((scene, index) => (
        <SceneSequence
          key={scene.id}
          scene={scene}
          index={index}
          total={total}
          from={offsets[scene.id]}
          seriesTitle={episode.seriesTitle}
        />
      ))}

      {/* Closing card overlays the tail of the last scene. */}
      <Sequence from={outroFrom} durationInFrames={78} name="outro">
        <EndCard episode={episode} />
      </Sequence>
    </AbsoluteFill>
  );
};
