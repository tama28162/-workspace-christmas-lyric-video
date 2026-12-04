export const VIDEO = {
  fps: 30,
  width: 1920,
  height: 1080,
} as const;

export const PALETTE = {
  skyTop: '#04070f',
  skyHorizon: '#111c2e',
  moon: '#cdd8ee',
  star: '#d9e4ff',
  silhouette: '#0a101c',
  snowGroundLit: '#8d9cb4',
  snowGroundShade: '#3a465c',
  lampGlow: '#ffc46b',
  lampCore: '#ffe9c4',
  lampMetal: '#131b2b',
  lampMetalHighlight: '#26324a',
  windowLight: '#f0b46a',
  flake: '#e8eefb',
  textPrimary: '#f4f1ea',
  textSecondary: '#93a1b8',
  textShadow: '0 2px 26px rgba(3, 6, 14, 0.9)',
} as const;

export const TEXT = {
  primary: {
    fontFamily: 'Georgia, "Times New Roman", serif',
    fontWeight: 500,
    fontSizePx: 64,
  },
  secondary: {
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    fontWeight: 400,
    fontSizePx: 30,
  },
  letterSpacingEm: 0.01,
  maxWidthPercent: 74,
  translationMarginTopPx: 26,
} as const;

export const TIMING = {
  introFrames: 36,
  lineEnterFrames: 26,
  lineExitFrames: 24,
  lineHoldFrames: 96,
  lineDelayFrames: 14,
  translationDelayFrames: 8,
  outroFrames: 42,
} as const;

export type LyricLine = {
  english: string;
  indonesian: string;
};

export const SEGMENT: readonly LyricLine[] = [
  {
    english: 'Oh golden boy you shined a light on our home',
    indonesian: 'Oh anak emas, kau menerangi rumah kita',
  },
  {
    english: 'And at your best you were magic we were sold',
    indonesian: 'Dan saat terbaikmu, kau seperti sihir yang membuat kita terpikat',
  },
  {
    english: "But don't tell em what you told me",
    indonesian: 'Tapi jangan beri tahu mereka apa yang kau katakan padaku',
  },
];

export const LINE_SEQUENCE_FRAMES = TIMING.lineHoldFrames + TIMING.lineDelayFrames;

export const lineStartFrame = (index: number): number =>
  TIMING.introFrames + index * LINE_SEQUENCE_FRAMES;

export const SEGMENT_DURATION_IN_FRAMES =
  lineStartFrame(SEGMENT.length - 1) + TIMING.lineHoldFrames + TIMING.outroFrames;

export const FLICKER = {
  cycleFrames: 41,
  dropoutStartFrame: 33,
  dropoutEndFrame: 35,
  dropoutOpacity: 0.16,
  recoveryOpacity: 0.55,
  breathePeriodFrames: 7,
  breatheDepth: 0.12,
} as const;

export const streetLightFlicker = (frame: number): number => {
  const cycle = frame % FLICKER.cycleFrames;
  const dropout =
    cycle >= FLICKER.dropoutStartFrame && cycle <= FLICKER.dropoutEndFrame
      ? FLICKER.dropoutOpacity
      : cycle === FLICKER.dropoutEndFrame + 1
        ? FLICKER.recoveryOpacity
        : 1;
  const breathe =
    1 - FLICKER.breatheDepth +
    FLICKER.breatheDepth * Math.sin(frame / FLICKER.breathePeriodFrames);
  return Math.min(1, dropout * breathe);
};

export const SNOW = {
  flakeCount: 64,
  seed: 1912,
} as const;

export const SKY = {
  starCount: 90,
  maxStarHeightPercent: 62,
  twinklePeriodFrames: 14,
  seed: 405,
} as const;

export const LAYOUT = {
  lampRightPercent: 9,
  lampBottomPx: 72,
  lampWidthPx: 210,
  lampHeightPx: 600,
} as const;
