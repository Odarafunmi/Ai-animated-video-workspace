/**
 * asset-report.mjs
 * ────────────────
 * Prints which files under /public are still generated placeholders and which
 * scene each one belongs to, so you always know what is left to produce.
 * Exit code is 0 either way — this is an inspection tool, not a gate.
 */
import {readFile} from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();

const main = async () => {
  const manifest = JSON.parse(
    await readFile(path.join(ROOT, 'src', 'data', 'assetManifest.json'), 'utf8'),
  );
  const data = (
    await Promise.all(
      ['series1Data.ts', 'series2Data.ts'].map((f) =>
        readFile(path.join(ROOT, 'src', 'data', f), 'utf8'),
      ),
    )
  ).join('\n');

  const rows = [
    ...new Set(data.match(/imageFile: '([^']+)'/g)?.map((m) => m.replace(/imageFile: '|'/g, '')) ?? []),
  ];

  const images = Object.keys(manifest.images ?? {});
  const audio = Object.keys(manifest.audio ?? {});
  const textures = Object.keys(manifest.textures ?? {});

  console.log('ASSET STATUS');
  console.log('─'.repeat(58));

  console.log(`\nScene images (${images.length} placeholder / ${rows.length} referenced)`);
  for (const file of rows) {
    const sceneIdx = data.indexOf(`imageFile: '${file}'`);
    const id = data.lastIndexOf("id: '", sceneIdx);
    const scene = data.slice(id + 5, data.indexOf("'", id + 5));
    const state = images.includes(file) ? 'PLACEHOLDER' : 'real (or missing)';
    console.log(`  ${state.padEnd(17)} ${scene.padEnd(10)} ${file}`);
  }

  console.log(`\nAudio (${audio.length} placeholder)`);
  for (const file of audio) console.log(`  PLACEHOLDER      ${file}`);

  console.log(`\nTextures (${textures.length} placeholder)`);
  for (const file of textures) console.log(`  PLACEHOLDER      ${file}`);

  console.log('\nReplace any file above in /public, then run `npm run assets`');
  console.log('(and `npm run audio`) so the manifest reflects the real asset.');
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
