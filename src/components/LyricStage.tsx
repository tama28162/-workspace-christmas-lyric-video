import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type { FC } from 'react';
import { AUDIO, CAMERA, MOOD, PALETTE, TIMING } from '../config';
import { secondsToFrames } from '../timing';
import type { ResolvedLine } from '../timing';
import { LyricLine } from './LyricLine';
import { NightSkyline } from './NightSkyline';
import { Snowfall } from './Snowfall';
import { StreetLamp } from './StreetLamp';

type LyricStageProps = {
  lines: ResolvedLine[];
  durationInFrames: number;
  audioStartFrame: number;
};

export const LyricStage: FC<LyricStageProps> = ({ lines, durationInFrames, audioStartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = durationInFrames > 1 ? Math.min(frame / (durationInFrames - 1), 1) : 0;
  const zoom = 1 + CAMERA.pushInScale * progress;

  const outroStartFrame = durationInFrames - secondsToFrames(TIMING.outroSeconds, fps);
  const outroFade = interpolate(frame, [outroStartFrame, durationInFrames - 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${PALETTE.skyTop}, ${PALETTE.skyHorizon})`,
        overflow: 'hidden',
      }}
    >
      <AbsoluteFill
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: `${CAMERA.originXPercent}% ${CAMERA.originYPercent}%`,
        }}
      >
        <AbsoluteFill
          style={{
            background: PALETTE.skyTop,
            opacity: MOOD.skyDarkenMaxOpacity * progress,
          }}
        />

        <Audio src={staticFile(AUDIO.fileName)} startFrom={audioStartFrame} />

        <NightSkyline />
        <StreetLamp />

        {lines.map((line) => (
          <Sequence
            key={`${line.startFrame}-${line.english}`}
            from={line.startFrame}
            durationInFrames={line.holdFrames + secondsToFrames(TIMING.lineTailSeconds, fps)}
          >
            <LyricLine
              english={line.english}
              indonesian={line.indonesian}
              holdFrames={line.holdFrames}
              words={line.words}
            />
          </Sequence>
        ))}

        <Snowfall />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 50% 46%, rgba(0, 0, 0, 0) 52%, rgba(0, 0, 0, 0.55) 100%)',
          pointerEvents: 'none',
        }}
      />

      <AbsoluteFill
        style={{
          background: PALETTE.outroFade,
          opacity: outroFade,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
