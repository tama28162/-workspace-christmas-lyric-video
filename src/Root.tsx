import { CalculateMetadataFunction, Composition } from 'remotion';
import { VIDEO } from './config';
import { LRC, parseLrc } from './lyrics';
import { resolveSegment } from './timing';
import type { SegmentProps } from './timing';
import { LyricVideo } from './LyricVideo';

const DEFAULT_SEGMENT: SegmentProps = {
  firstLineStartSeconds: 82.17,
  lineCount: 3,
};

const calculateMetadata: CalculateMetadataFunction<SegmentProps> = ({ props }) => {
  const { durationInFrames } = resolveSegment(parseLrc(LRC), props);
  return { durationInFrames };
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ChristmasPleaseDontCallSegment"
      component={LyricVideo}
      defaultProps={DEFAULT_SEGMENT}
      calculateMetadata={calculateMetadata}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
  );
};
