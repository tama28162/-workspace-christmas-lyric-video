import { CalculateMetadataFunction, Composition } from 'remotion';
import { FORMATS, VIDEO } from './config';
import { LRC, parseLrc } from './lyrics';
import {
  defaultSegmentProps,
  defaultSongProps,
  resolveSegment,
  resolveSong,
  segmentPropsSchema,
  songPropsSchema,
} from './timing';
import type { SegmentProps, SongProps } from './timing';
import { FullSongVideo } from './FullSongVideo';
import { LyricVideo } from './LyricVideo';

const calculateSegmentMetadata: CalculateMetadataFunction<SegmentProps> = ({ props }) => {
  const { durationInFrames } = resolveSegment(parseLrc(LRC), props);
  const format = FORMATS[props.format];
  return { durationInFrames, width: format.width, height: format.height };
};

const calculateSongMetadata: CalculateMetadataFunction<SongProps> = ({ props }) => {
  const { durationInFrames } = resolveSong(parseLrc(LRC));
  const format = FORMATS[props.format];
  return { durationInFrames, width: format.width, height: format.height };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ChristmasPleaseDontCallSegment"
        component={LyricVideo}
        schema={segmentPropsSchema}
        defaultProps={defaultSegmentProps}
        calculateMetadata={calculateSegmentMetadata}
        fps={VIDEO.fps}
        width={FORMATS.landscape.width}
        height={FORMATS.landscape.height}
      />
      <Composition
        id="ChristmasPleaseDontCallFullSong"
        component={FullSongVideo}
        schema={songPropsSchema}
        defaultProps={defaultSongProps}
        calculateMetadata={calculateSongMetadata}
        fps={VIDEO.fps}
        width={FORMATS.landscape.width}
        height={FORMATS.landscape.height}
      />
    </>
  );
};
