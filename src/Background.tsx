import React from 'react';
import {
  interpolate,
  interpolateColors,
  useCurrentFrame,
} from 'remotion';
import { SnowParticles } from './SnowParticles';

export const Background: React.FC = () => {
  const frame = useCurrentFrame();

  // Transisi Warna: Gold (0-300) -> Red Ember (450-555) -> Cold Slate (675-900) -> Dark Navy / Black (900+)
  const bgBase = interpolateColors(
    frame,
    [0, 240, 500, 675, 930, 1185, 1260],
    [
      '#1a1005', // Gold deep tone
      '#140d07', // Amber fading
      '#200905', // Deep burn ember
      '#08121d', // Cold haunted hallway blue
      '#06090e', // Midnight desolate
      '#05080c', // Vintage cold holiday
      '#000000', // Blackout
    ]
  );

  const glowColor = interpolateColors(
    frame,
    [0, 240, 500, 675, 1110, 1185],
    [
      'rgba(240, 175, 70, 0.45)', // Warm window candle light
      'rgba(200, 130, 40, 0.25)',
      'rgba(230, 60, 20, 0.25)', // Ember
      'rgba(60, 120, 180, 0.18)', // Cool hallway
      'rgba(140, 180, 150, 0.15)', // Muted Christmas pine
      'rgba(0, 0, 0, 0)',
    ]
  );

  // Efek zoom perspektif lorong (frame 675 - 930)
  const hallwayProgress = interpolate(
    frame,
    [675, 930],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  const hallwayOpacity = interpolate(
    frame,
    [650, 690, 900, 930],
    [0, 0.6, 0.6, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: bgBase,
        overflow: 'hidden',
      }}
    >
      {/* Dynamic Ambient Window/Room Glow */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '10%',
          width: '80%',
          height: '70%',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${glowColor} 0%, rgba(0,0,0,0) 70%)`,
          filter: 'blur(90px)',
        }}
      />

      {/* Procedural Haunted Hallway Perspective (SVG lines) */}
      {hallwayOpacity > 0 && (
        <svg
          width="1080"
          height="1920"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: hallwayOpacity,
            transform: `scale(${1 + hallwayProgress * 0.08})`,
            transformOrigin: '540px 960px',
          }}
        >
          {/* Ceiling and floor perspective lines */}
          <line
            x1="0"
            y1="0"
            x2="540"
            y2="880"
            stroke="rgba(100, 150, 200, 0.15)"
            strokeWidth="3"
          />
          <line
            x1="1080"
            y1="0"
            x2="540"
            y2="880"
            stroke="rgba(100, 150, 200, 0.15)"
            strokeWidth="3"
          />
          <line
            x1="0"
            y1="1920"
            x2="540"
            y2="1040"
            stroke="rgba(100, 150, 200, 0.2)"
            strokeWidth="3"
          />
          <line
            x1="1080"
            y1="1920"
            x2="540"
            y2="1040"
            stroke="rgba(100, 150, 200, 0.2)"
            strokeWidth="3"
          />
          {/* Hallway doorway rectangle at vanishing depth */}
          <rect
            x="480"
            y="880"
            width="120"
            height="160"
            fill="none"
            stroke="rgba(120, 180, 240, 0.25)"
            strokeWidth="2"
          />
        </svg>
      )}

      {/* Falling Snow System */}
      <SnowParticles
        count={50}
        color={
          frame < 555
            ? 'rgba(255, 230, 190, 0.65)'
            : 'rgba(210, 230, 255, 0.6)'
        }
        speed={frame > 675 && frame < 850 ? 1.5 : 0.8}
      />

      {/* Deep Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.85) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
