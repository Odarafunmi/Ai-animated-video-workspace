/**
 * generate-placeholders.mjs
 * ─────────────────────────
 * Creates every asset the engine references but that has not been produced yet,
 * so `npm start` previews a complete composition on a clean checkout.
 *
 * Placeholders are deliberately obvious: matte-dark plates with a dashed frame,
 * the visual metaphor silhouette, a PLACEHOLDER banner and the exact filename.
 *
 * Re-running is safe and non-destructive: a file is only (re)written when it is
 * missing or still byte-identical to the placeholder we generated. Drop your
 * real Midjourney/Flux PNG in the same path and this script leaves it alone,
 * removing it from the placeholder manifest.
 */
import {createHash} from 'node:crypto';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, 'public');
const MANIFEST = path.join(ROOT, 'src', 'data', 'assetManifest.json');

const sha = (buf) => createHash('sha256').update(buf).digest('hex');

const ensureDir = async (file) => {
  await mkdir(path.dirname(file), {recursive: true});
};

/* ── Textures ─────────────────────────────────────────────────────────────── */

const leatherSvg = (size) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" seed="7" result="noise"/>
      <feColorMatrix in="noise" type="saturate" values="0"/>
    </filter>
    <filter id="pebble" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.014 0.02" numOctaves="5" seed="19" result="n"/>
      <feDiffuseLighting in="n" lighting-color="#3a3a40" surfaceScale="3.4" diffuseConstant="0.9">
        <feDistantLight azimuth="235" elevation="52"/>
      </feDiffuseLighting>
    </filter>
    <radialGradient id="vig" cx="50%" cy="46%" r="72%">
      <stop offset="0%" stop-color="#34343a"/>
      <stop offset="58%" stop-color="#1b1b1f"/>
      <stop offset="100%" stop-color="#0b0b0e"/>
    </radialGradient>
  </defs>
  <rect width="${size}" height="${size}" fill="url(#vig)"/>
  <rect width="${size}" height="${size}" filter="url(#pebble)" opacity="0.55"/>
  <rect width="${size}" height="${size}" filter="url(#grain)" opacity="0.30"/>
  <rect width="${size}" height="${size}" fill="#7c6a4a" opacity="0.05"/>
</svg>`;

const grainSvg = (size) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <filter id="g" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="3" seed="3"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.55" intercept="0"/></feComponentTransfer>
    </filter>
  </defs>
  <rect width="${size}" height="${size}" fill="#111114"/>
  <rect width="${size}" height="${size}" filter="url(#g)" opacity="0.85"/>
</svg>`;

/* ── Per-scene placeholder art ────────────────────────────────────────────── */

/**
 * Silhouette geometry for each worksheet-2 visual metaphor. Drawn as matte
 * charcoal shapes lit by a purple rim — the placeholder should already hint at
 * the final composition so text layout can be judged against it.
 */
