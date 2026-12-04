import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type { FC } from 'react';
import {
  FORMATS,
  MUSIC,
  PALETTE,
  TEXT,
  TIMING,
  formatForSize,
  streetLightFlicker,
} from '../config';
import { FONT_FAMILIES } from '../fonts';

type LyricLineProps = {
  english: string;
  indonesian: string | null;
  holdFrames: number;
};

export const LyricLine: FC<LyricLineProps> = ({ english, indonesian, holdFrames }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const format = FORMATS[formatForSize(width, height)];

  const enterDurationFrames = Math.round(TIMING.lineEnterSeconds * fps);
  const exitDurationFrames = Math.round(TIMING.lineExitSeconds * fps);
  const subDelayFrames = Math.round(TIMING.translationDelaySeconds * fps);

  const enter = spring({
    frame: Math.max(frame, 0),
    fps,
    durationInFrames: enterDurationFrames,
    config: { damping: 200, mass: 1 },
  });

  const subEnter = spring({
    frame: Math.max(frame - subDelayFrames, 0),
    fps,
    durationInFrames: enterDurationFrames,
    config: { damping: 200, mass: 1 },
  });

  const exit = interpolate(frame, [holdFrames - exitDurationFrames, holdFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.45, 0, 0.55, 1),
  });

  const flicker = streetLightFlicker(frame, fps);
  const glow = 1 - flicker;
  const englishShadow = `${PALETTE.textShadow}, 0 0 ${Math.round(
    10 + 26 * glow,
  )}px rgba(${PALETTE.lampGlowRgb}, ${(0.3 * glow).toFixed(3)})`;

  const beatPhase = (((frame / fps) * MUSIC.bpm) / 60) % 1;
  const pulse = 1 + MUSIC.pulseScalePercent * Math.pow(1 - beatPhase, 3);

  const translateY = interpolate(enter, [0, 1], [38, 0]);
  const scale = interpolate(enter, [0, 1], [0.965, 1]) * pulse;
  const subTranslateY = interpolate(subEnter, [0, 1], [22, 0]);

  const words = english.split(' ');
  const weights = words.map((word) => word.length + 1);
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  const spokenProgress = Math.min(frame / holdFrames, 1);
  let spokenCount = 0;
  let weightAccumulator = 0;
  for (let index = 0; index < words.length; index += 1) {
    weightAccumulator += weights[index];
    if (weightAccumulator / totalWeight <= spokenProgress + 1e-9) {
      spokenCount = index + 1;
    } else {
      break;
    }
  }

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity: exit,
      }}
    >
      <div
        style={{
          textAlign: 'center',
          maxWidth: `${format.maxWidthPercent}%`,
          padding: '0 2%',
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILIES.primary,
            fontWeight: TEXT.primaryFontWeight,
            fontSize: format.primaryFontSizePx,
            letterSpacing: `${TEXT.letterSpacingEm}em`,
            lineHeight: 1.25,
            color: PALETTE.textPrimary,
            textShadow: englishShadow,
            opacity: enter,
            transform: `translateY(${translateY}px) scale(${scale})`,
          }}
        >
          {words.map((word, index) => (
            <span
              key={`${index}-${word}`}
              style={{ color: index < spokenCount ? PALETTE.textPrimary : PALETTE.textFuture }}
            >
              {index < words.length - 1 ? `${word} ` : word}
            </span>
          ))}
        </div>
        {indonesian === null ? null : (
          <div
            style={{
              marginTop: TEXT.translationMarginTopPx,
              fontFamily: FONT_FAMILIES.secondary,
              fontWeight: TEXT.secondaryFontWeight,
              fontSize: format.secondaryFontSizePx,
              letterSpacing: `${TEXT.letterSpacingEm}em`,
              lineHeight: 1.4,
              color: PALETTE.textSecondary,
              textShadow: PALETTE.textShadow,
              opacity: subEnter,
              transform: `translateY(${subTranslateY}px)`,
            }}
          >
            {indonesian}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
