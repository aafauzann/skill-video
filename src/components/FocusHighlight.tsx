import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ALJAM3_COLORS, HighlightBox } from "../data/scenes";

/**
 * FocusHighlight — Bingkai sorotan tipis lembut (soft pulse box/circle)
 * di sekitar URL, tombol, atau menu yang sedang disorot auto-zoom.
 */
export const FocusHighlight: React.FC<{ box: HighlightBox }> = ({ box }) => {
  const frame = useCurrentFrame();
  if (frame < box.startFrame || frame > box.endFrame) return null;

  const accent =
    box.brand === "google" ? ALJAM3_COLORS.googleBlue : ALJAM3_COLORS.terracotta;

  const fadeIn = interpolate(frame, [box.startFrame, box.startFrame + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(frame, [box.endFrame - 8, box.endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 1 + 0.04 * Math.sin(((frame - box.startFrame) / 14) * Math.PI);

  return (
    <div
      style={{
        position: "absolute",
        left: `${box.x - box.width / 2}%`,
        top: `${box.y - box.height / 2}%`,
        width: `${box.width}%`,
        height: `${box.height}%`,
        borderRadius: box.shape === "circle" ? 999 : 12,
        border: `2.5px solid ${accent}`,
        backgroundColor: `${accent}14`,
        boxShadow: `0 0 0 4px ${accent}22`,
        opacity: Math.min(fadeIn, fadeOut),
        transform: `scale(${pulse})`,
        pointerEvents: "none",
        zIndex: 30,
      }}
    />
  );
};
