import { describe, expect, it } from 'vitest';
import { AUDIO, TIMING, VIDEO } from './config';
import { LRC, parseLrc } from './lyrics';
import { resolveSegment, resolveSong, segmentPropsSchema, songPropsSchema } from './timing';

const LINES = parseLrc(LRC);

describe('resolveSegment', () => {
  it('resolves the default segment with monotonic, non-overlapping lines', () => {
    const segment = resolveSegment(LINES, {
      firstLineStartSeconds: 82.17,
      lineCount: 3,
      format: 'landscape',
    });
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

  it('attaches translations and word timings to every line', () => {
    const segment = resolveSegment(LINES, {
      firstLineStartSeconds: 82.17,
      lineCount: 3,
      format: 'landscape',
    });
    expect(segment.lines.every((line) => line.indonesian !== null)).toBe(true);
    expect(segment.lines[0].words.map((word) => word.text)).toEqual([
      'Oh',
      'golden',
      'boy',
      'you',
      'shined',
      'a',
      'light',
      'on',
      'our',
      'home',
    ]);
    expect(segment.lines[0].words[0].startFrame).toBe(0);
    expect(
      segment.lines[0].words.every(
        (word, index) =>
          index === 0 || word.startFrame > segment.lines[0].words[index - 1].startFrame,
      ),
    ).toBe(true);
  });

  it('resolves rapid split lines without throwing', () => {
    const rapid = resolveSegment(LINES, {
      firstLineStartSeconds: 164.74,
      lineCount: 2,
      format: 'landscape',
    });
    expect(rapid.lines.map((line) => line.english)).toEqual([
      'Merry Christmas',
      "I'm not yours at all",
    ]);
    expect(rapid.lines[0].holdFrames).toBe(80);
    expect(rapid.lines[1].holdFrames).toBeGreaterThan(0);
  });

  it('derives duration from the last line plus the outro', () => {
    const segment = resolveSegment(
      LINES,
      { firstLineStartSeconds: 82.17, lineCount: 3, format: 'landscape' },
      60,
    );
    const last = segment.lines[segment.lines.length - 1];
    const expected = last.startFrame + last.holdFrames + Math.round(TIMING.outroSeconds * 60);
    expect(segment.durationInFrames).toBe(expected);
  });

  it('scales wall-clock duration with fps', () => {
    const at30 = resolveSegment(
      LINES,
      { firstLineStartSeconds: 82.17, lineCount: 3, format: 'landscape' },
      30,
    );
    const at60 = resolveSegment(
      LINES,
      { firstLineStartSeconds: 82.17, lineCount: 3, format: 'landscape' },
      60,
    );
    expect(at60.durationInFrames).toBeCloseTo(at30.durationInFrames * 2, -1);
    expect(VIDEO.fps).toBe(60);
  });

  it('throws for empty ranges, non-integer counts, and truncated songs', () => {
    expect(() =>
      resolveSegment(LINES, { firstLineStartSeconds: 999, lineCount: 3, format: 'landscape' }),
    ).toThrow();
    expect(() =>
      resolveSegment(LINES, { firstLineStartSeconds: 82.17, lineCount: 0, format: 'landscape' }),
    ).toThrow();
    expect(() =>
      resolveSegment(LINES, { firstLineStartSeconds: 82.17, lineCount: 99, format: 'landscape' }),
    ).toThrow();
  });
});

describe('resolveSong', () => {
  it('resolves every line at absolute frames with monotonic, non-overlapping timing', () => {
    const song = resolveSong(parseLrc(LRC));
    expect(song.lines).toHaveLength(52);
    expect(song.lines[0].startFrame).toBe(Math.round(5.27 * VIDEO.fps));
    for (let i = 1; i < song.lines.length; i += 1) {
      const previous = song.lines[i - 1];
      expect(song.lines[i].startFrame).toBeGreaterThan(previous.startFrame);
      expect(previous.startFrame + previous.holdFrames).toBeLessThanOrEqual(
        song.lines[i].startFrame,
      );
    }
  });

  it('extends the final line to the end of the audio plus the outro', () => {
    const song = resolveSong(parseLrc(LRC));
    const last = song.lines[song.lines.length - 1];
    const expectedHold =
      Math.round(AUDIO.durationSeconds * VIDEO.fps) - Math.round(183.51 * VIDEO.fps);
    expect(last.holdFrames).toBe(expectedHold);
    expect(song.durationInFrames).toBe(
      last.startFrame + last.holdFrames + Math.round(TIMING.outroSeconds * VIDEO.fps),
    );
  });

  it('attaches translations and word timings to every line', () => {
    const song = resolveSong(parseLrc(LRC), 60);
    expect(song.lines.every((line) => line.indonesian !== null)).toBe(true);
    expect(song.lines.every((line) => line.words.length > 0)).toBe(true);
    expect(song.lines[0].words[0].startFrame).toBe(0);
  });

  it('throws for an empty song', () => {
    expect(() => resolveSong([])).toThrow();
  });
});

describe('songPropsSchema', () => {
  it('accepts both formats and rejects unknown ones', () => {
    expect(songPropsSchema.safeParse({ format: 'landscape' }).success).toBe(true);
    expect(songPropsSchema.safeParse({ format: 'portrait' }).success).toBe(true);
    expect(songPropsSchema.safeParse({ format: 'square' }).success).toBe(false);
  });
});

describe('segmentPropsSchema', () => {
  it('accepts both formats with valid ranges', () => {
    expect(
      segmentPropsSchema.safeParse({
        firstLineStartSeconds: 82.17,
        lineCount: 3,
        format: 'landscape',
      }).success,
    ).toBe(true);
    expect(
      segmentPropsSchema.safeParse({ firstLineStartSeconds: 5.1, lineCount: 6, format: 'portrait' })
        .success,
    ).toBe(true);
  });

  it('rejects unknown formats and invalid counts', () => {
    expect(
      segmentPropsSchema.safeParse({ firstLineStartSeconds: 82.17, lineCount: 3, format: 'square' })
        .success,
    ).toBe(false);
    expect(
      segmentPropsSchema.safeParse({
        firstLineStartSeconds: 82.17,
        lineCount: 0,
        format: 'landscape',
      }).success,
    ).toBe(false);
    expect(
      segmentPropsSchema.safeParse({ firstLineStartSeconds: -1, lineCount: 3, format: 'landscape' })
        .success,
    ).toBe(false);
  });
});
