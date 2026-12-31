import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { SM_COLORS } from "../constants";

interface ArabicVerseBoxProps {
  label: string;
  arabic: string;
  translation?: string;
  absTimeSec: number;
  enterSec: number;
  highlightStartSec: number;
  highlightEndSec: number;
  showTranslationSec?: number;
  compact?: boolean;
  style?: React.CSSProperties;
}

/**
 * Editorial Arabic verse / hadith display using Amiri font with full harakat,
 * RTL isolate, and steady highlighter sweep (#B38B4D) during recitation.
 */
export const ArabicVerseBox: React.FC<ArabicVerseBoxProps> = ({
  label,
  arabic,
  translation,
  absTimeSec,
  enterSec,
  highlightStartSec,
  highlightEndSec,
  showTranslationSec,
  compact = false,
  style,
}) => {
  const { fps } = useVideoConfig();

  if (absTimeSec < enterSec - 0.05) return null;

  const enterP = spring({
    frame: Math.max(0, (absTimeSec - enterSec) * fps),
    fps,
    config: { damping: 24, stiffness: 130, mass: 0.9 },
  });

  const hlProgress = interpolate(
    absTimeSec,
    [highlightStartSec, Math.max(highlightStartSec + 0.5, highlightEndSec - 0.3)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const transOpacity =
    translation && showTranslationSec !== undefined
      ? interpolate(absTimeSec, [showTranslationSec, showTranslationSec + 0.55], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <div
      style={{
        width: 940,
        margin: "0 auto",
        padding: compact ? "22px 30px" : "30px 36px",
        backgroundColor: "rgba(252, 249, 242, 0.92)",
        border: `1.5px solid ${SM_COLORS.gold}`,
        borderRadius: 18,
        boxShadow: "0 10px 28px rgba(30, 42, 36, 0.08)",
        opacity: interpolate(enterP, [0, 0.8], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        transform: `translateY(${interpolate(enterP, [0, 1], [22, 0])}px)`,
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        ...style,
      }}
    >
      {/* Badge label */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          marginBottom: compact ? 12 : 16,
          padding: "5px 18px",
          borderRadius: 999,
          border: `1px solid ${SM_COLORS.gold}`,
          backgroundColor: SM_COLORS.goldSoft,
          fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
          fontSize: 19,
          fontWeight: 700,
          color: SM_COLORS.primary,
          letterSpacing: "0.08em",
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            backgroundColor: SM_COLORS.gold,
          }}
        />
        {label}
      </div>

      {/* Arabic text with steady RTL background highlighter bar */}
      <div
        style={{
          position: "relative",
          display: "inline-block",
          maxWidth: "100%",
          padding: "6px 14px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "8px 4px",
            backgroundColor: SM_COLORS.gold,
            opacity: 0.2,
            borderRadius: 8,
            transformOrigin: "right center",
            transform: `scaleX(${hlProgress})`,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "relative",
            fontFamily: "Amiri, serif",
            fontSize: compact ? 44 : 52,
            fontWeight: 700,
            color: SM_COLORS.primary,
            direction: "rtl",
            unicodeBidi: "isolate",
            lineHeight: 1.85,
            textAlign: "center",
          }}
        >
          {arabic}
        </div>
      </div>

      {translation && showTranslationSec !== undefined && transOpacity > 0.01 && (
        <div
          style={{
            marginTop: 14,
            paddingTop: 12,
            borderTop: `1px solid rgba(179, 139, 77, 0.35)`,
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: compact ? 22 : 25,
            fontStyle: "italic",
            lineHeight: 1.48,
            color: SM_COLORS.primaryMuted,
            opacity: transOpacity,
          }}
        >
          “{translation}”
        </div>
      )}
    </div>
  );
};
