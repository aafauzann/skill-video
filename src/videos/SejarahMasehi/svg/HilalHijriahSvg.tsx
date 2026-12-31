import React from "react";
import { SM_COLORS } from "../constants";
import { dashStyle, drawProgress } from "./drawUtils";

interface Props {
  absTimeSec: number;
  startSec: number;
  size?: number;
}

/**
 * Programmatic monoline SVG inspired by references/04_hilal_hijriah.png:
 * Golden crescent moon inside delicate dashed orbital rings above a serene
 * Masjid Nabawi-inspired dome, arched colonnade, minaret, and flanking palms.
 */
export const HilalHijriahSvg: React.FC<Props> = ({
  absTimeSec,
  startSec,
  size = 450,
}) => {
  const pMosque = drawProgress(absTimeSec, startSec, 1.4);
  const pPalms = drawProgress(absTimeSec, startSec + 0.35, 1.1);
  const pHilal = drawProgress(absTimeSec, startSec + 0.5, 1.2);
  const pulse = 0.85 + Math.sin((absTimeSec - startSec) * 2.2) * 0.15;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 520 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", margin: "0 auto", overflow: "visible" }}
    >
      {/* Orbital rings around crescent */}
      <g opacity={pHilal}>
        <circle cx="262" cy="144" r="88" stroke={SM_COLORS.gold} strokeWidth="1.2" strokeDasharray="6 6" />
        <circle cx="262" cy="144" r="74" stroke={SM_COLORS.gold} strokeWidth="1" opacity="0.65" />
        <path d="M 182 146 A 84 84 0 0 1 322 86" stroke={SM_COLORS.gold} strokeWidth="1.4" />
        <circle cx="190" cy="154" r="4" fill={SM_COLORS.paperCard} stroke={SM_COLORS.gold} strokeWidth="1.4" />
        <circle cx="332" cy="96" r="3" fill={SM_COLORS.gold} />
        <circle cx="268" cy="216" r="3.5" fill={SM_COLORS.gold} />
      </g>

      {/* Golden Crescent (Hilal) */}
      <g opacity={pHilal} transform={`translate(262 144) scale(${0.96 + 0.04 * pulse})`}>
        <path
          d="M 18 -46 A 48 48 0 1 0 42 22 A 38 38 0 1 1 18 -46 Z"
          fill="rgba(179,139,77,0.22)"
          stroke={SM_COLORS.gold}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>

      {/* Stars */}
      {[
        [176, 206, 7],
        [364, 198, 6],
        [296, 84, 5],
      ].map(([cx, cy, s], i) => (
        <path
          key={i}
          d={`M ${cx} ${cy - s} Q ${cx} ${cy} ${cx + s} ${cy} Q ${cx} ${cy} ${cx} ${cy + s} Q ${cx} ${cy} ${cx - s} ${cy} Q ${cx} ${cy} ${cx} ${cy - s} Z`}
          stroke={SM_COLORS.gold}
          strokeWidth="1.2"
          fill="none"
          opacity={pHilal * pulse}
        />
      ))}

      {/* Minaret */}
      <g opacity={Math.min(1, pMosque * 1.4)}>
        <rect x="318" y="256" width="30" height="72" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.8" {...dashStyle(220, pMosque)} />
        <rect x="322" y="216" width="22" height="40" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.7" />
        <path d="M 318 216 L 348 216 L 344 206 L 322 206 Z" fill="#EFE7D6" stroke={SM_COLORS.primary} strokeWidth="1.5" />
        <rect x="325" y="180" width="16" height="26" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.6" />
        <path d="M 325 180 Q 333 164 341 180 Z" fill="rgba(179,139,77,0.22)" stroke={SM_COLORS.primary} strokeWidth="1.5" />
        <line x1="333" y1="164" x2="333" y2="148" stroke={SM_COLORS.gold} strokeWidth="1.8" />
        <path d="M 330 144 A 4 4 0 1 0 336 144" stroke={SM_COLORS.gold} strokeWidth="1.5" fill="none" />
        {/* Arch windows on minaret */}
        <path d="M 329 240 L 329 229 Q 333 224 337 229 L 337 240 Z" stroke={SM_COLORS.gold} strokeWidth="1.2" />
      </g>

      {/* Main Dome */}
      <g opacity={Math.min(1, pMosque * 1.3)}>
        <rect x="172" y="282" width="84" height="32" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.8" />
        <path
          d="M 176 282 C 176 236 198 220 214 214 C 230 220 252 236 252 282 Z"
          fill={SM_COLORS.paperCard}
          stroke={SM_COLORS.primary}
          strokeWidth="2.2"
          {...dashStyle(260, pMosque)}
        />
        {/* Dome ribs */}
        {[-22, -11, 0, 11, 22].map((dx, i) => (
          <path
            key={i}
            d={`M 214 216 Q ${214 + dx * 1.35} 245 ${214 + dx * 1.5} 282`}
            stroke={SM_COLORS.gold}
            strokeWidth="1.2"
            opacity={0.85 * pMosque}
          />
        ))}
        {/* Dome finial */}
        <line x1="214" y1="214" x2="214" y2="196" stroke={SM_COLORS.gold} strokeWidth="2" />
        <path d="M 211 192 A 4 4 0 1 0 217 192" stroke={SM_COLORS.gold} strokeWidth="1.6" />
      </g>

      {/* Mosque Courtyard Arcade & Low Wall */}
      <g opacity={Math.min(1, pMosque * 1.4)}>
        {/* Arcade backing */}
        <path d="M 118 368 L 118 310 L 222 302 L 222 356 L 392 310 L 392 368 Z" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.8" />
        {/* Center entrance portal */}
        <rect x="218" y="294" width="44" height="72" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2" />
        <path d="M 228 366 L 228 326 Q 240 308 252 326 L 252 366" stroke={SM_COLORS.gold} strokeWidth="1.8" />
        {/* Left arches */}
        {[130, 158, 186].map((x, i) => (
          <path key={i} d={`M ${x} 364 L ${x} 330 Q ${x + 11} 314 ${x + 22} 330 L ${x + 22} 364`} stroke={SM_COLORS.primary} strokeWidth="1.5" />
        ))}
        {/* Right arches */}
        {[274, 304, 334, 364].map((x, i) => (
          <path key={i} d={`M ${x} 364 L ${x} 330 Q ${x + 11} 314 ${x + 22} 330 L ${x + 22} 364`} stroke={SM_COLORS.primary} strokeWidth="1.5" />
        ))}
        {/* Front low courtyard wall */}
        <path d="M 116 368 L 266 392 L 326 376 L 326 356 L 266 372 L 116 348 Z" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2" />
        <path d="M 340 356 L 404 348 L 404 368 L 340 376 Z" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2" />
        {/* Small doorway on left */}
        <path d="M 148 372 L 148 352 Q 158 342 168 352 L 168 372" fill={SM_COLORS.paperBase} stroke={SM_COLORS.primary} strokeWidth="1.6" />
        {/* Ground hairline */}
        <line x1="78" y1="396" x2="442" y2="396" stroke={SM_COLORS.primary} strokeWidth="1.4" opacity="0.55" />
      </g>

      {/* Flanking Miniature Palms */}
      {[104, 412].map((px, idx) => (
        <g key={idx} transform={`translate(${px} 388)`} opacity={pPalms}>
          <path d={idx === 0 ? "M 0 0 Q -4 -34 2 -68" : "M 0 0 Q 4 -34 -2 -68"} stroke={SM_COLORS.primary} strokeWidth="3.2" strokeLinecap="round" />
          {[-145, -110, -70, -35, 0, 175].map((ang, i) => {
            const rad = (ang * Math.PI) / 180;
            const ex = Math.cos(rad) * 34;
            const ey = -68 + Math.sin(rad) * 28;
            return (
              <path
                key={i}
                d={`M 0 -68 Q ${ex * 0.5} ${-76 + ey * 0.15} ${ex} ${ey}`}
                stroke={SM_COLORS.primary}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
};
