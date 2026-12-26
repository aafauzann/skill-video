import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import {
  BILAL1_END_CARD_START_SEC,
  BILAL1_REFERENCE_KITABS,
} from "../../data/bilal-part1-timeline";
import { WarmCreamPaperBackground } from "./WarmCreamPaperBackground";

/**
 * Layar penutup & daftar kitab rujukan untuk Bilal bin Rabah Part 1
 * di atas latar kertas krem kusut hangat (seragam dengan Part 2 & Part 3).
 */
export const BilalPart1EndCard: React.FC<{
  currentTimeSec: number;
  sansFont: string;
}> = ({ currentTimeSec, sansFont }) => {
  if (currentTimeSec < BILAL1_END_CARD_START_SEC - 0.5) return null;

  const fadeIn = interpolate(
    currentTimeSec,
    [BILAL1_END_CARD_START_SEC - 0.2, BILAL1_END_CARD_START_SEC + 0.45],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const headingProg = interpolate(
    currentTimeSec,
    [BILAL1_END_CARD_START_SEC + 0.05, BILAL1_END_CARD_START_SEC + 0.55],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const ctaProg = interpolate(
    currentTimeSec,
    [BILAL1_END_CARD_START_SEC + 0.25, BILAL1_END_CARD_START_SEC + 0.75],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const dividerProg = interpolate(
    currentTimeSec,
    [BILAL1_END_CARD_START_SEC + 0.4, BILAL1_END_CARD_START_SEC + 0.85],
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
        {/* Teks penutup utama */}
        <div
          style={{
            fontSize: 58,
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

        {/* Ajakan kecil */}
        <div
          style={{
            marginTop: 18,
            fontSize: 30,
            fontWeight: 500,
            lineHeight: 1.4,
            color: "#5C4B3B",
            maxWidth: 760,
            opacity: ctaProg,
            transform: `translateY(${interpolate(ctaProg, [0, 1], [10, 0])}px)`,
          }}
        >
          Like &amp; Subscribe untuk kelanjutan kisah Bilal bin Rabah
        </div>

        {/* Garis pemisah tipis yang elegan */}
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

        {/* Judul kecil sumber rujukan */}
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

        {/* Daftar kitab rujukan */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            maxWidth: 860,
          }}
        >
          {BILAL1_REFERENCE_KITABS.map((kitab, idx) => {
            const itemStart = BILAL1_END_CARD_START_SEC + 0.55 + idx * 0.14;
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
                <span style={{ color: "#635342", fontWeight: 400 }}>
                  {" "}
                  — {kitab.author}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
