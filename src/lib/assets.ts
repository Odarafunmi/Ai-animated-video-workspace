import manifest from '../data/assetManifest.json';
import type {EpisodeData} from '../types/schema';

/**
 * Placeholder registry
 * ────────────────────
 * `src/data/assetManifest.json` is written by `npm run assets` / `npm run audio`
 * and lists every file under /public that is still a generated placeholder
 * (keyed by path, valued by the placeholder's sha256).
 *
 * When you drop a real asset in the same path and re-run `npm run assets`, the
 * entry disappears from the manifest — nothing else needs editing.
 */
export const placeholderImages: string[] = Object.keys(manifest.images ?? {});

export const placeholderAudio: string[] = Object.keys(manifest.audio ?? {});

export const isPlaceholderImage = (file: string): boolean => placeholderImages.includes(file);

export const episodeMissingAssets = (episode: EpisodeData): string[] =>
  episode.scenes
    .map((scene) => scene.imageFile)
    .filter((file): file is string => Boolean(file))
    .filter(isPlaceholderImage);

export const assetReport = (): string => {
  const lines = [
    `placeholder images: ${placeholderImages.length}`,
    ...placeholderImages.map((p) => `  · ${p}`),
    `placeholder audio: ${placeholderAudio.length}`,
    ...placeholderAudio.map((p) => `  · ${p}`),
  ];
  return lines.join('\n');
};
