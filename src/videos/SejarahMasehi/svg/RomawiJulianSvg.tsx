import React from "react";
import { SM_COLORS } from "../constants";
import { dashStyle, drawProgress } from "./drawUtils";

interface Props {
  absTimeSec: number;
  startSec: number;
  size?: number;
}

/**
 * Programmatic monoline SVG inspired by references/01_romawi_julian.png:
 * Roman pedestal sundial, unrolled parchment scroll, golden sun with geometric core,
 * dashed orbital arcs, small ringed planets, and laurel sprigs.
 */
export const RomawiJulianSvg: React.FC<Props> = ({
  absTimeSec,
  startSec,
  size = 460,
}) => {
  const pOrbit = drawProgress(absTimeSec, startSec, 1.4);
  const pSun = drawProgress(absTimeSec, startSec + 0.15, 1.3);
  const pDial = drawProgress(absTimeSec, startSec + 0.3, 1.5);
  const pScroll = drawProgress(absTimeSec, startSec + 0.55, 1.3);
  const pLeaves = drawProgress(absTimeSec, startSec + 0.85, 1.1);

  const sunSpin = (absTimeSec - startSec) * 3.5;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", margin: "0 auto", overflow: "visible" }}
    >
      {/* Orbital dashed arc */}
      <path
        d="M 105 330 A 155 155 0 1 1 395 275"
        stroke={SM_COLORS.gold}
        strokeWidth="1.5"
        strokeDasharray="5 6"
        opacity={0.75 * pOrbit}
      />

      {/* Left ringed planet */}
      <g opacity={pOrbit} transform="translate(132 162) rotate(-22)">
        <ellipse cx="0" cy="0" rx="28" ry="8" stroke={SM_COLORS.gold} strokeWidth="1.4" />
        <circle cx="0" cy="0" r="12" fill={SM_COLORS.paperBase} stroke={SM_COLORS.gold} strokeWidth="1.6" />
        <circle cx="15" cy="-16" r="2.2" fill={SM_COLORS.gold} />
      </g>
      <g opacity={pOrbit} transform="translate(108 320) rotate(-18)">
        <ellipse cx="0" cy="0" rx="22" ry="6.5" stroke={SM_COLORS.gold} strokeWidth="1.2" />
        <circle cx="0" cy="0" r="9" fill={SM_COLORS.paperBase} stroke={SM_COLORS.gold} strokeWidth="1.4" />
      </g>

      {/* Golden Sun */}
      <g transform="translate(295 170)">
        <g transform={`rotate(${sunSpin})`}>
          {Array.from({ length: 12 }).map((_, i) => {
            const ang = (i * 30 * Math.PI) / 180;
            const isMajor = i % 2 === 0;
            const r1 = 50;
            const r2 = isMajor ? 92 : 76;
            const x1 = Math.cos(ang) * r1;
            const y1 = Math.sin(ang) * r1;
            const x2 = Math.cos(ang) * r2;
            const y2 = Math.sin(ang) * r2;
            const pAng = ang + Math.PI / 2;
            const cx = Math.cos(ang) * ((r1 + r2) / 2) + (isMajor ? 0 : Math.cos(pAng) * 7);
            const cy = Math.sin(ang) * ((r1 + r2) / 2) + (isMajor ? 0 : Math.sin(pAng) * 7);
            return (
              <path
                key={i}
                d={
                  isMajor
                    ? `M ${x1 - Math.cos(pAng) * 5} ${y1 - Math.sin(pAng) * 5} L ${x2} ${y2} L ${x1 + Math.cos(pAng) * 5} ${y1 + Math.sin(pAng) * 5} Z`
                    : `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`
                }
                fill={isMajor ? "rgba(179,139,77,0.28)" : "none"}
                stroke={SM_COLORS.gold}
                strokeWidth="1.7"
                strokeLinejoin="round"
                opacity={pSun}
              />
            );
          })}
          {/* Outer star circle */}
          <circle cx="0" cy="0" r="46" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.9" {...dashStyle(300, pSun)} />
          <circle cx="0" cy="0" r="40" stroke={SM_COLORS.gold} strokeWidth="1.5" {...dashStyle(260, pSun)} />
          {/* 8-point sacred geometry */}
          <polygon points="0,-34 24,-24 34,0 24,24 0,34 -24,24 -34,0 -24,-24" stroke={SM_COLORS.gold} strokeWidth="1.3" fill="none" opacity={pSun} />
          <polygon points="0,-34 34,0 0,34 -34,0" stroke={SM_COLORS.primary} strokeWidth="1.1" fill="none" opacity={0.65 * pSun} />
          <polygon points="-24,-24 24,-24 24,24 -24,24" stroke={SM_COLORS.primary} strokeWidth="1.1" fill="none" opacity={0.65 * pSun} />
        </g>
        <circle cx="0" cy="0" r="24" fill={SM_COLORS.paperBase} stroke={SM_COLORS.gold} strokeWidth="1.8" opacity={pSun} />
      </g>

      {/* Small decorative stars */}
      {[
        [182, 134, 8],
        [356, 260, 7],
        [385, 224, 5],
      ].map(([cx, cy, s], i) => (
        <path
          key={i}
          d={`M ${cx} ${cy - s} Q ${cx} ${cy} ${cx + s} ${cy} Q ${cx} ${cy} ${cx} ${cy + s} Q ${cx} ${cy} ${cx - s} ${cy} Q ${cx} ${cy} ${cx} ${cy - s} Z`}
          stroke={SM_COLORS.gold}
          strokeWidth="1.2"
          fill="none"
          opacity={pOrbit}
        />
      ))}

      {/* Roman Pedestal Sundial */}
      <g opacity={Math.min(1, pDial * 1.4)}>
        {/* Base rings */}
        <ellipse cx="182" cy="398" rx="60" ry="18" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.1" {...dashStyle(320, pDial)} />
        <path d="M 122 398 L 122 384 A 60 18 0 0 0 242 384 L 242 398" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.1" {...dashStyle(360, pDial)} />
        <ellipse cx="182" cy="380" rx="52" ry="14" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.8" {...dashStyle(260, pDial)} />
        {/* Fluted column */}
        <path d="M 138 378 C 142 355 144 335 142 315 L 222 315 C 220 335 222 355 226 378" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.1" {...dashStyle(280, pDial)} />
        {[-26, -13, 0, 13, 26].map((dx, i) => (
          <path
            key={i}
            d={`M ${182 + dx} 322 L ${182 + dx * 1.08} 372`}
            stroke={SM_COLORS.primary}
            strokeWidth="1.3"
            opacity={0.75 * pDial}
          />
        ))}
        {/* Dial dish */}
        <path d="M 102 260 C 106 300 138 320 182 320 C 226 320 258 300 262 260" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.1" {...dashStyle(280, pDial)} />
        <ellipse cx="182" cy="258" rx="88" ry="44" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.2" {...dashStyle(450, pDial)} />
        <ellipse cx="182" cy="258" rx="74" ry="35" stroke={SM_COLORS.primary} strokeWidth="1.4" opacity={pDial} />
        {/* Radial clock ticks */}
        {Array.from({ length: 16 }).map((_, i) => {
          const ang = (i * 22.5 * Math.PI) / 180;
          const x1 = 182 + Math.cos(ang) * 58;
          const y1 = 258 + Math.sin(ang) * 27;
          const x2 = 182 + Math.cos(ang) * 74;
          const y2 = 258 + Math.sin(ang) * 35;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={i % 4 === 0 ? SM_COLORS.gold : SM_COLORS.primary}
              strokeWidth={i % 4 === 0 ? "1.8" : "1.2"}
              opacity={pDial}
            />
          );
        })}
        {/* Shadow line */}
        <line x1="182" y1="258" x2="236" y2="286" stroke={SM_COLORS.gold} strokeWidth="2" opacity={pDial} />
        {/* Gnomon triangle */}
        <path
          d="M 182 258 L 154 246 L 150 198 L 182 246 Z"
          fill="#EDE5D5"
          stroke={SM_COLORS.primary}
          strokeWidth="2.1"
          strokeLinejoin="round"
          {...dashStyle(180, pDial)}
        />
      </g>

      {/* Olive / Laurel sprigs behind scroll */}
      <g opacity={pLeaves}>
        <path d="M 355 305 Q 375 270 378 242" stroke={SM_COLORS.gold} strokeWidth="1.5" fill="none" />
        {[
          [367, 285, -35],
          [372, 272, 28],
          [375, 258, -32],
          [377, 246, 15],
        ].map(([x, y, rot], i) => (
          <ellipse key={i} cx={x} cy={y} rx="9" ry="3.5" transform={`rotate(${rot} ${x} ${y})`} stroke={SM_COLORS.gold} strokeWidth="1.3" fill="rgba(179,139,77,0.14)" />
        ))}
        <path d="M 332 396 Q 375 375 398 338" stroke={SM_COLORS.primary} strokeWidth="1.5" fill="none" />
        {[
          [350, 388, 12],
          [365, 376, -42],
          [378, 362, 18],
          [389, 348, -35],
        ].map(([x, y, rot], i) => (
          <ellipse key={i} cx={x} cy={y} rx="10" ry="3.8" transform={`rotate(${rot} ${x} ${y})`} stroke={SM_COLORS.primary} strokeWidth="1.3" fill="rgba(30,42,36,0.06)" />
        ))}
      </g>

      {/* Parchment stone scroll */}
      <g opacity={Math.min(1, pScroll * 1.4)}>
        {/* Body */}
        <path
          d="M 294 278 C 304 295 292 318 265 335 C 238 352 216 364 212 380 L 296 420 C 314 398 338 378 355 352 C 368 332 374 316 370 302 Z"
          fill={SM_COLORS.paperCard}
          stroke={SM_COLORS.primary}
          strokeWidth="2.1"
          strokeLinejoin="round"
          {...dashStyle(520, pScroll)}
        />
        {/* Subtle parchment writing lines */}
        {[0, 1, 2, 3].map((i) => (
          <line
            key={i}
            x1={296 - i * 16}
            y1={314 + i * 18}
            x2={342 - i * 16}
            y2={334 + i * 18}
            stroke={SM_COLORS.gold}
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity={0.7 * pScroll}
          />
        ))}
        {/* Top curl */}
        <path
          d="M 294 278 C 288 266 300 262 310 266 L 376 296 C 384 300 380 314 368 312 L 304 282 Z"
          fill="#EFE7D6"
          stroke={SM_COLORS.primary}
          strokeWidth="2"
          {...dashStyle(260, pScroll)}
        />
        {/* Bottom curl */}
        <path
          d="M 212 380 C 204 388 206 402 218 408 L 288 438 C 302 444 316 432 308 420 L 296 420 L 212 380 Z"
          fill="#EFE7D6"
          stroke={SM_COLORS.primary}
          strokeWidth="2"
          {...dashStyle(280, pScroll)}
        />
        <circle cx="298" cy="426" r="6" stroke={SM_COLORS.primary} strokeWidth="1.5" opacity={pScroll} />
      </g>
    </svg>
  );
};
