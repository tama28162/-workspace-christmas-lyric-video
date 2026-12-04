import { describe, expect, it } from 'vitest';
import { approxSpokenCount, spokenWordCount } from './karaoke';
import type { KaraokeWord } from './karaoke';

const WORDS: KaraokeWord[] = [
  { text: 'Oh', startFrame: 0 },
  { text: 'golden', startFrame: 4 },
  { text: 'boy', startFrame: 22 },
];

describe('spokenWordCount', () => {
  it('counts words whose start frame has been reached', () => {
    expect(spokenWordCount(WORDS, 0)).toBe(1);
    expect(spokenWordCount(WORDS, 3)).toBe(1);
    expect(spokenWordCount(WORDS, 4)).toBe(2);
    expect(spokenWordCount(WORDS, 21)).toBe(2);
    expect(spokenWordCount(WORDS, 22)).toBe(3);
  });

  it('returns no spoken words before the first start frame', () => {
    expect(spokenWordCount(WORDS, -1)).toBe(0);
  });
});

describe('approxSpokenCount', () => {
  it('reveals words proportionally to their length across the hold', () => {
    expect(approxSpokenCount('Oh golden boy', 0, 60)).toBe(0);
    expect(approxSpokenCount('Oh golden boy', 59, 60)).toBe(2);
    expect(approxSpokenCount('Oh golden boy', 60, 60)).toBe(3);
  });

  it('speaks everything once the hold has elapsed', () => {
    expect(approxSpokenCount('Oh golden boy', 120, 60)).toBe(3);
  });
});
