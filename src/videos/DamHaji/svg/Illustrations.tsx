import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { DH_COLORS } from "../constants";

/**
 * Animated 2D editorial illustration: Idul Adha surplus vs shortage balance.
 */
export const MeatDistributionSvg: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sway = Math.sin(frame / (fps * 0.9)) * 4;
  const tilt = interpolate(Math.sin(absTimeSec * 1.1), [-1, 1], [-5, 5]);

  return (
    <svg viewBox="0 0 820 460" style={{ width: 820, maxWidth: "100%", height: "auto" }}>
      {/* Soft warm arch backdrop */}
      <path
        d="M 110 410 L 110 210 A 300 185 0 0 1 710 210 L 710 410 Z"
        fill={DH_COLORS.goldSoft}
        stroke={DH_COLORS.gold}
        strokeWidth="3"
        opacity="0.7"
      />
      {/* Crescent moon accent */}
      <path
        d="M 426 88 A 28 28 0 1 0 426 142 A 22 22 0 1 1 426 88 Z"
        fill={DH_COLORS.gold}
        transform={`translate(0 ${sway * 0.5})`}
      />
      {/* Ground line */}
      <line x1="90" y1="410" x2="730" y2="410" stroke={DH_COLORS.primary} strokeWidth="4" strokeLinecap="round" />

      {/* Central balance pillar */}
      <rect x="402" y="180" width="16" height="230" rx="8" fill={DH_COLORS.primary} />
      <polygon points="365,410 455,410 442,382 378,382" fill={DH_COLORS.gold} stroke={DH_COLORS.primary} strokeWidth="3" />
      <circle cx="410" cy="180" r="14" fill={DH_COLORS.sage} stroke={DH_COLORS.paperCard} strokeWidth="4" />

      {/* Tilting beam */}
      <g transform={`rotate(${tilt} 410 180)`}>
        <line x1="190" y1="180" x2="630" y2="180" stroke={DH_COLORS.primary} strokeWidth="9" strokeLinecap="round" />
        {/* Left pan: Melimpah */}
        <line x1="205" y1="180" x2="170" y2="270" stroke={DH_COLORS.primaryMuted} strokeWidth="3" />
        <line x1="205" y1="180" x2="240" y2="270" stroke={DH_COLORS.primaryMuted} strokeWidth="3" />
        <path d="M 140 270 Q 205 316 270 270 Z" fill={DH_COLORS.sage} stroke={DH_COLORS.primary} strokeWidth="3" />
        {/* Stacked parcel boxes */}
        <rect x="160" y="232" width="42" height="36" rx="6" fill={DH_COLORS.gold} stroke={DH_COLORS.primary} strokeWidth="2.5" />
        <rect x="206" y="232" width="42" height="36" rx="6" fill={DH_COLORS.terracotta} stroke={DH_COLORS.primary} strokeWidth="2.5" />
        <rect x="182" y="196" width="44" height="36" rx="6" fill={DH_COLORS.paperCard} stroke={DH_COLORS.primary} strokeWidth="2.5" />
        <text x="205" y="346" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="800" fill={DH_COLORS.sage}>
          MELIMPAH
        </text>

        {/* Right pan: Kekurangan */}
        <line x1="615" y1="180" x2="580" y2="270" stroke={DH_COLORS.primaryMuted} strokeWidth="3" />
        <line x1="615" y1="180" x2="650" y2="270" stroke={DH_COLORS.primaryMuted} strokeWidth="3" />
        <path d="M 550 270 Q 615 316 680 270 Z" fill={DH_COLORS.brickSoft} stroke={DH_COLORS.brick} strokeWidth="3" />
        <circle cx="615" cy="248" r="14" fill="none" stroke={DH_COLORS.brick} strokeWidth="3" strokeDasharray="6 6" />
        <text x="615" y="346" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="800" fill={DH_COLORS.brick}>
          KEKURANGAN
        </text>
      </g>
    </svg>
  );
};

/**
 * Animated 2D Ka'bah & Tanah Haram sacred boundary illustration.
 */
