import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { useMemo } from 'react';
import type { FC } from 'react';
import { FORMATS, MOOD, PALETTE, SKY, formatForSize } from '../config';
import { createSeededRandom } from '../random';

type Star = {
  xPercent: number;
  yPercent: number;
  radiusPx: number;
  phase: number;
};

type WindowSpec = { x: number; y: number; w: number; h: number };

const ROOFTOPS_PATH = [
  'M0,924 L0,858 H98 L124,822 H198 L224,858',
  'H380 L402,832 H488 L512,858',
  'H664 L714,798 L766,858',
  'H920 L942,834 H1022 L1046,858',
  'H1218 L1218,792 H1234 L1234,706 L1250,664 L1266,706 L1266,792 H1282 L1282,858',
  'H1440 L1462,830 H1548 L1572,858',
  'H1706 L1732,826 H1790 L1816,858 H1920 V924 Z',
].join(' ');

const WINDOWS: ReadonlyArray<WindowSpec> = [
  { x: 168, y: 880, w: 18, h: 26 },
  { x: 226, y: 880, w: 18, h: 26 },
  { x: 800, y: 880, w: 16, h: 24 },
  { x: 856, y: 880, w: 16, h: 24 },
  { x: 1242, y: 816, w: 14, h: 40 },
  { x: 1478, y: 882, w: 18, h: 26 },
  { x: 1744, y: 882, w: 18, h: 26 },
];

export const NightSkyline: FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const format = FORMATS[formatForSize(width, height)];

  const stars = useMemo<Star[]>(() => {
    const random = createSeededRandom(SKY.seed);
    return Array.from({ length: SKY.starCount }, () => ({
      xPercent: random() * 100,
      yPercent: random() * SKY.maxStarHeightPercent,
      radiusPx: 0.8 + random() * 1.6,
      phase: random() * Math.PI * 2,
    }));
  }, []);

  const starScale = width / FORMATS.landscape.width;

  const windowOpacities = WINDOWS.map((_, index) => {
    const fadeableCount = WINDOWS.length - MOOD.keepLitWindowCount;
    if (index >= fadeableCount) {
      return 0.85;
    }
    const fadeStart =
      (MOOD.windowFadeStartPercent + (index / fadeableCount) * MOOD.windowFadeSpanPercent) *
      durationInFrames;
    const fadeEnd = fadeStart + MOOD.windowFadeDurationPercent * durationInFrames;
    return interpolate(frame, [fadeStart, fadeEnd], [0.85, 0.85 * MOOD.windowDimFloor], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  });

  return (
    <AbsoluteFill>
      {stars.map((star) => {
        const twinkle =
          0.3 +
          0.4 *
            (0.5 +
              0.5 * Math.sin(((frame / fps) / SKY.twinklePeriodSeconds) * Math.PI * 2 + star.phase));
        const sizePx = star.radiusPx * 2 * starScale;
        return (
          <div
            key={`${star.xPercent}-${star.yPercent}`}
            style={{
              position: 'absolute',
              left: `${star.xPercent}%`,
              top: `${star.yPercent}%`,
              width: sizePx,
              height: sizePx,
              borderRadius: '50%',
              background: PALETTE.star,
              opacity: twinkle,
            }}
          />
        );
      })}

      <div
        style={{
          position: 'absolute',
          left: `${format.moonLeftPercent}%`,
          top: `${format.moonTopPercent}%`,
          width: `${format.moonSizePercent}%`,
          aspectRatio: '1',
          borderRadius: '50%',
          background: PALETTE.moon,
          boxShadow: `0 0 ${(format.moonSizePercent * width) / 4}px ${
            (format.moonSizePercent * width) / 10
          }px rgba(205, 216, 238, 0.28)`,
        }}
      />

      <svg
        viewBox="0 0 1920 1080"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: 'auto',
          display: 'block',
        }}
      >
        <defs>
          <linearGradient id="snowGround" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PALETTE.snowGroundLit} />
            <stop offset="100%" stopColor={PALETTE.snowGroundShade} />
          </linearGradient>
        </defs>

        <path d={ROOFTOPS_PATH} fill={PALETTE.silhouette} />

        {WINDOWS.map((window, index) => (
          <rect
            key={`${window.x}-${window.y}`}
            x={window.x}
            y={window.y}
            width={window.w}
            height={window.h}
            rx={2}
            fill={PALETTE.windowLight}
            opacity={windowOpacities[index]}
          />
        ))}

        <rect x={0} y={924} width={1920} height={156} fill="url(#snowGround)" />
      </svg>
    </AbsoluteFill>
  );
};
