/**
 * generate-placeholder-audio.mjs
 * ──────────────────────────────
 * Synthesises valid .mp3 files for every audio asset the engine references, so
 * the composition renders (and sounds intentional) before ElevenLabs + the SFX
 * pack are dropped in.
 *
 *  · s1_ep1_vo.mp3 — a 32s "silent room tone" bed: extremely low, filtered
 *    noise with a faint 55Hz drone. It exists so <Audio> has real duration and
 *    the timeline feels like a broadcast master.
 *  · sub_hit.mp3   — 0.7s sub-bass impact with a pitched-down tail.
 *  · whoosh.mp3    — 0.9s noise sweep with a rising/falling bandpass.
 *  · tick.mp3      — 60ms high-passed click.
 *
 * Files are only written when missing or still equal to the placeholder we
 * generated before (manifest-driven), so real drops are never overwritten.
 */
import {createHash} from 'node:crypto';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import path from 'node:path';
import {Mp3Encoder} from '@breezystack/lamejs';
import lamejs from '@breezystack/lamejs';

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, 'public');
const MANIFEST = path.join(ROOT, 'src', 'data', 'assetManifest.json');
const SR = 44100;

const sha = (buf) => createHash('sha256').update(buf).digest('hex');

/** Deterministic white noise (no Math.random: re-runs produce identical files). */
const makeNoise = (seed = 1) => {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296 - 0.5;
  };
};

/** One-pole low-pass. */
const lowpass = (cutoff) => {
  const a = Math.exp((-2 * Math.PI * cutoff) / SR);
  let y = 0;
  return (x) => {
    y = (1 - a) * x + a * y;
    return y;
  };
};

/** One-pole high-pass, built from the low-pass. */
const highpass = (cutoff) => {
  const lp = lowpass(cutoff);
  return (x) => x - lp(x);
};

