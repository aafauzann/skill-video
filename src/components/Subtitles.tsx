import React from "react";
import { Easing, interpolate, useVideoConfig } from "remotion";
import { ALJAM3_COLORS } from "../data/scenes";
import { TutorialSubtitleCue } from "../data/subtitles";

export interface SubtitlesProps {
  cues: TutorialSubtitleCue[];
  absTimeSec: number;
  fontFamily: string;
}

/**
 * Subtitles — Progressive Word Highlight di area bawah aman (bottom: 180px).
 * Kartu putih tipis semi-transparan dengan sorotan warna aksen (Terracotta Aljam3
 * atau Biru Google) pada kata yang sedang diucapkan.
 */
export const Subtitles: React.FC<SubtitlesProps> = ({
  cues,
  absTimeSec,
  fontFamily,
}) => {
  const { fps } = useVideoConfig();
  const absFrame = Math.round(absTimeSec * fps);

  const cue = cues.find(
    (c) => absTimeSec >= c.startSec && absTimeSec < c.endSec
  );
  if (!cue) return null;

  const startF = Math.round(cue.startSec * fps);
  const endF = Math.round(cue.endSec * fps);
  const opacity = Math.min(
    interpolate(absFrame, [startF, startF + 6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }),
    interpolate(absFrame, [Math.max(startF, endF - 6), endF], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const words = cue.text.split(/\s+/).filter(Boolean);
  const duration = Math.max(0.2, cue.endSec - cue.startSec);
  const prog = Math.max(0, Math.min(0.999, (absTimeSec - cue.startSec) / duration));
  const activeIndex = Math.floor(prog * words.length);

  const accent =
    cue.brand === "google" ? ALJAM3_COLORS.googleBlue : ALJAM3_COLORS.terracotta;

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        bottom: 180,
        display: "flex",
        justifyContent: "center",
        opacity,
        pointerEvents: "none",
        zIndex: 80,
      }}
    >
      <div
        style={{
          maxWidth: 960,
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          border: `1.5px solid ${ALJAM3_COLORS.border}`,
          borderRadius: 22,
          padding: "22px 32px",
          boxShadow: "0 12px 32px rgba(24, 24, 28, 0.10)",
          textAlign: "center",
          fontFamily,
          fontSize: 32,
          fontWeight: 600,
          lineHeight: 1.42,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          columnGap: 9,
          rowGap: 4,
        }}
      >
        {words.map((w, i) => {
          const isCurrent = i === activeIndex;
          const isPast = i < activeIndex;
          return (
            <span
              key={`${i}-${w}`}
              style={{
                color: isCurrent
                  ? accent
                  : isPast
                    ? ALJAM3_COLORS.ink
                    : "rgba(26, 29, 33, 0.42)",
                fontWeight: isCurrent ? 800 : 600,
                backgroundColor: isCurrent ? `${accent}16` : "transparent",
                borderRadius: 8,
                padding: isCurrent ? "0 6px" : "0 1px",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};
