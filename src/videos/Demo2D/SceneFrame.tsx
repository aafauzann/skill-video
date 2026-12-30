import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  DEMO2D_COLORS,
  DEMO2D_FONT_SIZES,
  DEMO2D_FONTS,
  DEMO2D_MOTION,
  DEMO2D_SAFE_ZONE,
  DEMO2D_TOTAL_SCENES,
} from "./theme";

export interface SceneFrameProps {
  sceneNumber: string;
  sceneLabel: string;
  sceneStartFrame: number;
  sceneDurationInFrames: number;
  align?: "top" | "center" | "space-between";
  children: React.ReactNode;
}

/**
 * Wrapper safe zone standar 2d-edukasi.md:
 * - Margin atas 160px, kiri/kanan 80px, bawah 280px (+ ruang khusus subtitle/watermark)
 * - Header editorial minimalis: nomor adegan, label topik, dan garis progres tipis
 * - Fade masuk/keluar tenang tanpa celah hitam
 */
export const SceneFrame: React.FC<SceneFrameProps> = ({
  sceneNumber,
  sceneLabel,
  sceneStartFrame,
  sceneDurationInFrames,
  align = "space-between",
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const globalFrame = sceneStartFrame + frame;
  const progress = Math.min(1, Math.max(0, globalFrame / durationInFrames));

  const fadeIn = interpolate(frame, [0, DEMO2D_MOTION.fadeFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: DEMO2D_MOTION.easeOut,
  });

  const fadeOut = interpolate(
    frame,
    [Math.max(0, sceneDurationInFrames - 10), sceneDurationInFrames],
    [1, 0.92],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: DEMO2D_MOTION.easeOut,
    },
  );

  const justifyContent: React.CSSProperties["justifyContent"] =
    align === "center"
      ? "center"
      : align === "top"
        ? "flex-start"
        : "space-between";

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        paddingTop: DEMO2D_SAFE_ZONE.top,
        paddingRight: DEMO2D_SAFE_ZONE.right,
        paddingBottom: DEMO2D_SAFE_ZONE.bottom + DEMO2D_SAFE_ZONE.subtitleReserve,
        paddingLeft: DEMO2D_SAFE_ZONE.left,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        fontFamily: DEMO2D_FONTS.sans,
        color: DEMO2D_COLORS.text,
      }}
    >
      {/* Header editorial minimalis */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 14,
          marginBottom: 28,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: DEMO2D_FONTS.sans,
              fontSize: DEMO2D_FONT_SIZES.kicker,
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: DEMO2D_COLORS.accent,
            }}
          >
            Shalat Gerhana · {sceneLabel}
          </span>

          <span
            style={{
              fontFamily: DEMO2D_FONTS.sans,
              fontSize: DEMO2D_FONT_SIZES.label,
              fontWeight: 600,
              color: DEMO2D_COLORS.textSecondary,
              letterSpacing: "0.04em",
            }}
          >
            <span style={{ color: DEMO2D_COLORS.text }}>{sceneNumber}</span>
            <span style={{ color: DEMO2D_COLORS.borderStrong }}> / </span>
            {DEMO2D_TOTAL_SCENES}
          </span>
        </div>

        {/* Garis progres horizontal tipis */}
        <div
          style={{
            width: "100%",
            height: 3,
            backgroundColor: DEMO2D_COLORS.border,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progress * 100}%`,
              height: "100%",
              backgroundColor: DEMO2D_COLORS.accent,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: `${progress * 100}%`,
              top: 0,
              width: 10,
              height: "100%",
              backgroundColor: DEMO2D_COLORS.highlight,
              transform: "translateX(-100%)",
            }}
          />
        </div>
      </div>

      {/* Konten adegan */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent,
          opacity: fadeIn * fadeOut,
        }}
      >
        {children}
      </div>
    </div>
  );
};