const motifs = {
  'ep1_s2.png': {
    caption: 'cracked hourglass · glowing sand',
    svg: (c) => `
      <g stroke="${c.rim}" stroke-width="6" fill="none" stroke-linejoin="round">
        <path d="M300 190 H700 M300 810 H700" stroke-width="14" stroke-linecap="round"/>
        <path d="M340 200 C340 380 490 440 490 500 C490 560 340 620 340 800 H680 C680 620 530 560 530 500 C530 440 680 380 680 200 Z" fill="${c.glass}" fill-opacity="0.35"/>
      </g>
      <path d="M360 760 C360 700 470 600 510 530 C550 600 660 700 660 760 Z" fill="${c.sand}" fill-opacity="0.75"/>
      <circle cx="510" cy="330" r="7" fill="${c.sand}"/>
      <circle cx="510" cy="380" r="5" fill="${c.sand}" opacity="0.8"/>
      <path d="M470 470 l30 40 l-18 26 l36 -18" stroke="${c.rim}" stroke-width="5" fill="none" opacity="0.9"/>
      <path d="M300 620 l40 -30 l-22 -26 l44 -18" stroke="${c.rim}" stroke-width="4" fill="none" opacity="0.55"/>`,
  },
  'ep1_s3.png': {
    caption: 'chain link · violet core',
    svg: (c) => `
      <g fill="none" stroke="${c.rim}" stroke-linecap="round">
        <ellipse cx="510" cy="500" rx="150" ry="215" stroke-width="34" stroke="${c.metal}"/>
        <ellipse cx="510" cy="500" rx="150" ry="215" stroke-width="10" stroke="${c.rim}" opacity="0.85"/>
        <ellipse cx="510" cy="500" rx="96" ry="150" stroke-width="6" stroke="${c.rim}" opacity="0.35"/>
        <path d="M330 300 L250 250 M690 700 L770 750" stroke-width="22" stroke="${c.metal}"/>
      </g>
      <circle cx="510" cy="500" r="46" fill="${c.core}" opacity="0.85"/>
      <circle cx="510" cy="500" r="90" fill="${c.core}" opacity="0.16"/>`,
  },
  'ep1_s4.png': {
    caption: 'stopwatch · purple hand',
    svg: (c) => `
      <circle cx="510" cy="530" r="270" fill="${c.metal}" fill-opacity="0.55" stroke="${c.rim}" stroke-width="8"/>
      <circle cx="510" cy="530" r="228" fill="none" stroke="${c.rim}" stroke-width="3" opacity="0.55"/>
      <g stroke="${c.rim}" stroke-width="4" opacity="0.6">
        ${Array.from({length: 12}, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          const x1 = 510 + Math.cos(a) * 200;
          const y1 = 530 + Math.sin(a) * 200;
          const x2 = 510 + Math.cos(a) * 222;
          const y2 = 530 + Math.sin(a) * 222;
          return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
        }).join('')}
      </g>
      <rect x="478" y="196" width="64" height="58" rx="14" fill="${c.metal}" stroke="${c.rim}" stroke-width="6"/>
      <line x1="510" y1="530" x2="510" y2="340" stroke="${c.core}" stroke-width="14" stroke-linecap="round"/>
      <line x1="510" y1="530" x2="620" y2="600" stroke="${c.rim}" stroke-width="7" stroke-linecap="round" opacity="0.7"/>
      <circle cx="510" cy="530" r="17" fill="${c.core}"/>`,
  },
  'ep1_s5.png': {
    caption: 'split mask · light inside',
    svg: (c) => `
      <g stroke="${c.rim}" stroke-width="7" fill="${c.metal}" fill-opacity="0.75" stroke-linejoin="round">
        <path d="M510 170 C650 170 740 250 740 420 C740 610 640 800 510 830 C380 800 280 610 280 420 C280 250 370 170 510 170 Z"/>
      </g>
      <path d="M512 210 C570 330 480 520 560 790 L512 830 L512 210 Z" fill="${c.void}"/>
      <path d="M520 230 C556 350 480 520 548 780" stroke="${c.core}" stroke-width="12" fill="none" opacity="0.9"/>
      <ellipse cx="410" cy="420" rx="52" ry="26" fill="${c.void}" opacity="0.85"/>
      <ellipse cx="612" cy="424" rx="30" ry="22" fill="${c.core}" opacity="0.75"/>
      <path d="M420 640 C470 600 560 600 610 645" stroke="${c.void}" stroke-width="9" fill="none" opacity="0.6"/>`,
  },
  'ep1_s7.png': {
    caption: 'keyhole · purple beam',
    svg: (c) => `
      <path d="M510 260 L760 900 L260 900 Z" fill="${c.core}" opacity="0.22"/>
      <rect x="330" y="150" width="360" height="720" rx="42" fill="${c.metal}" fill-opacity="0.8" stroke="${c.rim}" stroke-width="7"/>
      <circle cx="510" cy="420" r="86" fill="${c.void}" stroke="${c.core}" stroke-width="9"/>
      <path d="M470 490 L440 700 H580 L550 490 Z" fill="${c.void}" stroke="${c.core}" stroke-width="9" stroke-linejoin="round"/>
      <circle cx="510" cy="420" r="24" fill="${c.core}" opacity="0.9"/>`,
  },

  /* ── Series 2: Glitches in the Mind ─────────────────────────────────────── */

  's2_ep1_s2.png': {
    caption: 'obsidian anchor · violet veins',
    svg: (c) => `
      <g stroke="${c.rim}" stroke-width="8" fill="${c.metal}" fill-opacity="0.75" stroke-linejoin="round">
        <path d="M510 210 L510 740"/>
        <ellipse cx="510" cy="250" rx="70" ry="34" fill="none"/>
        <path d="M510 300 L510 720"/>
        <path d="M300 640 C300 820 700 820 700 640" fill="none" stroke-width="16"/>
        <path d="M262 620 L320 700 M758 620 L700 700" stroke-width="12"/>
        <path d="M370 330 H650" stroke-width="14"/>
      </g>
      <g stroke="${c.core}" stroke-width="4" fill="none" opacity="0.9">
        <path d="M470 360 L500 430 L470 500 L520 570"/>
        <path d="M560 380 L545 460 L590 520"/>
        <path d="M400 700 L470 760"/>
      </g>`,
  },
  's2_ep1_s3.png': {
    caption: 'tilted scale · purple cube',
    svg: (c) => `
      <g stroke="${c.metal}" stroke-width="14" fill="none" stroke-linecap="round">
        <path d="M510 300 L510 760"/>
        <path d="M330 800 L690 800" stroke-width="18"/>
        <path d="M250 420 L770 340" stroke-width="12"/>
        <path d="M250 420 L250 540 M770 340 L770 460" stroke-width="6" opacity="0.6"/>
      </g>
      <path d="M250 420 L250 560 A110 60 0 0 0 470 560 L470 420 Z" fill="${c.metal}" fill-opacity="0.5"/>
      <path d="M770 340 L770 480 A110 60 0 0 0 990 480 L990 340 Z" fill="${c.metal}" fill-opacity="0.22"/>
      <g stroke="${c.rim}" stroke-width="8" fill="${c.core}" fill-opacity="0.75" stroke-linejoin="round">
        <path d="M700 250 L780 230 L830 290 L750 310 Z"/>
      </g>
      <g stroke="${c.rim}" stroke-width="6" fill="none" opacity="0.8">
        <path d="M190 650 L250 600 M190 700 L250 650"/>
      </g>`,
  },
  's2_ep1_s4.png': {
    caption: 'glass prism · crooked rays',
    svg: (c) => `
      <path d="M510 250 L800 760 L220 760 Z" fill="${c.metal}" fill-opacity="0.4" stroke="${c.rim}" stroke-width="8" stroke-linejoin="round"/>
      <path d="M120 420 L430 520" stroke="#F4F4F5" stroke-width="9" opacity="0.8"/>
      <g stroke="${c.core}" stroke-width="9" stroke-linecap="round" opacity="0.95">
        <path d="M600 700 L960 640"/>
        <path d="M600 700 L940 760"/>
        <path d="M600 700 L900 860"/>
      </g>
      <circle cx="560" cy="640" r="26" fill="${c.rim}" opacity="0.55"/>`,
  },
  's2_ep1_s6.png': {
    caption: 'labyrinth cube · dissolving wall',
    svg: (c) => `
      <g stroke="${c.rim}" stroke-width="7" fill="none" stroke-linejoin="round">
        <path d="M510 200 L790 360 L790 700 L510 860 L230 700 L230 360 Z" fill="${c.metal}" fill-opacity="0.35"/>
        <path d="M510 200 L510 530 L230 360 M510 530 L790 360"/>
        <path d="M510 530 L510 860"/>
        <path d="M320 430 L320 640 M320 640 L430 700"/>
        <path d="M700 430 L700 560 L600 610"/>
      </g>
      <g fill="${c.core}" opacity="0.75">
        <circle cx="782" cy="560" r="9"/>
        <circle cx="860" cy="600" r="7"/>
        <circle cx="822" cy="660" r="5"/>
        <circle cx="900" cy="530" r="4"/>
      </g>`,
  },
};

