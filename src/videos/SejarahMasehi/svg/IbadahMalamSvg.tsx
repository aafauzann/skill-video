import React from "react";
import { Easing, interpolate } from "remotion";
import { SM_COLORS } from "../constants";

interface Props {
  absTimeSec: number;
  startSec: number;
  size?: number;
}

/**
 * Rich Flash/SWF-style serene night worship scene:
 * Deep sage night arch, pulsing golden fanus lantern rays, drifting light motes,
 * swinging tasbih beads, illuminated open Mushaf on carved rehal, and twinkling crescent!
 */
export const IbadahMalamSvg: React.FC<Props> = ({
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
  const glow = 0.72 + Math.sin(t * 2.8) * 0.28;
  const swing = Math.sin(t * 2.0) * 4;

  const beads = Array.from({ length: 18 }).map((_, i) => {
    const a = (i / 18) * Math.PI * 2;
    return [246 + Math.cos(a) * 26, 294 + Math.sin(a) * 32];
  });

  return (
    <svg
      width={size}
      height={size * 0.85}
      viewBox="0 0 520 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", margin: "0 auto", opacity: enter, overflow: "visible" }}
    >
      {/* Serene deep sage night arch */}
      <path
        d="M 40 392 L 40 212 A 220 194 0 0 1 480 212 L 480 392 Z"
        fill="#1E352F"
        stroke={SM_COLORS.gold}
        strokeWidth="3.2"
      />

      {/* Glowing golden light pool from lantern */}
      <circle cx="156" cy="296" r={82 + glow * 26} fill={`rgba(255, 220, 110, ${0.14 + glow * 0.12})`} />

      {/* Crescent moon & twinkling stars */}
      <g transform="translate(260 104)">
        <path
          d="M 10 -34 A 34 34 0 1 0 32 14 A 26 26 0 1 1 10 -34 Z"
          fill="#EBD08A"
          stroke="#FDFCF9"
          strokeWidth="1.6"
        />
      </g>
      {[
        [146, 126, 9, 0.2],
        [368, 116, 11, 1.5],
        [394, 184, 7, 2.6],
        [114, 194, 7, 1.1],
      ].map(([cx, cy, s, ph], i) => {
        const sc = 0.65 + 0.45 * Math.abs(Math.sin(t * 2.5 + ph));
        return (
          <g key={i} transform={`translate(${cx} ${cy}) scale(${sc})`}>
            <path d={`M 0 ${-s} Q 0 0 ${s} 0 Q 0 0 0 ${s} Q 0 0 ${-s} 0 Q 0 0 0 ${-s} Z`} fill="#FDFCF9" />
          </g>
        );
      })}

      {/* Floating warm light motes rising upward */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const p = (t * 0.22 + i * 0.17) % 1;
        const mx = 110 + i * 56 + Math.sin(t * 1.8 + i) * 14;
        const my = 350 - p * 230;
        const op = p < 0.2 ? p / 0.2 : p > 0.8 ? (1 - p) / 0.2 : 0.7;
        return <circle key={i} cx={mx} cy={my} r={3 + (i % 2) * 1.8} fill="#FFE082" opacity={op} />;
      })}

      {/* Ornate Glowing Fanus Lantern */}
      <g>
        <g transform="translate(156 294)" opacity={0.45 + 0.55 * glow}>
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={Math.cos(a) * 46}
                y1={Math.sin(a) * 46}
                x2={Math.cos(a) * (i % 2 === 0 ? 78 : 62)}
                y2={Math.sin(a) * (i % 2 === 0 ? 78 : 62)}
                stroke="#FFD86B"
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}
        </g>
        <circle cx="156" cy="196" r="11" stroke={SM_COLORS.gold} strokeWidth="3.2" />
        <path
          d="M 118 254 C 122 222 140 208 156 206 C 172 208 190 222 194 254 Z"
          fill={SM_COLORS.gold}
          stroke={SM_COLORS.primary}
          strokeWidth="3"
        />
        <rect x="114" y="254" width="84" height="94" rx="4" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="3" />
        {/* Warm lit lantern glass */}
        <path
          d="M 134 338 L 134 278 Q 156 260 178 278 L 178 338 Z"
          fill={`rgba(255, 220, 96, ${0.55 + glow * 0.4})`}
          stroke={SM_COLORS.goldDeep}
          strokeWidth="2.4"
        />
        {/* Live flickering flame */}
        <path
          d={`M 156 ${288 - glow * 6} Q 168 308 156 324 Q 144 308 156 ${288 - glow * 6} Z`}
          fill="#FF9F1C"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
        <path d="M 106 348 L 206 348 L 198 370 L 114 370 Z" fill={SM_COLORS.gold} stroke={SM_COLORS.primary} strokeWidth="3" />
      </g>

      {/* Carved Wooden Rehal + Illuminated Open Mushaf */}
      <g>
        <path d="M 206 364 L 320 306 L 336 320 L 222 378 Z" fill="#B99C76" stroke={SM_COLORS.primary} strokeWidth="3" />
        <path d="M 244 388 L 328 308 L 346 322 L 262 400 Z" fill="#D4BA93" stroke={SM_COLORS.primary} strokeWidth="3" />
        <path d="M 332 316 L 434 372 L 420 384 L 318 328 Z" fill="#B99C76" stroke={SM_COLORS.primary} strokeWidth="3" />
        {/* Open Mushaf pages */}
        <path
          d="M 190 248 L 268 210 L 324 246 L 392 210 L 448 248 L 328 318 Z"
          fill={SM_COLORS.paperCard}
          stroke={SM_COLORS.primary}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <polygon points="212,248 268,220 314,248 260,280" fill={SM_COLORS.goldSoft} stroke={SM_COLORS.goldDeep} strokeWidth="2.2" />
        <polygon points="334,250 388,220 430,248 372,280" fill={SM_COLORS.goldSoft} stroke={SM_COLORS.goldDeep} strokeWidth="2.2" />
        <line x1="324" y1="246" x2="324" y2="314" stroke={SM_COLORS.primary} strokeWidth="3" />
      </g>

      {/* Gently Swinging Tasbih + Golden Tassel */}
      <g>
        {beads.map(([bx, by], i) => (
          <circle key={i} cx={bx} cy={by} r="4.8" fill="#EBD08A" stroke={SM_COLORS.primary} strokeWidth="1.6" />
        ))}
        <g transform={`translate(246 328) rotate(${swing})`}>
          <circle cx="0" cy="0" r="6" fill={SM_COLORS.gold} stroke={SM_COLORS.primary} strokeWidth="1.8" />
          <path d="M 0 6 L -7 28 M 0 6 L 0 32 M 0 6 L 7 28" stroke={SM_COLORS.gold} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </g>

      {/* Ground bar */}
      <rect x="24" y="392" width="472" height="16" rx="8" fill={SM_COLORS.gold} stroke={SM_COLORS.primary} strokeWidth="2.8" />
    </svg>
  );
};
