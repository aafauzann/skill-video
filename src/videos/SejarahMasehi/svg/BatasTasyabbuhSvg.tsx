import React from "react";
import { Easing, interpolate } from "remotion";
import { SM_COLORS } from "../constants";

interface Props {
  absTimeSec: number;
  startSec: number;
  size?: number;
}

/**
 * Rich Flash/SWF-style justice scale & antique compass:
 * Dynamically rocking brass beam with weighted sage vs brick pans and a
 * swinging compass needle snapping firmly to North!
 */
export const BatasTasyabbuhSvg: React.FC<Props> = ({
  absTimeSec,
  startSec,
  size = 800,
}) => {
  const t = Math.max(0, absTimeSec - startSec);
  const enter = interpolate(t, [0, 0.7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Lively rocking tilt that visibly breathes
  const tilt = Math.sin(t * 1.9) * 6.5;
  // Compass needle swings energetically then settles straight north
  const needleSpin = Math.sin(t * 3.8) * Math.exp(-t * 0.25) * 65;

  return (
    <svg
      width={size}
      height={size * 0.85}
      viewBox="0 0 520 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", margin: "0 auto", opacity: enter, overflow: "visible" }}
    >
      {/* Subtle arched backdrop */}
      <circle cx="260" cy="220" r="192" fill={SM_COLORS.goldSoft} opacity="0.65" />

      {/* Ground shadow & Pedestal */}
      <ellipse cx="260" cy="396" rx="140" ry="16" fill="rgba(30,29,27,0.12)" />
      <path
        d="M 150 392 L 370 392 L 364 374 L 332 362 L 188 362 L 156 374 Z"
        fill={SM_COLORS.paperCard}
        stroke={SM_COLORS.primary}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Central column */}
      <path
        d="M 244 274 C 250 226 250 182 246 126 L 274 126 C 270 182 270 226 276 274 Z"
        fill={SM_COLORS.gold}
        stroke={SM_COLORS.primary}
        strokeWidth="3.2"
      />
      <rect x="240" y="114" width="40" height="14" rx="6" fill={SM_COLORS.sage} stroke={SM_COLORS.primary} strokeWidth="2.8" />
      <path d="M 260 66 L 242 96 Q 250 110 260 114 Q 270 110 278 96 Z" fill={SM_COLORS.gold} stroke={SM_COLORS.primary} strokeWidth="3" />

      {/* Rocking Balance Beam & Hanging Pans */}
      <g transform={`translate(260 120) rotate(${tilt})`}>
        <path
          d="M -166 10 C -124 2 -84 -20 0 -20 C 84 -20 124 2 166 10 C 170 22 158 26 148 22 C 110 14 78 2 0 2 C -78 2 -110 14 -148 22 C -158 26 -170 22 -166 10 Z"
          fill={SM_COLORS.gold}
          stroke={SM_COLORS.primary}
          strokeWidth="3.2"
        />
        <circle cx="0" cy="-8" r="8" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="3" />

        {/* Left pan: Mubah (Deep Sage) */}
        <g transform={`translate(-156 20) rotate(${-tilt})`}>
          <circle cx="0" cy="0" r="8" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.8" />
          <line x1="0" y1="8" x2="-60" y2="128" stroke={SM_COLORS.primary} strokeWidth="2.8" />
          <line x1="0" y1="8" x2="60" y2="128" stroke={SM_COLORS.primary} strokeWidth="2.8" />
          <line x1="0" y1="8" x2="0" y2="132" stroke={SM_COLORS.goldDeep} strokeWidth="2" />
          {/* Check pill badge resting inside pan */}
          <rect x="-44" y="88" width="88" height="36" rx="18" fill={SM_COLORS.sage} stroke={SM_COLORS.primary} strokeWidth="2.2" />
          <text x="0" y="112" textAnchor="middle" fill="#FDFCF9" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="18" fontWeight="800">
            MUBAH
          </text>
          <path d="M -68 128 C -58 168 58 168 68 128 Z" fill={SM_COLORS.sageSoft} stroke={SM_COLORS.primary} strokeWidth="3.2" />
          <ellipse cx="0" cy="128" rx="68" ry="11" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.8" />
        </g>

        {/* Right pan: Tasyabbuh (Muted Brick) */}
        <g transform={`translate(156 20) rotate(${-tilt})`}>
          <circle cx="0" cy="0" r="8" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.8" />
          <line x1="0" y1="8" x2="-60" y2="128" stroke={SM_COLORS.primary} strokeWidth="2.8" />
          <line x1="0" y1="8" x2="60" y2="128" stroke={SM_COLORS.primary} strokeWidth="2.8" />
          <line x1="0" y1="8" x2="0" y2="132" stroke={SM_COLORS.goldDeep} strokeWidth="2" />
          <rect x="-44" y="88" width="88" height="36" rx="18" fill={SM_COLORS.brick} stroke={SM_COLORS.primary} strokeWidth="2.2" />
          <text x="0" y="112" textAnchor="middle" fill="#FDFCF9" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="18" fontWeight="800">
            HARAM
          </text>
          <path d="M -68 128 C -58 168 58 168 68 128 Z" fill={SM_COLORS.brickSoft} stroke={SM_COLORS.primary} strokeWidth="3.2" />
          <ellipse cx="0" cy="128" rx="68" ry="11" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.8" />
        </g>
      </g>

      {/* Antique Compass Dial at Pedestal */}
      <g transform="translate(260 326)">
        <circle cx="0" cy="0" r="56" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="3.4" />
        <circle cx="0" cy="0" r="46" fill={SM_COLORS.goldSoft} stroke={SM_COLORS.goldDeep} strokeWidth="2" />
        {Array.from({ length: 12 }).map((_, i) => {
          const ang = (i * 30 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={Math.cos(ang) * 36}
              y1={Math.sin(ang) * 36}
              x2={Math.cos(ang) * 45}
              y2={Math.sin(ang) * 45}
              stroke={i % 3 === 0 ? SM_COLORS.sage : SM_COLORS.primary}
              strokeWidth={i % 3 === 0 ? "3" : "1.8"}
            />
          );
        })}
        <g transform={`rotate(${needleSpin})`}>
          <polygon points="0,-36 9,0 0,6 -9,0" fill={SM_COLORS.terracotta} stroke={SM_COLORS.primary} strokeWidth="1.6" />
          <polygon points="0,36 9,0 0,-6 -9,0" fill={SM_COLORS.sage} stroke={SM_COLORS.primary} strokeWidth="1.6" />
        </g>
        <circle cx="0" cy="0" r="6.5" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.4" />
      </g>
    </svg>
  );
};
