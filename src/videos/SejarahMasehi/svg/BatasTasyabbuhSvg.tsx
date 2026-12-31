import React from "react";
import { SM_COLORS } from "../constants";
import { dashStyle, drawProgress } from "./drawUtils";

interface Props {
  absTimeSec: number;
  startSec: number;
  size?: number;
}

/**
 * Programmatic monoline SVG inspired by references/05_batas_tasyabbuh.png:
 * Classic balanced scale of justice with ornate finial, triple-chain pans,
 * turned column pedestal, and antique compass rose dial at the base.
 */
export const BatasTasyabbuhSvg: React.FC<Props> = ({
  absTimeSec,
  startSec,
  size = 430,
}) => {
  const pPillar = drawProgress(absTimeSec, startSec, 1.0);
  const pBeam = drawProgress(absTimeSec, startSec + 0.3, 1.1);
  const pCompass = drawProgress(absTimeSec, startSec + 0.55, 1.0);

  // Subtle living tilt that settles near balanced equilibrium
  const tilt = Math.sin((absTimeSec - startSec) * 1.2) * 1.6;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 500 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", margin: "0 auto", overflow: "visible" }}
    >
      {/* Ornate Base & Pillar */}
      <g opacity={Math.min(1, pPillar * 1.4)}>
        {/* Stepped pedestal */}
        <path
          d="M 162 396 L 338 396 L 338 386 L 324 386 L 324 374 L 298 366 L 202 366 L 176 374 L 176 386 L 162 386 Z"
          fill={SM_COLORS.paperCard}
          stroke={SM_COLORS.primary}
          strokeWidth="2.1"
          strokeLinejoin="round"
          {...dashStyle(520, pPillar)}
        />
        {/* Turned central column */}
        <path
          d="M 234 294 C 242 252 243 212 240 162 L 260 162 C 257 212 258 252 266 294 Z"
          fill={SM_COLORS.paperCard}
          stroke={SM_COLORS.primary}
          strokeWidth="2.1"
          {...dashStyle(320, pPillar)}
        />
        <line x1="250" y1="176" x2="250" y2="278" stroke={SM_COLORS.gold} strokeWidth="1.5" opacity={0.85 * pPillar} />
        {/* Collars */}
        <rect x="236" y="150" width="28" height="12" rx="5" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2" />
        <rect x="238" y="284" width="24" height="10" rx="4" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.9" />
        {/* Finial lotus crown */}
        <path
          d="M 250 100 L 236 122 Q 242 134 250 138 Q 258 134 264 122 Z"
          fill={SM_COLORS.paperCard}
          stroke={SM_COLORS.primary}
          strokeWidth="2"
        />
        <path d="M 250 112 L 244 124 L 250 132 L 256 124 Z" stroke={SM_COLORS.gold} strokeWidth="1.4" />
      </g>

      {/* Floral gold flourishes beside column */}
      <g opacity={pBeam} stroke={SM_COLORS.gold} strokeWidth="1.4" fill="none">
        <path d="M 236 172 Q 214 176 208 192 Q 220 192 228 182" />
        <path d="M 264 172 Q 286 176 292 192 Q 280 192 272 182" />
        <path d="M 188 358 Q 162 354 150 370 Q 166 378 184 366" />
        <path d="M 312 358 Q 338 354 350 370 Q 334 378 316 366" />
      </g>

      {/* Balance Beam + Hanging Chains & Pans */}
      <g transform={`translate(250 156) rotate(${tilt})`} opacity={Math.min(1, pBeam * 1.4)}>
        {/* Curved beam */}
        <path
          d="M -126 6 C -96 2 -68 -18 0 -18 C 68 -18 96 2 126 6 C 128 14 120 18 114 14 C 86 10 62 -2 0 -2 C -62 -2 -86 10 -114 14 C -120 18 -128 14 -126 6 Z"
          fill={SM_COLORS.paperCard}
          stroke={SM_COLORS.primary}
          strokeWidth="2.1"
          {...dashStyle(560, pBeam)}
        />
        <circle cx="0" cy="-9" r="5" fill={SM_COLORS.paperBase} stroke={SM_COLORS.gold} strokeWidth="1.8" />
        {/* End hooks + pans */}
        {[-120, 120].map((hx, idx) => (
          <g key={idx} transform={`translate(${hx} 14) rotate(${-tilt})`}>
            <circle cx="0" cy="0" r="6" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.8" />
            {/* Triple chains */}
            <line x1="0" y1="6" x2="-46" y2="112" stroke={SM_COLORS.primary} strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1="0" y1="6" x2="46" y2="112" stroke={SM_COLORS.primary} strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1="0" y1="6" x2="0" y2="118" stroke={SM_COLORS.primary} strokeWidth="1.4" strokeDasharray="4 3" opacity="0.7" />
            {/* Pan bowl */}
            <path
              d="M -52 112 C -46 144 46 144 52 112 Z"
              fill={SM_COLORS.paperCard}
              stroke={SM_COLORS.primary}
              strokeWidth="2.1"
            />
            <ellipse cx="0" cy="112" rx="52" ry="9" fill={SM_COLORS.paperBase} stroke={SM_COLORS.primary} strokeWidth="1.9" />
            <ellipse cx="0" cy="112" rx="44" ry="5.5" stroke={SM_COLORS.gold} strokeWidth="1.1" opacity="0.8" />
          </g>
        ))}
      </g>

      {/* Classic Compass Dial at Base */}
      <g transform="translate(250 338)" opacity={pCompass}>
        <circle cx="0" cy="0" r="46" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.2" />
        <circle cx="0" cy="0" r="39" stroke={SM_COLORS.primary} strokeWidth="1.3" />
        {/* Compass degree ticks */}
        {Array.from({ length: 12 }).map((_, i) => {
          const ang = (i * 30 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={Math.cos(ang) * 32}
              y1={Math.sin(ang) * 32}
              x2={Math.cos(ang) * 38}
              y2={Math.sin(ang) * 38}
              stroke={i % 3 === 0 ? SM_COLORS.gold : SM_COLORS.primary}
              strokeWidth={i % 3 === 0 ? "2" : "1.2"}
            />
          );
        })}
        {/* 8-point compass rose */}
        <polygon points="0,-28 7,-7 28,0 7,7 0,28 -7,7 -28,0 -7,-7" fill={SM_COLORS.paperBase} stroke={SM_COLORS.primary} strokeWidth="1.5" />
        {/* Golden north needle */}
        <polygon points="0,-28 6,0 0,6 -6,0" fill={SM_COLORS.gold} stroke={SM_COLORS.primary} strokeWidth="1.2" />
        <circle cx="0" cy="0" r="4.5" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.6" />
        {/* Open compass lid ring below */}
        <ellipse cx="0" cy="54" rx="42" ry="11" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.8" />
      </g>
    </svg>
  );
};
