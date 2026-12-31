import React from "react";
import { Easing, interpolate } from "remotion";
import { SM_COLORS } from "../constants";

interface Props {
  absTimeSec: number;
  startSec: number;
  size?: number;
}

/**
 * Rich Flash/SWF-style animated vector scene (fills + crisp 3px strokes):
 * Moving golden sun arcing across the sky, sweeping Roman sundial shadow,
 * counter-rotating sky rings, and unrolling parchment scroll.
 */
export const RomawiJulianSvg: React.FC<Props> = ({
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
  const unroll = interpolate(t, [0.4, 1.8], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Sun moves smoothly along an upper arc; sundial shadow tracks it
  const sunPhase = (Math.sin(t * 0.55 - 0.8) + 1) / 2; // 0..1
  const sunAngle = interpolate(sunPhase, [0, 1], [-145, -35]) * (Math.PI / 180);
  const sunX = 250 + Math.cos(sunAngle) * 185;
  const sunY = 235 + Math.sin(sunAngle) * 145;
  const shadowDeg = interpolate(sunPhase, [0, 1], [155, 25]);
  const shadowRad = (shadowDeg * Math.PI) / 180;
  const shX = 185 + Math.cos(shadowRad) * 68;
  const shY = 285 + Math.sin(shadowRad) * 32;

  return (
    <svg
      width={size}
      height={size * 0.88}
      viewBox="0 0 500 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", margin: "0 auto", opacity: enter, overflow: "visible" }}
    >
      {/* Warm architectural backdrop arch */}
      <path
        d="M 42 390 L 42 200 A 208 188 0 0 1 458 200 L 458 390 Z"
        fill={SM_COLORS.goldSoft}
        stroke={SM_COLORS.gold}
        strokeWidth="2.4"
        opacity="0.7"
      />
      <path
        d="M 66 205 A 184 166 0 0 1 434 205"
        stroke={SM_COLORS.gold}
        strokeWidth="2"
        strokeDasharray="8 9"
        opacity="0.75"
      />

      {/* Moving Glowing Golden Sun */}
      <g transform={`translate(${sunX} ${sunY})`}>
        <circle cx="0" cy="0" r="64" fill="rgba(200, 169, 107, 0.22)" />
        <g transform={`rotate(${t * 18})`}>
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            const r1 = 36;
            const r2 = i % 2 === 0 ? 58 : 48;
            return (
              <line
                key={i}
                x1={Math.cos(a) * r1}
                y1={Math.sin(a) * r1}
                x2={Math.cos(a) * r2}
                y2={Math.sin(a) * r2}
                stroke={SM_COLORS.goldDeep}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            );
          })}
        </g>
        <circle cx="0" cy="0" r="32" fill={SM_COLORS.gold} stroke={SM_COLORS.primary} strokeWidth="3" />
        <circle cx="0" cy="0" r="22" fill="#E6CFA0" stroke={SM_COLORS.goldDeep} strokeWidth="1.5" />
      </g>

      {/* Roman Pedestal Sundial */}
      <g>
        {/* Ground shadow */}
        <ellipse cx="192" cy="396" rx="92" ry="18" fill="rgba(30,29,27,0.12)" />
        {/* Stepped marble base */}
        <ellipse cx="185" cy="390" rx="68" ry="19" fill="#EFEAE0" stroke={SM_COLORS.primary} strokeWidth="3.2" />
        <path
          d="M 117 390 L 117 372 A 68 19 0 0 0 253 372 L 253 390"
          fill="#E6DFD1"
          stroke={SM_COLORS.primary}
          strokeWidth="3.2"
        />
        <ellipse cx="185" cy="372" rx="62" ry="16" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.8" />
        {/* Fluted column */}
        <path
          d="M 140 370 C 144 342 146 322 144 300 L 226 300 C 224 322 226 342 230 370"
          fill={SM_COLORS.paperCard}
          stroke={SM_COLORS.primary}
          strokeWidth="3.2"
        />
        {[-28, -14, 0, 14, 28].map((dx, i) => (
          <line
            key={i}
            x1={185 + dx}
            y1={308}
            x2={185 + dx * 1.1}
            y2={364}
            stroke={SM_COLORS.goldDeep}
            strokeWidth="2.2"
            opacity="0.7"
          />
        ))}
        {/* Dial basin */}
        <path
          d="M 96 286 C 102 324 140 338 185 338 C 230 338 268 324 274 286"
          fill="#EAE2D2"
          stroke={SM_COLORS.primary}
          strokeWidth="3.2"
        />
        <ellipse cx="185" cy="285" rx="92" ry="44" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="3.4" />
        <ellipse cx="185" cy="285" rx="76" ry="35" fill={SM_COLORS.goldSoft} stroke={SM_COLORS.goldDeep} strokeWidth="2" />
        {/* Hour ticks */}
        {Array.from({ length: 12 }).map((_, i) => {
          const ang = (i * 30 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={185 + Math.cos(ang) * 60}
              y1={285 + Math.sin(ang) * 27}
              x2={185 + Math.cos(ang) * 76}
              y2={285 + Math.sin(ang) * 35}
              stroke={i % 3 === 0 ? SM_COLORS.sage : SM_COLORS.primary}
              strokeWidth={i % 3 === 0 ? "3" : "1.8"}
            />
          );
        })}
        {/* Sweeping live shadow triangle! */}
        <polygon
          points={`185,285 170,278 ${shX},${shY}`}
          fill="rgba(44, 94, 79, 0.35)"
          stroke={SM_COLORS.sage}
          strokeWidth="2"
        />
        {/* Brass Gnomon */}
        <path
          d="M 185 285 L 154 270 L 146 210 L 185 268 Z"
          fill={SM_COLORS.gold}
          stroke={SM_COLORS.primary}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </g>

      {/* Unrolling Parchment Scroll on right */}
      <g transform="translate(302 228)">
        <ellipse cx="64" cy="164" rx="78" ry="12" fill="rgba(30,29,27,0.1)" />
        {/* Top wooden rod */}
        <rect x="-6" y="0" width="142" height="22" rx="11" fill={SM_COLORS.sage} stroke={SM_COLORS.primary} strokeWidth="3" />
        <circle cx="-4" cy="11" r="7" fill={SM_COLORS.gold} />
        <circle cx="134" cy="11" r="7" fill={SM_COLORS.gold} />
        {/* Unrolling paper sheet */}
        <rect
          x="10"
          y="20"
          width="110"
          height={Math.round(126 * unroll)}
          fill={SM_COLORS.paperCard}
          stroke={SM_COLORS.primary}
          strokeWidth="3"
        />
        {/* Roman numerals revealed as scroll unrolls */}
        {unroll > 0.4 && (
          <text
            x="65"
            y="64"
            textAnchor="middle"
            fill={SM_COLORS.terracotta}
            fontFamily="Georgia, serif"
            fontSize="26"
            fontWeight="700"
          >
            XLV • 45
          </text>
        )}
        {unroll > 0.65 && (
          <>
            <line x1="28" y1="84" x2="102" y2="84" stroke={SM_COLORS.gold} strokeWidth="3" strokeLinecap="round" />
            <line x1="28" y1="102" x2="88" y2="102" stroke={SM_COLORS.primaryMuted} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="28" y1="120" x2="96" y2="120" stroke={SM_COLORS.primaryMuted} strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}
        {/* Bottom moving roller */}
        <rect
          x="-6"
          y={18 + Math.round(126 * unroll)}
          width="142"
          height="22"
          rx="11"
          fill={SM_COLORS.sage}
          stroke={SM_COLORS.primary}
          strokeWidth="3"
        />
      </g>

      {/* Laurel sprig accent */}
      <g transform={`translate(76 340) rotate(${Math.sin(t * 1.6) * 3})`}>
        <path d="M 0 36 Q -18 -8 -6 -54" stroke={SM_COLORS.sage} strokeWidth="3" fill="none" />
        {[
          [-10, 14, -40],
          [-2, 0, 35],
          [-14, -14, -36],
          [-4, -28, 30],
          [-10, -44, -22],
        ].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx="12" ry="5" transform={`rotate(${r} ${x} ${y})`} fill={SM_COLORS.sageSoft} stroke={SM_COLORS.sage} strokeWidth="2" />
        ))}
      </g>

      {/* Ground baseline */}
      <line x1="24" y1="396" x2="476" y2="396" stroke={SM_COLORS.primary} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
};
