import { z } from 'zod';
import { AUDIO, TIMING, VIDEO } from './config';
import { translatedLine } from './lyrics';
import type { LrcLine } from './lyrics';
import type { KaraokeWord } from './karaoke';
import type { VideoFormatName } from './config';

export const segmentPropsSchema = z.object({
  firstLineStartSeconds: z.number().finite().min(0),
  lineCount: z.number().int().min(1).max(32),
  format: z.enum(['landscape', 'portrait']),
});

export type SegmentProps = {
  firstLineStartSeconds: number;
  lineCount: number;
  format: VideoFormatName;
};

export const defaultSegmentProps: SegmentProps = {
  firstLineStartSeconds: 82.17,
  lineCount: 3,
  format: 'landscape',
};

export type ResolvedLine = {
  english: string;
  indonesian: string | null;
  startFrame: number;
  holdFrames: number;
  words: KaraokeWord[];
};

export type ResolvedSong = {
  lines: ResolvedLine[];
  durationInFrames: number;
};

export const songPropsSchema = z.object({
  format: z.enum(['landscape', 'portrait']),
});

export type SongProps = {
  format: VideoFormatName;
};

export const defaultSongProps: SongProps = {
  format: 'landscape',
};

export const resolveSong = (lrcLines: LrcLine[], fps: number = VIDEO.fps): ResolvedSong => {
  if (lrcLines.length === 0) {
    throw new Error('The song has no lyric lines');
  }

  const lines = lrcLines.map((line, index) => {
    const endSeconds =
      index < lrcLines.length - 1
        ? lrcLines[index + 1].startSeconds
        : Math.max(line.startSeconds + TIMING.lastLineHoldSeconds, AUDIO.durationSeconds);
    const startFrame = secondsToFrames(line.startSeconds, fps);
    return {
      english: line.text,
      indonesian: translatedLine(line.text),
      startFrame,
      holdFrames: Math.max(1, secondsToFrames(endSeconds, fps) - startFrame),
      words: line.words.map((word) => ({
        text: word.text,
        startFrame: Math.max(0, secondsToFrames(word.startSeconds - line.startSeconds, fps)),
      })),
    };
  });

  const last = lines[lines.length - 1];
  const durationInFrames =
    last.startFrame + last.holdFrames + secondsToFrames(TIMING.outroSeconds, fps);
  return { lines, durationInFrames };
};

export type ResolvedSegment = {
  lines: ResolvedLine[];
  durationInFrames: number;
};

export const secondsToFrames = (seconds: number, fps: number): number => Math.round(seconds * fps);

const EPSILON_SECONDS = 1e-6;

export const resolveSegment = (
  lrcLines: LrcLine[],
  props: SegmentProps,
  fps: number = VIDEO.fps,
): ResolvedSegment => {
  if (!Number.isFinite(props.firstLineStartSeconds)) {
    throw new Error('firstLineStartSeconds must be a finite number of seconds');
  }
  if (!Number.isInteger(props.lineCount) || props.lineCount < 1) {
    throw new Error('lineCount must be a positive integer');
  }

  const firstIndex = lrcLines.findIndex(
    (line) => line.startSeconds >= props.firstLineStartSeconds - EPSILON_SECONDS,
  );
  if (firstIndex === -1) {
    throw new Error(`No lyric line at or after ${props.firstLineStartSeconds}s`);
  }

  const selected = lrcLines.slice(firstIndex, firstIndex + props.lineCount);
  if (selected.length < props.lineCount) {
    throw new Error(`Requested ${props.lineCount} lines but only ${selected.length} are available`);
  }

  const lines = selected.map((line, index) => {
    const startFrame = secondsToFrames(line.startSeconds - selected[0].startSeconds, fps);
    const nextStartSeconds =
      index < selected.length - 1
        ? selected[index + 1].startSeconds
        : line.startSeconds + TIMING.lastLineHoldSeconds;
    const holdFrames = secondsToFrames(nextStartSeconds - line.startSeconds, fps);
    return {
      english: line.text,
      indonesian: translatedLine(line.text),
      startFrame,
      holdFrames,
      words: line.words.map((word) => ({
        text: word.text,
        startFrame: Math.max(0, secondsToFrames(word.startSeconds - line.startSeconds, fps)),
      })),
    };
  });

  const last = lines[lines.length - 1];
  const durationInFrames =
    last.startFrame + last.holdFrames + secondsToFrames(TIMING.outroSeconds, fps);
  return { lines, durationInFrames };
};
