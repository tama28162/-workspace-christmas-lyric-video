import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type { FC } from 'react';
import { PALETTE, TEXT, TIMING } from '../config';

type LyricLineProps = {
  english: string;
  indonesian: string;
  holdFrames: number;
};

export const LyricLine: FC<LyricLineProps> = ({ english, indonesian, holdFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(frame, 0),
    fps,
    durationInFrames: TIMING.lineEnterFrames,
    config: { damping: 200, mass: 1 },
  });

  const subEnter = spring({
    frame: Math.max(frame - TIMING.translationDelayFrames, 0),
    fps,
    durationInFrames: TIMING.lineEnterFrames,
    config: { damping: 200, mass: 1 },
  });

  const exit = interpolate(
    frame,
    [holdFrames - TIMING.lineExitFrames, holdFrames],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.45, 0, 0.55, 1),
    },
  );

  const translateY = interpolate(enter, [0, 1], [38, 0]);
  const scale = interpolate(enter, [0, 1], [0.965, 1]);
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
            textShadow: PALETTE.textShadow,
            opacity: enter,
            transform: `translateY(${translateY}px) scale(${scale})`,
          }}
        >
          {english}
        </div>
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
      </div>
    </AbsoluteFill>
  );
};
