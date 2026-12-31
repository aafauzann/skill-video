import React from "react";
import { SM_COLORS } from "../constants";
import { dashStyle, drawProgress } from "./drawUtils";

interface Props {
  absTimeSec: number;
  startSec: number;
  size?: number;
}

/**
 * Programmatic monoline SVG inspired by references/02_koreksi_orbit.png:
 * Classical armillary sphere + tilted elliptical Earth orbits around a central golden sun.
 */
export const KoreksiOrbitSvg: React.FC<Props> = ({
  absTimeSec,
  startSec,
  size = 460,
}) => {
  const pOrbit = drawProgress(absTimeSec, startSec, 1.4);
  const pSun = drawProgress(absTimeSec, startSec + 0.15, 1.1);
  const pArm = drawProgress(absTimeSec, startSec + 0.3, 1.5);

  // Smooth orbital motion for Earth around sun center (285, 248)
  const theta = (absTimeSec - startSec) * 0.42 - 0.85;
  const rx = 128;
  const ry = 50;
  const rot = -22 * (Math.PI / 180);
  const ex = 285 + rx * Math.cos(theta) * Math.cos(rot) - ry * Math.sin(theta) * Math.sin(rot);
  const ey = 248 + rx * Math.cos(theta) * Math.sin(rot) + ry * Math.sin(theta) * Math.cos(rot);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 540 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", margin: "0 auto", overflow: "visible" }}
    >
      {/* Tilted concentric orbits */}
      <g transform="translate(285 248) rotate(-22)">
        <ellipse cx="0" cy="0" rx="220" ry="104" stroke={SM_COLORS.primary} strokeWidth="1.2" strokeDasharray="3 5" opacity={0.55 * pOrbit} />
        <ellipse cx="0" cy="0" rx="192" ry="86" stroke={SM_COLORS.primary} strokeWidth="1.6" {...dashStyle(900, pOrbit)} />
        <ellipse cx="0" cy="0" rx="164" ry="70" stroke={SM_COLORS.gold} strokeWidth="1.6" {...dashStyle(780, pOrbit)} />
        <ellipse cx="0" cy="0" rx="150" ry="62" stroke={SM_COLORS.gold} strokeWidth="1.1" strokeDasharray="5 5" opacity={0.7 * pOrbit} />
        <ellipse cx="0" cy="0" rx="128" ry="50" stroke={SM_COLORS.primary} strokeWidth="1.6" {...dashStyle(620, pOrbit)} />
        {/* Major axis dashed */}
        <line x1="-240" y1="0" x2="240" y2="0" stroke={SM_COLORS.primary} strokeWidth="1.2" strokeDasharray="5 5" opacity={0.5 * pOrbit} />
      </g>
      <line x1="285" y1="88" x2="285" y2="395" stroke={SM_COLORS.primary} strokeWidth="1.2" strokeDasharray="3 5" opacity={0.45 * pOrbit} />

      {/* Constellations */}
      <g opacity={pOrbit} stroke={SM_COLORS.primary} strokeWidth="1">
        <polyline points="212,126 226,136 244,132 252,148" fill="none" />
        {[
          [212, 126],
          [226, 136],
          [244, 132],
          [252, 148],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.6" fill={SM_COLORS.paperCard} />
        ))}
        <polyline points="355,342 372,334 390,340 408,325 418,334" fill="none" />
        {[
          [355, 342],
          [372, 334],
          [390, 340],
          [408, 325],
          [418, 334],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.4" fill={SM_COLORS.paperCard} />
        ))}
      </g>

      {/* Central Golden Sun */}
      <g transform="translate(285 248)" opacity={pSun}>
        {Array.from({ length: 18 }).map((_, i) => {
          const ang = (i * 20 * Math.PI) / 180 + (absTimeSec - startSec) * 0.08;
          const x1 = Math.cos(ang) * 26;
          const y1 = Math.sin(ang) * 26;
          const x2 = Math.cos(ang) * 40;
          const y2 = Math.sin(ang) * 40;
          const cx = Math.cos(ang + 0.14) * 33;
          const cy = Math.sin(ang + 0.14) * 33;
          return (
            <path
              key={i}
              d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
              stroke={SM_COLORS.gold}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          );
        })}
        <circle cx="0" cy="0" r="24" fill={SM_COLORS.paperCard} stroke={SM_COLORS.gold} strokeWidth="2.2" />
        <circle cx="0" cy="0" r="19" stroke={SM_COLORS.gold} strokeWidth="1" opacity="0.6" />
      </g>

      {/* Orbiting Earth with delicate ring */}
      <g transform={`translate(${ex} ${ey})`} opacity={pOrbit}>
        <ellipse cx="0" cy="0" rx="26" ry="8" transform="rotate(-18)" stroke={SM_COLORS.primary} strokeWidth="1.2" opacity="0.7" />
        <circle cx="0" cy="0" r="16" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.8" />
        <path d="M -8 -6 Q -2 -1 2 -8 Q 9 -10 10 -2 Q 4 5 -2 2 Q -7 10 -12 5" stroke={SM_COLORS.primary} strokeWidth="1.2" fill="rgba(58,90,64,0.12)" />
        <circle cx="2" cy="8" r="3" fill="rgba(58,90,64,0.16)" stroke={SM_COLORS.primary} strokeWidth="1" />
      </g>

      {/* Orbital marker dots */}
      <circle cx="385" cy="196" r="4" fill={SM_COLORS.paperCard} stroke={SM_COLORS.gold} strokeWidth="1.6" opacity={pOrbit} />
      <circle cx="226" cy="306" r="8" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.5" opacity={pOrbit} />
      <circle cx="368" cy="312" r="9" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.5" opacity={pOrbit} />

      {/* Classical Armillary Sphere on left */}
      <g opacity={Math.min(1, pArm * 1.3)}>
        {/* Pedestal stand */}
        <ellipse cx="152" cy="348" rx="40" ry="12" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2" {...dashStyle(220, pArm)} />
        <path d="M 122 344 C 132 332 140 318 142 296 L 162 296 C 164 318 172 332 182 344" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2" {...dashStyle(220, pArm)} />
        <rect x="139" y="284" width="26" height="10" rx="4" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.8" />
        {/* Outer meridian ring */}
        <circle cx="152" cy="216" r="76" fill="rgba(252,249,242,0.55)" stroke={SM_COLORS.primary} strokeWidth="2.2" {...dashStyle(500, pArm)} />
        <circle cx="152" cy="216" r="68" stroke={SM_COLORS.primary} strokeWidth="1.2" opacity={pArm} />
        {/* Degree tick marks */}
        {Array.from({ length: 24 }).map((_, i) => {
          const ang = (i * 15 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={152 + Math.cos(ang) * 68}
              y1={216 + Math.sin(ang) * 68}
              x2={152 + Math.cos(ang) * 76}
              y2={216 + Math.sin(ang) * 76}
              stroke={SM_COLORS.primary}
              strokeWidth="1"
              opacity={0.7 * pArm}
            />
          );
        })}
        {/* Tilted internal rings */}
        <ellipse cx="152" cy="216" rx="64" ry="26" transform="rotate(-32 152 216)" stroke={SM_COLORS.primary} strokeWidth="1.8" {...dashStyle(320, pArm)} />
        <ellipse cx="152" cy="216" rx="64" ry="20" transform="rotate(38 152 216)" stroke={SM_COLORS.gold} strokeWidth="2.2" {...dashStyle(300, pArm)} />
        <ellipse cx="152" cy="216" rx="28" ry="66" transform="rotate(14 152 216)" stroke={SM_COLORS.primary} strokeWidth="1.6" {...dashStyle(320, pArm)} />
        {/* Axis pin */}
        <line x1="118" y1="138" x2="186" y2="294" stroke={SM_COLORS.primary} strokeWidth="1.4" strokeDasharray="3 3" opacity={pArm} />
        {/* Center sphere */}
        <circle cx="152" cy="216" r="12" fill={SM_COLORS.paperCard} stroke={SM_COLORS.gold} strokeWidth="2" opacity={pArm} />
        {/* Horizontal ecliptic gold collar */}
        <ellipse cx="152" cy="216" rx="88" ry="18" fill="none" stroke={SM_COLORS.primary} strokeWidth="2" {...dashStyle(380, pArm)} />
        <ellipse cx="152" cy="216" rx="84" ry="15" fill="none" stroke={SM_COLORS.gold} strokeWidth="2.4" opacity={pArm} />
      </g>
    </svg>
  );
};
