import React, {useState} from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type {ImageMotion} from '../types/schema';
import {layout, palette, springs} from '../styles/theme';
import {subjectTransform} from '../lib/motion';
import {isPlaceholderImage} from '../lib/assets';

interface Props {
  imageFile?: string;
  motion: ImageMotion;
  /** Dark scenes fade the AI cutout in with `lighten`; ash uses normal blend. */
  inverted?: boolean;
}

/**
 * SubjectStage
 * ────────────
 * Hosts the AI-generated central object. Three render paths:
 *   1. real asset present in /public      → Img with motion + lighten blend
 *   2. asset not generated yet            → built-in SVG placeholder (identifiable)
 *   3. no image requested for the scene   → renders nothing
 * The placeholder means the composition always compiles and previews.
 */
export const SubjectStage: React.FC<Props> = ({imageFile, motion, inverted = false}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const rise = spring({frame, fps, config: springs.rise});
  const transform = subjectTransform(motion, frame, durationInFrames, rise);

  // Fallback when the file is absent from /public at all. Generated placeholder
  // art (see `npm run assets`) is a real file, so it renders through <Img>.
  const [loadFailed, setLoadFailed] = useState(false);
  const isPlaceholder = Boolean(imageFile && isPlaceholderImage(imageFile));
  const useSvgFallback = loadFailed || !imageFile;

  const enter = interpolate(frame, [0, 9], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (!imageFile) {
    return null;
  }

  // Keep the spotlight pool under the subject, brightest at its base.
  const poolOpacity = interpolate(frame, [0, 16], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        // Seat the subject in the lower two-thirds, under the kinetic type band.
        paddingTop: 380,
        paddingBottom: 120,
        pointerEvents: 'none',
      }}
    >
      {/* Purple floor pool — anchors the floating object in the frame. */}
      {!inverted && (
        <div
          style={{
            position: 'absolute',
            bottom: 132,
            width: 780,
            height: 220,
            borderRadius: '50%',
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(147,51,234,0.35) 0%, rgba(147,51,234,0.10) 45%, rgba(9,9,11,0) 72%)',
            filter: 'blur(6px)',
            opacity: poolOpacity,
          }}
        />
      )}

      <div
        style={{
          width: layout.subjectSize,
          height: layout.subjectSize,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform,
          opacity: enter,
          filter: inverted
            ? 'drop-shadow(0 18px 40px rgba(9, 9, 11, 0.35))'
            : `drop-shadow(0 0 30px ${palette.purple}73)`,
        }}
      >
        {useSvgFallback ? (
          <PlaceholderSubject file={imageFile} inverted={inverted} placeholder={isPlaceholder} />
        ) : (
          <Img
            src={staticFile(imageFile)}
            onError={() => setLoadFailed(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              mixBlendMode: inverted ? 'normal' : 'lighten',
            }}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};

/**
 * PlaceholderSubject
 * ──────────────────
 * A deliberately "unfinished asset" look: dashed obsidian plate, purple
 * geometric stand-in, and the filename so you can see exactly which file to drop
 * into /public. It disappears the moment the real PNG exists.
 */
export const PlaceholderSubject: React.FC<{
  file: string;
  inverted?: boolean;
  /** True when the file is one of our generated stand-ins rather than missing. */
  placeholder?: boolean;
}> = ({file, inverted = false, placeholder = false}) => {
  const motif = file.split('/').pop() ?? file;
  const stroke = inverted ? 'rgba(9,9,11,0.55)' : 'rgba(168,85,247,0.85)';
  const faint = inverted ? 'rgba(9,9,11,0.28)' : 'rgba(168,85,247,0.45)';
  const label = inverted ? 'rgba(9,9,11,0.85)' : 'rgba(244,244,245,0.92)';

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 26,
      }}
    >
      <svg width={620} height={620} viewBox="0 0 620 620" fill="none">
        {/* Outer plate */}
        <rect
          x={16}
          y={16}
          width={588}
          height={588}
          rx={28}
          stroke={stroke}
          strokeWidth={2}
          strokeDasharray="10 14"
          opacity={0.55}
        />
        {/* Corner ticks */}
        {[
          [16, 16, 1, 1],
          [604, 16, -1, 1],
          [16, 604, 1, -1],
          [604, 604, -1, -1],
        ].map(([x, y, dx, dy], i) => (
          <g key={i} stroke={stroke} strokeWidth={4} opacity={0.9}>
            <line x1={x} y1={y} x2={x + dx * 54} y2={y} />
            <line x1={x} y1={y} x2={x} y2={y + dy * 54} />
          </g>
        ))}

        {/* Purple spotlight cone */}
        <path
          d="M310 150 L214 470 L406 470 Z"
          fill={faint}
          opacity={inverted ? 0.14 : 0.08}
        />

        {/* Stand-in motif: hexagon + orbit + axis */}
        <polygon
          points="310,196 410,254 410,370 310,428 210,370 210,254"
          stroke={stroke}
          strokeWidth={3}
          fill={inverted ? 'rgba(9,9,11,0.06)' : 'rgba(147,51,234,0.10)'}
        />
        <polygon
          points="310,240 374,278 374,346 310,384 246,346 246,278"
          stroke={faint}
          strokeWidth={2}
        />
        <circle cx={310} cy={312} r={96} stroke={faint} strokeWidth={2} strokeDasharray="6 12" />
        <line x1={310} y1={196} x2={310} y2={470} stroke={faint} strokeWidth={2} />
        <circle cx={310} cy={312} r={12} fill={stroke} />

        {/* Watermark label */}
        <text
          x={310}
          y={540}
          textAnchor="middle"
          fill={label}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 700,
            fontSize: 25,
            letterSpacing: '0.06em',
          }}
        >
          {placeholder ? 'PLACEHOLDER' : 'MISSING FILE'}
        </text>
        <text
          x={310}
          y={572}
          textAnchor="middle"
          fill={inverted ? 'rgba(9,9,11,0.55)' : 'rgba(161,161,170,0.9)'}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 500,
            fontSize: 19,
            letterSpacing: '0.02em',
          }}
        >
          {motif}
        </text>
      </svg>
    </div>
  );
};
