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

  const layers = useMemo<Flake[][]>(() => {
    return SNOW.layers.map((layer) => {
      const random = createSeededRandom(layer.seed);
      return Array.from({ length: layer.flakeCount }, () => ({
        xPercent: random() * 100,
        startYPercent: random() * 120 - 10,
        speedPercentPerSecond:
          (SNOW.speedPercentPerSecondMin +
            random() * (SNOW.speedPercentPerSecondMax - SNOW.speedPercentPerSecondMin)) *
          layer.speedScale,
        driftPx:
          (SNOW.driftPxMin + random() * (SNOW.driftPxMax - SNOW.driftPxMin)) * layer.driftScale,
        sizePx: (SNOW.sizePxMin + random() * (SNOW.sizePxMax - SNOW.sizePxMin)) * layer.sizeScale,
        opacity:
          (SNOW.opacityMin + random() * (SNOW.opacityMax - SNOW.opacityMin)) * layer.opacityScale,
        phase: random() * Math.PI * 2,
      }));
    });
  }, []);

  const time = frame / fps;

  return (
    <AbsoluteFill>
      {layers.map((flakes, layerIndex) => (
        <AbsoluteFill key={layerIndex}>
          {flakes.map((flake, index) => {
            const traveled = (flake.startYPercent + time * flake.speedPercentPerSecond + 130) % 120;
            const yPercent = traveled - 10;
            const drift =
              Math.sin((time / SNOW.driftPeriodSeconds) * Math.PI * 2 + flake.phase) *
              flake.driftPx;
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
      ))}
    </AbsoluteFill>
  );
};
