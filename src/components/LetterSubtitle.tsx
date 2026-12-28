import React from "react";
import { loadFont } from "@remotion/google-fonts/Poppins";

const { fontFamily } = loadFont("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

export interface LetterCue {
  text: string;
  // Absolute seconds for each non-space letter. Attach punctuation to its word.
  times: number[];
}

export const LetterSubtitle: React.FC<{
  cues: LetterCue[];
  captions: { startSec: number; endSec: number }[];
  currentTimeSec: number;
}> = ({ cues, captions, currentTimeSec }) => {
  const index = captions.findIndex(
    (c) => currentTimeSec >= c.startSec && currentTimeSec < c.endSec
  );
  if (index < 0) return null;
  const { text, times } = cues[index];
  const letters = Array.from(text.matchAll(/[\p{L}\p{N}-]/gu));
  const next = times.findIndex((time) => time > currentTimeSec);
  const cut = next < 0 ? text.length : letters[next].index;

  // Hidden suffix reserves the final line widths and keeps both lines stationary.
  return (
    <div
      style={{
        position: "absolute",
        left: 48,
        right: 48,
        top: 1630,
        transform: "translateY(-50%)",
        fontFamily,
        fontWeight: 700,
        fontSize: 49,
        lineHeight: 1.4,
        textAlign: "center",
        whiteSpace: "pre",
        color: "#1B2027",
        pointerEvents: "none",
      }}
    >
      {text.slice(0, cut)}<span style={{ visibility: "hidden" }}>{text.slice(cut)}</span>
    </div>
  );
};
