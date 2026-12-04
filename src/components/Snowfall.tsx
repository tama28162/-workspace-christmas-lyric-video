import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { useMemo } from 'react';
import type { FC } from 'react';
import { PALETTE, SNOW } from '../config';
import { createSeededRandom } from '../random';

type Flake = {
  xPercent: number;
  startYPercent: number;
  speedPercentPerFrame: number;
  driftPx: number;
  sizePx: number;
  opacity: number;
  phase: number;
};

export const Snowfall: FC = () => {
  const frame = useCurrentFrame();

  const flakes = useMemo<Flake[]>(() => {
    const random = createSeededRandom(SNOW.seed);
    return Array.from({ length: SNOW.flakeCount }, () => ({
      xPercent: random() * 100,
      startYPercent: random() * 120 - 10,
      speedPercentPerFrame: 0.06 + random() * 0.12,
      driftPx: 10 + random() * 26,
      sizePx: 2 + random() * 4,
      opacity: 0.25 + random() * 0.45,
      phase: random() * Math.PI * 2,
    }));
  }, []);

  return (
    <AbsoluteFill>
      {flakes.map((flake, index) => {
        const traveled = (flake.startYPercent + frame * flake.speedPercentPerFrame + 130) % 120;
        const yPercent = traveled - 10;
        const drift = Math.sin(frame / 48 + flake.phase) * flake.driftPx;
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
