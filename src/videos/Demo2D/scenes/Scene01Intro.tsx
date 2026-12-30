import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EditorialEclipseSun, EditorialPrayerRug } from "../EditorialIcons";
import { SceneFrame } from "../SceneFrame";
import {
  DEMO2D_COLORS,
  DEMO2D_FONT_SIZES,
  DEMO2D_FONTS,
  DEMO2D_MOTION,
  DEMO2D_SCENES,
} from "../theme";

/**
 * Adegan 01 — Pembuka / Hook (00:00.0 – 00:06.0 | Frame 0 – 180).
 */
export const Scene01Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: DEMO2D_MOTION.springCalm });
  const badgeOpacity = interpolate(frame, [10, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: DEMO2D_MOTION.easeOut,
  });

  const coverage = interpolate(frame, [6, 155], [0.08, 0.78], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: DEMO2D_MOTION.easeInOut,
  });

  const rayRotation = interpolate(frame, [0, DEMO2D_SCENES.intro.durationInFrames], [0, 16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rugProgress = interpolate(frame, [34, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: DEMO2D_MOTION.easeOut,
  });

  const questionProgress = interpolate(frame, [72, 102], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: DEMO2D_MOTION.easeOut,
  });

  return (
    <SceneFrame
      sceneNumber={DEMO2D_SCENES.intro.number}
      sceneLabel={DEMO2D_SCENES.intro.label}
      sceneStartFrame={DEMO2D_SCENES.intro.from}
      sceneDurationInFrames={DEMO2D_SCENES.intro.durationInFrames}
      align="space-between"
    >
      <div
        style={{
          marginTop: 12,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          transform: `translateY(${interpolate(headerSpring, [0, 1], [26, 0])}px)`,
        }}
      >
        <div
          style={{
            alignSelf: "flex-start",
            padding: "8px 22px",
            borderRadius: 999,
            backgroundColor: DEMO2D_COLORS.accentSoft,
            border: `1.5px solid ${DEMO2D_COLORS.accent}`,
            color: DEMO2D_COLORS.accent,
            fontFamily: DEMO2D_FONTS.sans,
            fontSize: DEMO2D_FONT_SIZES.label,
            fontWeight: 600,
            opacity: badgeOpacity,
          }}
        >
          Mazhab Syafi&apos;i
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: DEMO2D_FONTS.serif,
            fontSize: DEMO2D_FONT_SIZES.hookTitle,
            fontWeight: 700,
            lineHeight: 1.18,
            color: DEMO2D_COLORS.text,
            letterSpacing: "-0.015em",
          }}
        >
          Saat gerhana matahari terjadi,{" "}
          <span style={{ color: DEMO2D_COLORS.accent }}>bagaimana shalatnya?</span>
        </h1>

        <div
          style={{
            width: 96,
            height: 4,
            backgroundColor: DEMO2D_COLORS.highlight,
          }}
        />
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 44,
        }}
      >
        <EditorialEclipseSun
          size={420}
          coverage={coverage}
          raysProgress={1}
          rayRotationDeg={rayRotation}
        />

        <div
          style={{
            transform: `translateY(${interpolate(rugProgress, [0, 1], [28, 0])}px)`,
          }}
        >
          <EditorialPrayerRug
            size={184}
            progress={rugProgress}
            questionProgress={questionProgress}
          />
        </div>
      </div>
    </SceneFrame>
  );
};
