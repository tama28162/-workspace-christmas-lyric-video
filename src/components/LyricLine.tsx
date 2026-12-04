import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type { FC } from 'react';
import { MUSIC, PALETTE, TEXT, TIMING, streetLightFlicker } from '../config';

type LyricLineProps = {
  english: string;
  indonesian: string | null;
  holdFrames: number;
};

export const LyricLine: FC<LyricLineProps> = ({ english, indonesian, holdFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity: exit,
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: `${TEXT.maxWidthPercent}%`, padding: '0 2%' }}>
        <div
          style={{
            fontFamily: TEXT.primary.fontFamily,
            fontWeight: TEXT.primary.fontWeight,
            fontSize: TEXT.primary.fontSizePx,
            letterSpacing: `${TEXT.letterSpacingEm}em`,
            lineHeight: 1.25,
            color: PALETTE.textPrimary,
            textShadow: englishShadow,
            opacity: enter,
            transform: `translateY(${translateY}px) scale(${scale})`,
          }}
        >
          {english}
        </div>
        {indonesian === null ? null : (
          <div
            style={{
              marginTop: TEXT.translationMarginTopPx,
              fontFamily: TEXT.secondary.fontFamily,
              fontWeight: TEXT.secondary.fontWeight,
              fontSize: TEXT.secondary.fontSizePx,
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
