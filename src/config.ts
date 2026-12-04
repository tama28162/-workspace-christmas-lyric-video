export const VIDEO = {
  fps: 60,
  width: 1920,
  height: 1080,
} as const;

const secondsToFrames = (seconds: number): number => Math.round(seconds * VIDEO.fps);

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
  lineEnterFrames: secondsToFrames(0.87),
  lineExitFrames: secondsToFrames(0.8),
  lineTailFrames: secondsToFrames(0.47),
  translationDelayFrames: secondsToFrames(0.27),
  lastLineHoldFrames: secondsToFrames(3.2),
  outroFrames: secondsToFrames(1.4),
} as const;

export type LyricLine = {
  english: string;
  indonesian: string;
  startSeconds: number;
};

export const SEGMENT: readonly LyricLine[] = [
  {
    english: 'Oh golden boy you shined a light on our home',
    indonesian: 'Oh anak emas, kau menerangi rumah kita',
    startSeconds: 82.17,
  },
  {
    english: 'And at your best you were magic we were sold',
    indonesian: 'Dan saat terbaikmu, kau seperti sihir yang membuat kita terpikat',
    startSeconds: 87.35,
  },
  {
    english: "But don't tell em what you told me",
    indonesian: 'Tapi jangan beri tahu mereka apa yang kau katakan padaku',
    startSeconds: 90.69,
  },
];

export const AUDIO = {
  fileName: 'merry-christmas-please-dont-call.mp3',
} as const;

export const lineStartFrame = (index: number): number =>
  secondsToFrames(SEGMENT[index].startSeconds - SEGMENT[0].startSeconds);

export const AUDIO_START_FRAME = secondsToFrames(SEGMENT[0].startSeconds);

export const lineHoldFrames = (index: number): number =>
  index < SEGMENT.length - 1
    ? lineStartFrame(index + 1) - lineStartFrame(index)
    : TIMING.lastLineHoldFrames;

export const lineSequenceFrames = (index: number): number =>
  lineHoldFrames(index) + TIMING.lineTailFrames;

export const SEGMENT_DURATION_IN_FRAMES =
  lineStartFrame(SEGMENT.length - 1) + lineHoldFrames(SEGMENT.length - 1) + TIMING.outroFrames;

export const FLICKER = {
  cycleSeconds: 41 / 30,
  dropoutStartSeconds: 33 / 30,
  dropoutEndSeconds: 36 / 30,
  recoveryEndSeconds: 37 / 30,
  dropoutOpacity: 0.16,
  recoveryOpacity: 0.55,
  breathePeriodSeconds: (2 * Math.PI * 7) / 30,
  breatheDepth: 0.12,
} as const;

export const streetLightFlicker = (frame: number, fps: number): number => {
  const cycle = (frame / fps) % FLICKER.cycleSeconds;
  const dropout =
    cycle >= FLICKER.dropoutStartSeconds && cycle < FLICKER.dropoutEndSeconds
      ? FLICKER.dropoutOpacity
      : cycle < FLICKER.recoveryEndSeconds
        ? FLICKER.recoveryOpacity
        : 1;
  const breathe =
    1 - FLICKER.breatheDepth +
    FLICKER.breatheDepth *
      Math.sin(((frame / fps) / FLICKER.breathePeriodSeconds) * Math.PI * 2);
  return Math.min(1, dropout * breathe);
};

export const SNOW = {
  flakeCount: 64,
  seed: 1912,
  minFallPercentPerSecond: 1.8,
  maxFallPercentPerSecond: 5.4,
  driftPeriodSeconds: (2 * Math.PI * 48) / 30,
} as const;

export const SKY = {
  starCount: 90,
  maxStarHeightPercent: 62,
  twinklePeriodSeconds: (2 * Math.PI * 14) / 30,
  seed: 405,
} as const;

export const LAYOUT = {
  lampRightPercent: 9,
  lampBottomPx: 72,
  lampWidthPx: 210,
  lampHeightPx: 600,
} as const;
