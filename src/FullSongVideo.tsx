import { useVideoConfig } from 'remotion';
import { useMemo } from 'react';
import type { FC } from 'react';
import { AUDIO } from './config';
import { LRC, parseLrc } from './lyrics';
import { resolveSong, secondsToFrames } from './timing';
import type { SongProps } from './timing';
import { LyricStage } from './components/LyricStage';

export const FullSongVideo: FC<SongProps> = () => {
  const { fps } = useVideoConfig();

  const song = useMemo(() => resolveSong(parseLrc(LRC), fps), [fps]);

  return (
    <LyricStage
      lines={song.lines}
      durationInFrames={song.durationInFrames}
      audioStartFrame={secondsToFrames(AUDIO.latencyMs / 1000, fps)}
    />
  );
};
