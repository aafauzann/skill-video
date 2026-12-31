import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import { KG_COLORS } from "../constants";

interface TypoKitabCardProps {
  arabicTitle: string;
  title: string;
  fullTitle: string;
  author: string;
  pageLabel: string;
  summary: string;
  absTimeSec: number;
  startSec: number;
  highlightSec: number;
}

/**
 * Classic leather-gold typographic kitab cover + structured citation card.
 * Used per V3 fallback standard when no raw scanned PNG page is provided.
 */
export const TypoKitabCard: React.FC<TypoKitabCardProps> = ({
  arabicTitle,
  title,
  fullTitle,
  author,
  pageLabel,
  summary,
  absTimeSec,
  startSec,
  highlightSec,
}) => {
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, (absTimeSec - startSec) * fps),
    fps,
    config: { damping: 16, stiffness: 135, mass: 0.9 },
  });

  const highlightP = interpolate(
    absTimeSec,
    [highlightSec, highlightSec + 0.65],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  return (
    <div
      style={{
        width: 920,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 32,
        opacity: interpolate(enter, [0, 0.7], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        transform: `translateY(${interpolate(enter, [0, 1], [36, 0])}px) scale(${interpolate(enter, [0, 1], [0.94, 1])})`,
      }}
    >
      {/* Classic leather-gold cover plaque */}
      <div
        style={{
          width: 380,
          height: 500,
          borderRadius: 18,
          background: "linear-gradient(155deg, #2A4F43 0%, #1C372E 65%, #13251F 100%)",
          border: `4px solid ${KG_COLORS.gold}`,
          boxShadow: "0 26px 56px rgba(19, 37, 31, 0.34), inset 0 0 0 10px rgba(200, 169, 107, 0.16)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "38px 28px",
          boxSizing: "border-box",
          position: "relative",
          transform: "rotate(-1.5deg)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 16,
            borderRadius: 10,
            border: `1.5px solid rgba(200, 169, 107, 0.65)`,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: KG_COLORS.gold,
            textTransform: "uppercase",
          }}
        >
          Rujukan Sirah
        </div>
        <div
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div
            style={{
              fontFamily: "Amiri, serif",
              fontSize: 54,
              fontWeight: 700,
              color: "#F6E7C1",
              direction: "rtl",
              unicodeBidi: "isolate",
              lineHeight: 1.5,
            }}
          >
            {arabicTitle}
          </div>
          <div style={{ width: 90, height: 2, backgroundColor: KG_COLORS.gold }} />
          <div
            style={{
              fontFamily: "Georgia, Lora, serif",
              fontSize: 28,
              fontWeight: 700,
              color: "#FDFCF9",
              lineHeight: 1.25,
            }}
          >
            {title}
          </div>
        </div>
        <div
          style={{
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 16,
            fontWeight: 600,
            color: "#E7D5AE",
            textAlign: "center",
            lineHeight: 1.4,
            maxWidth: 300,
          }}
        >
          {author}
        </div>
      </div>

      {/* Metadata & summary card */}
      <div
        style={{
          width: "100%",
          padding: "30px 36px",
          borderRadius: 24,
          backgroundColor: KG_COLORS.paperCard,
          border: `2.5px solid ${KG_COLORS.gold}`,
          boxShadow: "0 16px 36px rgba(30, 29, 27, 0.1)",
          textAlign: "center",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "8px 24px",
            borderRadius: 999,
            backgroundColor: KG_COLORS.goldSoft,
            border: `1.5px solid ${KG_COLORS.gold}`,
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 23,
            fontWeight: 800,
            color: KG_COLORS.sage,
            letterSpacing: "0.08em",
            marginBottom: 16,
            transform: `scale(${1 + 0.06 * Math.sin(highlightP * Math.PI)})`,
          }}
        >
          {pageLabel}
        </div>
        <div
          style={{
            fontFamily: "Georgia, Lora, serif",
            fontSize: 30,
            fontWeight: 700,
            color: KG_COLORS.primary,
            lineHeight: 1.35,
            marginBottom: 12,
          }}
        >
          {fullTitle}
        </div>
        <div
          style={{
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 26,
            fontWeight: 500,
            color: KG_COLORS.primaryMuted,
            lineHeight: 1.45,
          }}
        >
          {summary}
        </div>
      </div>
    </div>
  );
};
