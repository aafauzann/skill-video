import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import { SM_COLORS } from "../constants";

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
  stroke = SM_COLORS.gold,
  strokeWidth = 5,
  curved = false,
}) => {
  const progress = interpolate(
    absTimeSec,
    [triggerSec - 0.12, triggerSec - 0.12 + durationSec],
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
  icon?: React.ReactNode;
  absTimeSec: number;
  triggerSec: number;
  width?: number;
  tone?: "default" | "gold" | "sage" | "olive" | "brick";
  style?: React.CSSProperties;
}

/**
 * Large, phone-first Tasyjir card (42px bold serif/sans title, 29px crisp body,
 * 25px stamp badge, lively SWF squash-and-stretch spring arrival).
 */
export const TasyjirNode: React.FC<TasyjirNodeProps> = ({
  title,
  subtitle,
  badge,
  badgeColor = SM_COLORS.sage,
  kicker,
  icon,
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

  const isSage = tone === "sage" || tone === "olive";
  const borderColor =
    tone === "gold"
      ? SM_COLORS.gold
      : isSage
        ? SM_COLORS.sage
        : tone === "brick"
          ? SM_COLORS.brick
          : SM_COLORS.primary;

  const bgColor =
    tone === "gold"
      ? SM_COLORS.goldSoft
      : isSage
        ? SM_COLORS.sageSoft
        : tone === "brick"
          ? SM_COLORS.brickSoft
          : SM_COLORS.paperCard;

  return (
    <div
      style={{
        width: width ?? "100%",
        padding: "28px 34px",
        borderRadius: 24,
        backgroundColor: bgColor,
        border: `3px solid ${borderColor}`,
        boxShadow: "0 14px 30px rgba(30, 29, 27, 0.1)",
        textAlign: "center",
        opacity: interpolate(p, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px) scale(${interpolate(p, [0, 1], [0.9, 1])})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        ...style,
      }}
    >
      {icon && <div style={{ marginBottom: 12 }}>{icon}</div>}
      {kicker && (
        <div
          style={{
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 22,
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
          fontSize: 42,
          fontWeight: 700,
          color: SM_COLORS.primary,
          lineHeight: 1.2,
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            marginTop: 10,
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 29,
            fontWeight: 500,
            color: SM_COLORS.primaryMuted,
            lineHeight: 1.38,
          }}
        >
          {subtitle}
        </div>
      )}
      {badge && (
        <div
          style={{
            marginTop: 18,
            display: "inline-block",
            padding: "10px 26px",
            borderRadius: 999,
            backgroundColor: badgeColor,
            color: "#FDFCF9",
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 25,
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
