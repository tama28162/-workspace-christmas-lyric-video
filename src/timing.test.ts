import { describe, expect, it } from 'vitest';
import { TIMING, VIDEO } from './config';
import { LRC, parseLrc } from './lyrics';
import { resolveSegment } from './timing';

const LINES = parseLrc(LRC);

describe('resolveSegment', () => {
  it('resolves the default segment with monotonic, non-overlapping lines', () => {
    const segment = resolveSegment(LINES, { firstLineStartSeconds: 82.17, lineCount: 3 });
    expect(segment.lines).toHaveLength(3);
    expect(segment.lines[0].startFrame).toBe(0);
    expect(segment.lines.map((line) => line.english)).toEqual([
      'Oh golden boy you shined a light on our home',
      'And at your best you were magic we were sold',
      "But don't tell em what you told me",
    ]);
    for (let i = 1; i < segment.lines.length; i += 1) {
      const previous = segment.lines[i - 1];
      expect(previous.startFrame + previous.holdFrames).toBeLessThanOrEqual(
        segment.lines[i].startFrame,
      );
    }
  });

  it('attaches translations only to translated lines', () => {
    const segment = resolveSegment(LINES, { firstLineStartSeconds: 82.17, lineCount: 3 });
    expect(segment.lines.every((line) => line.indonesian !== null)).toBe(true);
    const verse = resolveSegment(LINES, { firstLineStartSeconds: 5.1, lineCount: 2 });
    expect(verse.lines.every((line) => line.indonesian === null)).toBe(true);
  });

  it('derives duration from the last line plus the outro', () => {
    const segment = resolveSegment(LINES, { firstLineStartSeconds: 82.17, lineCount: 3 }, 60);
    const last = segment.lines[segment.lines.length - 1];
    const expected = last.startFrame + last.holdFrames + Math.round(TIMING.outroSeconds * 60);
    expect(segment.durationInFrames).toBe(expected);
  });

  it('scales wall-clock duration with fps', () => {
    const at30 = resolveSegment(LINES, { firstLineStartSeconds: 82.17, lineCount: 3 }, 30);
    const at60 = resolveSegment(LINES, { firstLineStartSeconds: 82.17, lineCount: 3 }, 60);
    expect(at60.durationInFrames).toBeCloseTo(at30.durationInFrames * 2, -1);
    expect(VIDEO.fps).toBe(60);
  });

  it('throws for empty ranges, non-integer counts, and truncated songs', () => {
    expect(() => resolveSegment(LINES, { firstLineStartSeconds: 999, lineCount: 3 })).toThrow();
    expect(() => resolveSegment(LINES, { firstLineStartSeconds: 82.17, lineCount: 0 })).toThrow();
    expect(() => resolveSegment(LINES, { firstLineStartSeconds: 82.17, lineCount: 99 })).toThrow();
  });
});
