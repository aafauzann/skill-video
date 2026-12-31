import React from "react";
import { Easing, interpolate } from "remotion";
import { SM_COLORS } from "../constants";

interface Props {
  absTimeSec: number;
  startSec: number;
  size?: number;
}

/**
 * Rich Flash/SWF-style solar-system & armillary sphere illustration:
 * Counter-rotating brass rings, glowing central sun, live orbiting Earth with
 * orbital trail, and pulsing +11 min drift marker!
 */
export const KoreksiOrbitSvg: React.FC<Props> = ({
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

  // Earth actively orbits the sun
  const theta = t * 0.95 - 0.6;
  const rx = 165;
  const ry = 76;
  const tilt = -18 * (Math.PI / 180);
  const ex = 290 + rx * Math.cos(theta) * Math.cos(tilt) - ry * Math.sin(theta) * Math.sin(tilt);
  const ey = 212 + rx * Math.cos(theta) * Math.sin(tilt) + ry * Math.sin(theta) * Math.cos(tilt);
  const tx = 290 + rx * Math.cos(theta - 0.35) * Math.cos(tilt) - ry * Math.sin(theta - 0.35) * Math.sin(tilt);
  const ty = 212 + rx * Math.cos(theta - 0.35) * Math.sin(tilt) + ry * Math.sin(theta - 0.35) * Math.cos(tilt);

  const pulse = 1 + Math.sin(t * 3.2) * 0.06;

  return (
    <svg
      width={size}
      height={size * 0.8}
      viewBox="0 0 540 430"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", margin: "0 auto", opacity: enter, overflow: "visible" }}
    >
      {/* Subtle celestial halo card */}
      <ellipse cx="290" cy="212" rx="228" ry="152" fill={SM_COLORS.sageSoft} opacity="0.5" />

      {/* Tilted orbits */}
      <g transform="translate(290 212) rotate(-18)">
        <ellipse cx="0" cy="0" rx="212" ry="102" stroke={SM_COLORS.sage} strokeWidth="1.8" strokeDasharray="7 8" opacity="0.6" />
        <ellipse cx="0" cy="0" rx="188" ry="88" stroke={SM_COLORS.gold} strokeWidth="2.6" />
        <ellipse cx="0" cy="0" rx="165" ry="76" stroke={SM_COLORS.primary} strokeWidth="2.4" />
        {/* Highlighted red drift sliver (+11 min gap!) */}
        <path d="M 162 -16 A 165 76 0 0 1 158 18" stroke={SM_COLORS.brick} strokeWidth="7" strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t * 4)} />
      </g>

      {/* Motion trail behind Earth */}
      <line x1={tx} y1={ty} x2={ex} y2={ey} stroke={SM_COLORS.sage} strokeWidth="6" strokeLinecap="round" opacity="0.32" />

      {/* Glowing Sun */}
      <g transform={`translate(290 212) scale(${pulse})`}>
        <circle cx="0" cy="0" r="56" fill="rgba(200, 169, 107, 0.25)" />
        <g transform={`rotate(${t * 16})`}>
          {Array.from({ length: 16 }).map((_, i) => {
            const ang = (i * 22.5 * Math.PI) / 180;
            const r1 = 34;
            const r2 = i % 2 === 0 ? 52 : 44;
            return (
              <line
                key={i}
                x1={Math.cos(ang) * r1}
                y1={Math.sin(ang) * r1}
                x2={Math.cos(ang) * r2}
                y2={Math.sin(ang) * r2}
                stroke={SM_COLORS.goldDeep}
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}
        </g>
        <circle cx="0" cy="0" r="30" fill={SM_COLORS.gold} stroke={SM_COLORS.primary} strokeWidth="3" />
        <circle cx="0" cy="0" r="21" fill="#EAD4A2" />
      </g>

      {/* Live Orbiting Earth */}
      <g transform={`translate(${ex} ${ey})`}>
        <ellipse cx="0" cy="0" rx="34" ry="10" transform="rotate(-18)" stroke={SM_COLORS.sage} strokeWidth="2.2" opacity="0.7" />
        <circle cx="0" cy="0" r="22" fill="#E3ECE8" stroke={SM_COLORS.primary} strokeWidth="3" />
        <path d="M -11 -9 Q -2 -3 4 -11 Q 12 -10 13 -1 Q 6 8 -3 4 Q -10 12 -15 4" fill={SM_COLORS.sage} opacity="0.75" />
        <circle cx="3" cy="11" r="4" fill={SM_COLORS.sage} opacity="0.7" />
      </g>

      {/* Drifting error badge near right arc */}
      <g transform="translate(464 152)">
        <rect x="-46" y="-20" width="92" height="40" rx="20" fill={SM_COLORS.brick} stroke={SM_COLORS.primary} strokeWidth="2.2" />
        <text x="0" y="7" textAnchor="middle" fill="#FDFCF9" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="20" fontWeight="800">
          +11 m
        </text>
      </g>

      {/* Counter-rotating Brass Armillary Sphere on Left */}
      <g transform="translate(128 242)">
        <ellipse cx="0" cy="144" rx="54" ry="14" fill="rgba(30,29,27,0.12)" />
        <ellipse cx="0" cy="136" rx="46" ry="12" fill="#E6DFD1" stroke={SM_COLORS.primary} strokeWidth="3" />
        <path d="M -28 134 C -18 118 -12 96 -10 74 L 10 74 C 12 96 18 118 28 134" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="3" />
        <circle cx="0" cy="0" r="82" fill="rgba(253,252,249,0.72)" stroke={SM_COLORS.primary} strokeWidth="3.2" />
        <g transform={`rotate(${t * 14})`}>
          <ellipse cx="0" cy="0" rx="76" ry="28" stroke={SM_COLORS.goldDeep} strokeWidth="3.4" />
        </g>
        <g transform={`rotate(${-t * 10 + 48})`}>
          <ellipse cx="0" cy="0" rx="74" ry="24" stroke={SM_COLORS.sage} strokeWidth="2.6" />
        </g>
        <ellipse cx="0" cy="0" rx="26" ry="78" transform="rotate(14)" stroke={SM_COLORS.primary} strokeWidth="2.2" />
        <circle cx="0" cy="0" r="16" fill={SM_COLORS.gold} stroke={SM_COLORS.primary} strokeWidth="2.5" />
        <ellipse cx="0" cy="0" rx="94" ry="20" stroke={SM_COLORS.gold} strokeWidth="4" />
      </g>

      {/* Twinkling stars */}
      {[
        [232, 82, 9, 0],
        [434, 88, 10, 1.5],
        [394, 344, 8, 2.7],
        [240, 356, 7, 0.8],
      ].map(([cx, cy, s, ph], i) => {
        const sc = 0.75 + 0.35 * Math.abs(Math.sin(t * 2.2 + ph));
        return (
          <g key={i} transform={`translate(${cx} ${cy}) scale(${sc})`}>
            <path d={`M 0 ${-s} Q 0 0 ${s} 0 Q 0 0 0 ${s} Q 0 0 ${-s} 0 Q 0 0 0 ${-s} Z`} fill={SM_COLORS.gold} />
          </g>
        );
      })}
    </svg>
  );
};
