import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ALJAM3_COLORS, BrandTheme } from "../data/scenes";

export interface TapIndicatorProps {
  /** Frame lokal saat jari mengetuk */
  frame: number;
  x: number;
  y: number;
  brand?: BrandTheme;
}

/**
 * TapIndicator — Simulasi sentuhan layar smartphone dengan lingkaran inti
 * semi-transparan dan cincin ripple yang mengembang halus.
 */
export const TapIndicator: React.FC<TapIndicatorProps> = ({
  frame: tapFrame,
  x,
  y,
  brand = "aljam3",
}) => {
  const localFrame = useCurrentFrame();
  const rel = localFrame - tapFrame;
  const duration = 26;

  if (rel < 0 || rel > duration) return null;

  const accent =
    brand === "google" ? ALJAM3_COLORS.googleBlue : ALJAM3_COLORS.terracotta;

  const rippleScale = interpolate(rel, [0, duration], [0.4, 2.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const rippleOpacity = interpolate(rel, [0, 6, duration], [0, 0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dotScale = interpolate(rel, [0, 5, 14, duration], [0.6, 1.0, 0.85, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dotOpacity = interpolate(rel, [0, 4, 18, duration], [0, 0.9, 0.6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: 0,
        height: 0,
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      {/* Cincin ripple mengembang */}
      <div
        style={{
          position: "absolute",
          left: -28,
          top: -28,
          width: 56,
          height: 56,
          borderRadius: 999,
          border: `3.5px solid ${accent}`,
          backgroundColor: `${accent}20`,
          transform: `scale(${rippleScale})`,
          opacity: rippleOpacity,
        }}
      />
      {/* Titik sentuhan jari */}
      <div
        style={{
          position: "absolute",
          left: -14,
          top: -14,
          width: 28,
          height: 28,
          borderRadius: 999,
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          border: `2.5px solid ${accent}`,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.22)",
          transform: `scale(${dotScale})`,
          opacity: dotOpacity,
        }}
      />
    </div>
  );
};
