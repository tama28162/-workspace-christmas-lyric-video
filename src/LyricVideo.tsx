import React from 'react';
import { interpolate, useCurrentFrame, Audio, staticFile } from 'remotion';
import { Background } from './Background';
import { LYRICS_DATA, LyricLine } from './lyrics';

const LyricDisplay: React.FC<{ line: LyricLine }> = ({ line }) => {
  const frame = useCurrentFrame();

  if (frame < line.startFrame || frame >= line.endFrame) {
    return null;
  }

  // Animasi In & Out (15 frames = 0.5 detik)
  const animDuration = 15;
  const progressIn = interpolate(
    frame,
    [line.startFrame, line.startFrame + animDuration],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  const progressOut = interpolate(
    frame,
    [line.endFrame - animDuration, line.endFrame],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const opacity = Math.min(progressIn, progressOut);
  const translateY = interpolate(progressIn, [0, 1], [30, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 80px', // Mobile Safe Area
        textAlign: 'center',
        opacity,
        transform: `translateY(${translateY}px)`,
        boxSizing: 'border-box',
      }}
    >
      {/* English Lyrics (Utama) */}
      <h1
        style={{
          fontFamily:
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Cinzel", Georgia, serif',
          fontSize: line.en.length > 35 ? '60px' : '72px',
          fontWeight: 700,
          lineHeight: 1.25,
          color: '#FAF7F2',
          margin: '0 0 24px 0',
          textShadow:
            '0 4px 20px rgba(0, 0, 0, 0.9), 0 0 10px rgba(255, 235, 190, 0.3)',
          letterSpacing: '-0.5px',
          wordWrap: 'break-word',
          maxWidth: '100%',
        }}
      >
        {line.en}
      </h1>

      {/* Indonesian Translation (Pendamping) */}
      <p
        style={{
          fontFamily:
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          fontSize: line.id_text.length > 45 ? '34px' : '40px',
          fontWeight: 400,
          fontStyle: 'italic',
          lineHeight: 1.4,
          color: 'rgba(235, 240, 245, 0.82)',
          margin: 0,
          textShadow: '0 2px 14px rgba(0, 0, 0, 0.85)',
          maxWidth: '90%',
          wordWrap: 'break-word',
        }}
      >
        {line.id_text}
      </p>
    </div>
  );
};

export const LyricVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Blackout fade-out di akhir video (F1260 - F1290)
  const masterFadeOut = interpolate(frame, [1260, 1290], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        position: 'relative',
        opacity: masterFadeOut,
      }}
    >
      {/* Opsional: Pasang audio lokal di public/song.mp3 */}
      {/* <Audio src={staticFile('song.mp3')} /> */}

      <Background />

      {LYRICS_DATA.map((line) => (
        <LyricDisplay key={line.id} line={line} />
      ))}
    </div>
  );
};
