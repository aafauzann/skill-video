import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneFrame } from "../SceneFrame";
import {
  DEMO2D_COLORS,
  DEMO2D_FONT_SIZES,
  DEMO2D_FONTS,
  DEMO2D_MOTION,
  DEMO2D_SCENES,
} from "../theme";

interface TierItem {
  id: string;
  title: string;
  description: string;
  durationLabel: string;
  ratio: number;
  barColor: string;
  labelColor: string;
  highlight: boolean;
  startFrame: number;
}

const TIER_ITEMS: TierItem[] = [
  {
    id: "minimal",
    title: "Minimal",
    description: "2 rakaat biasa",
    durationLabel: "Pendek",
    ratio: 0.34,
    barColor: DEMO2D_COLORS.textSecondary,
    labelColor: DEMO2D_COLORS.textSecondary,
    highlight: false,
    startFrame: 98,
  },
  {
    id: "menengah",
    title: "Menengah",
    description: "2 rukuk per rakaat",
    durationLabel: "Sedang",
    ratio: 0.66,
    barColor: DEMO2D_COLORS.accent,
    labelColor: DEMO2D_COLORS.accent,
    highlight: false,
    startFrame: 152,
  },
  {
    id: "sempurna",
    title: "Sempurna",
    description: "Bacaan & tasbih dipanjangkan",
    durationLabel: "Panjang",
    ratio: 0.96,
    barColor: DEMO2D_COLORS.highlight,
    labelColor: DEMO2D_COLORS.highlightText,
    highlight: true,
    startFrame: 210,
  },
];

/**
 * Adegan 04 — 3 Tingkatan Bacaan (00:33.0 – 00:44.5 | Frame 990 – 1335).
 */
export const Scene04Tingkatan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: DEMO2D_MOTION.springCalm });

  const refOpacity = interpolate(frame, [26, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: DEMO2D_MOTION.easeOut,
  });

  return (
    <SceneFrame
      sceneNumber={DEMO2D_SCENES.tingkatan.number}
      sceneLabel={DEMO2D_SCENES.tingkatan.label}
      sceneStartFrame={DEMO2D_SCENES.tingkatan.from}
      sceneDurationInFrames={DEMO2D_SCENES.tingkatan.durationInFrames}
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
          3 <span style={{ color: DEMO2D_COLORS.accent }}>Tingkatan</span>
        </h2>

        <div
          style={{
            width: 84,
            height: 4,
            backgroundColor: DEMO2D_COLORS.highlight,
          }}
        />
      </div>

      {/* 3 kartu bertumpuk */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 32,
        }}
      >
        {TIER_ITEMS.map((tier) => {
          const cardProgress = interpolate(
            frame,
            [tier.startFrame, tier.startFrame + 28],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: DEMO2D_MOTION.easeOut,
            },
          );

          const barProgress = interpolate(
            frame,
            [tier.startFrame + 14, tier.startFrame + 56],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: DEMO2D_MOTION.easeOut,
            },
          );

          return (
            <div
              key={tier.id}
              style={{
                backgroundColor: tier.highlight
                  ? DEMO2D_COLORS.highlightSoft
                  : DEMO2D_COLORS.surface,
                border: `1.5px solid ${
                  tier.highlight ? DEMO2D_COLORS.highlight : DEMO2D_COLORS.borderStrong
                }`,
                borderLeft: `6px solid ${tier.barColor}`,
                borderRadius: 14,
                padding: "30px 34px",
                display: "flex",
                flexDirection: "column",
                gap: 18,
                opacity: cardProgress,
                transform: `translateX(${interpolate(cardProgress, [0, 1], [-36, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  gap: 20,
                }}
              >
                <span
                  style={{
                    fontFamily: DEMO2D_FONTS.serif,
                    fontSize: DEMO2D_FONT_SIZES.bodyLarge,
                    fontWeight: 700,
                    color: DEMO2D_COLORS.text,
                  }}
                >
                  {tier.title}
                </span>

                <span
                  style={{
                    fontSize: DEMO2D_FONT_SIZES.label,
                    fontWeight: 700,
                    color: tier.labelColor,
                  }}
                >
                  {tier.durationLabel}
                </span>
              </div>

              <p
                style={{
                  margin: 0,
                  fontSize: DEMO2D_FONT_SIZES.bodyCompact,
                  color: DEMO2D_COLORS.textSecondary,
                }}
              >
                {tier.description}
              </p>

              <div
                style={{
                  width: "100%",
                  height: 16,
                  borderRadius: 999,
                  backgroundColor: DEMO2D_COLORS.surfaceMuted,
                  border: `1px solid ${DEMO2D_COLORS.border}`,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${tier.ratio * barProgress * 100}%`,
                    height: "100%",
                    backgroundColor: tier.barColor,
                    borderRadius: 999,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Catatan rujukan kitab */}
      <div
        style={{
          paddingTop: 16,
          borderTop: `1px solid ${DEMO2D_COLORS.border}`,
          fontSize: DEMO2D_FONT_SIZES.label,
          fontWeight: 500,
          fontStyle: "italic",
          color: DEMO2D_COLORS.textSecondary,
          opacity: refOpacity,
        }}
      >
        Rujukan: Syekh Nawawi al-Jawi, Nihayatuz Zain · hlm. 108
      </div>
    </SceneFrame>
  );
};
