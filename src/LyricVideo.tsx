import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from 'remotion';
import { useMemo } from 'react';
import type { FC } from 'react';
import { AUDIO, PALETTE, TIMING } from './config';
import { LRC, parseLrc } from './lyrics';
import { resolveSegment, secondsToFrames } from './timing';
import type { SegmentProps } from './timing';
import { LyricLine } from './components/LyricLine';
import { NightSkyline } from './components/NightSkyline';
import { Snowfall } from './components/Snowfall';
import { StreetLamp } from './components/StreetLamp';

export const LyricVideo: FC<SegmentProps> = (props) => {
  const { fps } = useVideoConfig();

  const segment = useMemo(() => resolveSegment(parseLrc(LRC), props, fps), [props, fps]);

  const audioStartFrame =
    secondsToFrames(props.firstLineStartSeconds, fps) +
    secondsToFrames(AUDIO.latencyMs / 1000, fps);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${PALETTE.skyTop}, ${PALETTE.skyHorizon})`,
        overflow: 'hidden',
      }}
    >
      <Audio src={staticFile(AUDIO.fileName)} startFrom={audioStartFrame} />

      <NightSkyline />
      <StreetLamp />

      {segment.lines.map((line) => (
        <Sequence
          key={`${line.startFrame}-${line.english}`}
          from={line.startFrame}
          durationInFrames={line.holdFrames + secondsToFrames(TIMING.lineTailSeconds, fps)}
        >
          <LyricLine
            english={line.english}
            indonesian={line.indonesian}
            holdFrames={line.holdFrames}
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
