import React from "react";
import { Easing, interpolate } from "remotion";
import { SM_COLORS } from "../constants";

interface Props {
  absTimeSec: number;
  startSec: number;
  size?: number;
}

/**
 * Rich Flash/SWF-style swaying date palm scene:
 * Warm summer sun, lush swaying fronds that shake with breeze, golden ruthab
 * dates popping off clusters, dropping into a flowing desert stream, and
 * creating expanding circular water ripples!
 */
export const KurmaRuthabSvg: React.FC<Props> = ({
  absTimeSec,
  startSec,
  size = 820,
}) => {
  const t = Math.max(0, absTimeSec - startSec);
  const enter = interpolate(t, [0, 0.65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Lively gentle breeze + extra shake amplitude at start
  const sway = Math.sin(t * 2.6) * 3.8 + Math.sin(t * 5.2) * 1.1;

  const fronds: Array<[number, number, number]> = [
    [-165, 146, 40],
    [-138, 162, 26],
    [-110, 152, 16],
    [-84, 138, -8],
    [-58, 156, -24],
    [-30, 158, -32],
    [-4, 136, -38],
    [22, 126, -32],
    [198, 126, 36],
  ];

  const dropPhase = (i: number) => (t * 0.62 + i * 0.24) % 1;

  return (
    <svg
      width={size}
      height={size * 0.9}
      viewBox="0 0 500 450"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", margin: "0 auto", opacity: enter, overflow: "visible" }}
    >
      {/* Warm summer glow backdrop */}
      <circle cx="385" cy="94" r="74" fill="rgba(200, 169, 107, 0.28)" />
      <g transform={`translate(385 94) rotate(${t * 14})`}>
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i * 36 * Math.PI) / 180;
          return <line key={i} x1={Math.cos(a) * 40} y1={Math.sin(a) * 40} x2={Math.cos(a) * 58} y2={Math.sin(a) * 58} stroke={SM_COLORS.gold} strokeWidth="3.2" strokeLinecap="round" />;
        })}
      </g>
      <circle cx="385" cy="94" r="34" fill={SM_COLORS.gold} stroke={SM_COLORS.primary} strokeWidth="2.8" />

      {/* Ground dunes */}
      <path d="M 32 386 Q 160 364 285 382 Q 395 362 470 390 L 470 440 L 32 440 Z" fill="#EFEAE0" />
      <path d="M 32 386 Q 160 364 285 382 Q 395 362 470 390" stroke={SM_COLORS.primary} strokeWidth="2.8" fill="none" />

      {/* Flowing desert stream */}
      <path
        d="M 275 376 Q 228 394 272 410 Q 320 426 244 442 L 154 442 Q 214 422 208 402 Q 204 388 228 376 Z"
        fill="#CFE0DB"
        stroke={SM_COLORS.sage}
        strokeWidth="2.6"
      />
      {/* Animated stream shimmer dashes */}
      {[0, 1, 2].map((i) => {
        const shift = ((t * 28 + i * 24) % 52) - 10;
        return (
          <path
            key={i}
            d={`M ${222 + i * 16} ${388 + shift} Q ${244 + i * 12} ${394 + shift} ${264 + i * 8} ${390 + shift}`}
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.78"
          />
        );
      })}

      {/* Smooth river stones */}
      <ellipse cx="198" cy="406" rx="22" ry="10" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.6" />
      <ellipse cx="308" cy="418" rx="20" ry="9" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="2.6" />

      {/* Sturdy Curved Palm Trunk with rich warm fill */}
      <path
        d="M 192 384 C 202 310 218 232 242 154 L 268 158 C 250 236 238 312 230 384 Z"
        fill="#B99C76"
        stroke={SM_COLORS.primary}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {Array.from({ length: 12 }).map((_, i) => {
        const u = i / 12;
        const y = 372 - u * 204;
        const xL = 196 + u * 46;
        const xR = 230 + u * 36;
        return (
          <path
            key={i}
            d={`M ${xL} ${y} Q ${(xL + xR) / 2} ${y + 9} ${xR} ${y - 2}`}
            stroke={SM_COLORS.primary}
            strokeWidth="2.2"
          />
        );
      })}

      {/* Swaying Lush Sage-Green Crown */}
      <g transform={`translate(254 154) rotate(${sway})`}>
        {fronds.map(([deg, len, bend], idx) => {
          const rad = (deg * Math.PI) / 180;
          const ex = Math.cos(rad) * len;
          const ey = Math.sin(rad) * len + Math.abs(bend) * 0.42;
          const cx = Math.cos(rad) * (len * 0.54);
          const cy = Math.sin(rad) * (len * 0.54) - Math.abs(bend) * 0.42;
          const tipBend = Math.sin(t * 2.2 + idx) * 2.5;
          return (
            <g key={idx}>
              <path
                d={`M 0 0 Q ${cx} ${cy} ${ex} ${ey + tipBend}`}
                stroke={SM_COLORS.primary}
                strokeWidth="3.8"
                strokeLinecap="round"
              />
              {Array.from({ length: 8 }).map((_, j) => {
                const u = (j + 1.2) / 9.2;
                const px = 2 * (1 - u) * u * cx + u * u * ex;
                const py = 2 * (1 - u) * u * cy + u * u * (ey + tipBend);
                const lLen = 20 + Math.sin(u * Math.PI) * 18;
                const dir = deg > -90 && deg < 90 ? 1 : -1;
                return (
                  <g key={j}>
                    <path
                      d={`M ${px} ${py} L ${px + dir * lLen * 0.45} ${py - lLen * 0.72}`}
                      stroke={SM_COLORS.sage}
                      strokeWidth="3.4"
                      strokeLinecap="round"
                    />
                    <path
                      d={`M ${px} ${py} L ${px - dir * lLen * 0.3} ${py + lLen * 0.85}`}
                      stroke={SM_COLORS.sage}
                      strokeWidth="3.4"
                      strokeLinecap="round"
                    />
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Two Plump Golden Ruthab Clusters */}
        {[
          [-38, 48, -12],
          [38, 52, 12],
        ].map(([bx, by, tilt], ci) => (
          <g key={ci} transform={`translate(${bx} ${by}) rotate(${tilt})`}>
            <path d={`M ${-bx * 0.6} ${-by} Q ${-bx * 0.1} ${-by * 0.45} 0 -10`} stroke={SM_COLORS.goldDeep} strokeWidth="3.6" fill="none" />
            {[
              [-18, -2], [-6, -4], [6, -2], [18, 0],
              [-22, 12], [-10, 10], [2, 12], [14, 12], [24, 14],
              [-16, 26], [-4, 26], [8, 26], [18, 28],
              [-8, 40], [4, 40], [-2, 52],
            ].map(([dx, dy], di) => (
              <ellipse
                key={di}
                cx={dx}
                cy={dy}
                rx="7"
                ry="11"
                fill={SM_COLORS.gold}
                stroke={SM_COLORS.primary}
                strokeWidth="1.8"
              />
            ))}
          </g>
        ))}
      </g>

      {/* Falling golden ruthab dates + splash ripples! */}
      {[
        [206, 232, 174],
        [286, 240, 166],
        [308, 254, 152],
        [258, 260, 146],
      ].map(([sx, sy, dist], i) => {
        const p = dropPhase(i);
        const y = sy + p * p * dist;
        const splashP = p > 0.86 ? (p - 0.86) / 0.14 : 0;
        return (
          <g key={i}>
            {p <= 0.88 && (
              <ellipse
                cx={sx + Math.sin(p * 8 + i) * 5}
                cy={y}
                rx="7"
                ry="11"
                transform={`rotate(${p * 180 + i * 35} ${sx} ${y})`}
                fill={SM_COLORS.gold}
                stroke={SM_COLORS.primary}
                strokeWidth="1.8"
              />
            )}
            {splashP > 0 && (
              <ellipse
                cx={sx}
                cy={402}
                rx={10 + splashP * 26}
                ry={3 + splashP * 8}
                stroke="#FFFFFF"
                strokeWidth="2.6"
                fill="none"
                opacity={1 - splashP}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};
