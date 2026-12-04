import React from 'react';
import { Composition } from 'remotion';
import { LyricVideo } from './LyricVideo';
import { TOTAL_FRAMES } from './lyrics';

export const Root: React.FC = () => {
  return (
    <Composition
      id="LyricVideoComposition"
      component={LyricVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
