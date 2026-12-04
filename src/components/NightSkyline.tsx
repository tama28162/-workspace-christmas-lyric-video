import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { useMemo } from 'react';
import type { FC } from 'react';
import { PALETTE, SKY } from '../config';
import { createSeededRandom } from '../random';

type Star = {
  xPercent: number;
  yPercent: number;
  radiusPx: number;
  phase: number;
};

const ROOFTOPS_PATH = [
  'M0,924 L0,858 H98 L124,822 H198 L224,858',
  'H380 L402,832 H488 L512,858',
  'H664 L714,798 L766,858',
  'H920 L942,834 H1022 L1046,858',
  'H1218 L1218,792 H1234 L1234,706 L1250,664 L1266,706 L1266,792 H1282 L1282,858',
  'H1440 L1462,830 H1548 L1572,858',
  'H1706 L1732,826 H1790 L1816,858 H1920 V924 Z',
].join(' ');

const WINDOWS: ReadonlyArray<{ x: number; y: number; w: number; h: number }> = [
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
  const { fps } = useVideoConfig();

  const stars = useMemo<Star[]>(() => {
    const random = createSeededRandom(SKY.seed);
    return Array.from({ length: SKY.starCount }, () => ({
      xPercent: random() * 100,
      yPercent: random() * SKY.maxStarHeightPercent,
      radiusPx: 0.8 + random() * 1.6,
      phase: random() * Math.PI * 2,
    }));
  }, []);

  return (
    <AbsoluteFill>
      <svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="none"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <defs>
          <radialGradient id="moonHalo">
            <stop offset="0%" stopColor={PALETTE.moon} stopOpacity={0.35} />
            <stop offset="100%" stopColor={PALETTE.moon} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="snowGround" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PALETTE.snowGroundLit} />
            <stop offset="100%" stopColor={PALETTE.snowGroundShade} />
          </linearGradient>
        </defs>

        <circle cx={380} cy={186} r={150} fill="url(#moonHalo)" />
        <circle cx={380} cy={186} r={46} fill={PALETTE.moon} opacity={0.85} />

        {stars.map((star) => {
          const twinkle =
            0.3 +
            0.4 *
              (0.5 +
                0.5 *
                  Math.sin(
                    ((frame / fps) / SKY.twinklePeriodSeconds) * Math.PI * 2 + star.phase,
                  ));
          return (
            <circle
              key={`${star.xPercent}-${star.yPercent}`}
              cx={star.xPercent * 19.2}
              cy={star.yPercent * 10.8}
              r={star.radiusPx}
              fill={PALETTE.star}
              opacity={twinkle}
            />
          );
        })}

        <path d={ROOFTOPS_PATH} fill={PALETTE.silhouette} />

        {WINDOWS.map((window) => (
          <rect
            key={`${window.x}-${window.y}`}
            x={window.x}
            y={window.y}
            width={window.w}
            height={window.h}
            rx={2}
            fill={PALETTE.windowLight}
            opacity={0.85}
          />
        ))}

        <rect x={0} y={924} width={1920} height={156} fill="url(#snowGround)" />
      </svg>
    </AbsoluteFill>
  );
};
