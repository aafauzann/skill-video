import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EditorialCheckBadge, EditorialSoundWave } from "../EditorialIcons";
import { SceneFrame } from "../SceneFrame";
import {
  DEMO2D_COLORS,
  DEMO2D_FONT_SIZES,
  DEMO2D_FONTS,
  DEMO2D_MOTION,
  DEMO2D_SCENES,
} from "../theme";

interface ReminderPoint {
  id: string;
  label: string;
  emphasis: string;
  hasSoundWave?: boolean;
  startFrame: number;
}

const REMINDER_POINTS: ReminderPoint[] = [
  { id: "niat", label: "1. Niat Khusus", emphasis: "Kusufisy-Syams", startFrame: 22 },
  {
    id: "sirr",
    label: "2. Bacaan Sirr",
    emphasis: "Pelan (dikerjakan siang hari)",
    hasSoundWave: true,
    startFrame: 108,
  },
  { id: "khutbah", label: "3. Disunnahkan", emphasis: "2 Khutbah", startFrame: 194 },
];

/**
 * Adegan 05 — Ketentuan Penting (00:44.5 – 00:53.5 | Frame 1335 – 1605).
 */
export const Scene05Ketentuan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: DEMO2D_MOTION.springCalm });
  const wavePhase = frame * 0.16;

  return (
    <SceneFrame
      sceneNumber={DEMO2D_SCENES.ketentuan.number}
      sceneLabel={DEMO2D_SCENES.ketentuan.label}
      sceneStartFrame={DEMO2D_SCENES.ketentuan.from}
      sceneDurationInFrames={DEMO2D_SCENES.ketentuan.durationInFrames}
      align="space-between"
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          transform: `translateY(${interpolate(headerSpring, [0, 1], [22, 0])}px)`,
        }}
      >
        <h2
          style={{
            margin: 0,
            fontFamily: DEMO2D_FONTS.serif,
            fontSize: DEMO2D_FONT_SIZES.title,
            fontWeight: 700,
            lineHeight: 1.15,
            color: DEMO2D_COLORS.text,
          }}
        >
          Wajib <span style={{ color: DEMO2D_COLORS.accent }}>Diingat</span>
        </h2>

        <div
          style={{
            width: 84,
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
          justifyContent: "center",
          gap: 36,
        }}
      >
        {REMINDER_POINTS.map((point) => {
          const itemProgress = interpolate(
            frame,
            [point.startFrame, point.startFrame + 24],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: DEMO2D_MOTION.easeOut,
            },
          );

          const checkProgress = interpolate(
            frame,
            [point.startFrame + 8, point.startFrame + 32],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: DEMO2D_MOTION.easeOut,
            },
          );

          return (
            <div
              key={point.id}
              style={{
                backgroundColor: DEMO2D_COLORS.surface,
                border: `1.5px solid ${DEMO2D_COLORS.borderStrong}`,
                borderRadius: 16,
                padding: "32px 34px",
                display: "flex",
                alignItems: "center",
                gap: 28,
                opacity: itemProgress,
                transform: `translateY(${interpolate(itemProgress, [0, 1], [22, 0])}px)`,
              }}
            >
              <EditorialCheckBadge size={60} progress={checkProgress} />

              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <span
                  style={{
                    fontSize: DEMO2D_FONT_SIZES.label,
                    fontWeight: 600,
                    color: DEMO2D_COLORS.highlightText,
                    letterSpacing: "0.02em",
                  }}
                >
                  {point.label}
                </span>
                <span
                  style={{
                    fontFamily: DEMO2D_FONTS.serif,
                    fontSize: DEMO2D_FONT_SIZES.body,
                    fontWeight: 700,
                    color: DEMO2D_COLORS.text,
                  }}
                >
                  {point.emphasis}
                </span>
              </div>

              {point.hasSoundWave && <EditorialSoundWave size={56} phase={wavePhase} />}
            </div>
          );
        })}
      </div>

      <div style={{ height: 24 }} />
    </SceneFrame>
  );
};
