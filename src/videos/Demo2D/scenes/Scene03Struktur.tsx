import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EditorialPostureIcon, type EditorialPosture } from "../EditorialIcons";
import { SceneFrame } from "../SceneFrame";
import {
  DEMO2D_COLORS,
  DEMO2D_FONT_SIZES,
  DEMO2D_FONTS,
  DEMO2D_MOTION,
  DEMO2D_SCENES,
} from "../theme";

interface MovementStep {
  id: string;
  posture: EditorialPosture;
  label: string;
  highlight: boolean;
  startFrame: number;
}

const MOVEMENT_STEPS: MovementStep[] = [
  { id: "berdiri-1", posture: "berdiri", label: "Berdiri 1 (Fatihah)", highlight: true, startFrame: 96 },
  { id: "rukuk-1", posture: "rukuk", label: "Rukuk 1", highlight: true, startFrame: 150 },
  { id: "itidal", posture: "itidal", label: "I'tidal", highlight: false, startFrame: 210 },
  {
    id: "berdiri-2",
    posture: "berdiri",
    label: "Berdiri 2 (Fatihah lagi)",
    highlight: true,
    startFrame: 264,
  },
  { id: "rukuk-2", posture: "rukuk", label: "Rukuk 2", highlight: true, startFrame: 342 },
  { id: "sujud", posture: "sujud", label: "Sujud 2×", highlight: false, startFrame: 382 },
];

/**
 * Adegan 03 — Struktur Utama 1 Rakaat (00:18.0 – 00:33.0 | Frame 540 – 990).
 */
export const Scene03Struktur: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: DEMO2D_MOTION.springCalm });

  return (
    <SceneFrame
      sceneNumber={DEMO2D_SCENES.struktur.number}
      sceneLabel={DEMO2D_SCENES.struktur.label}
      sceneStartFrame={DEMO2D_SCENES.struktur.from}
      sceneDurationInFrames={DEMO2D_SCENES.struktur.durationInFrames}
      align="space-between"
    >
      {/* Judul */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 14,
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
          2 Rakaat, <span style={{ color: DEMO2D_COLORS.accent }}>Beda Gerakan!</span>
        </h2>

        <div
          style={{
            alignSelf: "flex-start",
            padding: "8px 22px",
            borderRadius: 999,
            backgroundColor: DEMO2D_COLORS.accentSoft,
            border: `1.5px solid ${DEMO2D_COLORS.accent}`,
            color: DEMO2D_COLORS.accent,
            fontSize: DEMO2D_FONT_SIZES.label,
            fontWeight: 600,
          }}
        >
          1 Rakaat = 2 Berdiri + 2 Rukuk
        </div>
      </div>

      {/* Diagram alur vertikal 6 langkah */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          marginTop: 12,
        }}
      >
        {MOVEMENT_STEPS.map((step, index) => {
          const itemProgress = interpolate(
            frame,
            [step.startFrame, step.startFrame + 24],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: DEMO2D_MOTION.easeOut,
            },
          );

          const connectorProgress = interpolate(
            frame,
            [step.startFrame + 14, step.startFrame + 32],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: DEMO2D_MOTION.easeOut,
            },
          );

          const isLast = index === MOVEMENT_STEPS.length - 1;

          return (
            <React.Fragment key={step.id}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  padding: "14px 28px",
                  borderRadius: 14,
                  backgroundColor: step.highlight
                    ? DEMO2D_COLORS.surface
                    : DEMO2D_COLORS.surfaceMuted,
                  border: `1.5px solid ${
                    step.highlight ? DEMO2D_COLORS.accent : DEMO2D_COLORS.borderStrong
                  }`,
                  borderLeft: step.highlight
                    ? `6px solid ${DEMO2D_COLORS.highlight}`
                    : `1.5px solid ${DEMO2D_COLORS.borderStrong}`,
                  opacity: itemProgress,
                  transform: `translateX(${interpolate(itemProgress, [0, 1], [-22, 0])}px)`,
                }}
              >
                <EditorialPostureIcon
                  posture={step.posture}
                  size={66}
                  color={step.highlight ? DEMO2D_COLORS.accent : DEMO2D_COLORS.text}
                />

                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                  }}
                >
                  <span
                    style={{
                      fontSize: DEMO2D_FONT_SIZES.body,
                      fontWeight: step.highlight ? 700 : 500,
                      color: DEMO2D_COLORS.text,
                    }}
                  >
                    {step.label}
                  </span>

                  <span
                    style={{
                      fontSize: DEMO2D_FONT_SIZES.label,
                      fontWeight: 700,
                      color: step.highlight
                        ? DEMO2D_COLORS.highlightText
                        : DEMO2D_COLORS.textSecondary,
                    }}
                  >
                    0{index + 1}
                  </span>
                </div>
              </div>

              {!isLast && (
                <div
                  style={{
                    height: 26,
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: 58,
                    opacity: connectorProgress,
                  }}
                >
                  <svg width={20} height={26} viewBox="0 0 20 26">
                    <line
                      x1={10}
                      y1={1}
                      x2={10}
                      y2={19}
                      stroke={DEMO2D_COLORS.accent}
                      strokeWidth={3}
                      strokeLinecap="round"
                    />
                    <polyline
                      points="4,14 10,21 16,14"
                      fill="none"
                      stroke={DEMO2D_COLORS.accent}
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </SceneFrame>
  );
};
