import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import { KG_COLORS } from "../constants";

const drawProgress = (absTimeSec: number, startSec: number, durationSec = 0.9) =>
  interpolate(absTimeSec, [startSec, startSec + durationSec], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

const dashStyle = (len: number, p: number) => ({
  strokeDasharray: len,
  strokeDashoffset: len * (1 - p),
});

/**
 * Scene 0 Hook SVG: Editorial chalkboard, laurel emblem, gentle balance scale,
 * and chalk dust motes questioning "Pahlawan Tanpa Tanda Jasa?"
 */
export const PahlawanTanpaJasaSvg: React.FC<{ absTimeSec: number; startSec: number }> = ({
  absTimeSec,
  startSec,
}) => {
  const { fps } = useVideoConfig();
  const t = Math.max(0, absTimeSec - startSec);
  const floatY = Math.sin(t * 2.1) * 6;
  const tilt = Math.sin(t * 1.4) * 2.4;
  const boardP = drawProgress(absTimeSec, startSec, 0.7);
  const scaleP = spring({
    frame: Math.max(0, (absTimeSec - (startSec + 0.6)) * fps),
    fps,
    config: { damping: 14, stiffness: 130 },
  });
  const qPop = spring({
    frame: Math.max(0, (absTimeSec - 6.6) * fps),
    fps,
    config: { damping: 12, stiffness: 165 },
  });

  return (
    <svg width={820} height={600} viewBox="0 0 820 600" style={{ overflow: "visible" }}>
      {/* Soft warm backdrop halo */}
      <circle cx={410} cy={290} r={240} fill={KG_COLORS.goldSoft} opacity={0.85} />
      <circle
        cx={410}
        cy={290}
        r={268}
        fill="none"
        stroke={KG_COLORS.gold}
        strokeWidth={2}
        strokeDasharray="10 14"
        transform={`rotate(${t * 4} 410 290)`}
        opacity={0.55}
      />

      {/* Editorial chalkboard frame */}
      <g transform={`translate(0, ${floatY * 0.4})`}>
        <rect
          x={140}
          y={110}
          width={540}
          height={310}
          rx={24}
          fill="#24473C"
          stroke={KG_COLORS.goldDeep}
          strokeWidth={12}
          opacity={interpolate(boardP, [0, 0.4], [0.95, 1])}
        />
        <rect
          x={160}
          y={130}
          width={500}
          height={270}
          rx={12}
          fill="none"
          stroke="rgba(200,169,107,0.45)"
          strokeWidth={2}
        />

        {/* Chalk shelf & chalk stick */}
        <rect x={126} y={418} width={568} height={22} rx={8} fill="#7B5B30" />
        <rect x={200} y={407} width={54} height={11} rx={4} fill="#F7F4EE" />
        <rect x={540} y={403} width={68} height={15} rx={4} fill="#C8A96B" />

        {/* Handwritten-feel title inside board */}
        <text
          x={410}
          y={230}
          textAnchor="middle"
          fontFamily="Georgia, Lora, serif"
          fontSize={38}
          fontWeight={700}
          fill="#F6EEDB"
          letterSpacing="0.02em"
        >
          “Pahlawan Tanpa
        </text>
        <text
          x={410}
          y={286}
          textAnchor="middle"
          fontFamily="Georgia, Lora, serif"
          fontSize={44}
          fontWeight={700}
          fill="#FFDC36"
          letterSpacing="0.02em"
        >
          Tanda Jasa”
        </text>
        <line
          x1={270}
          y1={314}
          x2={550}
          y2={314}
          stroke={KG_COLORS.gold}
          strokeWidth={3.5}
          strokeLinecap="round"
          {...dashStyle(280, drawProgress(absTimeSec, startSec + 1.2, 0.9))}
        />
        <text
          x={410}
          y={358}
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          fontSize={22}
          fontWeight={600}
          fill="#DCE7E2"
        >
          Indah di telinga — cukupkah di meja makan?
        </text>
      </g>

      {/* Hanging golden balance scale */}
      <g
        transform={`translate(410, 498) scale(${0.7 + 0.3 * scaleP}) rotate(${tilt})`}
        opacity={Math.min(1, scaleP * 1.4)}
      >
        <line x1={0} y1={-48} x2={0} y2={48} stroke={KG_COLORS.primary} strokeWidth={5} />
        <line x1={-130} y1={-22} x2={130} y2={-22} stroke={KG_COLORS.goldDeep} strokeWidth={6} strokeLinecap="round" />
        <circle cx={0} cy={-22} r={9} fill={KG_COLORS.gold} stroke={KG_COLORS.primary} strokeWidth={3} />
        {/* Left pan (medal/laurel) */}
        <line x1={-120} y1={-22} x2={-145} y2={24} stroke={KG_COLORS.primaryMuted} strokeWidth={2.5} />
        <line x1={-120} y1={-22} x2={-95} y2={24} stroke={KG_COLORS.primaryMuted} strokeWidth={2.5} />
        <path d="M -160 24 Q -120 48 -80 24 Z" fill={KG_COLORS.gold} stroke={KG_COLORS.primary} strokeWidth={2.5} />
        {/* Right pan (heavy sack/needs) */}
        <line x1={120} y1={-22} x2={95} y2={38} stroke={KG_COLORS.primaryMuted} strokeWidth={2.5} />
        <line x1={120} y1={-22} x2={145} y2={38} stroke={KG_COLORS.primaryMuted} strokeWidth={2.5} />
        <path d="M 80 38 Q 120 62 160 38 Z" fill={KG_COLORS.terracotta} stroke={KG_COLORS.primary} strokeWidth={2.5} />
        <rect x={-48} y={48} width={96} height={14} rx={7} fill={KG_COLORS.primary} />
      </g>

      {/* Terracotta question badge popping when questioned */}
      {absTimeSec >= 6.5 && (
        <g transform={`translate(668, 122) scale(${qPop}) rotate(10)`}>
          <circle cx={0} cy={0} r={46} fill={KG_COLORS.terracotta} stroke={KG_COLORS.paperCard} strokeWidth={5} />
          <text
            x={0}
            y={18}
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontSize={56}
            fontWeight={700}
            fill="#FDFCF9"
          >
            ?
          </text>
        </g>
      )}

      {/* Subtle chalk dust motes */}
      {[0, 1, 2, 3, 4].map((i) => {
        const cx = 190 + i * 110 + Math.sin(t * 1.1 + i) * 14;
        const cy = 96 + ((i * 37 + t * 18) % 60);
        return <circle key={i} cx={cx} cy={cy} r={3.5 + (i % 2) * 1.5} fill={KG_COLORS.gold} opacity={0.45} />;
      })}
    </svg>
  );
};

/**
 * Scene 1 Swap SVG: Reed pen (qalam) & parchment scroll exchanged for freedom (open shackle)
 * and 10 educated children nodes.
 */
export const TukarMenulisSvg: React.FC<{ absTimeSec: number; startSec: number }> = ({
  absTimeSec,
  startSec,
}) => {
  const { fps } = useVideoConfig();
  const t = Math.max(0, absTimeSec - startSec);
  const swapP = spring({
    frame: Math.max(0, (absTimeSec - startSec) * fps),
    fps,
    config: { damping: 14, stiffness: 130 },
  });
  const count = Math.min(10, Math.floor(interpolate(absTimeSec, [startSec + 1.2, 54.0], [0, 10], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) + 0.01));

  return (
    <svg width={840} height={460} viewBox="0 0 840 460" style={{ overflow: "visible" }}>
      {/* Soft sage background ellipse */}
      <ellipse cx={420} cy={230} rx={360} ry={175} fill={KG_COLORS.paperMuted} opacity={0.65} />

      {/* Left: Scroll + Reed Pen (Qalam) */}
      <g transform={`translate(175, ${200 + Math.sin(t * 2) * 5}) scale(${swapP})`}>
        <rect x={-95} y={-88} width={190} height={176} rx={16} fill={KG_COLORS.paperCard} stroke={KG_COLORS.primary} strokeWidth={4} />
        <line x1={-60} y1={-46} x2={60} y2={-46} stroke={KG_COLORS.goldDeep} strokeWidth={4} strokeLinecap="round" />
        <line x1={-60} y1={-16} x2={42} y2={-16} stroke={KG_COLORS.primaryMuted} strokeWidth={3.5} strokeLinecap="round" />
        <line x1={-60} y1={14} x2={52} y2={14} stroke={KG_COLORS.primaryMuted} strokeWidth={3.5} strokeLinecap="round" />
        <line x1={-60} y1={44} x2={26} y2={44} stroke={KG_COLORS.primaryMuted} strokeWidth={3.5} strokeLinecap="round" />
        {/* Animated qalam */}
        <g transform={`translate(${24 + Math.sin(t * 3.6) * 8}, ${-22 + Math.cos(t * 2.2) * 4}) rotate(-32)`}>
          <path d="M -8 -75 L 8 -75 L 10 38 L 0 62 L -10 38 Z" fill={KG_COLORS.goldDeep} stroke={KG_COLORS.primary} strokeWidth={3} />
          <line x1={0} y1={38} x2={0} y2={62} stroke={KG_COLORS.primary} strokeWidth={2.5} />
        </g>
        <text x={0} y={130} textAnchor="middle" fontFamily="Georgia, serif" fontSize={26} fontWeight={700} fill={KG_COLORS.primary}>
          Mengajar Menulis
        </text>
      </g>

      {/* Center Bidirectional Swap Arrows */}
      <g transform="translate(420, 200)">
        <path
          d="M -60 -18 L 52 -18 L 36 -34 M 52 -18 L 36 -2"
          fill="none"
          stroke={KG_COLORS.sage}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
          {...dashStyle(160, drawProgress(absTimeSec, startSec + 0.4, 0.7))}
        />
        <path
          d="M 60 22 L -52 22 L -36 6 M -52 22 L -36 38"
          fill="none"
          stroke={KG_COLORS.goldDeep}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
          {...dashStyle(160, drawProgress(absTimeSec, startSec + 0.7, 0.7))}
        />
        <text x={0} y={76} textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize={20} fontWeight={800} fill={KG_COLORS.sage} letterSpacing="0.1em">
          SETARA
        </text>
      </g>

      {/* Right: 10 Children Circles + Freedom Badge */}
      <g transform="translate(660, 198)">
        <rect x={-120} y={-96} width={240} height={192} rx={22} fill={KG_COLORS.sageSoft} stroke={KG_COLORS.sage} strokeWidth={3.5} />
        {Array.from({ length: 10 }).map((_, i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const cx = -76 + col * 38;
          const cy = -24 + row * 48;
          const active = i < count;
          return (
            <g key={i} opacity={active ? 1 : 0.2}>
              <circle cx={cx} cy={cy - 10} r={10} fill={active ? KG_COLORS.sage : KG_COLORS.primaryMuted} />
              <path d={`M ${cx - 13} ${cy + 15} Q ${cx} ${cy} ${cx + 13} ${cy + 15}`} fill={active ? KG_COLORS.sage : KG_COLORS.primaryMuted} />
            </g>
          );
        })}
        <text x={0} y={132} textAnchor="middle" fontFamily="Georgia, serif" fontSize={26} fontWeight={700} fill={KG_COLORS.sage}>
          10 Anak + Bebas
        </text>
      </g>
    </svg>
  );
};

/**
 * Scene 2 Madinah Post-Badr SVG: Minimalist palm trees swaying gently, simple dome/masjid silhouette,
 * shield & treasury chest illustrating scarce resources after battle.
 */
export const MadinahPerangSvg: React.FC<{ absTimeSec: number; startSec: number }> = ({
  absTimeSec,
  startSec,
}) => {
  const t = Math.max(0, absTimeSec - startSec);
  const sway = Math.sin(t * 1.8) * 4;
  const sunP = drawProgress(absTimeSec, startSec, 1.0);

  return (
    <svg width={840} height={500} viewBox="0 0 840 500" style={{ overflow: "visible" }}>
      {/* Warm desert sun halo */}
      <circle cx={420} cy={220} r={180} fill={KG_COLORS.goldSoft} opacity={0.9} />
      <circle cx={420} cy={220} r={115 * sunP} fill="#F2DFB6" opacity={0.75} />

      {/* Ground dunes */}
      <path d="M 60 368 Q 250 326 430 356 Q 620 384 780 342 L 780 420 L 60 420 Z" fill="#E6DAC2" />
      <line x1={60} y1={368} x2={780} y2={368} stroke={KG_COLORS.goldDeep} strokeWidth={3} opacity={0.45} />

      {/* Simple early Madinah wall & courtyard */}
      <g transform="translate(270, 224)">
        <rect x={0} y={62} width={300} height={82} rx={6} fill="#EFE6D3" stroke={KG_COLORS.primary} strokeWidth={3.5} />
        <path d="M 110 62 A 40 40 0 0 1 190 62" fill={KG_COLORS.sageSoft} stroke={KG_COLORS.sage} strokeWidth={3.5} />
        <rect x={128} y={96} width={44} height={48} rx={22} fill={KG_COLORS.sage} />
        {/* Date palm columns hint */}
        {[42, 82, 218, 258].map((x) => (
          <line key={x} x1={x} y1={62} x2={x} y2={144} stroke={KG_COLORS.goldDeep} strokeWidth={3} opacity={0.6} />
        ))}
      </g>

      {/* Swaying palm trees */}
      {[155, 685].map((px, idx) => (
        <g key={px} transform={`translate(${px}, 362)`}>
          <path d={`M 0 0 Q ${idx === 0 ? -12 : 12} -75 ${sway} -148`} fill="none" stroke="#7B5B30" strokeWidth={10} strokeLinecap="round" />
          <g transform={`translate(${sway}, -148)`}>
            {[-60, -28, 0, 28, 60].map((ang) => (
              <path
                key={ang}
                d="M 0 0 Q -26 -24 -52 -6"
                fill="none"
                stroke={KG_COLORS.sage}
                strokeWidth={7}
                strokeLinecap="round"
                transform={`rotate(${ang})`}
              />
            ))}
          </g>
        </g>
      ))}

      {/* Treasury & Shield pill icons below */}
      <g transform="translate(260, 444)">
        <rect x={-130} y={-28} width={260} height={56} rx={28} fill={KG_COLORS.paperCard} stroke={KG_COLORS.gold} strokeWidth={2.5} />
        <text x={0} y={9} textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize={23} fontWeight={700} fill={KG_COLORS.primary}>
          Kas Negara Terbatas
        </text>
      </g>
      <g transform="translate(580, 444)">
        <rect x={-130} y={-28} width={260} height={56} rx={28} fill={KG_COLORS.paperCard} stroke={KG_COLORS.terracotta} strokeWidth={2.5} />
        <text x={0} y={9} textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize={23} fontWeight={700} fill={KG_COLORS.terracotta}>
          Senjata Butuh Biaya
        </text>
      </g>
    </svg>
  );
};

/**
 * Scene 6 Closing Illustration: Sunrise rays over an editorial desk with open book & qalam.
 */
export const RuangBelajarSvg: React.FC<{ absTimeSec: number; startSec: number }> = ({
  absTimeSec,
  startSec,
}) => {
  const t = Math.max(0, absTimeSec - startSec);
  const floatY = Math.sin(t * 2.0) * 5;
  const bookP = drawProgress(absTimeSec, startSec, 0.8);

  return (
    <svg width={820} height={480} viewBox="0 0 820 480" style={{ overflow: "visible" }}>
      {/* Rising sun rays */}
      <g transform={`translate(410, 260) rotate(${t * 3})`} opacity={0.45}>
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={i}
            x1={0}
            y1={-110}
            x2={0}
            y2={-215}
            stroke={KG_COLORS.gold}
            strokeWidth={4}
            strokeLinecap="round"
            transform={`rotate(${i * 30})`}
          />
        ))}
      </g>
      <circle cx={410} cy={260} r={108} fill={KG_COLORS.goldSoft} stroke={KG_COLORS.gold} strokeWidth={3} />

      {/* Open book floating gently */}
      <g transform={`translate(410, ${280 + floatY})`}>
        <path
          d="M -210 -20 Q -105 -72 0 -20 L 0 92 Q -105 40 -210 92 Z"
          fill={KG_COLORS.paperCard}
          stroke={KG_COLORS.primary}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        <path
          d="M 210 -20 Q 105 -72 0 -20 L 0 92 Q 105 40 210 92 Z"
          fill={KG_COLORS.paperCard}
          stroke={KG_COLORS.primary}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        <line x1={0} y1={-22} x2={0} y2={94} stroke={KG_COLORS.goldDeep} strokeWidth={4} />
        {/* Animated text lines */}
        {[-12, 16, 44].map((y, idx) => (
          <React.Fragment key={y}>
            <line
              x1={-170}
              y1={y}
              x2={-36}
              y2={y}
              stroke={idx === 0 ? KG_COLORS.sage : KG_COLORS.primaryMuted}
              strokeWidth={4}
              strokeLinecap="round"
              {...dashStyle(140, drawProgress(absTimeSec, startSec + 0.3 + idx * 0.2, 0.6))}
            />
            <line
              x1={36}
              y1={y}
              x2={170}
              y2={y}
              stroke={idx === 0 ? KG_COLORS.goldDeep : KG_COLORS.primaryMuted}
              strokeWidth={4}
              strokeLinecap="round"
              {...dashStyle(140, drawProgress(absTimeSec, startSec + 0.5 + idx * 0.2, 0.6))}
            />
          </React.Fragment>
        ))}

        {/* Golden qalam resting diagonally */}
        <g transform={`translate(105, -75) rotate(${-28 + Math.sin(t * 2) * 2}) scale(${0.8 + 0.2 * bookP})`}>
          <path d="M -8 -85 L 8 -85 L 11 45 L 0 74 L -11 45 Z" fill={KG_COLORS.sage} stroke={KG_COLORS.primary} strokeWidth={3} />
          <rect x={-10} y={-20} width={20} height={14} fill={KG_COLORS.gold} />
        </g>
      </g>

      <rect x={140} y={405} width={540} height={18} rx={9} fill={KG_COLORS.goldDeep} opacity={0.85} />
    </svg>
  );
};
