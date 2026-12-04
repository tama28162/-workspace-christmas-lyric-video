import { CalculateMetadataFunction, Composition } from 'remotion';
import { FORMATS, VIDEO } from './config';
import { LRC, parseLrc } from './lyrics';
import { resolveSegment, segmentPropsSchema } from './timing';
import type { SegmentProps } from './timing';
import { LyricVideo } from './LyricVideo';

const DEFAULT_SEGMENT: SegmentProps = {
  firstLineStartSeconds: 82.17,
  lineCount: 3,
  format: 'landscape',
};

const calculateMetadata: CalculateMetadataFunction<SegmentProps> = ({ props }) => {
  const { durationInFrames } = resolveSegment(parseLrc(LRC), props);
  const format = FORMATS[props.format];
  return { durationInFrames, width: format.width, height: format.height };
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ChristmasPleaseDontCallSegment"
      component={LyricVideo}
      schema={segmentPropsSchema}
      defaultProps={DEFAULT_SEGMENT}
      calculateMetadata={calculateMetadata}
      fps={VIDEO.fps}
      width={FORMATS.landscape.width}
      height={FORMATS.landscape.height}
    />
  );
};
