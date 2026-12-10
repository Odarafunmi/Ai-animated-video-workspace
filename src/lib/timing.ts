import type {BgTheme, EpisodeData, SceneItem} from '../types/schema';

/** Frame math shared by compositions, Studio metadata and the asset scripts. */

export const sumFrames = (scenes: SceneItem[]): number =>
  scenes.reduce((total, scene) => total + scene.durationInFrames, 0);

export const episodeDuration = (episode: EpisodeData): number => sumFrames(episode.scenes);

export const seriesDuration = (episodes: EpisodeData[]): number =>
  episodes.reduce((total, episode) => total + episodeDuration(episode), 0);

/** Absolute start frame of every scene in an episode, keyed by scene id. */
export const sceneOffsets = (episode: EpisodeData): Record<string, number> => {
  let cursor = 0;
  const offsets: Record<string, number> = {};
  for (const scene of episode.scenes) {
    offsets[scene.id] = cursor;
    cursor += scene.durationInFrames;
  }
  return offsets;
};

/** Seconds, for quick timing checks in the console / manifests. */
export const framesToSeconds = (frames: number, fps: number): number =>
  Math.round((frames / fps) * 100) / 100;

/** Human label used in the Studio timeline for each scene sequence. */
export const sceneLabel = (scene: SceneItem, index: number, fps: number): string =>
  `${String(index + 1).padStart(2, '0')} · ${scene.id} · ${scene.highlightWord} · ${framesToSeconds(
    scene.durationInFrames,
    fps,
  )}s`;

export const themeLabel = (theme: BgTheme): string =>
  theme === 'void_leather' ? 'void' : theme === 'slate_shift' ? 'slate' : 'ash';
