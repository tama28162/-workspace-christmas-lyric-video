import { mkdirSync, writeFileSync } from 'node:fs';
import { VIDEO } from '../src/config';
import { defaultSegmentProps, segmentPropsSchema } from '../src/timing';
import { buildSongSubtitles, buildSubtitles, toSrt, toVtt } from '../src/subtitles';

const rawProps = process.argv[2];

if (rawProps === 'full') {
  const cues = buildSongSubtitles(VIDEO.fps);
  mkdirSync('out', { recursive: true });
  writeFileSync('out/full-song.srt', toSrt(cues));
  writeFileSync('out/full-song.vtt', toVtt(cues));
  process.stdout.write(`Wrote out/full-song.srt and out/full-song.vtt for ${cues.length} cue(s)\n`);
} else {
  const props = rawProps ? segmentPropsSchema.parse(JSON.parse(rawProps)) : defaultSegmentProps;
  const cues = buildSubtitles(props);
  mkdirSync('out', { recursive: true });
  writeFileSync('out/segment.srt', toSrt(cues));
  writeFileSync('out/segment.vtt', toVtt(cues));
  process.stdout.write(
    `Wrote out/segment.srt and out/segment.vtt for ${cues.length} cue(s) starting at ${props.firstLineStartSeconds}s\n`,
  );
}
