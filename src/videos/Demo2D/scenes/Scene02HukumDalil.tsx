import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneFrame } from "../SceneFrame";
import {
  DEMO2D_ARABIC_STYLE,
  DEMO2D_COLORS,
  DEMO2D_FONT_SIZES,
  DEMO2D_FONTS,
  DEMO2D_MOTION,
  DEMO2D_SCENES,
} from "../theme";

/**
 * Adegan 02 — Hukum & Dalil (00:06.0 – 00:18.0 | Frame 180 – 540).
 */
export const Scene02HukumDalil: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: DEMO2D_MOTION.springCalm });

  const cardProgress = interpolate(frame, [24, 58], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: DEMO2D_MOTION.easeOut,
  });

  const hadithProgress = interpolate(frame, [128, 160], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: DEMO2D_MOTION.easeOut,
  });

  const timeStartProgress = interpolate(frame, [238, 268], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: DEMO2D_MOTION.easeOut,
  });

  const arrowProgress = interpolate(frame, [264, 286], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: DEMO2D_MOTION.easeOut,
  });

  const timeEndProgress = interpolate(frame, [282, 312], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: DEMO2D_MOTION.easeOut,
  });

  return (
    <SceneFrame
      sceneNumber={DEMO2D_SCENES.hukumDalil.number}
      sceneLabel={DEMO2D_SCENES.hukumDalil.label}
      sceneStartFrame={DEMO2D_SCENES.hukumDalil.from}
      sceneDurationInFrames={DEMO2D_SCENES.hukumDalil.durationInFrames}
      align="space-between"
    >
      {/* Judul hukum */}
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
          Sunnah <span style={{ color: DEMO2D_COLORS.accent }}>Muakkadah</span>
        </h2>

        <p
          style={{
            margin: 0,
            fontSize: DEMO2D_FONT_SIZES.bodyCompact,
            fontWeight: 500,
            color: DEMO2D_COLORS.textSecondary,
          }}
        >
          Berjamaah di masjid · Tidak diqadha
        </p>
      </div>

      {/* Kartu kutipan QS. Fushshilat: 37 */}
      <div
        style={{
          backgroundColor: DEMO2D_COLORS.surface,
          border: `1.5px solid ${DEMO2D_COLORS.borderStrong}`,
          borderTop: `5px solid ${DEMO2D_COLORS.accent}`,
          borderRadius: 16,
          padding: "36px 38px",
          display: "flex",
          flexDirection: "column",
          gap: 24,
          opacity: cardProgress,
          transform: `translateY(${interpolate(cardProgress, [0, 1], [24, 0])}px)`,
        }}
      >
        <p
          lang="ar"
          dir="rtl"
          style={{
            margin: 0,
            ...DEMO2D_ARABIC_STYLE,
            fontSize: DEMO2D_FONT_SIZES.arabic,
            fontWeight: 700,
            color: DEMO2D_COLORS.text,
            textAlign: "center",
          }}
        >
          لَا تَسْجُدُوا لِلشَّمْسِ وَلَا لِلْقَمَرِ وَاسْجُدُوا لِلَّهِ الَّذِي خَلَقَهُنَّ
        </p>

        <p
          style={{
            margin: 0,
            fontSize: DEMO2D_FONT_SIZES.bodyCompact,
            lineHeight: 1.45,
            color: DEMO2D_COLORS.textSecondary,
            textAlign: "center",
            fontStyle: "italic",
          }}
        >
          &ldquo;Janganlah bersujud kepada matahari dan janganlah kepada bulan, tetapi
          bersujudlah kepada Allah yang menciptakannya.&rdquo;
        </p>

        <div
          style={{
            paddingTop: 16,
            borderTop: `1px solid ${DEMO2D_COLORS.border}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: DEMO2D_FONT_SIZES.label,
            fontWeight: 600,
          }}
        >
          <span style={{ color: DEMO2D_COLORS.accent }}>QS. Fushshilat: 37</span>
          <span
            style={{
              color: DEMO2D_COLORS.highlightText,
              opacity: hadithProgress,
            }}
          >
            HR. Bukhari &amp; Muslim
          </span>
        </div>
      </div>

      {/* Ringkasan anjuran hadis */}
      <div
        style={{
          padding: "16px 24px",
          backgroundColor: DEMO2D_COLORS.highlightSoft,
          borderLeft: `4px solid ${DEMO2D_COLORS.highlight}`,
          borderRadius: 8,
          fontSize: DEMO2D_FONT_SIZES.label,
          fontWeight: 600,
          color: DEMO2D_COLORS.text,
          opacity: hadithProgress,
          transform: `translateY(${interpolate(hadithProgress, [0, 1], [14, 0])}px)`,
        }}
      >
        Anjuran: Berdoa · Takbir · Shalat · Sedekah
      </div>

      {/* Rentang waktu pelaksanaan */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            width: "100%",
            padding: "18px 28px",
            borderRadius: 12,
            backgroundColor: DEMO2D_COLORS.surface,
            border: `1.5px solid ${DEMO2D_COLORS.borderStrong}`,
            textAlign: "center",
            fontSize: DEMO2D_FONT_SIZES.bodyCompact,
            fontWeight: 600,
            color: DEMO2D_COLORS.text,
            opacity: timeStartProgress,
            transform: `translateY(${interpolate(timeStartProgress, [0, 1], [16, 0])}px)`,
          }}
        >
          Awal Gerhana
        </div>

        <svg width={36} height={34} viewBox="0 0 36 34" style={{ opacity: arrowProgress }}>
          <line
            x1={18}
            y1={2}
            x2={18}
            y2={25}
            stroke={DEMO2D_COLORS.accent}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <polyline
            points="9,18 18,28 27,18"
            fill="none"
            stroke={DEMO2D_COLORS.accent}
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div
          style={{
            width: "100%",
            padding: "18px 28px",
            borderRadius: 12,
            backgroundColor: DEMO2D_COLORS.accentSoft,
            border: `2px solid ${DEMO2D_COLORS.accent}`,
            textAlign: "center",
            fontSize: DEMO2D_FONT_SIZES.bodyCompact,
            fontWeight: 700,
            color: DEMO2D_COLORS.accent,
            opacity: timeEndProgress,
            transform: `translateY(${interpolate(timeEndProgress, [0, 1], [16, 0])}px)`,
          }}
        >
          Terang Kembali (Injila&apos;)
        </div>
      </div>
    </SceneFrame>
  );
};
