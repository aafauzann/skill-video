import React, { useId } from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";

const INK = "#1E1E1E";
const PAPER = "#F5EFE6";
const IVORY = "#FFFDF8";
const ACCENT = "#B85D43"; // Muted Terracotta
const SLATE = "#4A5D6E"; // Slate Blue-Gray
const WATER_LIGHT = "#C9D8E2";
const WATER_MID = "#8EA8BA";
const SAND = "#E6D2B8";
const EARTH_CLAY = "#C9967D";
const GOLD = "#D4B475";

const toFrame = (sec: number, fps: number) => Math.round(sec * fps);

/**
 * 1) Bumi berputar + ombak laut bergerak, dengan opsi berhenti mendadak (haltAtSec).
 * Selaras dengan gaya tinta arang, terracotta, & slate di atas kertas krem #F5EFE6.
 */
export const AnimatedEarthOcean: React.FC<{
  absTimeSec: number;
  haltAtSec?: number;
  top?: number;
  size?: number;
}> = ({ absTimeSec, haltAtSec = 2.52, top = 500, size = 620 }) => {
  const { fps } = useVideoConfig();
  const clipId = useId().replace(/:/g, "");
  const absFrame = toFrame(absTimeSec, fps);
  const haltFrame = toFrame(haltAtSec, fps);

  // Fase rotasi berjalan cepat lalu mengerem mendadak di haltAtSec
  const spinTime =
    absTimeSec < haltAtSec
      ? absTimeSec
      : haltAtSec +
        interpolate(absTimeSec, [haltAtSec, haltAtSec + 0.35], [0, 0.14], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });

  const isHalting = absTimeSec >= haltAtSec;
  const haltDeltaF = Math.max(0, absFrame - haltFrame);

  // Getaran kejut mikro saat bumi berhenti mendadak
  const shakeX = isHalting
    ? Math.sin(haltDeltaF * 1.9) * Math.exp(-haltDeltaF * 0.18) * 14
    : 0;
  const shockP = isHalting
    ? interpolate(haltDeltaF, [0, 22], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    : 0;

  // Geseran benua di dalam klip bola bumi (efek 3D berputar)
  const lonOffset = ((spinTime * 88) % 360) - 180;
  const waveShift = spinTime * 115;

  const wavePath = (baseY: number, amp: number, freq: number, phase: number) => {
    const pts: string[] = [`M 0 180`, `L 0 ${baseY}`];
    for (let x = 0; x <= 760; x += 20) {
      const y = baseY + Math.sin((x + phase) * freq) * amp + Math.cos((x - phase * 0.6) * freq * 1.7) * (amp * 0.32);
      pts.push(`L ${x} ${y.toFixed(1)}`);
    }
    pts.push(`L 760 180 Z`);
    return pts.join(" ");
  };

  const waveCrest = (baseY: number, amp: number, freq: number, phase: number) => {
    const pts: string[] = [];
    for (let x = 0; x <= 760; x += 16) {
      const y = baseY + Math.sin((x + phase) * freq) * amp + Math.cos((x - phase * 0.6) * freq * 1.7) * (amp * 0.32);
      pts.push(`${x === 0 ? "M" : "L"} ${x} ${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  // Panah orbit mengelilingi bumi
  const arrowOpacity = isHalting
    ? interpolate(haltDeltaF, [0, 10], [1, 0.35], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <svg
        width={size}
        height={size * 1.18}
        viewBox="0 0 760 890"
        style={{ display: "block", overflow: "visible" }}
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx="380" cy="340" r="218" />
          </clipPath>
        </defs>

        {/* Gelombang kejut saat berhenti mendadak */}
        {isHalting && shockP > 0.01 && (
          <g>
            <circle
              cx="380"
              cy="340"
              r={218 + shockP * 96}
              fill="none"
              stroke={ACCENT}
              strokeWidth={Math.max(1, 7 * (1 - shockP))}
              opacity={1 - shockP}
            />
            <circle
              cx="380"
              cy="340"
              r={218 + shockP * 54}
              fill="none"
              stroke={INK}
              strokeWidth={Math.max(1, 4 * (1 - shockP))}
              strokeDasharray="12 10"
              opacity={(1 - shockP) * 0.8}
            />
          </g>
        )}

        {/* Grup globe dengan micro-shake */}
        <g transform={`translate(${shakeX.toFixed(1)}, 0)`}>
          {/* Halo atmosfer lembut */}
          <circle cx="380" cy="340" r="236" fill="rgba(142, 168, 186, 0.16)" />

          {/* Bola laut dasar */}
          <circle cx="380" cy="340" r="218" fill={WATER_LIGHT} stroke={INK} strokeWidth="4.5" />

          {/* Isi berputar di dalam klip bumi */}
          <g clipPath={`url(#${clipId})`}>
            {/* Garis lintang */}
            {[205, 272, 340, 408, 475].map((latY) => (
              <path
                key={latY}
                d={`M 140 ${latY} Q 380 ${latY + (latY - 340) * 0.16} 620 ${latY}`}
                fill="none"
                stroke="rgba(74, 93, 110, 0.35)"
                strokeWidth="2"
              />
            ))}

            {/* Garis bujur berputar */}
            {[-240, -160, -80, 0, 80, 160, 240].map((offset) => {
              const rx = Math.sin((((offset + lonOffset) % 360) * Math.PI) / 180) * 218;
              return (
                <ellipse
                  key={offset}
                  cx="380"
                  cy="340"
                  rx={Math.max(2, Math.abs(rx))}
                  ry="218"
                  fill="none"
                  stroke="rgba(74, 93, 110, 0.3)"
                  strokeWidth="2"
                />
              );
            })}

            {/* Benua editorial (digeser melingkar agar terasa berputar 3D) */}
            {[-460, 0, 460].map((shift) => {
              const x = shift + lonOffset * 1.25;
              return (
                <g key={shift} transform={`translate(${x.toFixed(1)}, 0)`}>
                  <path
                    d="M 270 198 C 310 185, 360 205, 348 250 C 338 286, 305 292, 290 326 C 278 358, 308 395, 286 438 C 266 472, 240 442, 244 398 C 248 356, 232 325, 246 285 C 254 256, 248 214, 270 198 Z"
                    fill={EARTH_CLAY}
                    stroke={INK}
                    strokeWidth="2.8"
                    opacity="0.88"
                  />
                  <path
                    d="M 412 184 C 460 176, 518 202, 502 252 C 492 276, 468 274, 456 296 C 482 318, 512 344, 492 396 C 474 442, 434 454, 424 416 C 414 374, 396 346, 408 308 C 418 276, 388 228, 412 184 Z"
                    fill={EARTH_CLAY}
                    stroke={INK}
                    strokeWidth="2.8"
                    opacity="0.88"
                  />
                </g>
              );
            })}

            {/* Bayangan sisi malam lembut */}
            <path
              d="M 465 110 C 390 220, 390 460, 465 570 L 630 570 L 630 110 Z"
              fill="rgba(30, 30, 30, 0.1)"
            />
          </g>

          {/* Poros miring bumi */}
          <line x1="342" y1="88" x2="418" y2="592" stroke={INK} strokeWidth="2.5" strokeDasharray="8 8" opacity="0.55" />
          <circle cx="342" cy="88" r="5" fill={ACCENT} />
          <circle cx="418" cy="592" r="5" fill={ACCENT} />

          {/* Panah rotasi melengkung di sekeliling bumi */}
          <g opacity={arrowOpacity}>
            <path
              d="M 132 392 C 150 470, 560 470, 626 312"
              fill="none"
              stroke={isHalting ? ACCENT : INK}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <polyline
              points="604,332 626,312 636,341"
              fill="none"
              stroke={isHalting ? ACCENT : INK}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 176 206 C 216 142, 286 108, 356 108"
              fill="none"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray="10 8"
            />
            <polyline
              points="336,96 358,108 336,122"
              fill="none"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Label STOP saat direm */}
          {isHalting && (
            <g
              transform={`translate(380, 620) scale(${interpolate(
                Math.min(1, haltDeltaF / 12),
                [0, 1],
                [0.75, 1]
              )})`}
              opacity={interpolate(haltDeltaF, [0, 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            >
              <rect
                x="-142"
                y="-26"
                width="284"
                height="50"
                rx="25"
                fill={ACCENT}
                stroke={IVORY}
                strokeWidth="3"
              />
              <text
                x="0"
                y="7"
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="21"
                fontWeight="800"
                letterSpacing="1.6"
                fill={IVORY}
              >
                STOP MENDADAK!
              </text>
            </g>
          )}
        </g>

        {/* Lapisan ombak laut bergerak dengan tepi memudar halus */}
        <defs>
          <linearGradient id={`${clipId}-wave-fade`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="10%" stopColor="white" stopOpacity="1" />
            <stop offset="90%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id={`${clipId}-wave-mask`}>
            <rect x="0" y="0" width="760" height="180" fill={`url(#${clipId}-wave-fade)`} />
          </mask>
        </defs>
        <g transform="translate(0, 686)" mask={`url(#${clipId}-wave-mask)`}>
          <path d={wavePath(52, 13, 0.017, waveShift * 0.7)} fill={WATER_MID} opacity="0.52" />
          <path d={waveCrest(52, 13, 0.017, waveShift * 0.7)} fill="none" stroke={SLATE} strokeWidth="2.8" />

          <path d={wavePath(82, 16, 0.021, -waveShift * 1.1)} fill={WATER_LIGHT} opacity="0.92" />
          <path d={waveCrest(82, 16, 0.021, -waveShift * 1.1)} fill="none" stroke={INK} strokeWidth="3.2" />

          <path d={wavePath(118, 10, 0.026, waveShift * 1.45)} fill={PAPER} opacity="0.9" />
          <path d={waveCrest(118, 10, 0.026, waveShift * 1.45)} fill="none" stroke={SLATE} strokeWidth="2.2" />
        </g>
      </svg>
    </div>
  );
};

/**
 * 2) Penampang lapisan samudra & kerak bumi beranimasi.
 * - mode="calm": ombak tenang mengalir (Hook Beat 2: air laut tidak tumpah?)
 * - mode="tsunami": kerak bergetar di joltAtSec, ombak naik meluap besar di tsunamiAtSec!
 */
export const AnimatedOceanLayers: React.FC<{
  absTimeSec: number;
  mode: "calm" | "tsunami";
  joltAtSec?: number;
  tsunamiAtSec?: number;
  top?: number;
}> = ({ absTimeSec, mode, joltAtSec = 129.16, tsunamiAtSec = 131.82, top = 660 }) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);
  const waveT = absTimeSec * 2.9;

  const isTsunamiMode = mode === "tsunami";
  const joltDelta = Math.max(0, absFrame - toFrame(joltAtSec, fps));
  const crustShake =
    isTsunamiMode && absTimeSec >= joltAtSec
      ? Math.sin(joltDelta * 2.2) * Math.exp(-joltDelta * 0.14) * 12
      : 0;

  const surgeP =
    isTsunamiMode && absTimeSec >= tsunamiAtSec
      ? spring({
          frame: absFrame - toFrame(tsunamiAtSec, fps),
          fps,
          config: { damping: 16, stiffness: 90 },
        })
      : 0;

  const calmCheckP =
    !isTsunamiMode && absTimeSec >= 4.08
      ? spring({
          frame: Math.max(0, absFrame - toFrame(4.08, fps)),
          fps,
          config: { damping: 20, stiffness: 120 },
        })
      : 0;

  const crestY = (x: number, phaseOffset = 0) => {
    const base = 225 + Math.sin(x * 0.018 + waveT + phaseOffset) * 11;
    if (!isTsunamiMode) {
      return base + Math.cos(x * 0.032 - waveT * 0.9) * 5;
    }
    // Gelombang pasang raksasa menyapu ke kanan menuju daratan!
    const peakCenter = 220 + surgeP * 380;
    const dist = (x - peakCenter) / 145;
    const gaussian = Math.exp(-dist * dist);
    return base - gaussian * surgeP * 142;
  };

  const buildSurface = (phaseOffset = 0) => {
    const pts: string[] = [`M 60 330`];
    for (let x = 60; x <= 820; x += 16) {
      pts.push(`L ${x} ${crestY(x, phaseOffset).toFixed(1)}`);
    }
    pts.push(`L 820 330 Z`);
    return pts.join(" ");
  };

  const buildCrestLine = (phaseOffset = 0) => {
    const pts: string[] = [];
    for (let x = 60; x <= 820; x += 16) {
      pts.push(`${x === 60 ? "M" : "L"} ${x} ${crestY(x, phaseOffset).toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const surgeArrowsP =
    isTsunamiMode && absTimeSec >= tsunamiAtSec
      ? interpolate(absFrame, [toFrame(tsunamiAtSec, fps), toFrame(tsunamiAtSec + 0.5, fps)], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <svg width="920" height="530" viewBox="0 0 880 510" style={{ display: "block", overflow: "visible" }}>
        <g transform={`translate(${crustShake.toFixed(1)}, 0)`}>
          {/* Bagian belakang blok air (kedalaman) */}
          <path d={buildSurface(1.1)} fill={WATER_MID} opacity="0.58" />
          <path d={buildCrestLine(1.1)} fill="none" stroke={SLATE} strokeWidth="2.5" />

          {/* Bagian depan blok air */}
          <path d={buildSurface(0)} fill={WATER_LIGHT} opacity="0.92" />
          <path d={buildCrestLine(0)} fill="none" stroke={INK} strokeWidth="3.5" />

          {/* Percikan air saat gelombang tsunami meluap */}
          {surgeP > 0.2 &&
            [0, 1, 2, 3, 4, 5].map((i) => {
              const cx = 230 + surgeP * 370 + i * 24 + Math.sin(waveT + i) * 12;
              const cy = 148 - (i % 3) * 20 - Math.abs(Math.cos(waveT * 1.4 + i)) * 22;
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={4 + (i % 3) * 2.2}
                  fill={WATER_MID}
                  stroke={INK}
                  strokeWidth="1.5"
                  opacity={Math.min(1, surgeP)}
                />
              );
            })}

          {/* Garis arus maju di atas air saat tsunami */}
          {surgeArrowsP > 0.01 && (
            <g opacity={surgeArrowsP}>
              {[250, 410].map((yShift, idx) => {
                const startX = 140 + ((absTimeSec * 220 + idx * 90) % 220);
                return (
                  <g key={yShift}>
                    <line
                      x1={startX}
                      y1={yShift - 110}
                      x2={startX + 120}
                      y2={yShift - 110}
                      stroke={ACCENT}
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <polyline
                      points={`${startX + 100},${yShift - 126} ${startX + 124},${yShift - 110} ${startX + 100},${yShift - 94}`}
                      fill="none"
                      stroke={ACCENT}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                );
              })}
              <text
                x="440"
                y="38"
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="24"
                fontWeight="800"
                letterSpacing="2"
                fill={ACCENT}
              >
                AIR LAUT MELUAP KE DARATAN!
              </text>
            </g>
          )}

          {/* Mode tenang: panah penahan halus + tanda tanya */}
          {!isTsunamiMode && calmCheckP > 0.01 && (
            <g opacity={calmCheckP}>
              {[240, 440, 640].map((cx) => (
                <g key={cx}>
                  <line x1={cx} y1="126" x2={cx} y2="188" stroke={SLATE} strokeWidth="4" strokeLinecap="round" />
                  <polyline
                    points={`${cx - 12},174 ${cx},190 ${cx + 12},174`}
                    fill="none"
                    stroke={SLATE}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              ))}
              <rect x="290" y="68" width="300" height="44" rx="22" fill={IVORY} stroke={ACCENT} strokeWidth="2.5" />
              <text
                x="440"
                y="98"
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="20"
                fontWeight="800"
                letterSpacing="1.6"
                fill={ACCENT}
              >
                KENAPA TETAP TENANG?
              </text>
            </g>
          )}

          {/* Mini rumah daratan di sisi kanan saat tsunami */}
          {isTsunamiMode && (
            <g transform="translate(718, 224)">
              <rect x="0" y="42" width="76" height="58" fill={IVORY} stroke={INK} strokeWidth="3" />
              <polygon points="-8,44 38,6 84,44" fill={EARTH_CLAY} stroke={INK} strokeWidth="3" />
              <rect x="16" y="64" width="16" height="22" fill={SLATE} />
              <rect x="46" y="60" width="16" height="16" fill={WATER_LIGHT} stroke={INK} strokeWidth="2" />
            </g>
          )}

          {/* Lapisan sedimen pasir */}
          <rect x="60" y="324" width="760" height="44" fill={SAND} stroke={INK} strokeWidth="3.5" />
          {/* Lapisan tanah liat terracotta */}
          <rect x="60" y="368" width="760" height="44" fill={EARTH_CLAY} stroke={INK} strokeWidth="3.5" />
          {/* Lapisan batuan dasar gelap */}
          <rect x="60" y="412" width="760" height="62" fill="#46433E" stroke={INK} strokeWidth="3.5" />
          {/* Tekstur garis patahan */}
          <path d="M 190 412 L 155 474 M 360 412 L 405 474 M 595 412 L 560 474" stroke={INK} strokeWidth="2.5" opacity="0.55" />

          {/* Panah rem pada kerak bumi di mode tsunami */}
          {isTsunamiMode && absTimeSec >= joltAtSec && (
            <g opacity={interpolate(joltDelta, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
              <line x1="205" y1="444" x2="88" y2="444" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
              <polyline
                points="108,430 86,444 108,458"
                fill="none"
                stroke={GOLD}
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="440"
                y="452"
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="22"
                fontWeight="800"
                letterSpacing="2"
                fill={IVORY}
              >
                KERAK BUMI BERHENTI
              </text>
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};

/**
 * 3) Tata surya bergerak bergaya astronomi klasik (selaras 10_tata_surya.jpg).
 * - mode="orbit": seluruh planet berevolusi mulus mengelilingi matahari.
 * - mode="pause-sun": matahari dikunci halo penahan di pauseAtSec (Hook Beat 6).
 * - mode="earth-spin": menyorot bumi & rotasi porosnya (Inersia 94.9–102.5s).
 */
export const AnimatedSolarSystem: React.FC<{
  absTimeSec: number;
  mode?: "orbit" | "pause-sun" | "earth-spin";
  pauseAtSec?: number;
  top?: number;
  size?: number;
  opacity?: number;
}> = ({
  absTimeSec,
  mode = "orbit",
  pauseAtSec = 18.62,
  top = 560,
  size = 860,
  opacity = 1,
}) => {
  const { fps } = useVideoConfig();

  const isPausedSun = mode === "pause-sun" && absTimeSec >= pauseAtSec;
  const pauseP = isPausedSun
    ? spring({
        frame: Math.max(0, toFrame(absTimeSec - pauseAtSec, fps)),
        fps,
        config: { damping: 18, stiffness: 110 },
      })
    : 0;

  const t = isPausedSun ? pauseAtSec + (absTimeSec - pauseAtSec) * 0.08 : absTimeSec;
  const coronaRot = t * 14;

  const planets = [
    { r: 122, speed: 1.08, angle0: 0.4, size: 11, fill: SLATE },
    { r: 176, speed: 0.72, angle0: 2.3, size: 16, fill: EARTH_CLAY },
    { r: 242, speed: 0.48, angle0: -0.9, size: 22, fill: WATER_MID, hasMoon: true, isEarth: true },
    { r: 308, speed: 0.34, angle0: 1.4, size: 15, fill: ACCENT },
    { r: 368, speed: 0.22, angle0: 3.7, size: 28, fill: GOLD, hasRing: true },
  ];

  // Sinar matahari bergelombang ala ukiran klasik
  const rays = Array.from({ length: 18 }, (_, i) => {
    const deg = i * 20;
    const isMajor = i % 2 === 0;
    return (
      <path
        key={i}
        d={
          isMajor
            ? "M 0 -64 Q 7 -86 0 -106"
            : "M 0 -64 Q -5 -78 0 -90"
        }
        fill="none"
        stroke={isMajor ? ACCENT : GOLD}
        strokeWidth={isMajor ? 3.5 : 2.5}
        strokeLinecap="round"
        transform={`rotate(${deg})`}
      />
    );
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top,
        display: "flex",
        justifyContent: "center",
        opacity,
        pointerEvents: "none",
      }}
    >
      <svg width={size} height={size} viewBox="-430 -430 860 860" style={{ display: "block", overflow: "visible" }}>
        {/* Garis salib astronomi */}
        <line x1="-415" y1="0" x2="415" y2="0" stroke={SLATE} strokeWidth="1.5" strokeDasharray="8 10" opacity="0.45" />
        <line x1="0" y1="-415" x2="0" y2="415" stroke={SLATE} strokeWidth="1.5" strokeDasharray="8 10" opacity="0.45" />

        {/* Cincin orbit */}
        {planets.map((p) => (
          <circle
            key={p.r}
            cx="0"
            cy="0"
            r={p.r}
            fill="none"
            stroke={p.isEarth && mode === "earth-spin" ? ACCENT : INK}
            strokeWidth={p.isEarth && mode === "earth-spin" ? 3 : 1.7}
            strokeDasharray={p.isEarth ? undefined : "7 9"}
            opacity={p.isEarth && mode === "earth-spin" ? 0.85 : 0.48}
          />
        ))}

        {/* Korona & matahari */}
        <g transform={`rotate(${coronaRot.toFixed(1)})`}>{rays}</g>
        <circle
          cx="0"
          cy="0"
          r={58 + Math.sin(absTimeSec * 2.4) * 2.5}
          fill={ACCENT}
          stroke={INK}
          strokeWidth="3.5"
        />
        <circle cx="0" cy="0" r="44" fill="none" stroke={GOLD} strokeWidth="2" strokeDasharray="6 6" opacity="0.7" />

        {/* Halo pengunci ketika matahari ditahan */}
        {isPausedSun && (
          <g transform={`scale(${interpolate(pauseP, [0, 1], [1.45, 1])})`} opacity={pauseP}>
            <circle cx="0" cy="0" r="114" fill="none" stroke={ACCENT} strokeWidth="4.5" strokeDasharray="16 10" />
            <rect x="-136" y="122" width="272" height="40" rx="20" fill={ACCENT} stroke={IVORY} strokeWidth="2.5" />
            <text
              x="0"
              y="148"
              textAnchor="middle"
              fontFamily="Inter, sans-serif"
              fontSize="17"
              fontWeight="800"
              letterSpacing="1.6"
              fill={IVORY}
            >
              MATAHARI DITAHAN
            </text>
          </g>
        )}

        {/* Planet-planet berevolusi */}
        {planets.map((p, idx) => {
          const ang = p.angle0 + t * p.speed;
          const px = Math.cos(ang) * p.r;
          const py = Math.sin(ang) * p.r;
          const moonAng = absTimeSec * 3.1;
          return (
            <g key={idx} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)})`}>
              {p.hasRing && (
                <ellipse
                  cx="0"
                  cy="0"
                  rx="46"
                  ry="14"
                  transform="rotate(-22)"
                  fill="none"
                  stroke={INK}
                  strokeWidth="2.8"
                />
              )}
              <circle cx="0" cy="0" r={p.size} fill={p.fill} stroke={INK} strokeWidth="2.8" />
              {p.hasMoon && (
                <>
                  <circle cx="0" cy="0" r="44" fill="none" stroke={SLATE} strokeWidth="1.4" strokeDasharray="4 5" opacity="0.7" />
                  <circle
                    cx={Math.cos(moonAng) * 44}
                    cy={Math.sin(moonAng) * 44}
                    r="6.5"
                    fill={IVORY}
                    stroke={INK}
                    strokeWidth="2"
                  />
                </>
              )}
              {/* Indikator rotasi poros bumi */}
              {p.isEarth && mode === "earth-spin" && (
                <g transform={`rotate(${(absTimeSec * 120) % 360})`}>
                  <path
                    d="M -34 0 A 34 34 0 0 1 26 -22"
                    fill="none"
                    stroke={ACCENT}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <polyline points="14,-28 28,-22 20,-10" fill="none" stroke={ACCENT} strokeWidth="3.5" strokeLinecap="round" />
                </g>
              )}
            </g>
          );
        })}

        {/* Label penjelasan mode earth-spin */}
        {mode === "earth-spin" && (
          <g>
            <rect x="-250" y="348" width="500" height="46" rx="23" fill={IVORY} stroke={ACCENT} strokeWidth="2.5" />
            <text
              x="0"
              y="379"
              textAnchor="middle"
              fontFamily="Inter, sans-serif"
              fontSize="20"
              fontWeight="800"
              letterSpacing="1.2"
              fill={ACCENT}
            >
              BUMI BERPUTAR PADA POROSNYA
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

/**
 * 4) Simulasi Fisika Bus Melaju -> Rem Mendadak -> Gaya Mempertahankan Diri (Inersia)!
 * Disinkronkan tepat ke audio Whisper:
 * - 117.02s: bus melaju kencang (jalan & pohon bergerak, roda berputar, asap knalpot)
 * - 120.52s: REM mendadak (lampu rem menyala, ban berasap, bekas rem, bodi menukik!)
 * - 122.90s: penumpang terlempar maju & panah inersia "Mempertahankan gerak maju"
 */
export const AnimatedInertiaBus: React.FC<{
  absTimeSec: number;
  startSec?: number;
  brakeSec?: number;
  lurchSec?: number;
}> = ({ absTimeSec, startSec = 117.02, brakeSec = 120.52, lurchSec = 122.9 }) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);
  const startFrame = toFrame(startSec, fps);
  const brakeFrame = toFrame(brakeSec, fps);
  const lurchFrame = toFrame(lurchSec, fps);

  // Jarak tempuh jalanan (kecepatan penuh lalu mengerem sampai 0 di brakeSec + 0.65s)
  const cruiseSpeed = 520; // px/s
  const decelDur = 0.65;
  const elapsed = Math.max(0, absTimeSec - startSec);
  const cruiseDur = brakeSec - startSec;
  let roadDist = 0;
  let speedRatio = 1;

  if (elapsed <= cruiseDur) {
    roadDist = elapsed * cruiseSpeed;
    speedRatio = 1;
  } else if (elapsed <= cruiseDur + decelDur) {
    const dt = elapsed - cruiseDur;
    // Percepatan negatif konstan menuju berhenti
    roadDist = cruiseDur * cruiseSpeed + cruiseSpeed * dt - (cruiseSpeed / (2 * decelDur)) * dt * dt;
    speedRatio = Math.max(0, 1 - dt / decelDur);
  } else {
    roadDist = cruiseDur * cruiseSpeed + (cruiseSpeed * decelDur) / 2;
    speedRatio = 0;
  }

  // Masuknya bus ke tengah layar
  const enterX = interpolate(absFrame, [startFrame, startFrame + 28], [-220, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Pengereman & efek menukik hidung bus (nose dive physics)
  const isBraking = absTimeSec >= brakeSec;
  const brakeDeltaF = Math.max(0, absFrame - brakeFrame);
  const pitchDeg = isBraking
    ? Math.sin(Math.min(1, brakeDeltaF / 24) * Math.PI) * 3.8 +
      Math.sin(brakeDeltaF * 0.45) * Math.exp(-brakeDeltaF * 0.14) * 2.2
    : 0;
  const suspensionBounce = speedRatio > 0.05 ? Math.sin(absTimeSec * 22) * 1.8 * speedRatio : 0;

  // Gerak penumpang terdorong ke depan (efek mempertahankan gerak maju!)
  const passengerLean =
    absTimeSec >= brakeSec
      ? interpolate(absFrame, [brakeFrame, brakeFrame + 14], [0, 18], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.back(1.6)),
        }) +
        (absTimeSec >= lurchSec
          ? interpolate(absFrame, [lurchFrame, lurchFrame + 16], [0, 14], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.back(1.8)),
            })
          : 0)
      : 0;

  const strapSwing = isBraking
    ? Math.min(34, passengerLean * 1.15) * Math.exp(-Math.max(0, brakeDeltaF - 18) * 0.015)
    : Math.sin(absTimeSec * 8) * 3 * speedRatio;

  const wheelAngle = (roadDist / 29) * (180 / Math.PI);

  const remArrowP = interpolate(absFrame, [brakeFrame, brakeFrame + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lurchArrowP = interpolate(absFrame, [lurchFrame - 12, lurchFrame + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const skidWidth = isBraking
    ? interpolate(brakeDeltaF, [0, 22], [0, 145], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  // Status fase di label bawah
  const phaseLabel =
    absTimeSec < brakeSec
      ? "FASE 1 • BUS MELAJU KENCANG (v →)"
      : absTimeSec < lurchSec
        ? "FASE 2 • DIREM MENDADAK! BUS BERHENTI"
        : "FASE 3 • GAYA INERSIA: TUBUH TETAP MAJU →";

  const phaseColor = absTimeSec < brakeSec ? SLATE : ACCENT;

  const roadOffset = roadDist % 84;
  const poleOffset = roadDist % 320;

  return (
    <div style={{ width: "100%", overflow: "hidden", borderRadius: 10 }}>
      <svg width="100%" height="260" viewBox="0 0 880 260" style={{ display: "block" }}>
        {/* Langit & garis latar belakang parallax */}
        <line x1="20" y1="206" x2="860" y2="206" stroke={INK} strokeWidth="3.5" />

        {/* Pohon / tiang jalan bergerak ke kiri saat bus melaju */}
        {[-1, 0, 1, 2, 3].map((k) => {
          const px = 860 - ((poleOffset + k * 320 + 960) % 1280) + 120;
          return (
            <g key={k} transform={`translate(${px.toFixed(1)}, 0)`} opacity="0.45">
              <line x1="0" y1="126" x2="0" y2="206" stroke={SLATE} strokeWidth="3" />
              <circle cx="0" cy="116" r="22" fill={WATER_LIGHT} stroke={SLATE} strokeWidth="2.5" />
            </g>
          );
        })}

        {/* Marka jalan putus-putus bergerak */}
        {Array.from({ length: 13 }, (_, i) => {
          const x = i * 84 - roadOffset;
          return (
            <rect
              key={i}
              x={x}
              y="222"
              width="44"
              height="6"
              rx="3"
              fill={SLATE}
              opacity="0.7"
            />
          );
        })}

        {/* Garis angin kecepatan saat melaju */}
        {speedRatio > 0.2 &&
          [78, 114, 148].map((y, idx) => {
            const lx = 90 + ((absTimeSec * 420 + idx * 70) % 130);
            return (
              <line
                key={y}
                x1={lx + enterX}
                y1={y}
                x2={lx + 42 * speedRatio + enterX}
                y2={y}
                stroke={SLATE}
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity={0.45 * speedRatio}
              />
            );
          })}

        {/* Bekas rem hitam di aspal */}
        {skidWidth > 2 && (
          <g transform={`translate(${enterX.toFixed(1)}, 0)`}>
            <line x1={276 - skidWidth} y1="207" x2="276" y2="207" stroke={INK} strokeWidth="6" strokeLinecap="round" opacity="0.6" />
            <line x1={526 - skidWidth} y1="207" x2="526" y2="207" stroke={INK} strokeWidth="6" strokeLinecap="round" opacity="0.6" />
          </g>
        )}

        {/* Asap knalpot saat berjalan */}
        {speedRatio > 0.25 &&
          [0, 1, 2].map((i) => {
            const p = ((absTimeSec * 2.2 + i * 0.33) % 1);
            return (
              <circle
                key={i}
                cx={176 - p * 68 + enterX}
                cy={186 - p * 18}
                r={5 + p * 10}
                fill={SLATE}
                opacity={(1 - p) * 0.32 * speedRatio}
              />
            );
          })}

        {/* Asap debu rem saat direm mendadak */}
        {isBraking &&
          brakeDeltaF < 42 &&
          [0, 1, 2].map((i) => {
            const p = Math.min(1, brakeDeltaF / 42);
            return (
              <g key={i} opacity={(1 - p) * 0.72}>
                <circle cx={276 - p * (36 + i * 18) + enterX} cy={200 - p * (14 + i * 8)} r={7 + p * 12} fill="#D6CCC2" stroke={SLATE} strokeWidth="1.2" />
                <circle cx={526 - p * (30 + i * 16) + enterX} cy={200 - p * (16 + i * 8)} r={7 + p * 12} fill="#D6CCC2" stroke={SLATE} strokeWidth="1.2" />
              </g>
            );
          })}

        {/* Grup utama Bus (masuk + pitch nose dive saat rem + suspension bounce) */}
        <g transform={`translate(${enterX.toFixed(1)}, ${suspensionBounce.toFixed(1)})`}>
          <g transform={`rotate(${pitchDeg.toFixed(2)}, 526, 178)`}>
            {/* Bodi bus */}
            <rect x="190" y="64" width="404" height="114" rx="18" fill={PAPER} stroke={INK} strokeWidth="4" />
            {/* Garis sabuk terracotta editorial */}
            <rect x="192" y="138" width="400" height="16" fill={ACCENT} opacity="0.88" />
            {/* Atap bus */}
            <path d="M 218 64 L 566 64 Q 584 64 584 74 L 200 74 Q 200 64 218 64 Z" fill={SLATE} opacity="0.2" />
            {/* Lampu depan */}
            <rect x="586" y="140" width="12" height="18" rx="4" fill={GOLD} stroke={INK} strokeWidth="2" />
            {/* Lampu REM belakang menyala terang saat direm! */}
            <rect
              x="182"
              y="136"
              width="12"
              height="24"
              rx="4"
              fill={isBraking ? "#D93829" : "#9A6B5C"}
              stroke={INK}
              strokeWidth="2"
            />
            {isBraking && (
              <circle cx="174" cy="148" r={16 + Math.sin(brakeDeltaF * 0.8) * 3} fill="rgba(217,56,41,0.32)" />
            )}

            {/* Jendela + penumpang yang terdorong maju akibat inersia! */}
            {[224, 304, 384].map((wx, idx) => (
              <g key={wx}>
                <rect x={wx} y="80" width="68" height="48" rx="7" fill={IVORY} stroke={SLATE} strokeWidth="2.5" />
                {/* Gantungan tangan / strap di dalam bus */}
                <line
                  x1={wx + 16}
                  y1="82"
                  x2={wx + 16 + Math.sin((strapSwing * Math.PI) / 180) * 18}
                  y2={82 + Math.cos((strapSwing * Math.PI) / 180) * 18}
                  stroke={SLATE}
                  strokeWidth="2"
                />
                {/* Bayangan posisi awal penumpang (ghost) saat terlempar maju */}
                {passengerLean > 6 && (
                  <g opacity="0.28">
                    <circle cx={wx + 32} cy="99" r="7" fill={SLATE} />
                    <line x1={wx + 32} y1="106" x2={wx + 32} y2="128" stroke={SLATE} strokeWidth="6" strokeLinecap="round" />
                  </g>
                )}
                {/* Penumpang aktif — condong ke depan sesuai gaya kelembaman */}
                <g transform={`translate(${wx + 32}, 126) rotate(${passengerLean.toFixed(1)})`}>
                  <line x1="0" y1="0" x2="0" y2="-20" stroke={idx === 1 ? ACCENT : INK} strokeWidth="7" strokeLinecap="round" />
                  <circle cx="0" cy="-28" r="8" fill={idx === 1 ? ACCENT : INK} />
                  {/* Tangan menahan ke depan saat direm */}
                  {passengerLean > 4 && (
                    <line x1="0" y1="-15" x2="14" y2="-19" stroke={idx === 1 ? ACCENT : INK} strokeWidth="4" strokeLinecap="round" />
                  )}
                </g>
              </g>
            ))}

            {/* Kaca depan supir */}
            <rect x="470" y="80" width="110" height="48" rx="8" fill={WATER_LIGHT} stroke={SLATE} strokeWidth="2.5" opacity="0.88" />
            <g transform={`translate(508, 126) rotate(${(passengerLean * 0.72).toFixed(1)})`}>
              <line x1="0" y1="0" x2="0" y2="-18" stroke={INK} strokeWidth="7" strokeLinecap="round" />
              <circle cx="0" cy="-26" r="7.5" fill={INK} />
            </g>
            {/* Setir */}
            <line x1="546" y1="126" x2="532" y2="108" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          </g>

          {/* Roda berputar (di bawah sumbu bodi, tepat di atas aspal y=206) */}
          {[276, 526].map((cx) => (
            <g key={cx} transform={`translate(${cx}, 178)`}>
              <circle cx="0" cy="0" r="28" fill={INK} />
              <circle cx="0" cy="0" r="14" fill={PAPER} stroke={SLATE} strokeWidth="2.5" />
              <g transform={`rotate(${wheelAngle.toFixed(1)})`}>
                <line x1="-12" y1="0" x2="12" y2="0" stroke={INK} strokeWidth="2.8" />
                <line x1="0" y1="-12" x2="0" y2="12" stroke={INK} strokeWidth="2.8" />
              </g>
            </g>
          ))}
        </g>

        {/* Panah kecepatan maju saat belum direm */}
        {!isBraking && (
          <g transform={`translate(${enterX.toFixed(1)}, 0)`}>
            <line x1="622" y1="118" x2="736" y2="118" stroke={SLATE} strokeWidth="6" strokeLinecap="round" />
            <polyline points="714,102 738,118 714,134" fill="none" stroke={SLATE} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <text x="680" y="92" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" fill={SLATE}>
              MELAJU
            </text>
          </g>
        )}

        {/* Panah GAYA REM ke kiri (muncul saat direm 120.52s) */}
        {isBraking && (
          <g opacity={remArrowP} transform={`translate(${enterX.toFixed(1)}, 0)`}>
            <line x1="164" y1="108" x2="48" y2="108" stroke={SLATE} strokeWidth="6.5" strokeLinecap="round" />
            <polyline points="70,92 46,108 70,124" fill="none" stroke={SLATE} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="108" y="80" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="21" fontWeight="800" fill={SLATE}>
              GAYA REM
            </text>
          </g>
        )}

        {/* Panah besar INERSIA ke depan (muncul saat badan terdorong maju 122.90s) */}
        {lurchArrowP > 0.01 && (
          <g opacity={lurchArrowP}>
            <line x1="616" y1="108" x2="758" y2="108" stroke={ACCENT} strokeWidth="7.5" strokeLinecap="round" />
            <polyline points="732,88 762,108 732,128" fill="none" stroke={ACCENT} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="692" y="76" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" fill={ACCENT}>
              INERSIA!
            </text>
            <text x="720" y="156" textAnchor="middle" fontFamily="Merriweather, Georgia, serif" fontSize="21" fontWeight="700" fill={ACCENT}>
              Tubuh tetap
            </text>
            <text x="720" y="182" textAnchor="middle" fontFamily="Merriweather, Georgia, serif" fontSize="21" fontWeight="700" fill={ACCENT}>
              terdorong maju
            </text>
          </g>
        )}

        {/* Panah melengkung di atas atap bus menunjukkan momentum mempertahankan diri */}
        {isBraking && (
          <g opacity={Math.max(0.4, lurchArrowP)}>
            <path d="M 278 44 Q 400 8 524 42" fill="none" stroke={ACCENT} strokeWidth="4.5" strokeDasharray="10 7" strokeLinecap="round" />
            <polyline points="504,28 526,42 502,52" fill="none" stroke={ACCENT} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="400" y="20" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="800" letterSpacing="1" fill={ACCENT}>
              MEMPERTAHANKAN GERAK
            </text>
          </g>
        )}
      </svg>

      {/* Bar status fase */}
      <div
        style={{
          marginTop: 8,
          padding: "10px 20px",
          borderRadius: 12,
          backgroundColor: absTimeSec < brakeSec ? "rgba(74, 93, 110, 0.1)" : "rgba(184, 93, 67, 0.12)",
          border: `1.5px solid ${phaseColor}`,
          textAlign: "center",
          fontFamily: "Inter, sans-serif",
          fontSize: 21,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: phaseColor,
        }}
      >
        {phaseLabel}
      </div>
    </div>
  );
};

/**
 * 5) Pendulum inersia berayun mulus (menggantikan extra_03_pendulum_inersia.jpg statis).
 */
export const AnimatedPendulum: React.FC<{
  absTimeSec: number;
  top?: number;
  opacity?: number;
}> = ({ absTimeSec, top = 450, opacity = 1 }) => {
  const angleDeg = Math.sin(absTimeSec * 2.15) * 34;
  const velocitySign = Math.cos(absTimeSec * 2.15) >= 0 ? 1 : -1;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top,
        display: "flex",
        justifyContent: "center",
        opacity,
        pointerEvents: "none",
      }}
    >
      <svg width="820" height="820" viewBox="0 0 820 820" style={{ display: "block", overflow: "visible" }}>
        {/* Penyangga atas */}
        <rect x="330" y="96" width="160" height="22" rx="6" fill={SLATE} stroke={INK} strokeWidth="3.5" />
        <line x1="270" y1="96" x2="550" y2="96" stroke={INK} strokeWidth="4" />
        <circle cx="410" cy="126" r="14" fill={IVORY} stroke={INK} strokeWidth="3.5" />

        {/* Busur jejak ayunan */}
        <line x1="410" y1="126" x2="410" y2="660" stroke={SLATE} strokeWidth="2" strokeDasharray="8 10" opacity="0.5" />
        <path d="M 140 530 A 480 480 0 0 0 680 530" fill="none" stroke={SLATE} strokeWidth="2.5" strokeDasharray="10 10" opacity="0.65" />
        <path d="M 190 480 A 420 420 0 0 0 630 480" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="6 8" opacity="0.4" />

        {/* Batang & bandul berayun */}
        <g transform={`translate(410, 126) rotate(${angleDeg.toFixed(2)})`}>
          <line x1="0" y1="0" x2="0" y2="480" stroke={INK} strokeWidth="6" />
          {/* Bandul */}
          <circle cx="0" cy="480" r="56" fill={PAPER} stroke={INK} strokeWidth="4" />
          <ellipse cx="0" cy="480" rx="56" ry="18" fill="none" stroke={SLATE} strokeWidth="2.5" />
          <circle cx="-16" cy="462" r="10" fill={IVORY} opacity="0.8" />
          {/* Vektor gaya arah gerak */}
          <line
            x1={velocitySign * 70}
            y1="480"
            x2={velocitySign * 145}
            y2="480"
            stroke={ACCENT}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <polyline
            points={`${velocitySign * 124},466 ${velocitySign * 148},480 ${velocitySign * 124},494`}
            fill="none"
            stroke={ACCENT}
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <text
          x="410"
          y="742"
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="24"
          fontWeight="800"
          letterSpacing="2"
          fill={SLATE}
        >
          MOMENTUM &amp; KELEMBAMAN
        </text>
      </svg>
    </div>
  );
};

/**
 * 6) Overlay matahari & bayangan jam matahari berputar lalu berhenti (selaras extra_02_jam_matahari.jpg).
 */
export const AnimatedSundialOverlay: React.FC<{
  absTimeSec: number;
  stopAtSec?: number;
  cx?: number;
  cy?: number;
}> = ({ absTimeSec, stopAtSec = 70.1, cx = 540, cy = 955 }) => {
  const isStopped = absTimeSec >= stopAtSec;
  const activeTime = isStopped ? stopAtSec : absTimeSec;
  const shadowDeg = -62 + ((activeTime - 63.64) * 14) % 90;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      {/* Busur jalur matahari tipis */}
      <path
        d={`M ${cx - 320} ${cy - 60} A 340 240 0 0 1 ${cx + 320} ${cy - 60}`}
        fill="none"
        stroke={GOLD}
        strokeWidth="3"
        strokeDasharray="10 12"
        opacity="0.72"
      />
      {/* Matahari kecil berjalan lalu berhenti */}
      {(() => {
        const ang = Math.PI + Math.min(0.68, Math.max(0.18, (activeTime - 63.64) * 0.06)) * Math.PI;
        const sx = cx + Math.cos(ang) * 320;
        const sy = cy - 60 + Math.sin(ang) * 210;
        return (
          <g transform={`translate(${sx.toFixed(1)}, ${sy.toFixed(1)})`}>
            <circle cx="0" cy="0" r={isStopped ? 32 : 24} fill={ACCENT} opacity="0.22" />
            <circle cx="0" cy="0" r="16" fill={ACCENT} stroke={INK} strokeWidth="2.5" />
          </g>
        );
      })()}
      {/* Garis bayangan gnomon */}
      <g transform={`translate(${cx}, ${cy}) rotate(${shadowDeg.toFixed(1)})`} opacity="0.58">
        <polygon points="-8,0 8,0 140,-18 140,18" fill={ACCENT} />
      </g>
    </svg>
  );
};

/**
 * 7) Overlay animasi untuk 03_perbandingan_bumi.jpg (Hook Beat 5):
 *    ombak berputar di bumi atas, awan & kilau tenang di bumi bawah.
 */
export const AnimatedEarthComparisonOverlay: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const rot = absTimeSec * 42;
  const drift = Math.sin(absTimeSec * 1.1) * 18;
  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      {/* Bumi atas: cincin ombak kacau berputar */}
      <g transform={`translate(540, 560) rotate(${rot.toFixed(1)})`} opacity="0.65">
        <circle cx="0" cy="0" r="245" fill="none" stroke={SLATE} strokeWidth="3.5" strokeDasharray="34 22" />
        <circle cx="0" cy="0" r="275" fill="none" stroke={ACCENT} strokeWidth="2.5" strokeDasharray="16 28" />
      </g>
      {/* Bumi bawah: kilau bintang tenang */}
      {[0, 1, 2, 3, 4].map((i) => {
        const pulse = 0.35 + 0.65 * Math.abs(Math.sin(absTimeSec * 1.6 + i * 1.2));
        const sx = 280 + i * 130 + drift * (i % 2 === 0 ? 0.6 : -0.6);
        const sy = 1320 + (i % 2) * 115;
        return (
          <g key={i} transform={`translate(${sx.toFixed(1)}, ${sy})`} opacity={pulse * 0.72}>
            <line x1="-10" y1="0" x2="10" y2="0" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="-10" x2="0" y2="10" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      })}
    </svg>
  );
};

/**
 * 8) Overlay sinar & busur berputar halus di atas 11_manusia_cahaya.jpg (Hook Beat 4).
 */
export const AnimatedSunriseRaysOverlay: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const pulse = 0.8 + Math.sin(absTimeSec * 2.1) * 0.16;
  const arcRot = absTimeSec * 10;
  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <g transform={`translate(690, 1465) rotate(${arcRot.toFixed(1)})`} opacity={0.34 * pulse}>
        {Array.from({ length: 12 }, (_, i) => (
          <line
            key={i}
            x1="0"
            y1="-95"
            x2="0"
            y2="-240"
            stroke={ACCENT}
            strokeWidth="3"
            strokeDasharray="10 12"
            transform={`rotate(${i * 30})`}
          />
        ))}
      </g>
      {/* Garis angin/kelembaman lembut melintas */}
      {[720, 840, 960].map((y, i) => {
        const x = ((absTimeSec * 160 + i * 260) % 1080) - 120;
        return (
          <line
            key={y}
            x1={x}
            y1={y}
            x2={x + 110}
            y2={y}
            stroke={SLATE}
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.28"
          />
        );
      })}
    </svg>
  );
};

