import { describe, expect, it } from 'vitest';
import { LRC, parseLrc, translatedLine } from './lyrics';

describe('parseLrc', () => {
  it('converts timestamps to seconds and extracts text', () => {
    const lines = parseLrc('[01:22.17]Oh golden boy you shined a light on our home');
    expect(lines).toEqual([
      { startSeconds: 82.17, text: 'Oh golden boy you shined a light on our home' },
    ]);
  });

  it('ignores metadata tags and blank lines, and sorts by time', () => {
    const lines = parseLrc('[ti:Title]\n\n[00:07.00]Later\n[00:02.50]Earlier');
    expect(lines).toEqual([
      { startSeconds: 2.5, text: 'Earlier' },
      { startSeconds: 7, text: 'Later' },
    ]);
  });

  it('parses the bundled song data with verified lines in order', () => {
    const lines = parseLrc(LRC);
    expect(lines.length).toBeGreaterThan(10);
    for (let i = 1; i < lines.length; i += 1) {
      expect(lines[i].startSeconds).toBeGreaterThan(lines[i - 1].startSeconds);
    }
    expect(lines.map((line) => line.text)).toContain(
      'Oh golden boy you shined a light on our home',
    );
  });
});

describe('translatedLine', () => {
  it('returns the Indonesian translation for segment lines', () => {
    expect(translatedLine('Oh golden boy you shined a light on our home')).toBe(
      'Oh anak emas, kau menerangi rumah kita',
    );
  });

  it('returns null for lines without a translation', () => {
    expect(translatedLine('Just you and your anger')).toBeNull();
  });
});