const placeholderSvg = (size, title, caption, body) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 1020 1020">
  <defs>
    <radialGradient id="spot" cx="50%" cy="44%" r="58%">
      <stop offset="0%" stop-color="#2a1338"/>
      <stop offset="55%" stop-color="#120f18"/>
      <stop offset="100%" stop-color="#000000"/>
    </radialGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="26"/></filter>
    <filter id="n">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="11"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.22"/></feComponentTransfer>
    </filter>
  </defs>
  <rect width="1020" height="1020" fill="url(#spot)"/>
  <ellipse cx="510" cy="860" rx="330" ry="72" fill="#9333EA" opacity="0.18" filter="url(#soft)"/>
  <g>${body}</g>
  <rect width="1020" height="1020" filter="url(#n)" opacity="0.5"/>

  <!-- asset status plate -->
  <g>
    <rect x="54" y="54" width="340" height="58" rx="29" fill="#09090B" fill-opacity="0.72" stroke="#A855F7" stroke-width="2" stroke-dasharray="7 7"/>
    <text x="224" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-size="24" font-weight="700" letter-spacing="4" fill="#A855F7">PLACEHOLDER</text>
    <text x="510" y="958" text-anchor="middle" font-family="Inter, sans-serif" font-size="27" font-weight="600" letter-spacing="1" fill="#D4D4D8" opacity="0.9">${title}</text>
    <text x="510" y="992" text-anchor="middle" font-family="Inter, sans-serif" font-size="21" font-weight="500" fill="#A1A1AA" opacity="0.72">${caption}</text>
  </g>
