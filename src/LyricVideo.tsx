import { AbsoluteFill, Sequence } from 'remotion';
import type { FC } from 'react';
import { LINE_SEQUENCE_FRAMES, PALETTE, SEGMENT, lineStartFrame } from './config';
import { LyricLine } from './components/LyricLine';
import { NightSkyline } from './components/NightSkyline';
import { Snowfall } from './components/Snowfall';
import { StreetLamp } from './components/StreetLamp';

export const LyricVideo: FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${PALETTE.skyTop}, ${PALETTE.skyHorizon})`,
        overflow: 'hidden',
      }}
    >
      <NightSkyline />
      <StreetLamp />

      {SEGMENT.map((line, index) => (
        <Sequence
          key={line.english}
          from={lineStartFrame(index)}
          durationInFrames={LINE_SEQUENCE_FRAMES}
        >
          <LyricLine english={line.english} indonesian={line.indonesian} />
        </Sequence>
      ))}

      <Snowfall />

      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 50% 46%, rgba(0, 0, 0, 0) 52%, rgba(0, 0, 0, 0.55) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
