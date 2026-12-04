import { CalculateMetadataFunction, Composition } from 'remotion';
import { FORMATS, VIDEO } from './config';
import { LRC, parseLrc } from './lyrics';
import { defaultSegmentProps, resolveSegment, segmentPropsSchema } from './timing';
import type { SegmentProps } from './timing';
import { LyricVideo } from './LyricVideo';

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
      defaultProps={defaultSegmentProps}
      calculateMetadata={calculateMetadata}
      fps={VIDEO.fps}
      width={FORMATS.landscape.width}
      height={FORMATS.landscape.height}
    />
  );
};
