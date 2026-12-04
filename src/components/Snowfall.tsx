import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { useMemo } from 'react';
import type { FC } from 'react';
import { PALETTE, SNOW } from '../config';
import { createSeededRandom } from '../random';

type Flake = {
  xPercent: number;
  startYPercent: number;
  speedPercentPerSecond: number;
  driftPx: number;
  sizePx: number;
  opacity: number;
  phase: number;
};

export const Snowfall: FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const flakes = useMemo<Flake[]>(() => {
    const random = createSeededRandom(SNOW.seed);
    return Array.from({ length: SNOW.flakeCount }, () => ({
      xPercent: random() * 100,
      startYPercent: random() * 120 - 10,
      speedPercentPerSecond:
        SNOW.minFallPercentPerSecond +
        random() * (SNOW.maxFallPercentPerSecond - SNOW.minFallPercentPerSecond),
      driftPx: 10 + random() * 26,
      sizePx: 2 + random() * 4,
      opacity: 0.25 + random() * 0.45,
      phase: random() * Math.PI * 2,
    }));
  }, []);

  const time = frame / fps;

  return (
    <AbsoluteFill>
      {flakes.map((flake, index) => {
        const traveled = (flake.startYPercent + time * flake.speedPercentPerSecond + 130) % 120;
        const yPercent = traveled - 10;
        const drift =
          Math.sin((time / SNOW.driftPeriodSeconds) * Math.PI * 2 + flake.phase) * flake.driftPx;
        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: `${flake.xPercent}%`,
              top: `${yPercent}%`,
              width: flake.sizePx,
              height: flake.sizePx,
              borderRadius: '50%',
              background: PALETTE.flake,
              opacity: flake.opacity,
              transform: `translateX(${drift}px)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
