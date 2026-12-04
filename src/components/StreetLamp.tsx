import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import type { FC } from 'react';
import { FORMATS, PALETTE, formatForSize, streetLightFlicker } from '../config';

export const StreetLamp: FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const format = FORMATS[formatForSize(width, height)];
  const flicker = streetLightFlicker(frame, fps);

  return (
    <AbsoluteFill>
      <svg
        viewBox="0 0 210 600"
        style={{
          position: 'absolute',
          right: `${format.lampRightPercent}%`,
          bottom: format.lampBottomPx,
          width: format.lampWidthPx,
          height: format.lampHeightPx,
          display: 'block',
        }}
      >
        <defs>
          <radialGradient id="lampGlowGrad">
            <stop offset="0%" stopColor={PALETTE.lampCore} stopOpacity={0.9} />
            <stop offset="35%" stopColor={PALETTE.lampGlow} stopOpacity={0.5} />
            <stop offset="100%" stopColor={PALETTE.lampGlow} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="lampConeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PALETTE.lampGlow} stopOpacity={0.34} />
            <stop offset="100%" stopColor={PALETTE.lampGlow} stopOpacity={0.05} />
          </linearGradient>
          <radialGradient id="lampPoolGrad">
            <stop offset="0%" stopColor={PALETTE.lampGlow} stopOpacity={0.5} />
            <stop offset="100%" stopColor={PALETTE.lampGlow} stopOpacity={0} />
          </radialGradient>
        </defs>

        <g opacity={flicker}>
          <circle cx={105} cy={70} r={130} fill="url(#lampGlowGrad)" />
          <polygon points="105,74 30,560 180,560" fill="url(#lampConeGrad)" />
          <ellipse cx={105} cy={552} rx={150} ry={22} fill="url(#lampPoolGrad)" />
          <rect x={95} y={66} width={20} height={8} rx={2} fill={PALETTE.lampCore} />
        </g>

        <g>
          <circle cx={105} cy={22} r={7} fill={PALETTE.lampMetalHighlight} />
          <path d="M89,30 L121,30 L113,12 L97,12 Z" fill={PALETTE.lampMetal} />
          <rect x={83} y={30} width={44} height={10} rx={2} fill={PALETTE.lampMetalHighlight} />
          <rect x={89} y={40} width={32} height={26} rx={3} fill={PALETTE.lampMetal} />
          <rect x={100} y={74} width={10} height={470} fill={PALETTE.lampMetal} />
          <rect
            x={94}
            y={74}
            width={3}
            height={470}
            fill={PALETTE.lampMetalHighlight}
            opacity={0.6}
          />
          <rect x={92} y={150} width={26} height={6} rx={2} fill={PALETTE.lampMetal} />
          <rect x={90} y={524} width={30} height={20} rx={3} fill={PALETTE.lampMetal} />
          <rect x={80} y={544} width={50} height={14} rx={3} fill={PALETTE.lampMetalHighlight} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
