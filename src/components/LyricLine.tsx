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
import { approxSpokenCount, spokenWordCount } from '../karaoke';
import type { KaraokeWord } from '../karaoke';

type LyricLineProps = {
  english: string;
  indonesian: string | null;
  holdFrames: number;
  words: KaraokeWord[];
};

export const LyricLine: FC<LyricLineProps> = ({ english, indonesian, holdFrames, words }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const format = FORMATS[formatForSize(width, height)];
  const availableSeconds = holdFrames / fps;

  const enterDurationFrames = Math.max(
    1,
    Math.round(
      Math.min(TIMING.lineEnterSeconds, availableSeconds * TIMING.rapidEnterHoldShare) * fps,
    ),
  );
  const exitDurationFrames = Math.max(
    1,
    Math.round(
      Math.min(TIMING.lineExitSeconds, availableSeconds * TIMING.rapidExitHoldShare) * fps,
    ),
  );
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

  const englishWords = english.split(' ');
  const spokenCount =
    words.length > 0
      ? spokenWordCount(words, frame)
      : approxSpokenCount(english, frame, holdFrames);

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
          {englishWords.map((word, index) => (
            <span
              key={`${index}-${word}`}
              style={{ color: index < spokenCount ? PALETTE.textPrimary : PALETTE.textFuture }}
            >
              {index < englishWords.length - 1 ? `${word} ` : word}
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
