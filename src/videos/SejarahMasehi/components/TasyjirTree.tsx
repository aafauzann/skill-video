import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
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

/**
 * Animated SVG branch connector using strokeDasharray/strokeDashoffset.
 * Always bind triggerSec to the DESTINATION node so lines never dangle.
 */
export const AnimatedBranch: React.FC<ConnectorLineProps> = ({
  x1,
  y1,
  x2,
  y2,
  absTimeSec,
  triggerSec,
  durationSec = 0.5,
  stroke = SM_COLORS.gold,
  strokeWidth = 3,
  curved = false,
}) => {
  const progress = interpolate(
    absTimeSec,
    [triggerSec - 0.15, triggerSec - 0.15 + durationSec],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  if (progress <= 0) return null;

  const length = Math.hypot(x2 - x1, y2 - y1) * (curved ? 1.35 : 1.05);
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
  absTimeSec: number;
  triggerSec: number;
  width?: number;
  tone?: "default" | "gold" | "olive" | "brick";
  style?: React.CSSProperties;
}

export const TasyjirNode: React.FC<TasyjirNodeProps> = ({
  title,
  subtitle,
  badge,
  badgeColor = SM_COLORS.olive,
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
    config: { damping: 22, stiffness: 150, mass: 0.85 },
  });

  const borderColor =
    tone === "gold"
      ? SM_COLORS.gold
      : tone === "olive"
        ? SM_COLORS.olive
        : tone === "brick"
          ? SM_COLORS.brick
          : SM_COLORS.primary;

  const bgColor =
    tone === "gold"
      ? "#F9F3E4"
      : tone === "olive"
        ? "#EEF3EE"
        : tone === "brick"
          ? "#F8EFED"
          : SM_COLORS.paperCard;

  return (
    <div
      style={{
        width: width ?? "auto",
        padding: "16px 22px",
        borderRadius: 14,
        backgroundColor: bgColor,
        border: `2px solid ${borderColor}`,
        boxShadow: "0 8px 20px rgba(30, 42, 36, 0.08)",
        textAlign: "center",
        opacity: interpolate(p, [0, 0.7], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px) scale(${interpolate(p, [0, 1], [0.95, 1])})`,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
          fontSize: 27,
          fontWeight: 800,
          color: SM_COLORS.primary,
          lineHeight: 1.25,
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            marginTop: 5,
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 20,
            fontWeight: 500,
            color: SM_COLORS.primaryMuted,
            lineHeight: 1.32,
          }}
        >
          {subtitle}
        </div>
      )}
      {badge && (
        <div
          style={{
            marginTop: 10,
            display: "inline-block",
            padding: "6px 16px",
            borderRadius: 999,
            backgroundColor: badgeColor,
            color: "#FCF9F2",
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: "0.06em",
          }}
        >
          {badge}
        </div>
      )}
    </div>
  );
};
