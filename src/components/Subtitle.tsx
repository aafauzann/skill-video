import React from "react";
import { Easing, interpolate } from "remotion";
import { HUSHUN_COLORS, HushunSubtitleCue } from "../hushunScenes";

export interface SubtitleProps {
  cues: HushunSubtitleCue[];
  currentTimeSec: number;
  fontFamily: string;
}

/**
 * Komponen <Subtitle /> terpisah di zona aman bawah layar vertikal (Reels/Shorts).
 * Menampilkan teks bersih dengan animasi fade-in/out halus dan aksen terracotta (#B85D43)
 * tanpa menutupi ilustrasi utama.
 */
export const Subtitle: React.FC<SubtitleProps> = ({
  cues,
  currentTimeSec,
  fontFamily,
}) => {
  const activeCue = cues.find(
    (c) => currentTimeSec >= c.startSec && currentTimeSec < c.endSec
  );
  if (!activeCue) return null;

  const fadeIn = interpolate(
    currentTimeSec,
    [activeCue.startSec, activeCue.startSec + 0.45],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const fadeOut = interpolate(
    currentTimeSec,
    [activeCue.endSec - 0.35, activeCue.endSec],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    }
  );
  const opacity = Math.min(fadeIn, fadeOut);
  const translateY = interpolate(fadeIn, [0, 1], [10, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        bottom: 185,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(245, 239, 230, 0.88)",
          border: `1px solid ${HUSHUN_COLORS.paperBorder}`,
          borderRadius: 18,
          padding: "24px 36px",
          maxWidth: 920,
          boxShadow: "0 8px 28px rgba(30, 30, 30, 0.06)",
          textAlign: "center",
        }}
      >
        <p
          style={{
            margin: 0,
            fontFamily,
            fontSize: 38,
            fontWeight: 500,
            lineHeight: 1.48,
            color: HUSHUN_COLORS.ink,
            letterSpacing: "-0.01em",
          }}
        >
          {activeCue.segments.map((seg, i) =>
            seg.highlight ? (
              <span
                key={i}
                style={{
                  color: HUSHUN_COLORS.accent,
                  fontWeight: 700,
                }}
              >
                {seg.text}
              </span>
            ) : (
              <React.Fragment key={i}>{seg.text}</React.Fragment>
            )
          )}
        </p>
      </div>
    </div>
  );
};
