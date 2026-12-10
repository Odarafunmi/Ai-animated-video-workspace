import type {ImageMotion} from '../types/schema';

/** Motion helpers. All functions are pure frame math so renders are deterministic. */

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

/** Smooth pseudo-random in [0,1) — stable per integer seed, no Math.random in render. */
export const hashNoise = (seed: number): number => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

/** Frame rate independent sine wave. */
export const wave = (frame: number, periodInFrames: number, phase = 0): number =>
  Math.sin((frame / periodInFrames) * Math.PI * 2 + phase);

/**
 * Returns the CSS transform for a subject image motion, given the local frame.
 * Kept in one place so SubjectStage stays declarative.
 */
export const subjectTransform = (
  motion: ImageMotion,
  frame: number,
  sceneFrames: number,
  rise: number,
): string => {
  const progress = clamp(frame / Math.max(sceneFrames - 1, 1), 0, 1);

  switch (motion) {
    case 'slow_push_in': {
      const scale = 1 + progress * 0.14;
      return `scale(${scale.toFixed(4)})`;
    }
    case 'float_hover': {
      const y = wave(frame, 120) * 14;
      const scale = 1 + wave(frame, 240, 1.1) * 0.008;
      return `translateY(${y.toFixed(2)}px) scale(${scale.toFixed(4)})`;
    }
    case 'reveal_from_bottom': {
      const y = 320 - rise * 280; // 320px below → 40px above the floor
      const scale = 0.94 + rise * 0.06;
      return `translateY(${y.toFixed(2)}px) scale(${scale.toFixed(4)})`;
    }
    case 'pulse_beat': {
      // Three slow heartbeats per scene, decaying in strength.
      const beatPhase = (frame % 34) / 34;
      const thump = Math.exp(-beatPhase * 9) * 0.1;
      const accent = frame < 8 ? (1 - frame / 8) * 0.04 : 0;
      return `scale(${(1 + thump + accent).toFixed(4)})`;
    }
    case 'shake_tension': {
      const x = wave(frame, 3.1) * 4 + (hashNoise(frame) - 0.5) * 2.2;
      const y = wave(frame, 4.7, 1.3) * 2.4;
      return `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
    }
    case 'none':
    default:
      return 'none';
  }
};

/** Slow cinematic breathing applied to the whole scene frame (very subtle). */
export const cameraDrift = (frame: number, theme: 'void_leather' | 'slate_shift' | 'ash_invert') => {
  if (theme === 'ash_invert') {
    return 'scale(1.005)';
  }
  const scale = 1.012 + wave(frame, 420) * 0.006;
  const x = wave(frame, 560, 2.1) * 3;
  return `scale(${scale.toFixed(4)}) translateX(${x.toFixed(2)}px)`;
};
