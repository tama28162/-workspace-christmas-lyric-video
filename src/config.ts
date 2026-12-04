export const VIDEO = {
  fps: 60,
} as const;

export const FORMATS = {
  landscape: {
    width: 1920,
    height: 1080,
    primaryFontSizePx: 72,
    secondaryFontSizePx: 32,
    maxWidthPercent: 74,
    lampWidthPx: 210,
    lampHeightPx: 600,
    lampBottomPx: 72,
    lampRightPercent: 9,
    moonSizePercent: 4.8,
    moonTopPercent: 17,
    moonLeftPercent: 19.8,
  },
  portrait: {
    width: 1080,
    height: 1920,
    primaryFontSizePx: 52,
    secondaryFontSizePx: 26,
    maxWidthPercent: 86,
    lampWidthPx: 130,
    lampHeightPx: 380,
    lampBottomPx: 48,
    lampRightPercent: 6,
    moonSizePercent: 7.5,
    moonTopPercent: 12,
    moonLeftPercent: 22,
  },
} as const;

export type VideoFormatName = keyof typeof FORMATS;

export const formatForSize = (width: number, height: number): VideoFormatName =>
  width >= height ? 'landscape' : 'portrait';

export const AUDIO = {
  fileName: 'merry-christmas-please-dont-call.mp3',
  latencyMs: 0,
  durationSeconds: 199.52,
} as const;

export const MUSIC = {
  bpm: 112,
  pulseScalePercent: 0.015,
} as const;

export const CAMERA = {
  pushInScale: 0.035,
  originXPercent: 50,
  originYPercent: 58,
} as const;

export const MOOD = {
  windowDimFloor: 0.12,
  windowFadeStartPercent: 0.15,
  windowFadeSpanPercent: 0.65,
  windowFadeDurationPercent: 0.2,
  keepLitWindowCount: 2,
  skyDarkenMaxOpacity: 0.16,
} as const;

export const TIMING = {
  lineEnterSeconds: 0.87,
  lineExitSeconds: 0.8,
  lineTailSeconds: 0.47,
  translationDelaySeconds: 0.27,
  lastLineHoldSeconds: 3.2,
  outroSeconds: 1.4,
  rapidEnterHoldShare: 0.45,
  rapidExitHoldShare: 0.3,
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
  lampGlowRgb: '255, 196, 107',
  lampCore: '#ffe9c4',
  lampMetal: '#131b2b',
  lampMetalHighlight: '#26324a',
  windowLight: '#f0b46a',
  flake: '#e8eefb',
  textPrimary: '#f4f1ea',
  textFuture: '#5d6a82',
  textSecondary: '#93a1b8',
  textShadow: '0 2px 26px rgba(3, 6, 14, 0.9)',
  outroFade: '#000000',
} as const;

export const TEXT = {
  primaryFontWeight: 600,
  secondaryFontWeight: 400,
  letterSpacingEm: 0.01,
  translationMarginTopPx: 26,
} as const;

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
      : cycle >= FLICKER.dropoutEndSeconds && cycle < FLICKER.recoveryEndSeconds
        ? FLICKER.recoveryOpacity
        : 1;
  const breathe =
    1 -
    FLICKER.breatheDepth +
    FLICKER.breatheDepth * Math.sin((frame / fps / FLICKER.breathePeriodSeconds) * Math.PI * 2);
  return Math.min(1, dropout * breathe);
};

export const SNOW = {
  driftPeriodSeconds: (2 * Math.PI * 48) / 30,
  sizePxMin: 2,
  sizePxMax: 6,
  opacityMin: 0.25,
  opacityMax: 0.7,
  speedPercentPerSecondMin: 1.8,
  speedPercentPerSecondMax: 5.4,
  driftPxMin: 10,
  driftPxMax: 26,
  layers: [
    {
      flakeCount: 40,
      seed: 1912,
      sizeScale: 0.65,
      speedScale: 0.55,
      opacityScale: 0.7,
      driftScale: 0.7,
    },
    {
      flakeCount: 24,
      seed: 4711,
      sizeScale: 1,
      speedScale: 1,
      opacityScale: 1,
      driftScale: 1,
    },
  ],
} as const;

export const SKY = {
  starCount: 90,
  maxStarHeightPercent: 55,
  twinklePeriodSeconds: (2 * Math.PI * 14) / 30,
  seed: 405,
} as const;
