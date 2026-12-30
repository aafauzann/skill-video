import React, { useId } from "react";
import { DEMO2D_COLORS, DEMO2D_FONTS } from "./theme";

export interface EditorialEclipseSunProps {
  size?: number;
  /** 0 = bersinar penuh, 1 = tertutup penuh */
  coverage: number;
  raysProgress?: number;
  rayCount?: number;
  rayRotationDeg?: number;
}

/**
 * Ilustrasi vektor SVG minimalis gerhana matahari bernuansa editorial
 * menggunakan warna emas kalem (#C8A96B), sage (#2C5E4F), dan charcoal (#1E1D1B).
 */
export const EditorialEclipseSun: React.FC<EditorialEclipseSunProps> = ({
  size = 430,
  coverage,
  raysProgress = 1,
  rayCount = 12,
  rayRotationDeg = 0,
}) => {
  const clipId = useId().replace(/:/g, "");
  const vb = 500;
  const cx = vb / 2;
  const cy = vb / 2;
  const sunRadius = 122;

  const clampedCoverage = Math.max(0, Math.min(1, coverage));
  const clampedRays = Math.max(0, Math.min(1, raysProgress));

  const maxOffset = sunRadius * 2.15;
  const offset = maxOffset * (1 - clampedCoverage);
  const moonX = cx + offset * 0.86;
  const moonY = cy - offset * 0.5;
  const rayOpacity = clampedRays * (1 - clampedCoverage * 0.48);

  const rays = Array.from({ length: rayCount }, (_, index) => {
    const angleRad = ((index * 360) / rayCount) * (Math.PI / 180);
    const isMajor = index % 2 === 0;
    const innerR = sunRadius + 26;
    const outerR = innerR + (isMajor ? 60 : 34) * clampedRays;
    return {
      key: index,
      strokeWidth: isMajor ? 5.5 : 3.5,
      x1: cx + innerR * Math.cos(angleRad),
      y1: cy + innerR * Math.sin(angleRad),
      x2: cx + outerR * Math.cos(angleRad),
      y2: cy + outerR * Math.sin(angleRad),
    };
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${vb} ${vb}`}
      style={{ display: "block", overflow: "visible" }}
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx={cx} cy={cy} r={sunRadius + 2} />
        </clipPath>
      </defs>

      {/* Halo kertas lembut */}
      <circle
        cx={cx}
        cy={cy}
        r={sunRadius + 46}
        fill={DEMO2D_COLORS.highlightSoft}
        opacity={0.9 * (1 - clampedCoverage * 0.35)}
      />

      {/* Cincin astronomi editorial tipis */}
      <circle
        cx={cx}
        cy={cy}
        r={sunRadius + 82}
        fill="none"
        stroke={DEMO2D_COLORS.borderStrong}
        strokeWidth={2}
        strokeDasharray="6 10"
      />

      {/* Berkas cahaya */}
      <g transform={`rotate(${rayRotationDeg} ${cx} ${cy})`} opacity={rayOpacity}>
        {rays.map((ray) => (
          <line
            key={ray.key}
            x1={ray.x1}
            y1={ray.y1}
            x2={ray.x2}
            y2={ray.y2}
            stroke={DEMO2D_COLORS.highlight}
            strokeWidth={ray.strokeWidth}
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* Cakram matahari */}
      <circle
        cx={cx}
        cy={cy}
        r={sunRadius}
        fill={DEMO2D_COLORS.highlight}
        stroke={DEMO2D_COLORS.text}
        strokeWidth={3}
      />

      {/* Bayangan bulan bergerak */}
      {clampedCoverage > 0.01 && (
        <g clipPath={`url(#${clipId})`}>
          <circle cx={moonX} cy={moonY} r={sunRadius + 2} fill={DEMO2D_COLORS.moonShadow} />
        </g>
      )}
    </svg>
  );
};

export interface EditorialPrayerRugProps {
  size?: number;
  progress?: number;
  questionProgress?: number;
}

/**
 * Ikon sajadah minimalis bergaya editorial garis bersih + tanda tanya sage.
 */
export const EditorialPrayerRug: React.FC<EditorialPrayerRugProps> = ({
  size = 186,
  progress = 1,
  questionProgress = 1,
}) => {
  const t = Math.max(0, Math.min(1, progress));
  const qt = Math.max(0, Math.min(1, questionProgress));

  return (
    <svg
      width={size}
      height={size * 1.1}
      viewBox="0 0 240 264"
      style={{ display: "block", overflow: "visible" }}
      opacity={t}
    >
      {[56, 80, 104, 128, 152, 176].map((x) => (
        <React.Fragment key={x}>
          <line
            x1={x}
            y1={16}
            x2={x}
            y2={34}
            stroke={DEMO2D_COLORS.textSecondary}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <line
            x1={x}
            y1={230}
            x2={x}
            y2={248}
            stroke={DEMO2D_COLORS.textSecondary}
            strokeWidth={4}
            strokeLinecap="round"
          />
        </React.Fragment>
      ))}

      <rect
        x={40}
        y={34}
        width={152}
        height={196}
        rx={12}
        fill={DEMO2D_COLORS.surface}
        stroke={DEMO2D_COLORS.text}
        strokeWidth={4.5}
      />

      <rect
        x={56}
        y={50}
        width={120}
        height={164}
        rx={8}
        fill={DEMO2D_COLORS.accentSoft}
        stroke={DEMO2D_COLORS.accent}
        strokeWidth={3}
      />

      <path
        d="M 80 198 L 80 124 Q 80 90 116 74 Q 152 90 152 124 L 152 198"
        fill={DEMO2D_COLORS.surface}
        stroke={DEMO2D_COLORS.accent}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle cx={116} cy={118} r={7} fill={DEMO2D_COLORS.highlight} />
      <line
        x1={96}
        y1={198}
        x2={136}
        y2={198}
        stroke={DEMO2D_COLORS.accent}
        strokeWidth={4}
        strokeLinecap="round"
      />

      {qt > 0.01 && (
        <g transform={`translate(192, 44) scale(${0.75 + 0.25 * qt})`} opacity={qt}>
          <circle
            cx={0}
            cy={0}
            r={30}
            fill={DEMO2D_COLORS.accent}
            stroke={DEMO2D_COLORS.bg}
            strokeWidth={5}
          />
          <text
            x={0}
            y={1}
            fill={DEMO2D_COLORS.surface}
            fontFamily={DEMO2D_FONTS.serif}
            fontSize={38}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="central"
          >
            ?
          </text>
        </g>
      )}
    </svg>
  );
};

