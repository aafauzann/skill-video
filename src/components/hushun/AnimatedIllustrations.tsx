import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import { RealisticEarth } from "./RealisticEarth";

const INK = "#1E1E1E";
const PAPER = "#F5EFE6";
const IVORY = "#FFFDF8";
const ACCENT = "#B85D43"; // Muted Terracotta
const SLATE = "#4A5D6E"; // Slate Blue-Gray
const WATER_LIGHT = "#BFD2DF";
const WATER_MID = "#7D9DB3";
const WATER_DEEP = "#456882";
const SAND = "#E6D2B8";
const EARTH_CLAY = "#C9967D";
const GOLD = "#D4B475";

const toFrame = (sec: number, fps: number) => Math.round(sec * fps);

/**
 * 1) Bumi 3D REALISTIS berputar + ombak laut penuh selebar layar (1080px),
 *    berhenti mendadak di haltAtSec dengan getaran kejut & gelombang cincin.
 *    Menggunakan pure paper canvas tanpa gambar statis transparan di belakang.
 */
export const AnimatedEarthOcean: React.FC<{
  absTimeSec: number;
  haltAtSec?: number;
  top?: number;
  globeSize?: number;
}> = ({ absTimeSec, haltAtSec = 2.52, top = 465, globeSize = 570 }) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);
  const haltFrame = toFrame(haltAtSec, fps);

  // West -> East (lonDeg berkurang seiring waktu), berhenti di ~110° (Indonesia/Asia/Australia!)
  const spinTime =
    absTimeSec < haltAtSec
      ? absTimeSec
      : haltAtSec +
        interpolate(absTimeSec, [haltAtSec, haltAtSec + 0.38], [0, 0.14], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });

  const targetStopLon = 108; // Indonesia, Asia Tenggara, Australia, India & Arab di depan!
  const lonDeg = targetStopLon + (haltAtSec - spinTime) * 58;

  const isHalting = absTimeSec >= haltAtSec;
  const haltDeltaF = Math.max(0, absFrame - haltFrame);

  const shakeX = isHalting
    ? Math.sin(haltDeltaF * 1.9) * Math.exp(-haltDeltaF * 0.18) * 14
    : 0;
  const shockP = isHalting
    ? interpolate(haltDeltaF, [0, 26], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    : 0;

  const waveShift = spinTime * 155;

  const fullWavePath = (baseY: number, amp: number, freq: number, phase: number) => {
    const pts: string[] = [`M 0 260`, `L 0 ${baseY}`];
    for (let x = 0; x <= 1080; x += 24) {
      const y =
        baseY +
        Math.sin((x + phase) * freq) * amp +
        Math.cos((x - phase * 0.55) * freq * 1.65) * (amp * 0.34);
      pts.push(`L ${x} ${y.toFixed(1)}`);
    }
    pts.push(`L 1080 260 Z`);
    return pts.join(" ");
  };

  const fullWaveCrest = (baseY: number, amp: number, freq: number, phase: number) => {
    const pts: string[] = [];
    for (let x = 0; x <= 1080; x += 24) {
      const y =
        baseY +
        Math.sin((x + phase) * freq) * amp +
        Math.cos((x - phase * 0.55) * freq * 1.65) * (amp * 0.34);
      pts.push(`${x === 0 ? "M" : "L"} ${x} ${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const arrowOpacity = isHalting
    ? interpolate(haltDeltaF, [0, 12], [1, 0.3], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const center = globeSize / 2;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      {/* Hero Realistic Spinning Globe */}
      <div
        style={{
          position: "absolute",
          left: (1080 - globeSize) / 2 + shakeX,
          top,
          width: globeSize,
          height: globeSize,
        }}
      >
        <RealisticEarth
          size={globeSize}
          resolution={440}
          lonDeg={lonDeg}
          tiltDeg={6}
          axisRollDeg={10}
          atmosphere={1}
        />

        {/* Poros rotasi, panah arah putar & gelombang kejut di atas globe */}
        <svg
          width={globeSize + 200}
          height={globeSize + 180}
          viewBox={`${-100} ${-90} ${globeSize + 200} ${globeSize + 180}`}
          style={{
            position: "absolute",
            left: -100,
            top: -90,
            pointerEvents: "none",
            overflow: "visible",
          }}
        >
          {/* Gelombang kejut saat bumi berhenti mendadak */}
          {isHalting && shockP > 0.01 && (
            <g>
              <circle
                cx={center}
                cy={center}
                r={globeSize * 0.49 + shockP * 115}
                fill="none"
                stroke={ACCENT}
                strokeWidth={Math.max(1.5, 7.5 * (1 - shockP))}
                opacity={1 - shockP}
              />
              <circle
                cx={center}
                cy={center}
                r={globeSize * 0.49 + shockP * 65}
                fill="none"
                stroke={SLATE}
                strokeWidth={Math.max(1, 4.5 * (1 - shockP))}
                strokeDasharray="14 10"
                opacity={(1 - shockP) * 0.85}
              />
            </g>
          )}

          {/* Poros miring halus */}
          <g transform={`rotate(10, ${center}, ${center})`} opacity="0.65">
            <line
              x1={center}
              y1={-46}
              x2={center}
              y2={globeSize + 46}
              stroke={SLATE}
              strokeWidth="2.5"
              strokeDasharray="8 8"
            />
            <circle cx={center} cy={-46} r="5.5" fill={ACCENT} />
            <circle cx={center} cy={globeSize + 46} r="5.5" fill={ACCENT} />
          </g>

          {/* Panah rotasi melengkung Barat -> Timur */}
          <g opacity={arrowOpacity}>
            <path
              d={`M ${center - globeSize * 0.56} ${center + globeSize * 0.08} C ${center - globeSize * 0.35} ${center + globeSize * 0.44}, ${center + globeSize * 0.45} ${center + globeSize * 0.42}, ${center + globeSize * 0.58} ${center - globeSize * 0.05}`}
              fill="none"
              stroke={isHalting ? ACCENT : INK}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <polyline
              points={`${center + globeSize * 0.53},${center + globeSize * 0.01} ${center + globeSize * 0.58},${center - globeSize * 0.05} ${center + globeSize * 0.62},${center + globeSize * 0.03}`}
              fill="none"
              stroke={isHalting ? ACCENT : INK}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={`M ${center - globeSize * 0.42} ${center - globeSize * 0.39} C ${center - globeSize * 0.2} ${center - globeSize * 0.58}, ${center + globeSize * 0.2} ${center - globeSize * 0.58}, ${center + globeSize * 0.4} ${center - globeSize * 0.41}`}
              fill="none"
              stroke={SLATE}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray="10 8"
            />
            <polyline
              points={`${center + globeSize * 0.34},${center - globeSize * 0.46} ${center + globeSize * 0.42},${center - globeSize * 0.40} ${center + globeSize * 0.33},${center - globeSize * 0.35}`}
              fill="none"
              stroke={SLATE}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>

        {/* Pill STOP MENDADAK! */}
        {isHalting && (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: -78,
              display: "flex",
              justifyContent: "center",
              opacity: interpolate(haltDeltaF, [0, 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `scale(${interpolate(Math.min(1, haltDeltaF / 12), [0, 1], [0.78, 1])})`,
            }}
          >
            <div
              style={{
                padding: "12px 34px",
                borderRadius: 999,
                backgroundColor: ACCENT,
                border: `3px solid ${IVORY}`,
                boxShadow: "0 12px 26px rgba(184, 93, 67, 0.28)",
                fontFamily: "Inter, sans-serif",
                fontSize: 23,
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: IVORY,
                whiteSpace: "nowrap",
              }}
            >
              STOP MENDADAK!
            </div>
          </div>
        )}
      </div>

      {/* Ombak laut penuh selebar layar 1080px di bawah bumi */}
      <svg
        width="1080"
        height="250"
        viewBox="0 0 1080 250"
        style={{
          position: "absolute",
          left: 0,
          top: 1225,
          display: "block",
        }}
      >
        <path d={fullWavePath(72, 16, 0.013, waveShift * 0.72)} fill={WATER_DEEP} opacity="0.28" />
        <path d={fullWaveCrest(72, 16, 0.013, waveShift * 0.72)} fill="none" stroke={SLATE} strokeWidth="2.8" />

        <path d={fullWavePath(112, 20, 0.016, -waveShift * 1.08)} fill={WATER_MID} opacity="0.62" />
        <path d={fullWaveCrest(112, 20, 0.016, -waveShift * 1.08)} fill="none" stroke={INK} strokeWidth="3.2" />

        <path d={fullWavePath(160, 14, 0.02, waveShift * 1.4)} fill={WATER_LIGHT} opacity="0.92" />
        <path d={fullWaveCrest(160, 14, 0.02, waveShift * 1.4)} fill="none" stroke={SLATE} strokeWidth="2.6" />

        <path d={fullWavePath(204, 10, 0.024, -waveShift * 0.8)} fill={PAPER} opacity="0.95" />
      </svg>
    </div>
  );
};

/**
 * 2) Penampang samudra & kerak bumi beranimasi MAKSIMAL (lebar 1000px).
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
      ? Math.sin(joltDelta * 2.2) * Math.exp(-joltDelta * 0.14) * 14
      : 0;

  const surgeP =
    isTsunamiMode && absTimeSec >= tsunamiAtSec
      ? spring({
          frame: absFrame - toFrame(tsunamiAtSec, fps),
          fps,
          config: { damping: 16, stiffness: 88 },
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
    const base = 248 + Math.sin(x * 0.016 + waveT + phaseOffset) * 12;
    if (!isTsunamiMode) {
      return base + Math.cos(x * 0.028 - waveT * 0.9) * 6;
    }
    const peakCenter = 250 + surgeP * 420;
    const dist = (x - peakCenter) / 160;
    const gaussian = Math.exp(-dist * dist);
    return base - gaussian * surgeP * 148;
  };

  const buildSurface = (phaseOffset = 0) => {
    const pts: string[] = [`M 40 358`];
    for (let x = 40; x <= 940; x += 18) {
      pts.push(`L ${x} ${crestY(x, phaseOffset).toFixed(1)}`);
    }
    pts.push(`L 940 358 Z`);
    return pts.join(" ");
  };

  const buildCrestLine = (phaseOffset = 0) => {
    const pts: string[] = [];
    for (let x = 40; x <= 940; x += 18) {
      pts.push(`${x === 40 ? "M" : "L"} ${x} ${crestY(x, phaseOffset).toFixed(1)}`);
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
      <svg width="1000" height="570" viewBox="0 0 980 560" style={{ display: "block", overflow: "visible" }}>
        <g transform={`translate(${crustShake.toFixed(1)}, 0)`}>
          {/* Bagian belakang kedalaman laut */}
          <path d={buildSurface(1.1)} fill={WATER_MID} opacity="0.62" />
          <path d={buildCrestLine(1.1)} fill="none" stroke={SLATE} strokeWidth="2.8" />

          {/* Bagian depan permukaan laut */}
          <path d={buildSurface(0)} fill={WATER_LIGHT} opacity="0.94" />
          <path d={buildCrestLine(0)} fill="none" stroke={INK} strokeWidth="3.8" />

          {/* Percikan air saat gelombang tsunami meluap (aman di bawah teks judul) */}
          {surgeP > 0.2 &&
            [0, 1, 2, 3, 4, 5].map((i) => {
              const cx = 250 + surgeP * 400 + i * 28 + Math.sin(waveT + i) * 14;
              const cy = 172 - (i % 3) * 20 - Math.abs(Math.cos(waveT * 1.4 + i)) * 22;
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={4.5 + (i % 3) * 2.2}
                  fill={WATER_MID}
                  stroke={INK}
                  strokeWidth="1.5"
                  opacity={Math.min(1, surgeP)}
                />
              );
            })}

          {/* Arus & label saat tsunami */}
          {surgeArrowsP > 0.01 && (
            <g opacity={surgeArrowsP}>
              {[255, 455].map((yShift, idx) => {
                const startX = 130 + ((absTimeSec * 230 + idx * 100) % 240);
                return (
                  <g key={yShift}>
                    <line
                      x1={startX}
                      y1={yShift - 110}
                      x2={startX + 135}
                      y2={yShift - 110}
                      stroke={ACCENT}
                      strokeWidth="6.5"
                      strokeLinecap="round"
                    />
                    <polyline
                      points={`${startX + 112},${yShift - 126} ${startX + 138},${yShift - 110} ${startX + 112},${yShift - 94}`}
                      fill="none"
                      stroke={ACCENT}
                      strokeWidth="6.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                );
              })}
              <rect x="242" y="16" width="496" height="48" rx="24" fill={ACCENT} stroke={IVORY} strokeWidth="2.5" />
              <text
                x="490"
                y="49"
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="23"
                fontWeight="800"
                letterSpacing="1.8"
                fill={IVORY}
              >
                AIR LAUT MELUAP KE DARATAN!
              </text>
            </g>
          )}

          {/* Mode tenang (Hook Beat 2) */}
          {!isTsunamiMode && calmCheckP > 0.01 && (
            <g opacity={calmCheckP}>
              {[250, 490, 730].map((cx) => (
                <g key={cx}>
                  <line x1={cx} y1="142" x2={cx} y2="206" stroke={SLATE} strokeWidth="4.5" strokeLinecap="round" />
                  <polyline
                    points={`${cx - 13},191 ${cx},208 ${cx + 13},191`}
                    fill="none"
                    stroke={SLATE}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              ))}
              <rect x="305" y="74" width="370" height="50" rx="25" fill={IVORY} stroke={ACCENT} strokeWidth="2.8" />
              <text
                x="490"
                y="108"
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="22"
                fontWeight="800"
                letterSpacing="1.6"
                fill={ACCENT}
              >
                KENAPA TETAP TENANG?
              </text>
            </g>
          )}

          {/* Mini rumah daratan kanan saat tsunami */}
          {isTsunamiMode && (
            <g transform="translate(822, 246)">
              <rect x="0" y="46" width="84" height="64" fill={IVORY} stroke={INK} strokeWidth="3.2" />
              <polygon points="-10,48 42,6 94,48" fill={EARTH_CLAY} stroke={INK} strokeWidth="3.2" />
              <rect x="18" y="70" width="18" height="26" fill={SLATE} />
              <rect x="50" y="64" width="18" height="18" fill={WATER_LIGHT} stroke={INK} strokeWidth="2" />
            </g>
          )}

          {/* Lapisan sedimen, tanah liat, dan batuan dasar */}
          <rect x="40" y="352" width="900" height="48" fill={SAND} stroke={INK} strokeWidth="3.8" />
          <rect x="40" y="400" width="900" height="48" fill={EARTH_CLAY} stroke={INK} strokeWidth="3.8" />
          <rect x="40" y="448" width="900" height="72" fill="#46433E" stroke={INK} strokeWidth="3.8" />
          <path d="M 190 448 L 150 520 M 400 448 L 448 520 M 670 448 L 630 520" stroke={INK} strokeWidth="2.8" opacity="0.55" />

          {/* Label rem kerak bumi */}
          {isTsunamiMode && absTimeSec >= joltAtSec && (
            <g opacity={interpolate(joltDelta, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
              <line x1="218" y1="484" x2="78" y2="484" stroke={GOLD} strokeWidth="6.5" strokeLinecap="round" />
              <polyline
                points="100,468 74,484 100,500"
                fill="none"
                stroke={GOLD}
                strokeWidth="6.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="490"
                y="493"
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="24"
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
 * 3) Tata surya bergerak penuh (dengan Bumi 3D REALISTIS berevolusi & berotasi!).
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
  const scaleFactor = size / 860;

  const planets = [
    { r: 122, speed: 1.08, angle0: 0.4, size: 12, fill: SLATE },
    { r: 176, speed: 0.72, angle0: 2.3, size: 17, fill: EARTH_CLAY },
    { r: 242, speed: 0.48, angle0: -0.9, size: 32, fill: WATER_MID, hasMoon: true, isEarth: true },
    { r: 308, speed: 0.34, angle0: 1.4, size: 16, fill: ACCENT },
    { r: 368, speed: 0.22, angle0: 3.7, size: 30, fill: GOLD, hasRing: true },
  ];

  const earthPlanet = planets[2];
  const earthAng = earthPlanet.angle0 + t * earthPlanet.speed;
  const earthX = Math.cos(earthAng) * earthPlanet.r;
  const earthY = Math.sin(earthAng) * earthPlanet.r;
  const earthPixelSize = (mode === "earth-spin" ? 86 : 64) * scaleFactor;

  const rays = Array.from({ length: 18 }, (_, i) => {
    const deg = i * 20;
    const isMajor = i % 2 === 0;
    return (
      <path
        key={i}
        d={isMajor ? "M 0 -66 Q 7 -90 0 -112" : "M 0 -66 Q -5 -80 0 -94"}
        fill="none"
        stroke={isMajor ? ACCENT : GOLD}
        strokeWidth={isMajor ? 3.8 : 2.6}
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
      <div style={{ position: "relative", width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox="-430 -430 860 860"
          style={{ display: "block", overflow: "visible" }}
        >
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
              strokeWidth={p.isEarth && mode === "earth-spin" ? 3.2 : 1.7}
              strokeDasharray={p.isEarth ? undefined : "7 9"}
              opacity={p.isEarth && mode === "earth-spin" ? 0.85 : 0.45}
            />
          ))}

          {/* Korona & matahari */}
          <g transform={`rotate(${coronaRot.toFixed(1)})`}>{rays}</g>
          <circle
            cx="0"
            cy="0"
            r={60 + Math.sin(absTimeSec * 2.4) * 2.5}
            fill={ACCENT}
            stroke={INK}
            strokeWidth="3.5"
          />
          <circle cx="0" cy="0" r="45" fill="none" stroke={GOLD} strokeWidth="2" strokeDasharray="6 6" opacity="0.72" />

          {/* Halo pengunci ketika matahari ditahan */}
          {isPausedSun && (
            <g transform={`scale(${interpolate(pauseP, [0, 1], [1.45, 1])})`} opacity={pauseP}>
              <circle cx="0" cy="0" r="118" fill="none" stroke={ACCENT} strokeWidth="4.5" strokeDasharray="16 10" />
              <rect x="-140" y="128" width="280" height="44" rx="22" fill={ACCENT} stroke={IVORY} strokeWidth="2.5" />
              <text
                x="0"
                y="157"
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="18"
                fontWeight="800"
                letterSpacing="1.6"
                fill={IVORY}
              >
                MATAHARI DITAHAN
              </text>
            </g>
          )}

          {/* Planet non-Bumi + orbit Bulan */}
          {planets.map((p, idx) => {
            const ang = p.angle0 + t * p.speed;
            const px = Math.cos(ang) * p.r;
            const py = Math.sin(ang) * p.r;
            const moonAng = absTimeSec * 3.1;
            const moonR = mode === "earth-spin" ? 64 : 52;
            return (
              <g key={idx} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)})`}>
                {p.hasRing && (
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="49"
                    ry="15"
                    transform="rotate(-22)"
                    fill="none"
                    stroke={INK}
                    strokeWidth="2.8"
                  />
                )}
                {!p.isEarth && (
                  <circle cx="0" cy="0" r={p.size} fill={p.fill} stroke={INK} strokeWidth="2.8" />
                )}
                {p.hasMoon && (
                  <>
                    <circle
                      cx="0"
                      cy="0"
                      r={moonR}
                      fill="none"
                      stroke={SLATE}
                      strokeWidth="1.5"
                      strokeDasharray="4 5"
                      opacity="0.7"
                    />
                    <circle
                      cx={Math.cos(moonAng) * moonR}
                      cy={Math.sin(moonAng) * moonR}
                      r="7"
                      fill={IVORY}
                      stroke={INK}
                      strokeWidth="2"
                    />
                  </>
                )}
                {p.isEarth && mode === "earth-spin" && (
                  <g transform={`rotate(${(absTimeSec * 120) % 360})`}>
                    <path
                      d="M -52 0 A 52 52 0 0 1 40 -34"
                      fill="none"
                      stroke={ACCENT}
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <polyline
                      points="26,-40 42,-34 34,-20"
                      fill="none"
                      stroke={ACCENT}
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </g>
                )}
              </g>
            );
          })}

          {mode === "earth-spin" && (
            <g>
              <rect x="-256" y="346" width="512" height="48" rx="24" fill={IVORY} stroke={ACCENT} strokeWidth="2.5" />
              <text
                x="0"
                y="378"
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

        {/* Bumi 3D REALISTIS melaju tepat di koordinat orbitnya! */}
        <div
          style={{
            position: "absolute",
            left: (430 + earthX) * scaleFactor - earthPixelSize / 2,
            top: (430 + earthY) * scaleFactor - earthPixelSize / 2,
            pointerEvents: "none",
          }}
        >
          <RealisticEarth
            size={earthPixelSize}
            resolution={128}
            lonDeg={110 - absTimeSec * 82}
            tiltDeg={8}
            atmosphere={0.9}
          />
        </div>
      </div>
    </div>
  );
};

