/**
 * match-voiceover-timing.mjs
 * ──────────────────────────
 * Workflow step 5 of Worksheet 1: "Adjust `durationInFrames` on each scene so
 * the kinetic text cuts land cleanly on your ElevenLabs voiceover beats."
 *
 * Once the real `s1_ep1_vo.mp3` is in /public, run:
 *
 *   node scripts/match-voiceover-timing.mjs
 *
 * It reads the mp3 duration, distributes it across the scenes using each
 * scene's `voWeight` (1–5, "how much of the script this beat covers"), and
 * prints a proposed durationInFrames per scene next to the current value.
 *
 * Pass --out=path/to/file.json to also write the proposal for review. Nothing
 * is rewritten automatically — timing is a creative decision, so apply the
 * numbers you like to `src/data/series1Data.ts` by hand (or wire this script to
 * your own generator once the script text is final).
 */
import {existsSync} from 'node:fs';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const FPS = 30;
const ROOT = process.cwd();


const probeCandidates = [
  path.join(ROOT, 'node_modules', '@remotion', 'compositor-linux-x64-gnu', 'ffprobe'),
  path.join(ROOT, 'node_modules', '@remotion', 'compositor-darwin-arm64', 'ffprobe'),
  'ffprobe',
];

const probeDuration = (file) => {
  for (const bin of probeCandidates) {
    if (bin.includes('/') && !existsSync(bin)) continue;
    try {
      const out = execFileSync(bin, [
        '-v',
        'error',
        '-show_entries',
        'format=duration',
        '-of',
        'csv=p=0',
        file,
      ]);
      const value = Number.parseFloat(out.toString().trim());
      if (Number.isFinite(value)) return value;
    } catch {
      /* try the next binary */
    }
  }
  return null;
};

/**
 * Minimal reader for the scene table — keeps this script dependency-free by
 * parsing the `id: '...'` blocks out of series1Data.ts.
 */
const readScenes = async () => {
  const source = await readFile(path.join(ROOT, 'src', 'data', 'series1Data.ts'), 'utf8');
  const episode = source.slice(source.indexOf("episodeId: 'S1_EP1'"));
  const bodies = episode.split(/\{\s*\n\s*id: '/).slice(1).map((b) => `id: '${b}`);

  return bodies.map((block) => {
    const pick = (key) => {
      const match = block.match(new RegExp(`${key}:\\s*'([^']*)'`));
      return match ? match[1] : '';
    };
    const num = (key, fallback) => {
      const match = block.match(new RegExp(`${key}:\\s*(\\d+)`));
      return match ? Number(match[1]) : fallback;
    };
    return {
      id: pick('id'),
      durationInFrames: num('durationInFrames', 0),
      voWeight: num('voWeight', 1),
      highlightWord: pick('highlightWord'),
    };
  });
};

const main = async () => {
  const scenes = await readScenes();
  const vo = 'public/audio/series1/s1_ep1_vo.mp3';

  if (!existsSync(path.join(ROOT, vo))) {
    console.error(`missing ${vo} — generate/drop the voiceover first`);
    process.exit(1);
  }

  const seconds = probeDuration(path.join(ROOT, vo));
  if (!seconds) {
    console.error('could not read the mp3 duration (is ffprobe available?)');
    process.exit(1);
  }

  const totalFrames = Math.round(seconds * FPS);
  const weight = scenes.reduce((sum, scene) => sum + scene.voWeight, 0);
  const current = scenes.reduce((sum, scene) => sum + scene.durationInFrames, 0);

  const proposal = scenes.map((scene) => {
    const frames = Math.max(15, Math.round((scene.voWeight / weight) * totalFrames));
    return {
      id: scene.id,
      highlightWord: scene.highlightWord,
      voWeight: scene.voWeight,
      currentDurationInFrames: scene.durationInFrames,
      proposedDurationInFrames: frames,
      proposedSeconds: Math.round((frames / FPS) * 100) / 100,
    };
  });

  // Absorb rounding drift into the longest scene so the episode lands exactly.
  const drift = totalFrames - proposal.reduce((sum, s) => sum + s.proposedDurationInFrames, 0);
  if (drift !== 0) {
    const longest = proposal.reduce((a, b) =>
      b.proposedDurationInFrames > a.proposedDurationInFrames ? b : a,
    );
    longest.proposedDurationInFrames += drift;
    longest.proposedSeconds = Math.round((longest.proposedDurationInFrames / FPS) * 100) / 100;
  }

  console.log(`voiceover      ${seconds.toFixed(3)}s → ${totalFrames} frames @ ${FPS}fps`);
  console.log(`current total  ${current} frames (${(current / FPS).toFixed(2)}s)`);
  console.log('');
  console.log('scene        word           weight   current   proposed');
  for (const row of proposal) {
    const delta = row.proposedDurationInFrames - row.currentDurationInFrames;
    const flag = Math.abs(delta) > 6 ? `  (${delta > 0 ? '+' : ''}${delta})` : '';
    console.log(
      `${row.id.padEnd(12)} ${String(row.highlightWord).padEnd(14)} ${String(row.voWeight).padEnd(
        8,
      )} ${String(row.currentDurationInFrames).padEnd(9)} ${String(
        row.proposedDurationInFrames,
      ).padEnd(9)}${flag}`,
    );
  }

  const outArg = process.argv.find((a) => a.startsWith('--out='));
  if (outArg) {
    const target = path.join(ROOT, outArg.slice('--out='.length));
    await mkdir(path.dirname(target), {recursive: true});
    await writeFile(
      target,
      JSON.stringify({voiceoverSeconds: seconds, fps: FPS, totalFrames, scenes: proposal}, null, 2) +
        '\n',
    );
    console.log(`\nwrote ${path.relative(ROOT, target)}`);
  }
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
