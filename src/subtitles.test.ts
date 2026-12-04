import { describe, expect, it } from 'vitest';
import { defaultSegmentProps } from './timing';
import { buildSongSubtitles, buildSubtitles, formatTimestamp, toSrt, toVtt } from './subtitles';

const cues = buildSubtitles(defaultSegmentProps, 60);

describe('formatTimestamp', () => {
  it('formats SRT timestamps with a comma decimal separator', () => {
    expect(formatTimestamp(82.17, ',')).toBe('00:01:22,170');
  });

  it('formats WebVTT timestamps with a dot decimal separator', () => {
    expect(formatTimestamp(82.17, '.')).toBe('00:01:22.170');
  });

  it('pads hours, minutes, and milliseconds', () => {
    expect(formatTimestamp(3723.0005, ',')).toBe('01:02:03,001');
    expect(formatTimestamp(0, '.')).toBe('00:00:00.000');
  });

  it('rejects negative and non-finite seconds', () => {
    expect(() => formatTimestamp(-0.01, ',')).toThrow();
    expect(() => formatTimestamp(Number.NaN, ',')).toThrow();
  });
});

describe('buildSubtitles', () => {
  it('produces sequential cues for the default segment', () => {
    expect(cues.map((cue) => cue.index)).toEqual([1, 2, 3]);
    expect(cues[0].english).toBe('Oh golden boy you shined a light on our home');
    expect(cues[0].indonesian).toBe('Oh anak emas, kau menerangi rumah kita');
  });

  it('starts the first cue at zero and abuts the next cue', () => {
    expect(cues[0].startSeconds).toBe(0);
    expect(cues[0].endSeconds).toBeCloseTo(cues[1].startSeconds, 9);
    expect(cues[1].endSeconds).toBeCloseTo(cues[2].startSeconds, 9);
  });

  it('ends the last cue after its hold window', () => {
    expect(cues[2].endSeconds - cues[2].startSeconds).toBeCloseTo(3.2, 9);
  });
});

describe('buildSongSubtitles', () => {
  const songCues = buildSongSubtitles(60);

  it('produces one bilingual cue per line with absolute song timestamps', () => {
    expect(songCues).toHaveLength(52);
    expect(songCues[0].startSeconds).toBeCloseTo(5.27, 2);
    expect(songCues[0].english).toBe('To the tempo of your uptight');
    expect(songCues[0].indonesian).toBe('Dengan irama keteganganmu');
    expect(songCues[51].english).toBe("Please don't call me");
  });

  it('keeps cues sequential across the whole song', () => {
    for (let i = 1; i < songCues.length; i += 1) {
      expect(songCues[i - 1].endSeconds).toBe(songCues[i].startSeconds);
      expect(songCues[i].startSeconds).toBeGreaterThan(songCues[i - 1].startSeconds);
    }
  });
});

describe('renderers', () => {
  it('emits SRT blocks with numbered cues', () => {
    const srt = toSrt(cues);
    expect(srt).toMatch(/^1\n00:00:00,000 --> 00:00:05,183\n/);
    expect(srt).toContain('00:00:05,183 --> 00:00:08,517');
    expect(srt.endsWith('\n')).toBe(true);
  });

  it('emits WebVTT with a header and dot separators', () => {
    const vtt = toVtt(cues);
    expect(vtt.startsWith('WEBVTT\n\n')).toBe(true);
    expect(vtt).toContain('00:00:00.000 --> 00:00:05.183');
  });

  it('renders bilingual cues as two lines', () => {
    const firstBlock = toSrt(cues).split('\n\n')[0];
    expect(firstBlock.split('\n')).toHaveLength(4);
    expect(firstBlock.split('\n')[2]).toContain('Oh golden boy');
    expect(firstBlock.split('\n')[3]).toContain('anak emas');
  });
});
