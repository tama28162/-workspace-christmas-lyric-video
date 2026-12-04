import { useVideoConfig } from 'remotion';
import { useMemo } from 'react';
import type { FC } from 'react';
import { AUDIO } from './config';
import { LRC, parseLrc } from './lyrics';
import { resolveSegment, secondsToFrames } from './timing';
import type { SegmentProps } from './timing';
import { LyricStage } from './components/LyricStage';

export const LyricVideo: FC<SegmentProps> = (props) => {
  const { fps } = useVideoConfig();

  const segment = useMemo(() => resolveSegment(parseLrc(LRC), props, fps), [props, fps]);

  const audioStartFrame =
    secondsToFrames(props.firstLineStartSeconds, fps) +
    secondsToFrames(AUDIO.latencyMs / 1000, fps);

  return (
    <LyricStage
      lines={segment.lines}
      durationInFrames={segment.durationInFrames}
      audioStartFrame={audioStartFrame}
    />
  );
};