export type EditorialPosture = "berdiri" | "rukuk" | "itidal" | "sujud";

export interface EditorialPostureIconProps {
  posture: EditorialPosture;
  size?: number;
  color?: string;
}

/**
 * Siluet gerakan shalat minimalis untuk diagram alur 1 rakaat Shalat Gerhana.
 */
export const EditorialPostureIcon: React.FC<EditorialPostureIconProps> = ({
  posture,
  size = 66,
  color = DEMO2D_COLORS.text,
}) => {
  const strokeProps = {
    stroke: color,
    strokeWidth: 6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };

  return (
    <svg width={size} height={size} viewBox="0 0 88 88" style={{ display: "block", flexShrink: 0 }}>
      <line
        x1={12}
        y1={76}
        x2={76}
        y2={76}
        stroke={DEMO2D_COLORS.borderStrong}
        strokeWidth={3}
        strokeLinecap="round"
      />

      {posture === "berdiri" && (
        <g>
          <circle cx={44} cy={18} r={7.5} fill={color} />
          <line x1={44} y1={28} x2={44} y2={52} {...strokeProps} />
          <path d="M 44 35 L 34 40 L 42 44" {...strokeProps} />
          <line x1={44} y1={52} x2={41} y2={74} {...strokeProps} />
          <line x1={44} y1={52} x2={48} y2={74} {...strokeProps} />
        </g>
      )}

      {posture === "itidal" && (
        <g>
          <circle cx={44} cy={18} r={7.5} fill={color} />
          <line x1={44} y1={28} x2={44} y2={52} {...strokeProps} />
          <path d="M 44 34 L 30 28" {...strokeProps} />
          <path d="M 44 34 L 58 28" {...strokeProps} />
          <line x1={44} y1={52} x2={41} y2={74} {...strokeProps} />
          <line x1={44} y1={52} x2={48} y2={74} {...strokeProps} />
        </g>
      )}

      {posture === "rukuk" && (
        <g>
          <circle cx={24} cy={38} r={7.5} fill={color} />
          <line x1={33} y1={38} x2={58} y2={38} {...strokeProps} />
          <line x1={44} y1={38} x2={56} y2={57} {...strokeProps} />
          <line x1={58} y1={38} x2={58} y2={74} {...strokeProps} />
        </g>
      )}

      {posture === "sujud" && (
        <g>
          <circle cx={23} cy={66} r={7} fill={color} />
          <path d="M 31 64 Q 42 48 56 50" {...strokeProps} />
          <line x1={36} y1={60} x2={28} y2={73} {...strokeProps} />
          <path d="M 56 50 L 62 72 L 73 73" {...strokeProps} />
        </g>
      )}
    </svg>
  );
};

export interface EditorialCheckBadgeProps {
  size?: number;
  progress: number;
}

export const EditorialCheckBadge: React.FC<EditorialCheckBadgeProps> = ({
  size = 58,
  progress,
}) => {
  const t = Math.max(0, Math.min(1, progress));
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" style={{ display: "block", flexShrink: 0 }}>
      <circle
        cx={32}
        cy={32}
        r={27}
        fill={DEMO2D_COLORS.accentSoft}
        stroke={DEMO2D_COLORS.accent}
        strokeWidth={3.5}
        opacity={Math.min(1, t * 1.4)}
      />
      <path
        d="M 20 33 L 28 41 L 45 23"
        fill="none"
        stroke={DEMO2D_COLORS.accent}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={44}
        strokeDashoffset={44 * (1 - t)}
      />
    </svg>
  );
};

export interface EditorialSoundWaveProps {
  size?: number;
  phase: number;
}

export const EditorialSoundWave: React.FC<EditorialSoundWaveProps> = ({
  size = 54,
  phase,
}) => {
  const pulse = (offset: number) => 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(phase + offset));

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" style={{ display: "block", flexShrink: 0 }}>
      <path
        d="M 10 24 L 20 24 L 32 14 L 32 50 L 20 40 L 10 40 Z"
        fill={DEMO2D_COLORS.accent}
      />
      <path
        d="M 41 24 Q 46 32 41 40"
        fill="none"
        stroke={DEMO2D_COLORS.highlightText}
        strokeWidth={4}
        strokeLinecap="round"
        opacity={pulse(0)}
      />
      <path
        d="M 49 19 Q 56 32 49 45"
        fill="none"
        stroke={DEMO2D_COLORS.highlightText}
        strokeWidth={4}
        strokeLinecap="round"
        opacity={0.45 * pulse(1.1)}
      />
    </svg>
  );
};