const toInt16 = (float, offset, stride) => {
  const out = new Int16Array(Math.floor(float.length / stride));
  for (let i = 0; i < out.length; i += 1) {
    const s = Math.max(-1, Math.min(1, float[i * stride + offset]));
    out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  return out;
};

/** Encodes an interleaved stereo Float32Array to MP3. */
const toMp3 = (interleaved, channels = 2, kbps = 128) => {
  const encoder = new (Mp3Encoder ?? lamejs.Mp3Encoder)(channels, SR, kbps);
  const left = toInt16(interleaved, 0, channels);
  const right = channels === 2 ? toInt16(interleaved, 1, channels) : left;

  const chunks = [];
  const block = 1152;
  for (let i = 0; i < left.length; i += block) {
    const l = left.subarray(i, i + block);
    const r = right.subarray(i, i + block);
    const buf = encoder.encodeBuffer(l, r);
    if (buf.length > 0) chunks.push(Buffer.from(buf));
  }
  const end = encoder.flush();
  if (end.length > 0) chunks.push(Buffer.from(end));
  return Buffer.concat(chunks);
};

/** Stereo-ise a mono signal with a tiny width offset. */
const stereo = (mono) => {
  const out = new Float32Array(mono.length * 2);
  for (let i = 0; i < mono.length; i += 1) {
    const t = i / SR;
    const width = Math.sin(t * 0.7) * 0.0015;
    out[i * 2] = mono[i];
    out[i * 2 + 1] = mono[Math.min(mono.length - 1, i + Math.round(width * SR))];
  }
  return out;
};

/* ── Beds & SFX ───────────────────────────────────────────────────────────── */

const voBed = (seconds = 32, seed = 20240) => {
  const n = Math.floor(seconds * SR);
  const mono = new Float32Array(n);
  const noise = makeNoise(seed);
  const lp = lowpass(180);
  const lp2 = lowpass(900);
  for (let i = 0; i < n; i += 1) {
    const t = i / SR;
    const bed = lp(noise()) * 2.4 + lp2(noise()) * 0.35;
    const drone = Math.sin(2 * Math.PI * 55 * t) * 0.035 + Math.sin(2 * Math.PI * 82.5 * t) * 0.018;
    // Fade in/out to avoid clicks; gentle 0.06Hz swell so it breathes.
    const swell = 0.85 + Math.sin(2 * Math.PI * 0.06 * t) * 0.15;
    mono[i] = (bed + drone) * swell * 0.22;
  }
  return stereo(mono);
};

const subHit = () => {
  const seconds = 0.9;
  const n = Math.floor(seconds * SR);
  const mono = new Float32Array(n);
  const noise = makeNoise(77);
  const lp = lowpass(120);
  for (let i = 0; i < n; i += 1) {
    const t = i / SR;
    const env = Math.exp(-t * 6.2);
    const sweep = 118 - Math.min(t / 0.9, 1) * 70; // 118Hz → 48Hz drop
    const body = Math.sin(2 * Math.PI * sweep * t) * env;
    const click = lp(noise()) * Math.exp(-t * 55) * 1.8;
    mono[i] = Math.tanh((body * 0.9 + click) * 1.7) * 0.72;
  }
  return stereo(mono);
};

const whoosh = () => {
  const seconds = 0.95;
  const n = Math.floor(seconds * SR);
  const mono = new Float32Array(n);
  const noise = makeNoise(3111);
  let hp = highpass(300);
  let lp = lowpass(1800);
  for (let i = 0; i < n; i += 1) {
    const t = i / SR;
    const p = t / seconds;
    // Re-centre the filters mid-sweep for a band that travels upward then out.
    if (i % 512 === 0) {
      const f = 260 + Math.sin(p * Math.PI) * 5200;
      hp = highpass(f * 0.45);
      lp = lowpass(f);
    }
    const env = Math.sin(Math.min(p, 1) * Math.PI) ** 1.6;
    mono[i] = lp(hp(noise())) * env * 0.55;
  }
  return stereo(mono);
};

const tick = () => {
  const seconds = 0.09;
  const n = Math.floor(seconds * SR);
  const mono = new Float32Array(n);
  const noise = makeNoise(991);
  const hp = highpass(2600);
  for (let i = 0; i < n; i += 1) {
    const t = i / SR;
    const env = Math.exp(-t * 180);
    const ping = Math.sin(2 * Math.PI * 1860 * t) * 0.4;
    mono[i] = (hp(noise()) * 2.1 + ping) * env * 0.6;
  }
  return stereo(mono);
};

/* ── Manifest-aware writing ───────────────────────────────────────────────── */

const loadManifest = async () => {
  if (!existsSync(MANIFEST)) return {images: {}, audio: {}, textures: {}};
  try {
    return JSON.parse(await readFile(MANIFEST, 'utf8'));
  } catch {
    return {images: {}, audio: {}, textures: {}};
  }
};

const writeSmart = async (relPath, buffer, manifest) => {
  const abs = path.join(PUBLIC, relPath);
  const digest = sha(buffer);
  if (existsSync(abs)) {
    const current = sha(await readFile(abs));
    if (current !== manifest.audio?.[relPath]) {
      delete manifest.audio[relPath];
      return 'kept';
    }
  }
  await mkdir(path.dirname(abs), {recursive: true});
  await writeFile(abs, buffer);
  manifest.audio[relPath] = digest;
  return 'written';
};

const main = async () => {
  const manifest = await loadManifest();
  manifest.images ??= {};
  manifest.audio ??= {};
  manifest.textures ??= {};

  const jobs = [
    ['audio/series1/s1_ep1_vo.mp3', toMp3(voBed(27, 20240), 2, 96)],
    ['audio/series2/s2_ep1_vo.mp3', toMp3(voBed(23, 5150), 2, 96)],
    ['sfx/sub_hit.mp3', toMp3(subHit(), 2, 128)],
    ['sfx/whoosh.mp3', toMp3(whoosh(), 2, 128)],
    ['sfx/tick.mp3', toMp3(tick(), 2, 128)],
  ];

  const results = [];
  for (const [rel, buffer] of jobs) {
    results.push([rel, await writeSmart(rel, buffer, manifest)]);
  }

  await writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
  for (const [rel, status] of results) {
    console.log(`${status === 'written' ? '  ✓' : '  ·'} ${rel} (${status})`);
  }
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
