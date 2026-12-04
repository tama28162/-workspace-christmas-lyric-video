import { Composition } from 'remotion';
import { LyricVideo } from './LyricVideo';
import { SEGMENT_DURATION_IN_FRAMES, VIDEO } from './config';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ChristmasPleaseDontCallSegment"
      component={LyricVideo}
      durationInFrames={SEGMENT_DURATION_IN_FRAMES}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
  );
};
