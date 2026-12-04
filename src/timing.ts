import { z } from 'zod';
import { TIMING, VIDEO } from './config';
import { translatedLine } from './lyrics';
import type { LrcLine } from './lyrics';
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

  const minHoldFrames = secondsToFrames(TIMING.lineEnterSeconds + TIMING.lineExitSeconds, fps);

  const lines = selected.map((line, index) => {
    const startFrame = secondsToFrames(line.startSeconds - selected[0].startSeconds, fps);
    const nextStartSeconds =
      index < selected.length - 1
        ? selected[index + 1].startSeconds
        : line.startSeconds + TIMING.lastLineHoldSeconds;
    const holdFrames = secondsToFrames(nextStartSeconds - line.startSeconds, fps);
    if (holdFrames < minHoldFrames) {
      throw new Error(
        `Line "${line.text}" holds for ${holdFrames} frames but enter and exit need ${minHoldFrames}`,
      );
    }
    return {
      english: line.text,
      indonesian: translatedLine(line.text),
      startFrame,
      holdFrames,
    };
  });

  const last = lines[lines.length - 1];
  const durationInFrames =
    last.startFrame + last.holdFrames + secondsToFrames(TIMING.outroSeconds, fps);
  return { lines, durationInFrames };
};
