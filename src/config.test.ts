import { describe, expect, it } from 'vitest';
import { FLICKER, streetLightFlicker } from './config';
import { createSeededRandom } from './random';

describe('streetLightFlicker', () => {
  it('stays within [0, 1] and is deterministic', () => {
    for (const fps of [30, 60]) {
      for (let frame = 0; frame < 1000; frame += 1) {
        const value = streetLightFlicker(frame, fps);
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
        expect(value).toBe(streetLightFlicker(frame, fps));
      }
    }
  });

  it('is wall-clock equivalent across frame rates', () => {
    expect(streetLightFlicker(66, 60)).toBeCloseTo(streetLightFlicker(33, 30), 12);
    expect(streetLightFlicker(198, 60)).toBeCloseTo(streetLightFlicker(99, 30), 12);
  });

  it('dips to the dropout level inside the dropout window', () => {
    const frame = Math.round(FLICKER.dropoutStartSeconds * 60);
    expect(streetLightFlicker(frame, 60)).toBeLessThan(FLICKER.dropoutOpacity + 0.01);
    expect(streetLightFlicker(0, 60)).toBeGreaterThan(0.8);
  });
});

describe('createSeededRandom', () => {
  it('reproduces the same sequence for the same seed', () => {
    const a = createSeededRandom(1912);
    const b = createSeededRandom(1912);
    const sequenceA = Array.from({ length: 16 }, () => a());
    const sequenceB = Array.from({ length: 16 }, () => b());
    expect(sequenceA).toEqual(sequenceB);
    for (const value of sequenceA) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });
});
