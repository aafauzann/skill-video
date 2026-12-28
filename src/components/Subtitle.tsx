import React from "react";
import { Easing, interpolate } from "remotion";
import { HUSHUN_COLORS, HushunSubtitleCue } from "../hushunScenes";

export interface SubtitleProps {
  cues: HushunSubtitleCue[];
  currentTimeSec: number;
  fontFamily: string;
  /** Aktifkan sorotan berjalan per kata mengikuti tempo narator */
  wordByWord?: boolean;
}

interface WordToken {
  text: string;
  highlight: boolean;
  startSec: number;
  endSec: number;
}

function buildWordTimings(cue: HushunSubtitleCue): WordToken[] {
  const rawWords: { text: string; highlight: boolean; weight: number }[] = [];
  for (const seg of cue.segments) {
    const parts = seg.text.split(/\s+/).filter((p) => p.length > 0);
    for (const part of parts) {
      let weight = Math.max(2, part.length);
      if (/[.,!?;:…—–]$/.test(part)) weight += 2.5;
      rawWords.push({ text: part, highlight: Boolean(seg.highlight), weight });
    }
  }
  const totalWeight = rawWords.reduce((sum, w) => sum + w.weight, 0) || 1;
  const span = Math.max(0.25, cue.endSec - cue.startSec - 0.12);
  let cursor = cue.startSec;
  return rawWords.map((w) => {
    const dur = (w.weight / totalWeight) * span;
    const token: WordToken = {
      text: w.text,
      highlight: w.highlight,
      startSec: cursor,
      endSec: cursor + dur,
    };
    cursor += dur;
    return token;
  });
}

/**
 * Komponen <Subtitle /> terpisah di zona aman bawah layar vertikal (Reels/Shorts).
 * Menampilkan teks bersih dengan animasi fade-in/out halus dan aksen terracotta (#B85D43)
 * tanpa menutupi ilustrasi utama. Opsional mode `wordByWord` untuk sorotan berjalan per kata.
 */
export const Subtitle: React.FC<SubtitleProps> = ({
  cues,
  currentTimeSec,
  fontFamily,
  wordByWord = false,
}) => {
  const activeCue = cues.find(
    (c) => currentTimeSec >= c.startSec && currentTimeSec < c.endSec
  );
  if (!activeCue) return null;

  const fadeIn = interpolate(
    currentTimeSec,
    [activeCue.startSec, activeCue.startSec + 0.3],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const fadeOut = interpolate(
    currentTimeSec,
    [activeCue.endSec - 0.25, activeCue.endSec],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    }
  );
  const opacity = Math.min(fadeIn, fadeOut);
  const translateY = interpolate(fadeIn, [0, 1], [10, 0]);

  const wordTokens = wordByWord ? buildWordTimings(activeCue) : null;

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
          backgroundColor: "rgba(245, 239, 230, 0.9)",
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
          {wordTokens
            ? wordTokens.map((w, i) => {
                const isActive =
                  currentTimeSec >= w.startSec && currentTimeSec < w.endSec;
                const isPast = currentTimeSec >= w.endSec;
                const color = isActive
                  ? HUSHUN_COLORS.accent
                  : isPast
                    ? w.highlight
                      ? HUSHUN_COLORS.accent
                      : HUSHUN_COLORS.ink
                    : "rgba(30, 30, 30, 0.34)";
                return (
                  <React.Fragment key={i}>
                    <span
                      style={{
                        display: "inline-block",
                        color,
                        fontWeight: isActive || (isPast && w.highlight) ? 700 : 500,
                        backgroundColor: isActive
                          ? "rgba(184, 93, 67, 0.14)"
                          : "transparent",
                        borderRadius: 8,
                        padding: isActive ? "0 6px" : "0 2px",
                        transform: isActive ? "scale(1.04)" : "scale(1)",
                        transition: "color 60ms linear",
                      }}
                    >
                      {w.text}
                    </span>
                    {i < wordTokens.length - 1 ? " " : ""}
                  </React.Fragment>
                );
              })
            : activeCue.segments.map((seg, i) =>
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