/**
 * 9) Overlay riak air & garis kestabilan di atas 08_gedung_kokoh.jpg (Hook Beat 3).
 */
export const AnimatedBuildingsTremorOverlay: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const waveX = Math.sin(absTimeSec * 2.4) * 20;
  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      {[1290, 1345, 1405].map((y, i) => (
        <path
          key={y}
          d={`M ${120 + waveX * (i % 2 === 0 ? 1 : -1)} ${y} Q 540 ${y + 18 * Math.sin(absTimeSec * 2 + i)} ${960 - waveX * (i % 2 === 0 ? 1 : -1)} ${y}`}
          fill="none"
          stroke={SLATE}
          strokeWidth="2.5"
          strokeDasharray="18 14"
          opacity="0.4"
        />
      ))}
    </svg>
  );
};

/**
 * 10) Strip 3 elemen bergerak lalu BERHENTI SERENTAK di TasyjirView (216.28s).
 */
export const AnimatedSyncElementsBadge: React.FC<{
  absTimeSec: number;
  stopAtSec?: number;
}> = ({ absTimeSec, stopAtSec = 216.28 }) => {
  const { fps } = useVideoConfig();
  const isStopped = absTimeSec >= stopAtSec;
  const t = isStopped ? stopAtSec : absTimeSec;
  const badgeP = spring({
    frame: Math.max(0, toFrame(absTimeSec - 208.0, fps)),
    fps,
    config: { damping: 24, stiffness: 130 },
  });

  const stopP = isStopped
    ? spring({
        frame: Math.max(0, toFrame(absTimeSec - stopAtSec, fps)),
        fps,
        config: { damping: 20, stiffness: 140 },
      })
    : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        top: 1378,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 16,
        padding: "16px 26px",
        borderRadius: 18,
        backgroundColor: "rgba(255, 253, 248, 0.92)",
        border: `2px solid ${isStopped ? ACCENT : "#D6CCC2"}`,
        opacity: badgeP,
        pointerEvents: "none",
      }}
    >
      {/* Bumi */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <svg width="56" height="56" viewBox="0 0 56 56">
          <circle cx="28" cy="28" r="22" fill={WATER_LIGHT} stroke={INK} strokeWidth="2.8" />
          <g transform={`rotate(${(t * 95) % 360}, 28, 28)`}>
            <path d="M 16 18 Q 28 12 36 22 Q 30 34 18 32 Z" fill={EARTH_CLAY} stroke={INK} strokeWidth="1.8" />
          </g>
        </svg>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 22, fontWeight: 700, color: INK }}>
          Bumi
        </span>
      </div>

      {/* Air Laut */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <svg width="56" height="56" viewBox="0 0 56 56">
          <rect x="4" y="8" width="48" height="40" rx="10" fill={PAPER} stroke={INK} strokeWidth="2.4" />
          <path
            d={`M 6 ${30 + Math.sin(t * 5) * 4} Q 18 ${20 + Math.sin(t * 5) * 5} 28 ${30 + Math.cos(t * 5) * 4} T 50 ${30 + Math.sin(t * 5) * 4} L 50 46 L 6 46 Z`}
            fill={WATER_MID}
            stroke={SLATE}
            strokeWidth="2"
          />
        </svg>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 22, fontWeight: 700, color: INK }}>
          Air Laut
        </span>
      </div>

      {/* Udara */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <svg width="56" height="56" viewBox="0 0 56 56">
          {[18, 28, 38].map((y, idx) => {
            const dx = Math.sin(t * 4.5 + idx) * 6;
            return (
              <line
                key={y}
                x1={10 + dx}
                y1={y}
                x2={44 + dx}
                y2={y}
                stroke={SLATE}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 22, fontWeight: 700, color: INK }}>
          Udara
        </span>
      </div>

      {/* Status sinkron */}
      <div
        style={{
          padding: "8px 16px",
          borderRadius: 999,
          backgroundColor: isStopped ? ACCENT : SLATE,
          color: IVORY,
          fontFamily: "Inter, sans-serif",
          fontSize: 18,
          fontWeight: 800,
          letterSpacing: "0.08em",
          transform: `scale(${isStopped ? 0.92 + 0.08 * stopP : 1})`,
          whiteSpace: "nowrap",
        }}
      >
        {isStopped ? "SERENTAK BERHENTI" : "BERGERAK"}
      </div>
    </div>
  );
};
