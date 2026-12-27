import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import {
  AMMAR1_END_CARD_START_SEC,
  AMMAR1_REFERENCE_KITABS,
} from "../../data/ammar-part1-timeline";
import { WarmCreamPaperBackground } from "./WarmCreamPaperBackground";

/**
 * Layar penutup & daftar rujukan untuk Kisah Ammar bin Yasir Part 1
 * di atas latar kertas krem kusut hangat (serasi dengan seri Bilal bin Rabah).
 */
export const AmmarPart1EndCard: React.FC<{
  currentTimeSec: number;
  sansFont: string;
}> = ({ currentTimeSec, sansFont }) => {
  if (currentTimeSec < AMMAR1_END_CARD_START_SEC - 0.5) return null;

  const fadeIn = interpolate(
    currentTimeSec,
    [AMMAR1_END_CARD_START_SEC - 0.2, AMMAR1_END_CARD_START_SEC + 0.45],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const headingProg = interpolate(
    currentTimeSec,
    [AMMAR1_END_CARD_START_SEC + 0.05, AMMAR1_END_CARD_START_SEC + 0.55],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const ctaProg = interpolate(
    currentTimeSec,
    [AMMAR1_END_CARD_START_SEC + 0.25, AMMAR1_END_CARD_START_SEC + 0.75],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const dividerProg = interpolate(
    currentTimeSec,
    [AMMAR1_END_CARD_START_SEC + 0.4, AMMAR1_END_CARD_START_SEC + 0.85],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  return (
    <AbsoluteFill style={{ opacity: fadeIn, zIndex: 40 }}>
      <WarmCreamPaperBackground />
      <div
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          top: 220,
          bottom: 220,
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
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1.15,
            color: "#2C221A",
            letterSpacing: "-0.02em",
            opacity: headingProg,
            transform: `translateY(${interpolate(headingProg, [0, 1], [14, 0])}px)`,
          }}
        >
          Bersambung ke Part 2...
        </div>

        <div
          style={{
            marginTop: 18,
            fontSize: 30,
            fontWeight: 500,
            lineHeight: 1.4,
            color: "#5C4B3B",
            maxWidth: 780,
            opacity: ctaProg,
            transform: `translateY(${interpolate(ctaProg, [0, 1], [10, 0])}px)`,
          }}
        >
          Simpan video ini &amp; ikuti kelanjutan kisah keluarga Ammar bin Yasir
        </div>

        <div
          style={{
            width: interpolate(dividerProg, [0, 1], [0, 220]),
            height: 2,
            backgroundColor: "#8D7252",
            marginTop: 54,
            marginBottom: 46,
            opacity: 0.72 * dividerProg,
            borderRadius: 2,
          }}
        />

        <div
          style={{
            fontSize: 25,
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
            maxWidth: 860,
          }}
        >
          {AMMAR1_REFERENCE_KITABS.map((kitab, idx) => {
            const itemStart = AMMAR1_END_CARD_START_SEC + 0.55 + idx * 0.14;
            const p = interpolate(
              currentTimeSec,
              [itemStart, itemStart + 0.4],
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
                  fontSize: 27,
                  lineHeight: 1.48,
                  color: "#2C221A",
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [10, 0])}px)`,
                }}
              >
                <span style={{ color: "#8D7252", fontWeight: 700 }}>• </span>
                <strong style={{ fontWeight: 700 }}>{kitab.title}</strong>
                {kitab.author && (
                  <span style={{ color: "#635342", fontWeight: 400 }}>
                    {" "}
                    — {kitab.author}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
