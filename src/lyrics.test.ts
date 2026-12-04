import { describe, expect, it } from 'vitest';
import { LRC, parseLrc, translatedLine } from './lyrics';

describe('parseLrc', () => {
  it('converts timestamps to seconds and extracts text', () => {
    const lines = parseLrc('[01:22.17]Oh golden boy you shined a light on our home');
    expect(lines).toEqual([
      {
        startSeconds: 82.17,
        text: 'Oh golden boy you shined a light on our home',
        words: [],
      },
    ]);
  });

  it('parses word tags into word timings and strips them from the text', () => {
    const lines = parseLrc(
      '[01:22.17]<01:22.17>Oh <01:22.23>golden <01:23.53>boy <01:23.73>shined',
    );
    expect(lines).toEqual([
      {
        startSeconds: 82.17,
        text: 'Oh golden boy shined',
        words: [
          { startSeconds: 82.17, text: 'Oh' },
          { startSeconds: 82.23, text: 'golden' },
          { startSeconds: 83.53, text: 'boy' },
          { startSeconds: 83.73, text: 'shined' },
        ],
      },
    ]);
  });

  it('falls back to approximation when word tagging is partial', () => {
    const lines = parseLrc('[01:22.17]<01:22.17>Oh golden boy');
    expect(lines).toEqual([{ startSeconds: 82.17, text: 'Oh golden boy', words: [] }]);
  });

  it('ignores metadata tags and blank lines, and sorts by time', () => {
    const lines = parseLrc('[ti:Title]\n\n[00:07.00]Later\n[00:02.50]Earlier');
    expect(lines).toEqual([
      { startSeconds: 2.5, text: 'Earlier', words: [] },
      { startSeconds: 7, text: 'Later', words: [] },
    ]);
  });

  it('parses the bundled full-song data with monotonic, word-timed lines', () => {
    const lines = parseLrc(LRC);
    expect(lines).toHaveLength(52);
    for (let i = 1; i < lines.length; i += 1) {
      expect(lines[i].startSeconds).toBeGreaterThan(lines[i - 1].startSeconds);
    }
    for (const line of lines) {
      expect(line.words.length).toBeGreaterThan(0);
      expect(line.words[0].startSeconds).toBeGreaterThanOrEqual(line.startSeconds);
      expect(line.words.map((word) => word.text).join(' ')).toBe(line.text);
    }
    expect(lines.map((line) => line.text)).toContain(
      'Oh golden boy you shined a light on our home',
    );
  });

  it('keeps the calibrated segment starts from the rendered master', () => {
    const lines = parseLrc(LRC);
    const segment = lines.filter(
      (line) => line.startSeconds >= 82 - 1e-6 && line.startSeconds < 95,
    );
    expect(segment.map((line) => Math.round(line.startSeconds * 100))).toEqual([
      8217, 8735, 9069, 9298,
    ]);
    expect(segment[0].words.map((word) => Math.round(word.startSeconds * 100))).toEqual([
      8217, 8223, 8253, 8353, 8373, 8408, 8422, 8452, 8472, 8517,
    ]);
  });
});

describe('translatedLine', () => {
  it('returns the Indonesian translation for segment lines', () => {
    expect(translatedLine('Oh golden boy you shined a light on our home')).toBe(
      'Oh anak emas, kau menerangi rumah kita',
    );
  });

  it('covers every bundled lyric line', () => {
    for (const line of parseLrc(LRC)) {
      expect(translatedLine(line.text)).not.toBeNull();
    }
  });
});