</svg>`;

const colors = {
  rim: '#A855F7',
  core: '#9333EA',
  metal: '#3F3F46',
  glass: '#52525B',
  sand: '#C084FC',
  void: '#09090B',
};

/* ── Manifest helpers ─────────────────────────────────────────────────────── */

const loadManifest = async () => {
  if (!existsSync(MANIFEST)) {
    return {images: {}, audio: {}};
  }
  try {
    return JSON.parse(await readFile(MANIFEST, 'utf8'));
  } catch {
    return {images: {}, audio: {}};
  }
};

/** Write only if missing or still our own placeholder. Returns 'written' | 'kept'. */
const writeSmart = async (relPath, buffer, manifest, bucket) => {
  const abs = path.join(PUBLIC, relPath);
  const digest = sha(buffer);
  if (existsSync(abs)) {
    const current = sha(await readFile(abs));
    if (current !== manifest[bucket]?.[relPath]) {
      // A real asset lives here (or an unknown file) — never clobber it.
      delete manifest[bucket][relPath];
      return {status: 'kept'};
    }
  }
  await ensureDir(abs);
  await writeFile(abs, buffer);
  manifest[bucket][relPath] = digest;
  return {status: 'written'};
};

const main = async () => {
  const manifest = await loadManifest();
  manifest.images ??= {};
  manifest.audio ??= {};
  manifest.textures ??= {};

  const log = [];

  /* textures */
  const leather = await sharp(Buffer.from(leatherSvg(1600))).jpeg({quality: 82}).toBuffer();
  log.push(await writeSmart('textures/dark_leather.jpg', leather, manifest, 'textures'));

  const grain = await sharp(Buffer.from(grainSvg(1200))).png().toBuffer();
  log.push(await writeSmart('textures/film_grain.png', grain, manifest, 'textures'));

  /* scene images */
  for (const [key, motif] of Object.entries(motifs)) {
    // Series 2 keys are prefixed (`s2_ep1_s2.png` → images/series2/ep1_s2.png).
    const isSeries2 = key.startsWith('s2_');
    const file = isSeries2 ? key.slice(3) : key;
    const rel = `images/${isSeries2 ? 'series2' : 'series1'}/${file}`;
    const svg = placeholderSvg(1020, file, motif.caption, motif.svg(colors));
    const png = await sharp(Buffer.from(svg))
      .png({compressionLevel: 9, palette: true, quality: 92, colours: 128})
      .toBuffer();
    log.push(await writeSmart(rel, png, manifest, 'images'));
  }

  /* keep the manifest tidy: drop entries whose file vanished */
  for (const bucket of ['images', 'audio', 'textures']) {
    manifest[bucket] ??= {};
    for (const rel of Object.keys(manifest[bucket])) {
      if (!existsSync(path.join(PUBLIC, rel))) delete manifest[bucket][rel];
    }
  }

  await mkdir(path.dirname(MANIFEST), {recursive: true});
  await writeFile(
    MANIFEST,
    `${JSON.stringify(
      {
        note: 'Auto-generated by scripts/generate-placeholders.mjs. Paths listed under images/audio are still placeholders.',
        images: manifest.images,
        audio: manifest.audio,
        textures: manifest.textures,
      },
      null,
      2,
    )}\n`,
  );

  const written = log.filter((l) => l.status === 'written').length;
  console.log(`placeholders: ${written} written, ${log.length - written} real assets kept`);
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
