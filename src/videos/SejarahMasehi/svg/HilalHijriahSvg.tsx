import React from "react";
import { Easing, interpolate } from "remotion";
import { SM_COLORS } from "../constants";

interface Props {
  absTimeSec: number;
  startSec: number;
  size?: number;
}

/**
 * Rich Flash/SWF-style Masjid Nabawi skyline under a glowing Qamariyah night sky:
 * Pulsing golden hilal crescent inside rotating celestial rings, drifting clouds,
 * twinkling stars, and warm glowing minaret/arcade windows.
 */
export const HilalHijriahSvg: React.FC<Props> = ({
  absTimeSec,
  startSec,
  size = 820,
}) => {
  const t = Math.max(0, absTimeSec - startSec);
  const enter = interpolate(t, [0, 0.7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const pulse = 0.94 + Math.sin(t * 2.4) * 0.06;
  const cloudX = Math.sin(t * 0.35) * 24;

  return (
    <svg
      width={size}
      height={size * 0.85}
      viewBox="0 0 520 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", margin: "0 auto", opacity: enter, overflow: "visible" }}
    >
      {/* Dusk-sage atmospheric arch sky */}
      <path
        d="M 44 388 L 44 210 A 216 190 0 0 1 476 210 L 476 388 Z"
        fill="#223D36"
        stroke={SM_COLORS.gold}
        strokeWidth="3.2"
      />

      {/* Soft drifting clouds */}
      <g transform={`translate(${cloudX} 0)`} opacity="0.24">
        <path d="M 88 188 Q 108 168 134 176 Q 152 162 174 178 Q 192 178 192 192 Z" fill="#F7F4EE" />
      </g>
      <g transform={`translate(${-cloudX * 0.8} 0)`} opacity="0.18">
        <path d="M 332 150 Q 350 134 374 140 Q 392 128 410 144 Q 426 144 426 156 Z" fill="#F7F4EE" />
      </g>

      {/* Rotating golden celestial rings behind hilal */}
      <g transform={`translate(260 128) rotate(${t * 8})`}>
        <circle cx="0" cy="0" r="82" stroke={SM_COLORS.gold} strokeWidth="2" strokeDasharray="8 9" opacity="0.7" />
        <circle cx="82" cy="0" r="4.5" fill={SM_COLORS.gold} />
        <circle cx="-82" cy="0" r="4" fill="#FDFCF9" />
      </g>

      {/* Radiant Golden Hilal Crescent */}
      <g transform={`translate(260 128) scale(${pulse})`}>
        <circle cx="0" cy="0" r="64" fill="rgba(200, 169, 107, 0.2)" />
        <path
          d="M 16 -44 A 46 46 0 1 0 42 20 A 37 37 0 1 1 16 -44 Z"
          fill="#E8C97E"
          stroke="#FDFCF9"
          strokeWidth="2"
        />
      </g>

      {/* Twinkling stars */}
      {[
        [144, 120, 10, 0],
        [374, 104, 11, 1.4],
        [342, 180, 7, 2.5],
        [170, 198, 8, 0.9],
      ].map(([cx, cy, s, ph], i) => {
        const sc = 0.65 + 0.4 * Math.abs(Math.sin(t * 2.5 + ph));
        return (
          <g key={i} transform={`translate(${cx} ${cy}) scale(${sc})`}>
            <path d={`M 0 ${-s} Q 0 0 ${s} 0 Q 0 0 0 ${s} Q 0 0 ${-s} 0 Q 0 0 0 ${-s} Z`} fill="#FDFCF9" />
          </g>
        );
      })}

      {/* Tall Minaret */}
      <g>
        <rect x="344" y="232" width="44" height="156" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.8" />
        <rect x="350" y="184" width="32" height="48" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.6" />
        <path d="M 342 184 L 390 184 L 384 170 L 348 170 Z" fill={SM_COLORS.gold} stroke={SM_COLORS.primary} strokeWidth="2.4" />
        <rect x="354" y="146" width="24" height="24" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.4" />
        <path d="M 354 146 Q 366 124 378 146 Z" fill={SM_COLORS.gold} stroke={SM_COLORS.primary} strokeWidth="2.4" />
        <line x1="366" y1="126" x2="366" y2="108" stroke={SM_COLORS.gold} strokeWidth="3" />
        <path d="M 360 104 A 6 6 0 1 0 372 104" stroke="#E8C97E" strokeWidth="2.4" />
        {/* Warm glowing minaret window */}
        <path d="M 360 218 L 360 202 Q 366 196 372 202 L 372 218 Z" fill={SM_COLORS.stabilo} opacity={0.7 + 0.3 * Math.sin(t * 2.2)} />
      </g>

      {/* Main Mosque Green-Sage Dome */}
      <g>
        <rect x="132" y="280" width="124" height="108" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.8" />
        <path
          d="M 136 280 C 136 218 168 196 194 188 C 220 196 252 218 252 280 Z"
          fill={SM_COLORS.sage}
          stroke={SM_COLORS.primary}
          strokeWidth="3.2"
        />
        {[-32, -16, 0, 16, 32].map((dx, i) => (
          <path key={i} d={`M 194 190 Q ${194 + dx * 1.4} 232 ${194 + dx * 1.5} 280`} stroke={SM_COLORS.gold} strokeWidth="2" opacity="0.7" />
        ))}
        <line x1="194" y1="188" x2="194" y2="162" stroke={SM_COLORS.gold} strokeWidth="3.4" />
        <path d="M 188 158 A 6 6 0 1 0 200 158" stroke="#E8C97E" strokeWidth="2.6" />
      </g>

      {/* Arched Courtyard Colonnade with Warm Lantern Glow */}
      <path d="M 68 388 L 68 308 L 448 308 L 448 388 Z" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="3" />
      {[86, 146, 206, 266, 326, 386].map((x, i) => (
        <path
          key={i}
          d={`M ${x} 388 L ${x} 342 Q ${x + 22} 318 ${x + 44} 342 L ${x + 44} 388 Z`}
          fill={i % 2 === 0 ? "#F5E2AC" : "#EFEAE0"}
          stroke={SM_COLORS.primary}
          strokeWidth="2.4"
        />
      ))}

      {/* Base line */}
      <rect x="28" y="388" width="464" height="16" rx="8" fill={SM_COLORS.gold} stroke={SM_COLORS.primary} strokeWidth="2.8" />
    </svg>
  );
};
