import { mkdirSync, writeFileSync } from 'node:fs';
import { defaultSegmentProps, segmentPropsSchema } from '../src/timing';
import { buildSubtitles, toSrt, toVtt } from '../src/subtitles';

const rawProps = process.argv[2];
const props = rawProps ? segmentPropsSchema.parse(JSON.parse(rawProps)) : defaultSegmentProps;

const cues = buildSubtitles(props);
mkdirSync('out', { recursive: true });
writeFileSync('out/segment.srt', toSrt(cues));
writeFileSync('out/segment.vtt', toVtt(cues));
process.stdout.write(
  `Wrote out/segment.srt and out/segment.vtt for ${cues.length} cue(s) starting at ${props.firstLineStartSeconds}s\n`,
);
