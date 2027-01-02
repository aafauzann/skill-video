import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import { DH_COLORS } from "../constants";

interface ConnectorLineProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  absTimeSec: number;
  triggerSec: number;
  durationSec?: number;
  stroke?: string;
  strokeWidth?: number;
  curved?: boolean;
}

export const AnimatedBranch: React.FC<ConnectorLineProps> = ({
  x1,
  y1,
  x2,
  y2,
  absTimeSec,
  triggerSec,
  durationSec = 0.45,
  stroke = DH_COLORS.gold,
  strokeWidth = 6,
  curved = false,
}) => {
  const progress = interpolate(
    absTimeSec,
    [triggerSec - 0.1, triggerSec - 0.1 + durationSec],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  if (progress <= 0) return null;

  const length = Math.hypot(x2 - x1, y2 - y1) * (curved ? 1.4 : 1.08);
  const d = curved
    ? `M ${x1} ${y1} C ${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2}`
    : `M ${x1} ${y1} L ${x2} ${y2}`;

  return (
    <path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeDasharray={length}
      strokeDashoffset={length * (1 - progress)}
    />
  );
};

interface TasyjirNodeProps {
  title: string;
  subtitle?: string;
  badge?: string;
  badgeColor?: string;
  kicker?: string;
  absTimeSec: number;
  triggerSec: number;
  width?: number;
  tone?: "default" | "gold" | "sage" | "brick";
  style?: React.CSSProperties;
}

export const TasyjirNode: React.FC<TasyjirNodeProps> = ({
  title,
  subtitle,
  badge,
  badgeColor = DH_COLORS.sage,
  kicker,
  absTimeSec,
  triggerSec,
  width,
  tone = "default",
  style,
}) => {
  const { fps } = useVideoConfig();
  if (absTimeSec < triggerSec - 0.05) return null;

  const p = spring({
    frame: Math.max(0, (absTimeSec - triggerSec) * fps),
    fps,
    config: { damping: 14, stiffness: 170, mass: 0.85 },
  });

  const borderColor =
    tone === "gold"
      ? DH_COLORS.gold
      : tone === "sage"
        ? DH_COLORS.sage
        : tone === "brick"
          ? DH_COLORS.brick
          : DH_COLORS.primary;

  const bgColor =
    tone === "gold"
      ? DH_COLORS.goldSoft
      : tone === "sage"
        ? DH_COLORS.sageSoft
        : tone === "brick"
          ? DH_COLORS.brickSoft
          : DH_COLORS.paperCard;

  return (
    <div
      style={{
        width: width ?? "100%",
        padding: "24px 30px",
        borderRadius: 24,
        backgroundColor: bgColor,
        border: `3px solid ${borderColor}`,
        boxShadow: "0 14px 30px rgba(30, 29, 27, 0.09)",
        textAlign: "center",
        opacity: interpolate(p, [0, 0.5], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px) scale(${interpolate(p, [0, 1], [0.92, 1])})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        boxSizing: "border-box",
        ...style,
      }}
    >
      {kicker && (
        <div
          style={{
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 21,
            fontWeight: 800,
            letterSpacing: "0.12em",
            color: borderColor,
            marginBottom: 6,
          }}
        >
          {kicker}
        </div>
      )}
      <div
        style={{
          fontFamily: "Georgia, Lora, serif",
          fontSize: 38,
          fontWeight: 700,
          color: DH_COLORS.primary,
          lineHeight: 1.2,
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            marginTop: 8,
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 26,
            fontWeight: 500,
            color: DH_COLORS.primaryMuted,
            lineHeight: 1.38,
          }}
        >
          {subtitle}
        </div>
      )}
      {badge && (
        <div
          style={{
            marginTop: 14,
            display: "inline-block",
            padding: "9px 24px",
            borderRadius: 999,
            backgroundColor: badgeColor,
            color: "#FDFCF9",
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 23,
            fontWeight: 800,
            letterSpacing: "0.08em",
            boxShadow: "0 6px 14px rgba(30, 29, 27, 0.14)",
          }}
        >
          {badge}
        </div>
      )}
    </div>
  );
};
