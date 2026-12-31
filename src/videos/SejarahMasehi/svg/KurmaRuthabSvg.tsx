import React from "react";
import { SM_COLORS } from "../constants";
import { dashStyle, drawProgress } from "./drawUtils";

interface Props {
  absTimeSec: number;
  startSec: number;
  size?: number;
}

/**
 * Programmatic monoline SVG inspired by references/03_kurma_ruthab.png:
 * Curved date palm tree with segmented trunk, lush fanning fronds, golden ruthab
 * clusters, gently falling ripe dates, and a winding desert stream.
 */
export const KurmaRuthabSvg: React.FC<Props> = ({
  absTimeSec,
  startSec,
  size = 440,
}) => {
  const pTrunk = drawProgress(absTimeSec, startSec, 1.0);
  const pFronds = drawProgress(absTimeSec, startSec + 0.25, 1.3);
  const pDates = drawProgress(absTimeSec, startSec + 0.6, 0.9);
  const pStream = drawProgress(absTimeSec, startSec + 0.4, 1.2);

  const sway = Math.sin((absTimeSec - startSec) * 1.4) * 1.8;

  // Frond definitions: [angleDeg, length, bend]
  const fronds: Array<[number, number, number]> = [
    [-162, 138, 42],
    [-138, 152, 28],
    [-112, 146, 16],
    [-86, 135, -8],
    [-62, 148, -22],
    [-34, 150, -34],
    [-10, 128, -40],
    [18, 118, -32],
    [198, 116, 36],
  ];

  // Falling ruthab drops loop smoothly
  const dropPhase = (i: number) => ((absTimeSec - startSec) * 0.45 + i * 0.27) % 1;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", margin: "0 auto", overflow: "visible" }}
    >
      {/* Ground & Winding Stream */}
      <g opacity={pStream}>
        <path d="M 105 408 Q 165 402 225 406" stroke={SM_COLORS.primary} strokeWidth="1.5" />
        <path d="M 335 408 Q 375 404 405 412" stroke={SM_COLORS.primary} strokeWidth="1.5" />
        {/* Stream banks */}
        <path
          d="M 278 408 Q 248 422 285 436 Q 318 450 245 466 Q 195 476 168 482"
          stroke={SM_COLORS.primary}
          strokeWidth="1.8"
          {...dashStyle(260, pStream)}
        />
        <path
          d="M 326 408 Q 312 420 348 434 Q 378 446 312 470 Q 274 480 250 486"
          stroke={SM_COLORS.primary}
          strokeWidth="1.8"
          {...dashStyle(260, pStream)}
        />
        {/* Golden water ripples */}
        {[
          "M 278 420 Q 302 425 322 422",
          "M 294 438 Q 320 444 338 440",
          "M 244 456 Q 274 462 298 458",
          "M 206 472 Q 238 476 266 472",
        ].map((d, i) => (
          <path key={i} d={d} stroke={SM_COLORS.gold} strokeWidth="1.5" strokeLinecap="round" opacity={0.85 * pStream} />
        ))}
        {/* River stones */}
        <ellipse cx="222" cy="436" rx="18" ry="8" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.6" />
        <ellipse cx="322" cy="458" rx="16" ry="7" fill={SM_COLORS.paperCard} stroke={SM_COLORS.primary} strokeWidth="1.6" />
        {/* Grass tufts */}
        <path d="M 192 414 Q 184 394 176 382 M 196 414 Q 196 388 194 374 M 202 414 Q 210 395 216 385" stroke={SM_COLORS.primary} strokeWidth="1.4" strokeLinecap="round" />
        <path d="M 250 416 Q 258 398 265 388 M 244 416 Q 246 392 252 380" stroke={SM_COLORS.primary} strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* Curved Segmented Trunk */}
      <g>
        <path
          d="M 204 414 C 212 340 226 262 248 188"
          stroke={SM_COLORS.primary}
          strokeWidth="2.4"
          strokeLinecap="round"
          {...dashStyle(260, pTrunk)}
        />
        <path
          d="M 232 414 C 240 342 252 266 264 190"
          stroke={SM_COLORS.primary}
          strokeWidth="2.4"
          strokeLinecap="round"
          {...dashStyle(260, pTrunk)}
        />
        {/* Bark segments */}
        {Array.from({ length: 13 }).map((_, i) => {
          const t = i / 13;
          const y = 400 - t * 204;
          const xL = 206 + t * 40;
          const xR = 234 + t * 28;
          return (
            <path
              key={i}
              d={`M ${xL} ${y} Q ${(xL + xR) / 2} ${y + 6} ${xR} ${y - 2}`}
              stroke={SM_COLORS.primary}
              strokeWidth="1.3"
              opacity={pTrunk}
            />
          );
        })}
      </g>

      {/* Fanning Pinnate Fronds */}
      <g transform={`translate(256 184) rotate(${sway})`} opacity={Math.min(1, pFronds * 1.4)}>
        {fronds.map(([deg, len, bend], idx) => {
          const rad = (deg * Math.PI) / 180;
          const ex = Math.cos(rad) * len;
          const ey = Math.sin(rad) * len + Math.abs(bend) * 0.45;
          const cx = Math.cos(rad) * (len * 0.52);
          const cy = Math.sin(rad) * (len * 0.52) - Math.abs(bend) * 0.35;
          const leaflets = 9;
          return (
            <g key={idx}>
              <path
                d={`M 0 0 Q ${cx} ${cy} ${ex} ${ey}`}
                stroke={SM_COLORS.primary}
                strokeWidth="2"
                strokeLinecap="round"
                {...dashStyle(180, pFronds)}
              />
              {Array.from({ length: leaflets }).map((_, j) => {
                const u = (j + 1) / (leaflets + 1);
                const px = (1 - u) * (1 - u) * 0 + 2 * (1 - u) * u * cx + u * u * ex;
                const py = (1 - u) * (1 - u) * 0 + 2 * (1 - u) * u * cy + u * u * ey;
                const lLen = 18 + Math.sin(u * Math.PI) * 14;
                const dir = deg > -90 && deg < 90 ? 1 : -1;
                return (
                  <g key={j} opacity={pFronds}>
                    <path
                      d={`M ${px} ${py} L ${px + dir * lLen * 0.45} ${py - lLen * 0.72}`}
                      stroke={SM_COLORS.primary}
                      strokeWidth="1.25"
                      strokeLinecap="round"
                    />
                    <path
                      d={`M ${px} ${py} L ${px - dir * lLen * 0.35} ${py + lLen * 0.85}`}
                      stroke={SM_COLORS.primary}
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Two Hanging Clusters of Golden Ruthab */}
        {[
          [-32, 46, -12],
          [34, 52, 14],
        ].map(([bx, by, tilt], ci) => (
          <g key={ci} opacity={pDates} transform={`translate(${bx} ${by}) rotate(${tilt})`}>
            <path
              d={`M ${-bx * 0.65} ${-by + 4} Q ${-bx * 0.15} ${-by * 0.55} 0 -10`}
              stroke={SM_COLORS.gold}
              strokeWidth="2"
              fill="none"
            />
            {[
              [-14, -4], [-4, -6], [6, -4], [14, -2],
              [-18, 8], [-8, 6], [2, 8], [12, 8], [20, 10],
              [-12, 20], [-2, 20], [8, 20], [16, 22],
              [-6, 32], [4, 32], [0, 42],
            ].map(([dx, dy], di) => (
              <ellipse
                key={di}
                cx={dx}
                cy={dy}
                rx="5"
                ry="8"
                fill="rgba(179,139,77,0.68)"
                stroke={SM_COLORS.primary}
                strokeWidth="1.1"
              />
            ))}
          </g>
        ))}
      </g>

      {/* Falling golden ruthab dates */}
      {pDates > 0.3 &&
        [
          [206, 260, 130],
          [286, 275, 135],
          [304, 290, 128],
          [322, 265, 148],
        ].map(([sx, sy, dist], i) => {
          const t = dropPhase(i);
          const y = sy + t * t * dist;
          const op = t < 0.15 ? t / 0.15 : t > 0.85 ? (1 - t) / 0.15 : 1;
          return (
            <ellipse
              key={i}
              cx={sx + Math.sin(t * 6 + i) * 3}
              cy={y}
              rx="4.6"
              ry="7.5"
              transform={`rotate(${(i % 2 === 0 ? 1 : -1) * 18} ${sx} ${y})`}
              fill={SM_COLORS.gold}
              stroke={SM_COLORS.primary}
              strokeWidth="1.1"
              opacity={op * pDates}
            />
          );
        })}
    </svg>
  );
};
