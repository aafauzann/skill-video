import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EditorialEclipseSun } from "../EditorialIcons";
import { SceneFrame } from "../SceneFrame";
import {
  DEMO2D_COLORS,
  DEMO2D_FONT_SIZES,
  DEMO2D_FONTS,
  DEMO2D_MOTION,
  DEMO2D_SCENES,
} from "../theme";

/**
 * Adegan 06 — Penutup (00:53.5 – 01:00.0 | Frame 1605 – 1800).
 */
export const Scene06Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textSpring = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: DEMO2D_MOTION.springCalm,
  });

  const coverage = interpolate(frame, [0, 92], [0.46, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: DEMO2D_MOTION.easeOut,
  });

  const raysProgress = interpolate(frame, [8, 86], [0.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: DEMO2D_MOTION.easeOut,
  });

  const rayRotation = interpolate(frame, [0, DEMO2D_SCENES.outro.durationInFrames], [0, 22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pillOpacity = interpolate(frame, [46, 78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: DEMO2D_MOTION.easeOut,
  });

  return (
    <SceneFrame
      sceneNumber={DEMO2D_SCENES.outro.number}
      sceneLabel={DEMO2D_SCENES.outro.label}
      sceneStartFrame={DEMO2D_SCENES.outro.from}
      sceneDurationInFrames={DEMO2D_SCENES.outro.durationInFrames}
      align="center"
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 50,
          textAlign: "center",
        }}
      >
        <EditorialEclipseSun
          size={420}
          coverage={coverage}
          raysProgress={raysProgress}
          rayCount={16}
          rayRotationDeg={rayRotation}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            opacity: textSpring,
            transform: `translateY(${interpolate(textSpring, [0, 1], [24, 0])}px)`,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: DEMO2D_FONTS.serif,
              fontSize: DEMO2D_FONT_SIZES.hookTitle,
              fontWeight: 700,
              lineHeight: 1.18,
              color: DEMO2D_COLORS.text,
            }}
          >
            Siap Amalkan Saat <span style={{ color: DEMO2D_COLORS.accent }}>Gerhana</span>
          </h2>

          <div
            style={{
              padding: "14px 36px",
              borderRadius: 999,
              backgroundColor: DEMO2D_COLORS.surface,
              border: `2px solid ${DEMO2D_COLORS.highlight}`,
              fontSize: DEMO2D_FONT_SIZES.bodyCompact,
              fontWeight: 600,
              color: DEMO2D_COLORS.accent,
              opacity: pillOpacity,
            }}
          >
            Sunnah · Berjamaah · Khusyuk
          </div>

          <p
            style={{
              margin: 0,
              fontSize: DEMO2D_FONT_SIZES.kicker,
              color: DEMO2D_COLORS.textSecondary,
              opacity: pillOpacity,
            }}
          >
            QS. Fushshilat: 37 · Matn al-Ghayah wa at-Taqrib · Nihayatuz Zain
          </p>
        </div>
      </div>
    </SceneFrame>
  );
};
