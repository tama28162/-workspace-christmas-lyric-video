import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import type { FC } from 'react';
import {
  AUDIO,
  AUDIO_START_FRAME,
  PALETTE,
  SEGMENT,
  lineHoldFrames,
  lineSequenceFrames,
  lineStartFrame,
} from './config';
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
      <Audio src={staticFile(AUDIO.fileName)} startFrom={AUDIO_START_FRAME} />

      <NightSkyline />
      <StreetLamp />

      {SEGMENT.map((line, index) => (
        <Sequence
          key={line.english}
          from={lineStartFrame(index)}
          durationInFrames={lineSequenceFrames(index)}
        >
          <LyricLine
            english={line.english}
            indonesian={line.indonesian}
            holdFrames={lineHoldFrames(index)}
          />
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