/**
 * 4) Simulasi Fisika Bus Melaju -> Rem Mendadak -> Gaya Mempertahankan Diri (Inersia)!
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

  const cruiseSpeed = 520;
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
    roadDist = cruiseDur * cruiseSpeed + cruiseSpeed * dt - (cruiseSpeed / (2 * decelDur)) * dt * dt;
    speedRatio = Math.max(0, 1 - dt / decelDur);
  } else {
    roadDist = cruiseDur * cruiseSpeed + (cruiseSpeed * decelDur) / 2;
    speedRatio = 0;
  }

  const enterX = interpolate(absFrame, [startFrame, startFrame + 28], [-220, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const isBraking = absTimeSec >= brakeSec;
  const brakeDeltaF = Math.max(0, absFrame - brakeFrame);
  const pitchDeg = isBraking
    ? Math.sin(Math.min(1, brakeDeltaF / 24) * Math.PI) * 3.8 +
      Math.sin(brakeDeltaF * 0.45) * Math.exp(-brakeDeltaF * 0.14) * 2.2
    : 0;
  const suspensionBounce = speedRatio > 0.05 ? Math.sin(absTimeSec * 22) * 1.8 * speedRatio : 0;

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
    <div style={{ width: "100%" }}>
      <div style={{ width: "100%", overflow: "hidden", borderRadius: 12 }}>
        <svg width="100%" height="268" viewBox="0 0 880 268" style={{ display: "block" }}>
          <line x1="16" y1="210" x2="864" y2="210" stroke={INK} strokeWidth="3.5" />

          {/* Pohon / tiang parallax */}
          {[-1, 0, 1, 2, 3].map((k) => {
            const px = 860 - ((poleOffset + k * 320 + 960) % 1280) + 120;
            return (
              <g key={k} transform={`translate(${px.toFixed(1)}, 0)`} opacity="0.42">
                <line x1="0" y1="130" x2="0" y2="210" stroke={SLATE} strokeWidth="3" />
                <circle cx="0" cy="120" r="22" fill={WATER_LIGHT} stroke={SLATE} strokeWidth="2.5" />
              </g>
            );
          })}

          {/* Marka jalan bergerak */}
          {Array.from({ length: 13 }, (_, i) => {
            const x = i * 84 - roadOffset;
            return <rect key={i} x={x} y="226" width="44" height="6" rx="3" fill={SLATE} opacity="0.7" />;
          })}

          {/* Garis angin kecepatan */}
          {speedRatio > 0.2 &&
            [82, 118, 152].map((y, idx) => {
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
              <line x1={276 - skidWidth} y1="211" x2="276" y2="211" stroke={INK} strokeWidth="6" strokeLinecap="round" opacity="0.6" />
              <line x1={526 - skidWidth} y1="211" x2="526" y2="211" stroke={INK} strokeWidth="6" strokeLinecap="round" opacity="0.6" />
            </g>
          )}

          {/* Asap knalpot */}
          {speedRatio > 0.25 &&
            [0, 1, 2].map((i) => {
              const p = (absTimeSec * 2.2 + i * 0.33) % 1;
              return (
                <circle
                  key={i}
                  cx={176 - p * 68 + enterX}
                  cy={190 - p * 18}
                  r={5 + p * 10}
                  fill={SLATE}
                  opacity={(1 - p) * 0.32 * speedRatio}
                />
              );
            })}

          {/* Debu rem saat direm mendadak */}
          {isBraking &&
            brakeDeltaF < 42 &&
            [0, 1, 2].map((i) => {
              const p = Math.min(1, brakeDeltaF / 42);
              return (
                <g key={i} opacity={(1 - p) * 0.72}>
                  <circle cx={276 - p * (36 + i * 18) + enterX} cy={204 - p * (14 + i * 8)} r={7 + p * 12} fill="#D6CCC2" stroke={SLATE} strokeWidth="1.2" />
                  <circle cx={526 - p * (30 + i * 16) + enterX} cy={204 - p * (16 + i * 8)} r={7 + p * 12} fill="#D6CCC2" stroke={SLATE} strokeWidth="1.2" />
                </g>
              );
            })}

          {/* Bodi Bus */}
          <g transform={`translate(${enterX.toFixed(1)}, ${suspensionBounce.toFixed(1)})`}>
            <g transform={`rotate(${pitchDeg.toFixed(2)}, 526, 182)`}>
              <rect x="190" y="68" width="404" height="114" rx="18" fill={PAPER} stroke={INK} strokeWidth="4" />
              <rect x="192" y="142" width="400" height="16" fill={ACCENT} opacity="0.9" />
              <path d="M 218 68 L 566 68 Q 584 68 584 78 L 200 78 Q 200 68 218 68 Z" fill={SLATE} opacity="0.2" />
              <rect x="586" y="144" width="12" height="18" rx="4" fill={GOLD} stroke={INK} strokeWidth="2" />
              <rect
                x="182"
                y="140"
                width="12"
                height="24"
                rx="4"
                fill={isBraking ? "#D93829" : "#9A6B5C"}
                stroke={INK}
                strokeWidth="2"
              />
              {isBraking && (
                <circle cx="174" cy="152" r={16 + Math.sin(brakeDeltaF * 0.8) * 3} fill="rgba(217,56,41,0.32)" />
              )}

              {[224, 304, 384].map((wx, idx) => (
                <g key={wx}>
                  <rect x={wx} y="84" width="68" height="48" rx="7" fill={IVORY} stroke={SLATE} strokeWidth="2.5" />
                  <line
                    x1={wx + 16}
                    y1="86"
                    x2={wx + 16 + Math.sin((strapSwing * Math.PI) / 180) * 18}
                    y2={86 + Math.cos((strapSwing * Math.PI) / 180) * 18}
                    stroke={SLATE}
                    strokeWidth="2"
                  />
                  {passengerLean > 6 && (
                    <g opacity="0.26">
                      <circle cx={wx + 32} cy="103" r="7" fill={SLATE} />
                      <line x1={wx + 32} y1="110" x2={wx + 32} y2="132" stroke={SLATE} strokeWidth="6" strokeLinecap="round" />
                    </g>
                  )}
                  <g transform={`translate(${wx + 32}, 130) rotate(${passengerLean.toFixed(1)})`}>
                    <line x1="0" y1="0" x2="0" y2="-20" stroke={idx === 1 ? ACCENT : INK} strokeWidth="7" strokeLinecap="round" />
                    <circle cx="0" cy="-28" r="8" fill={idx === 1 ? ACCENT : INK} />
                    {passengerLean > 4 && (
                      <line x1="0" y1="-15" x2="14" y2="-19" stroke={idx === 1 ? ACCENT : INK} strokeWidth="4" strokeLinecap="round" />
                    )}
                  </g>
                </g>
              ))}

              <rect x="470" y="84" width="110" height="48" rx="8" fill={WATER_LIGHT} stroke={SLATE} strokeWidth="2.5" opacity="0.88" />
              <g transform={`translate(508, 130) rotate(${(passengerLean * 0.72).toFixed(1)})`}>
                <line x1="0" y1="0" x2="0" y2="-18" stroke={INK} strokeWidth="7" strokeLinecap="round" />
                <circle cx="0" cy="-26" r="7.5" fill={INK} />
              </g>
              <line x1="546" y1="130" x2="532" y2="112" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
            </g>

            {[276, 526].map((cx) => (
              <g key={cx} transform={`translate(${cx}, 182)`}>
                <circle cx="0" cy="0" r="28" fill={INK} />
                <circle cx="0" cy="0" r="14" fill={PAPER} stroke={SLATE} strokeWidth="2.5" />
                <g transform={`rotate(${wheelAngle.toFixed(1)})`}>
                  <line x1="-12" y1="0" x2="12" y2="0" stroke={INK} strokeWidth="2.8" />
                  <line x1="0" y1="-12" x2="0" y2="12" stroke={INK} strokeWidth="2.8" />
                </g>
              </g>
            ))}
          </g>

          {!isBraking && (
            <g transform={`translate(${enterX.toFixed(1)}, 0)`}>
              <line x1="622" y1="122" x2="736" y2="122" stroke={SLATE} strokeWidth="6" strokeLinecap="round" />
              <polyline points="714,106 738,122 714,138" fill="none" stroke={SLATE} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              <text x="680" y="96" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" fill={SLATE}>
                MELAJU
              </text>
            </g>
          )}

          {isBraking && (
            <g opacity={remArrowP} transform={`translate(${enterX.toFixed(1)}, 0)`}>
              <line x1="164" y1="112" x2="48" y2="112" stroke={SLATE} strokeWidth="6.5" strokeLinecap="round" />
              <polyline points="70,96 46,112 70,128" fill="none" stroke={SLATE} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
              <text x="108" y="84" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="21" fontWeight="800" fill={SLATE}>
                GAYA REM
              </text>
            </g>
          )}

          {lurchArrowP > 0.01 && (
            <g opacity={lurchArrowP}>
              <line x1="616" y1="112" x2="758" y2="112" stroke={ACCENT} strokeWidth="7.5" strokeLinecap="round" />
              <polyline points="732,92 762,112 732,132" fill="none" stroke={ACCENT} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
              <text x="692" y="80" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="800" fill={ACCENT}>
                INERSIA!
              </text>
              <text x="720" y="160" textAnchor="middle" fontFamily="Merriweather, Georgia, serif" fontSize="21" fontWeight="700" fill={ACCENT}>
                Tubuh tetap
              </text>
              <text x="720" y="186" textAnchor="middle" fontFamily="Merriweather, Georgia, serif" fontSize="21" fontWeight="700" fill={ACCENT}>
                terdorong maju
              </text>
            </g>
          )}

          {isBraking && (
            <g opacity={Math.max(0.4, lurchArrowP)}>
              <path d="M 278 48 Q 400 14 524 46" fill="none" stroke={ACCENT} strokeWidth="4.5" strokeDasharray="10 7" strokeLinecap="round" />
              <polyline points="504,32 526,46 502,56" fill="none" stroke={ACCENT} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
              <text x="400" y="24" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="800" letterSpacing="1" fill={ACCENT}>
                MEMPERTAHANKAN GERAK
              </text>
            </g>
          )}
        </svg>
      </div>

      <div
        style={{
          marginTop: 10,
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
 * 5) Pendulum inersia berayun mulus (ukuran besar & bersih tanpa gambar belakang).
 */
export const AnimatedPendulum: React.FC<{
  absTimeSec: number;
  top?: number;
  opacity?: number;
}> = ({ absTimeSec, top = 430, opacity = 1 }) => {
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
      <svg width="900" height="880" viewBox="0 0 860 840" style={{ display: "block", overflow: "visible" }}>
        <rect x="345" y="88" width="170" height="24" rx="6" fill={SLATE} stroke={INK} strokeWidth="3.5" />
        <line x1="270" y1="88" x2="590" y2="88" stroke={INK} strokeWidth="4.5" />
        <circle cx="430" cy="120" r="15" fill={IVORY} stroke={INK} strokeWidth="3.5" />

        <line x1="430" y1="120" x2="430" y2="680" stroke={SLATE} strokeWidth="2" strokeDasharray="8 10" opacity="0.55" />
        <path d="M 140 540 A 500 500 0 0 0 720 540" fill="none" stroke={SLATE} strokeWidth="2.8" strokeDasharray="10 10" opacity="0.65" />
        <path d="M 195 488 A 440 440 0 0 0 665 488" fill="none" stroke={INK} strokeWidth="1.6" strokeDasharray="6 8" opacity="0.4" />

        <g transform={`translate(430, 120) rotate(${angleDeg.toFixed(2)})`}>
          <line x1="0" y1="0" x2="0" y2="500" stroke={INK} strokeWidth="6.5" />
          <circle cx="0" cy="500" r="60" fill={IVORY} stroke={INK} strokeWidth="4.2" />
          <ellipse cx="0" cy="500" rx="60" ry="19" fill="none" stroke={SLATE} strokeWidth="2.8" />
          <circle cx="-18" cy="480" r="11" fill={PAPER} opacity="0.85" />
          <line
            x1={velocitySign * 74}
            y1="500"
            x2={velocitySign * 156}
            y2="500"
            stroke={ACCENT}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <polyline
            points={`${velocitySign * 134},484 ${velocitySign * 160},500 ${velocitySign * 134},516`}
            fill="none"
            stroke={ACCENT}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <rect x="210" y="742" width="440" height="48" rx="24" fill={IVORY} stroke={SLATE} strokeWidth="2.5" />
        <text
          x="430"
          y="775"
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="22"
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
 * 6) Strip 3 elemen bergerak (dengan Bumi 3D REALISTIS!) lalu BERHENTI SERENTAK di TasyjirView (216.28s).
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
        left: 64,
        right: 64,
        top: 1372,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 16,
        padding: "18px 28px",
        borderRadius: 20,
        backgroundColor: "rgba(255, 253, 248, 0.96)",
        border: `2px solid ${isStopped ? ACCENT : "#D6CCC2"}`,
        boxShadow: "0 14px 32px rgba(30, 22, 14, 0.08)",
        opacity: badgeP,
        pointerEvents: "none",
      }}
    >
      {/* Bumi 3D realistis */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <RealisticEarth
          size={62}
          resolution={96}
          lonDeg={110 - t * 65}
          tiltDeg={6}
          atmosphere={0.85}
        />
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 22, fontWeight: 700, color: INK }}>
          Bumi
        </span>
      </div>

      {/* Air Laut */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <svg width="58" height="58" viewBox="0 0 56 56">
          <rect x="3" y="7" width="50" height="42" rx="10" fill={PAPER} stroke={INK} strokeWidth="2.4" />
          <path
            d={`M 5 ${30 + Math.sin(t * 5) * 4} Q 18 ${20 + Math.sin(t * 5) * 5} 28 ${30 + Math.cos(t * 5) * 4} T 51 ${30 + Math.sin(t * 5) * 4} L 51 47 L 5 47 Z`}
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
        <svg width="58" height="58" viewBox="0 0 56 56">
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

      <div
        style={{
          padding: "9px 18px",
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