export const KaabahHaramSvg: React.FC<{ absTimeSec: number; showBoundary?: boolean }> = ({
  absTimeSec,
  showBoundary = true,
}) => {
  const pulse = 1 + 0.04 * Math.sin(absTimeSec * 2.4);

  return (
    <svg viewBox="0 0 820 430" style={{ width: 820, maxWidth: "100%", height: "auto" }}>
      {/* Sacred Haram boundary rings */}
      {showBoundary && (
        <g transform={`translate(410 230) scale(${pulse}) translate(-410 -230)`}>
          <ellipse cx="410" cy="235" rx="310" ry="150" fill={DH_COLORS.sageSoft} opacity="0.55" />
          <ellipse
            cx="410"
            cy="235"
            rx="290"
            ry="136"
            fill="none"
            stroke={DH_COLORS.sage}
            strokeWidth="4"
            strokeDasharray="16 10"
          />
        </g>
      )}
      <ellipse cx="410" cy="235" rx="200" ry="92" fill={DH_COLORS.paperCard} stroke={DH_COLORS.gold} strokeWidth="3" />

      {/* Ka'bah isometric cube */}
      <g transform="translate(0, -10)">
        {/* Top face */}
        <polygon points="410,108 505,152 410,196 315,152" fill="#2A2825" stroke={DH_COLORS.primary} strokeWidth="3" />
        {/* Left face */}
        <polygon points="315,152 410,196 410,300 315,256" fill="#1E1D1B" stroke={DH_COLORS.primary} strokeWidth="3" />
        {/* Right face */}
        <polygon points="505,152 410,196 410,300 505,256" fill="#282623" stroke={DH_COLORS.primary} strokeWidth="3" />
        {/* Golden Kiswah belt (Hizam) */}
        <polygon points="315,188 410,232 410,247 315,203" fill={DH_COLORS.gold} />
        <polygon points="505,188 410,232 410,247 505,203" fill="#D9BE82" />
        {/* Golden door */}
        <polygon points="444,234 468,223 468,274 444,285" fill={DH_COLORS.gold} stroke="#6F511F" strokeWidth="2" />
      </g>

      {/* Boundary label pill */}
      <rect x="275" y="348" width="270" height="44" rx="22" fill={DH_COLORS.sage} />
      <text x="410" y="377" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="800" fill="#FDFCF9" letterSpacing="1.5">
        BATAS TANAH HARAM
      </text>
    </svg>
  );
};

/**
 * Animated caravan silhouette for Haji Wada' (100 unta hadyu).
 */
export const HadyuCaravanSvg: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const drift = Math.sin(absTimeSec * 1.4) * 14;
  const bob1 = Math.abs(Math.sin(absTimeSec * 3.2)) * -4;
  const bob2 = Math.abs(Math.sin(absTimeSec * 3.2 + 1.1)) * -4;
  const bob3 = Math.abs(Math.sin(absTimeSec * 3.2 + 2.2)) * -4;

  const Camel = ({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) => (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M -36 16 C -30 -4, -14 -26, 2 -12 C 12 -22, 24 -12, 34 -4 L 46 -22 C 50 -28, 60 -28, 62 -20 C 60 -16, 52 -14, 48 -8 L 38 14 L 38 42 L 30 42 L 30 22 L 10 22 L 10 42 L 2 42 L 2 22 L -18 22 L -18 42 L -26 42 L -26 20 Z"
        fill={DH_COLORS.primary}
      />
      <rect x="-8" y="-18" width="24" height="10" rx="5" fill={DH_COLORS.gold} />
    </g>
  );

  return (
    <svg viewBox="0 0 820 340" style={{ width: 820, maxWidth: "100%", height: "auto" }}>
      {/* Warm desert sun */}
      <circle cx="640" cy="106" r="58" fill={DH_COLORS.gold} opacity="0.35" />
      <circle cx="640" cy="106" r="40" fill={DH_COLORS.gold} opacity="0.65" />

      {/* Dunes */}
      <path d="M 0 250 Q 220 175 450 245 T 820 230 L 820 340 L 0 340 Z" fill={DH_COLORS.goldSoft} />
      <path d="M 0 278 Q 260 228 520 276 T 820 264 L 820 340 L 0 340 Z" fill="#E6DAC2" />

      {/* Stylized caravans */}
      <g transform={`translate(${drift} 0)`}>
        <Camel x={220} y={228 + bob1} scale={1.1} />
        <Camel x={390} y={222 + bob2} scale={1.25} />
        <Camel x={570} y={228 + bob3} scale={1.1} />
      </g>

      <rect x="245" y="276" width="330" height="44" rx="22" fill={DH_COLORS.sage} />
      <text x="410" y="305" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="800" fill="#FDFCF9" letterSpacing="1.2">
        100 UNTA HADYU • HAJI WADA'
      </text>
    </svg>
  );
};
