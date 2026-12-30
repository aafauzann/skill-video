import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import {
  AMMAR_PART5_END_CARD_START_SEC,
  AMMAR_PART5_REFERENCE_KITABS,
} from "../../data/ammarPart5";
import { WatermarkOverlay } from "../WatermarkOverlay";
import { WarmCreamPaperBackground } from "./WarmCreamPaperBackground";

/**
 * Kartu penutup "Bersambung…" gaya seri Bilal & Ammar
 * di atas kertas krem kusut hangat (tanpa bingkai hitam).
 */
export const AmmarPart5EndCard: React.FC<{
  currentTimeSec: number;
  sansFont: string;
}> = ({ currentTimeSec, sansFont }) => {
  if (currentTimeSec < AMMAR_PART5_END_CARD_START_SEC - 0.1) return null;

  const fadeIn = interpolate(
    currentTimeSec,
    [AMMAR_PART5_END_CARD_START_SEC, AMMAR_PART5_END_CARD_START_SEC + 0.34],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const headingProg = interpolate(
    currentTimeSec,
    [AMMAR_PART5_END_CARD_START_SEC + 0.08, AMMAR_PART5_END_CARD_START_SEC + 0.5],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const ctaProg = interpolate(
    currentTimeSec,
    [AMMAR_PART5_END_CARD_START_SEC + 0.22, AMMAR_PART5_END_CARD_START_SEC + 0.65],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const dividerProg = interpolate(
    currentTimeSec,
    [AMMAR_PART5_END_CARD_START_SEC + 0.35, AMMAR_PART5_END_CARD_START_SEC + 0.78],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  return (
    <AbsoluteFill style={{ opacity: fadeIn, zIndex: 45 }}>
      <WarmCreamPaperBackground />

      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 0,
          bottom: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          fontFamily: sansFont,
        }}
      >
        <div
          style={{
            fontSize: 80,
            fontWeight: 800,
            lineHeight: 1.12,
            color: "#2C221A",
            letterSpacing: "-0.02em",
            opacity: headingProg,
            transform: `translateY(${interpolate(headingProg, [0, 1], [14, 0])}px)`,
          }}
        >
          Bersambung…
        </div>

        <div
          style={{
            marginTop: 24,
            fontSize: 38,
            fontWeight: 500,
            lineHeight: 1.38,
            color: "#5C4B3B",
            maxWidth: 820,
            opacity: ctaProg,
            transform: `translateY(${interpolate(ctaProg, [0, 1], [10, 0])}px)`,
          }}
        >
          Like &amp; Subscribe untuk kelanjutan
          <br />
          kisah Ammar bin Yasir — Part 6
        </div>

        <div
          style={{
            width: interpolate(dividerProg, [0, 1], [0, 224]),
            height: 2,
            backgroundColor: "#8D7252",
            marginTop: 52,
            marginBottom: 42,
            opacity: 0.75 * dividerProg,
            borderRadius: 2,
          }}
        />

        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: "#7B6852",
            marginBottom: 28,
            opacity: dividerProg,
          }}
        >
          KITAB SUMBER RUJUKAN
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            maxWidth: 920,
          }}
        >
          {AMMAR_PART5_REFERENCE_KITABS.map((kitab, idx) => {
            const itemStart = AMMAR_PART5_END_CARD_START_SEC + 0.45 + idx * 0.1;
            const p = interpolate(
              currentTimeSec,
              [itemStart, itemStart + 0.35],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              }
            );
            return (
              <div
                key={kitab.title}
                style={{
                  fontSize: 32,
                  lineHeight: 1.4,
                  color: "#2C221A",
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [10, 0])}px)`,
                }}
              >
                <strong style={{ fontWeight: 700 }}>{kitab.title}</strong>
                <span style={{ color: "#635342", fontWeight: 400 }}>
                  {" "}
                  — {kitab.author}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Single MN monogram on light cream paper (scene watermark fades out during crossfade) */}
      <WatermarkOverlay
        tone="light-bg"
        width={62}
        opacity={0.34}
        right={48}
        bottom={222}
      />
    </AbsoluteFill>
  );
};
