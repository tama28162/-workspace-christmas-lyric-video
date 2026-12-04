import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export const SnowParticles: React.FC<{
  count?: number;
  color?: string;
  speed?: number;
}> = ({ count = 45, color = 'rgba(255, 255, 255, 0.7)', speed = 1 }) => {
  const frame = useCurrentFrame();

  const particles = React.useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const seedX = Math.sin(i * 991.1) * 10000;
      const x = Math.abs(seedX - Math.floor(seedX)) * 1080;
      const seedSize = Math.sin(i * 324.7) * 10000;
      const size = 3 + Math.abs(seedSize - Math.floor(seedSize)) * 7;
      const seedSpeed = Math.sin(i * 123.4) * 10000;
      const localSpeed = 2 + Math.abs(seedSpeed - Math.floor(seedSpeed)) * 4;
      const seedOffset = Math.sin(i * 542.1) * 10000;
      const initialY = Math.abs(seedOffset - Math.floor(seedOffset)) * 1920;

      return { id: i, x, size, localSpeed, initialY };
    });
  }, [count]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {particles.map((p) => {
        const y = ((p.initialY + frame * p.localSpeed * speed) % 2000) - 50;
        const drift = Math.sin((frame + p.id * 10) / 30) * 15;

        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: p.x + drift,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: color,
              filter: `blur(${p.size > 7 ? 2 : 0}px)`,
              opacity: interpolate(
                y,
                [0, 400, 1600, 1920],
                [0, 0.8, 0.8, 0],
                {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }
              ),
            }}
          />
        );
      })}
    </div>
  );
};
