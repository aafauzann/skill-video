import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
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
  style?: React.CSSProperties;
}

/**
 * Full-stage majestic Arabic ayah / hadith card (Amiri 58–66px, RTL isolate,
 * vertical badge stack, #FFDC36 soft gold RTL highlight, large 34px translation).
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
  style,
}) => {
  const { fps } = useVideoConfig();
  if (absTimeSec < enterSec - 0.05) return null;

  const enterP = spring({
    frame: Math.max(0, (absTimeSec - enterSec) * fps),
    fps,
    config: { damping: 20, stiffness: 120, mass: 0.9 },
  });

  const hlProgress = interpolate(
    absTimeSec,
    [highlightStartSec, Math.max(highlightStartSec + 0.5, highlightEndSec - 0.25)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const transOpacity =
    translation && showTranslationSec !== undefined
      ? interpolate(absTimeSec, [showTranslationSec, showTranslationSec + 0.55], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const isShort = arabic.length < 48;

  return (
    <div
      style={{
        width: 940,
        margin: "0 auto",
        padding: "56px 46px",
        backgroundColor: SM_COLORS.paperCard,
        border: `2.5px solid ${SM_COLORS.gold}`,
        borderRadius: 28,
        boxShadow: "0 20px 50px rgba(30, 29, 27, 0.12)",
        opacity: interpolate(enterP, [0, 0.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        transform: `translateY(${interpolate(enterP, [0, 1], [32, 0])}px) scale(${interpolate(enterP, [0, 1], [0.94, 1])})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        position: "relative",
        ...style,
      }}
    >
      {/* Inner delicate manuscript border */}
      <div
        style={{
          position: "absolute",
          inset: 12,
          borderRadius: 20,
          border: `1.2px solid rgba(200, 169, 107, 0.45)`,
          pointerEvents: "none",
        }}
      />

      {/* Decorative top diamond ornament */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          marginBottom: 30,
          padding: "10px 28px",
          borderRadius: 999,
          border: `1.8px solid ${SM_COLORS.gold}`,
          backgroundColor: SM_COLORS.goldSoft,
          fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
          fontSize: 24,
          fontWeight: 800,
          color: SM_COLORS.sage,
          letterSpacing: "0.1em",
        }}
      >
        <span style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: SM_COLORS.gold }} />
        {label}
      </div>

      {/* Large Arabic Text + steady RTL highlight bar */}
      <div
        style={{
          position: "relative",
          display: "inline-block",
          maxWidth: "100%",
          padding: "12px 22px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "10px 4px",
            backgroundColor: SM_COLORS.stabilo,
            opacity: 0.34,
            borderRadius: 10,
            transformOrigin: "right center",
            transform: `scaleX(${hlProgress})`,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "relative",
            fontFamily: "Amiri, serif",
            fontSize: isShort ? 70 : 60,
            fontWeight: 700,
            color: SM_COLORS.primary,
            direction: "rtl",
            unicodeBidi: "isolate",
            lineHeight: 1.9,
            textAlign: "center",
          }}
        >
          {arabic}
        </div>
      </div>

      {translation && showTranslationSec !== undefined && transOpacity > 0.01 && (
        <div
          style={{
            marginTop: 34,
            paddingTop: 26,
            borderTop: `1.8px solid rgba(200, 169, 107, 0.48)`,
            fontFamily: "Georgia, Lora, serif",
            fontSize: 33,
            fontStyle: "italic",
            lineHeight: 1.5,
            color: SM_COLORS.primaryMuted,
            opacity: transOpacity,
            maxWidth: 820,
          }}
        >
          “{translation}”
        </div>
      )}
    </div>
  );
};
