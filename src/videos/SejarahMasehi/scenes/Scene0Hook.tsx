import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { SM_COLORS, SM_SCENES, SM_TRIGGERS } from "../constants";
import { SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

export const Scene0Hook: React.FC<Props> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const { startSec, endSec } = SM_SCENES.scene0;

  // Immediate active card from frame 0 — zero silent intro
  const shiftP = spring({
    frame: Math.max(0, (absTimeSec - SM_TRIGGERS.s0Title) * fps),
    fps,
    config: { damping: 22, stiffness: 110 },
  });

  const janPulse = 1 + Math.sin(absTimeSec * 2.4) * 0.015;
  const lineGrow = interpolate(absTimeSec, [0, 1.2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const q1Opacity = interpolate(absTimeSec, [SM_TRIGGERS.s0Title - 0.1, SM_TRIGGERS.s0Title + 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const q2Opacity = interpolate(absTimeSec, [SM_TRIGGERS.s0Jan1 - 0.1, SM_TRIGGERS.s0Jan1 + 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const teaserOpacity = interpolate(absTimeSec, [SM_TRIGGERS.s0Trace - 0.1, SM_TRIGGERS.s0Trace + 0.4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardY = interpolate(shiftP, [0, 1], [10, -18]);
  const cardScale = interpolate(shiftP, [0, 1], [1, 0.84]);

  return (
    <SceneShell absTimeSec={absTimeSec} startSec={startSec} endSec={endSec} noFadeIn>
      {/* Top kicker — visible right at frame 0 */}
      <div
        style={{
          fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: "0.18em",
          color: SM_COLORS.gold,
          marginBottom: 8,
        }}
      >
        SEJARAH &amp; FIKIH • PENANGGALAN
      </div>

      {/* Minimalist Editorial Calendar Card "1 JAN" */}
      <div
        style={{
          width: 310,
          borderRadius: 24,
          backgroundColor: SM_COLORS.paperCard,
          border: `2.5px solid ${SM_COLORS.primary}`,
          boxShadow: "0 18px 40px rgba(30, 42, 36, 0.14)",
          overflow: "hidden",
          transform: `translateY(${cardY}px) scale(${cardScale * janPulse})`,
        }}
      >
        {/* Top binder strip */}
        <div
          style={{
            backgroundColor: SM_COLORS.primary,
            padding: "16px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              backgroundColor: SM_COLORS.gold,
            }}
          />
          <span
            style={{
              fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "0.22em",
              color: SM_COLORS.paperCard,
            }}
          >
            JAN
          </span>
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              backgroundColor: SM_COLORS.gold,
            }}
          />
        </div>
        <div
          style={{
            padding: "30px 20px 34px",
            textAlign: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              fontFamily: "Amiri, Georgia, serif",
              fontSize: 158,
              fontWeight: 700,
              lineHeight: 0.92,
              color: SM_COLORS.primary,
            }}
          >
            1
          </div>
          <div
            style={{
              marginTop: 14,
              height: 2,
              width: 120,
              backgroundColor: SM_COLORS.gold,
              marginLeft: "auto",
              marginRight: "auto",
              opacity: 0.8,
            }}
          />
          <div
            style={{
              marginTop: 10,
              fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "0.14em",
              color: SM_COLORS.primaryMuted,
            }}
          >
            TAHUN MASEHI
          </div>
        </div>
      </div>

      {/* Main Title */}
      <div style={{ textAlign: "center", maxWidth: 880, marginTop: 14 }}>
        <div
          style={{
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 60,
            fontWeight: 800,
            lineHeight: 1.15,
            color: SM_COLORS.primary,
            letterSpacing: "-0.02em",
          }}
        >
          Sejarah Tahun Masehi
          <br />
          <span style={{ color: SM_COLORS.gold }}>&amp; Sikap Islam</span>
        </div>

        {/* Gold accent line */}
        <div
          style={{
            width: 240,
            height: 4,
            backgroundColor: SM_COLORS.gold,
            borderRadius: 2,
            margin: "22px auto 0",
            transformOrigin: "center",
            transform: `scaleX(${lineGrow})`,
          }}
        />
      </div>

      {/* Hook Question Pills synced with narration */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 14,
          marginTop: 20,
          width: 820,
        }}
      >
        <div
          style={{
            padding: "16px 26px",
            borderRadius: 14,
            backgroundColor: "rgba(252, 249, 242, 0.9)",
            border: `1.5px solid ${SM_COLORS.gold}`,
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 27,
            fontWeight: 700,
            color: SM_COLORS.primary,
            textAlign: "center",
            opacity: Math.max(0.25, q1Opacity),
            transform: `translateY(${interpolate(q1Opacity, [0, 1], [12, 0])}px)`,
          }}
        >
          1. Dari mana kalender Masehi berasal?
        </div>
        <div
          style={{
            padding: "16px 26px",
            borderRadius: 14,
            backgroundColor: "rgba(252, 249, 242, 0.9)",
            border: `1.5px solid ${SM_COLORS.gold}`,
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 27,
            fontWeight: 700,
            color: SM_COLORS.primary,
            textAlign: "center",
            opacity: q2Opacity,
            transform: `translateY(${interpolate(q2Opacity, [0, 1], [12, 0])}px)`,
          }}
        >
          2. Benarkah 1 Januari lahirnya Nabi Isa a.s.?
        </div>
      </div>

      {teaserOpacity > 0.01 && (
        <div
          style={{
            marginTop: 14,
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: SM_COLORS.olive,
            opacity: teaserOpacity,
          }}
        >
          Romawi • Julian • Gregorian • Hijriah • Fikih
        </div>
      )}
    </SceneShell>
  );
};
