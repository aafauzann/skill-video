import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { DEMO2D_COLORS, DEMO2D_FONT_SIZES, DEMO2D_FONTS, DEMO2D_SAFE_ZONE } from "./theme";
import { DEMO2D_TRANSCRIPT } from "./transcript";

/**
 * Subtitle progresif per kata (word-by-word) berbasis data statis transcript.ts.
 * Diletakkan di atas safe zone bawah (280px) dan diberi ruang kanan agar tidak
 * bertabrakan dengan Watermark MN di pojok kanan bawah.
 */
export const Subtitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeSegment = DEMO2D_TRANSCRIPT.find(
    (seg) => currentSec >= seg.startSec && currentSec <= seg.endSec + 0.18,
  );

  if (!activeSegment) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: DEMO2D_SAFE_ZONE.left,
        right: DEMO2D_SAFE_ZONE.right + 78,
        bottom: DEMO2D_SAFE_ZONE.bottom + 8,
        zIndex: 15,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          borderTop: `2px solid ${DEMO2D_COLORS.highlight}`,
          paddingTop: 14,
          paddingRight: 8,
          backgroundColor: "rgba(247, 244, 238, 0.88)",
        }}
      >
        <p
          style={{
            margin: 0,
            fontFamily: DEMO2D_FONTS.sans,
            fontSize: DEMO2D_FONT_SIZES.subtitle,
            fontWeight: 500,
            lineHeight: 1.38,
            color: DEMO2D_COLORS.text,
            letterSpacing: "-0.01em",
          }}
        >
          {activeSegment.words.map((token, idx) => {
            const isVisible = currentSec >= token.startSec;
            const isActive = currentSec >= token.startSec && currentSec < token.endSec;

            const color = !isVisible
              ? "rgba(30, 29, 27, 0.22)"
              : isActive || token.highlight
                ? DEMO2D_COLORS.accent
                : DEMO2D_COLORS.text;

            return (
              <React.Fragment key={`${activeSegment.id}-${idx}`}>
                <span
                  style={{
                    color,
                    fontWeight: isActive || (isVisible && token.highlight) ? 700 : 500,
                    textDecoration: isActive ? "underline" : "none",
                    textDecorationColor: DEMO2D_COLORS.highlight,
                    textDecorationThickness: isActive ? 3 : 0,
                    textUnderlineOffset: 6,
                  }}
                >
                  {token.word}
                </span>
                {idx < activeSegment.words.length - 1 ? " " : ""}
              </React.Fragment>
            );
          })}
        </p>
      </div>
    </div>
  );
};
