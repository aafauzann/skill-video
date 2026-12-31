import React from "react";
import { SM_COLORS } from "../constants";
import { dashStyle, drawProgress } from "./drawUtils";

interface Props {
  absTimeSec: number;
  startSec: number;
  size?: number;
}

/**
 * Programmatic monoline SVG inspired by references/06_ibadah_malam.png:
 * Glowing Islamic geometric lantern (fanus), open Mushaf on carved rehal stand,
 * draped prayer beads (tasbih) with tassel, crescent moon, and four-point stars.
 */
export const IbadahMalamSvg: React.FC<Props> = ({
  absTimeSec,
  startSec,
  size = 450,
}) => {
  const pLantern = drawProgress(absTimeSec, startSec, 1.2);
  const pRehal = drawProgress(absTimeSec, startSec + 0.3, 1.3);
  const pMoon = drawProgress(absTimeSec, startSec + 0.45, 1.1);
  const glow = 0.72 + Math.sin((absTimeSec - startSec) * 2.5) * 0.28;

  // Tasbih beads along a gentle loop draped over the rehal
  const beads = Array.from({ length: 22 }).map((_, i) => {
    const t = (i / 22) * Math.PI * 2;
    return [244 + Math.cos(t) * 26, 294 + Math.sin(t) * 34];
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 520 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", margin: "0 auto", overflow: "visible" }}
    >
      {/* Horizon line */}
      <line x1="60" y1="366" x2="462" y2="366" stroke={SM_COLORS.primary} strokeWidth="1.3" opacity="0.4" />

      {/* Crescent Moon & Stars */}
      <g opacity={pMoon}>
        <g transform="translate(216 116)">
          <path
            d="M 10 -40 A 38 38 0 1 0 36 16 A 30 30 0 1 1 10 -40 Z"
            fill="rgba(179,139,77,0.16)"
            stroke={SM_COLORS.primary}
            strokeWidth="2"
          />
          {/* Dotted halo arc */}
          <path d="M -42 18 A 56 56 0 0 0 54 32" stroke={SM_COLORS.gold} strokeWidth="1.4" strokeDasharray="4 4" />
        </g>
        {[
          [242, 108, 8],
          [116, 178, 7],
          [276, 184, 5],
          [302, 138, 6],
        ].map(([cx, cy, s], i) => (
          <path
            key={i}
            d={`M ${cx} ${cy - s} Q ${cx} ${cy} ${cx + s} ${cy} Q ${cx} ${cy} ${cx} ${cy + s} Q ${cx} ${cy} ${cx - s} ${cy} Q ${cx} ${cy} ${cx} ${cy - s} Z`}
            stroke={SM_COLORS.gold}
            strokeWidth="1.3"
            fill="none"
            opacity={0.7 + 0.3 * glow}
          />
        ))}
      </g>

      {/* Lantern light rays */}
      <g transform="translate(154 294)" opacity={pLantern * glow}>
        {Array.from({ length: 14 }).map((_, i) => {
          const ang = (i * 25.7 * Math.PI) / 180;
          const r1 = 44;
          const r2 = i % 2 === 0 ? 74 : 62;
          return (
            <line
              key={i}
              x1={Math.cos(ang) * r1}
              y1={Math.sin(ang) * r1}
              x2={Math.cos(ang) * r2}
              y2={Math.sin(ang) * r2}
              stroke={SM_COLORS.gold}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          );
        })}
      </g>

      {/* Islamic Geometric Lantern (Fanus) */}
      <g opacity={Math.min(1, pLantern * 1.4)}>
        {/* Top hanging ring */}
        <circle cx="154" cy="202" r="10" stroke={SM_COLORS.primary} strokeWidth="2.1" />
        {/* Dome cap */}
        <path
          d="M 120 258 C 122 228 138 214 154 212 C 170 214 186 228 188 258 Z"
          fill={SM_COLORS.paperCard}
          stroke={SM_COLORS.primary}
          strokeWidth="2.1"
          {...dashStyle(220, pLantern)}
        />
        <circle cx="154" cy="238" r="12" stroke={SM_COLORS.gold} strokeWidth="1.3" fill="rgba(179,139,77,0.12)" />
        {/* Middle glass body */}
        <rect x="116" y="258" width="76" height="86" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.2" />
        <line x1="134" y1="258" x2="134" y2="344" stroke={SM_COLORS.primary} strokeWidth="1.6" />
        <line x1="174" y1="258" x2="174" y2="344" stroke={SM_COLORS.primary} strokeWidth="1.6" />
        {/* Glowing arched center window */}
        <path
          d="M 140 334 L 140 280 Q 154 264 168 280 L 168 334 Z"
          fill={`rgba(179,139,77,${0.22 * glow})`}
          stroke={SM_COLORS.gold}
          strokeWidth="1.6"
        />
        <path d="M 142 300 L 154 288 L 166 300 L 154 316 Z" stroke={SM_COLORS.gold} strokeWidth="1.1" opacity="0.8" />
        {/* Pedestal base */}
        <path d="M 110 344 L 198 344 L 192 362 L 116 362 Z" fill="#EFE7D6" stroke={SM_COLORS.primary} strokeWidth="2" />
        <rect x="122" y="362" width="64" height="10" rx="3" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.9" />
      </g>

      {/* Carved Rehal + Open Mushaf */}
      <g opacity={Math.min(1, pRehal * 1.4)}>
        {/* Rehal legs crossing */}
        <path
          d="M 206 368 L 314 318 L 326 328 L 218 380 Z"
          fill={SM_COLORS.paperCard}
          stroke={SM_COLORS.primary}
          strokeWidth="2.1"
          {...dashStyle(280, pRehal)}
        />
        <path
          d="M 248 394 L 330 318 L 344 330 L 262 406 Z"
          fill="#EFE7D6"
          stroke={SM_COLORS.primary}
          strokeWidth="2.1"
        />
        <path
          d="M 332 326 L 424 378 L 414 388 L 322 336 Z"
          fill={SM_COLORS.paperCard}
          stroke={SM_COLORS.primary}
          strokeWidth="2.1"
        />
        {/* Open Mushaf cover + pages */}
        <path
          d="M 192 252 L 264 218 L 316 250 L 382 218 L 434 252 L 322 316 Z"
          fill={SM_COLORS.paperCard}
          stroke={SM_COLORS.primary}
          strokeWidth="2.3"
          strokeLinejoin="round"
          {...dashStyle(620, pRehal)}
        />
        {/* Left illuminated page frame */}
        <polygon
          points="214,252 266,228 308,252 258,282"
          fill="rgba(179,139,77,0.08)"
          stroke={SM_COLORS.gold}
          strokeWidth="1.6"
        />
        <polygon points="224,252 266,234 298,252 258,274" stroke={SM_COLORS.gold} strokeWidth="1" fill="none" />
        {/* Right illuminated page frame */}
        <polygon
          points="324,254 378,228 416,252 362,282"
          fill="rgba(179,139,77,0.08)"
          stroke={SM_COLORS.gold}
          strokeWidth="1.6"
        />
        <polygon points="334,254 378,234 406,252 362,274" stroke={SM_COLORS.gold} strokeWidth="1" fill="none" />
        {/* Center spine curve */}
        <path d="M 316 250 L 316 312" stroke={SM_COLORS.primary} strokeWidth="2.1" />
        <ellipse cx="316" cy="310" rx="10" ry="5" fill="#EFE7D6" stroke={SM_COLORS.primary} strokeWidth="1.6" />
      </g>

      {/* Draped Tasbih Beads + Tassel */}
      <g opacity={pRehal}>
        {beads.map(([bx, by], i) => (
          <circle
            key={i}
            cx={bx}
            cy={by}
            r="3.8"
            fill={SM_COLORS.paperCard}
            stroke={SM_COLORS.primary}
            strokeWidth="1.35"
          />
        ))}
        {/* Imam bead + tassel */}
        <circle cx="244" cy="332" r="4.8" fill={SM_COLORS.gold} stroke={SM_COLORS.primary} strokeWidth="1.2" />
        <path d="M 244 337 L 238 358 M 244 337 L 244 360 M 244 337 L 250 358" stroke={SM_COLORS.gold} strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Decorative side leaves */}
      <g opacity={pLantern} stroke={SM_COLORS.primary} strokeWidth="1.2" fill="none">
        <path d="M 106 364 Q 90 342 82 326" />
        <path d="M 412 364 Q 428 340 436 322" />
      </g>
    </svg>
  );
};
