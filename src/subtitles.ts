import { VIDEO } from './config';
import { LRC, parseLrc } from './lyrics';
import { resolveSegment, resolveSong } from './timing';
import type { ResolvedSegment, SegmentProps } from './timing';

export type SubtitleCue = {
  index: number;
  startSeconds: number;
  endSeconds: number;
  english: string;
  indonesian: string | null;
};

export const segmentCues = (segment: ResolvedSegment, fps: number): SubtitleCue[] =>
  segment.lines.map((line, index) => ({
    index: index + 1,
    startSeconds: line.startFrame / fps,
    endSeconds: (line.startFrame + line.holdFrames) / fps,
    english: line.english,
    indonesian: line.indonesian,
  }));

export const buildSubtitles = (props: SegmentProps, fps: number = VIDEO.fps): SubtitleCue[] =>
  segmentCues(resolveSegment(parseLrc(LRC), props, fps), fps);

export const buildSongSubtitles = (fps: number = VIDEO.fps): SubtitleCue[] =>
  segmentCues(resolveSong(parseLrc(LRC), fps), fps);

export const formatTimestamp = (seconds: number, decimalSeparator: ',' | '.'): string => {
  if (!Number.isFinite(seconds) || seconds < 0) {
    throw new Error(`Subtitle timestamps must be non-negative finite seconds, got ${seconds}`);
  }
  const totalMilliseconds = Math.round(seconds * 1000);
  const hours = Math.floor(totalMilliseconds / 3_600_000);
  const minutes = Math.floor((totalMilliseconds % 3_600_000) / 60_000);
  const wholeSeconds = Math.floor((totalMilliseconds % 60_000) / 1000);
  const milliseconds = totalMilliseconds % 1000;
  const pad = (value: number, width: number): string => String(value).padStart(width, '0');
  return `${pad(hours, 2)}:${pad(minutes, 2)}:${pad(wholeSeconds, 2)}${decimalSeparator}${pad(milliseconds, 3)}`;
};

const cueText = (cue: SubtitleCue): string =>
  cue.indonesian === null ? cue.english : `${cue.english}\n${cue.indonesian}`;

const cueLines = (cue: SubtitleCue, decimalSeparator: ',' | '.'): string[] => [
  String(cue.index),
  `${formatTimestamp(cue.startSeconds, decimalSeparator)} --> ${formatTimestamp(cue.endSeconds, decimalSeparator)}`,
  cueText(cue),
];

export const toSrt = (cues: SubtitleCue[]): string =>
  cues.map((cue) => cueLines(cue, ',').join('\n')).join('\n\n') + '\n';

export const toVtt = (cues: SubtitleCue[]): string =>
  'WEBVTT\n\n' + cues.map((cue) => cueLines(cue, '.').join('\n')).join('\n\n') + '\n';
