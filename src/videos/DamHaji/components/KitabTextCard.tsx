import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import { DH_COLORS } from "../constants";

export interface KitabArabicLine {
  text: string;
  startSec: number;
  endSec: number;
}

interface KitabTextCardProps {
  /** Small top label, e.g. "RUJUKAN KITAB" or "AL-QUR'AN AL-KARIM" */
  badge: string;
  kitabArabic: string;
  kitabLatin: string;
  author: string;
  pageLabel?: string;
  coverColor?: string;
  lines: KitabArabicLine[];
  fontSize?: number;
  translation?: string;
  translationSec?: number;
  /** Optional stamp revealed at stampSec */
  stampText?: string;
  stampSubtext?: string;
  stampColor?: string;
  stampSec?: number;
  absTimeSec: number;
  enterSec: number;
}

/**
 * Editorial V3 Kitab Text Card with sequential per-line RTL stabilo kuning (#FFDC36).
 * Highlights strictly the line currently being read (right-to-left sweep) while keeping
 * previously read lines gently marked so viewers can follow the classical text effortlessly.
 */
export const KitabTextCard: React.FC<KitabTextCardProps> = ({
  badge,
  kitabArabic,
  kitabLatin,
  author,
  pageLabel,
  coverColor = "#1F4438",
  lines,
  fontSize = 44,
  translation,
  translationSec,
  stampText,
  stampSubtext,
  stampColor = DH_COLORS.brick,
  stampSec,
  absTimeSec,
  enterSec,
}) => {
  const { fps } = useVideoConfig();

  // Compute font size safely before any early return (React hooks rule)
  const effectiveFontSize = lines.length >= 4 ? Math.min(fontSize, 38) : fontSize;

  if (absTimeSec < enterSec - 0.06) return null;

  const enterP = spring({
    frame: Math.max(0, (absTimeSec - enterSec) * fps),
    fps,
    config: { damping: 18, stiffness: 140, mass: 0.9 },
  });

  const transOpacity =
    translation && translationSec !== undefined
      ? interpolate(absTimeSec, [translationSec, translationSec + 0.45], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const stampP =
    stampText && stampSec !== undefined && absTimeSec >= stampSec - 0.05
      ? spring({
          frame: Math.max(0, (absTimeSec - stampSec) * fps),
          fps,
          config: { damping: 12, stiffness: 210, mass: 0.7 },
        })
      : 0;

  return (
    <div
      style={{
        width: 936,
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 20,
        opacity: interpolate(enterP, [0, 0.65], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        transform: `translateY(${interpolate(enterP, [0, 1], [30, 0])}px) scale(${interpolate(enterP, [0, 1], [0.95, 1])})`,
        position: "relative",
      }}
    >
      {/* Header row: Mini classic leather cover + kitab title & page citation */}
      <div
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 24,
          padding: "16px 24px",
          borderRadius: 22,
          backgroundColor: DH_COLORS.paperCard,
          border: `2px solid ${DH_COLORS.gold}`,
          boxShadow: "0 12px 26px rgba(30, 29, 27, 0.08)",
          boxSizing: "border-box",
        }}
      >
        {/* Mini leather-gold cover */}
        <div
          style={{
            width: 112,
            height: 148,
            flexShrink: 0,
            borderRadius: 10,
            background: `linear-gradient(155deg, ${coverColor} 0%, #141918 100%)`,
            border: `3px solid ${DH_COLORS.gold}`,
            boxShadow:
              "0 10px 22px rgba(20, 25, 24, 0.28), inset 0 0 0 5px rgba(200, 169, 107, 0.2)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 8,
            boxSizing: "border-box",
            transform: "rotate(-2deg)",
          }}
        >
          <div
            style={{
              fontFamily: "Amiri, serif",
              fontSize: 22,
              fontWeight: 700,
              color: "#F7E6BE",
              direction: "rtl",
              unicodeBidi: "isolate",
              textAlign: "center",
              lineHeight: 1.3,
            }}
          >
            {kitabArabic}
          </div>
          <div
            style={{
              width: 44,
              height: 1.5,
              backgroundColor: DH_COLORS.gold,
              marginTop: 8,
              opacity: 0.85,
            }}
          />
        </div>

        {/* Kitab metadata */}
        <div style={{ flex: 1, minWidth: 0, textAlign: "left" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 8,
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
                fontSize: 17,
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: DH_COLORS.sage,
                textTransform: "uppercase",
              }}
            >
              {badge}
            </span>
            {pageLabel && (
              <span
                style={{
                  padding: "4px 14px",
                  borderRadius: 999,
                  backgroundColor: DH_COLORS.goldSoft,
                  border: `1.5px solid ${DH_COLORS.gold}`,
                  fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
                  fontSize: 18,
                  fontWeight: 800,
                  color: DH_COLORS.goldDeep,
                }}
              >
                {pageLabel}
              </span>
            )}
          </div>
          <div
            style={{
              fontFamily: "Georgia, Lora, serif",
              fontSize: 34,
              fontWeight: 700,
              color: DH_COLORS.primary,
              lineHeight: 1.2,
            }}
          >
            {kitabLatin}
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
              fontSize: 22,
              fontWeight: 600,
              color: DH_COLORS.primaryMuted,
            }}
          >
            {author}
          </div>
        </div>
      </div>

      {/* Main manuscript ibarot box */}
      <div
        style={{
          width: "100%",
          padding: lines.length >= 4 ? "36px 32px" : "44px 36px",
          backgroundColor: DH_COLORS.paperCard,
          border: `2.5px solid ${DH_COLORS.gold}`,
          borderRadius: 26,
          boxShadow: "0 18px 44px rgba(30, 29, 27, 0.11)",
          position: "relative",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* Inner delicate manuscript border */}
        <div
          style={{
            position: "absolute",
            inset: 11,
            borderRadius: 18,
            border: "1.2px solid rgba(200, 169, 107, 0.45)",
            pointerEvents: "none",
          }}
        />

        {/* Sequential RTL lines with stabilo kuning marking the exact phrase being read */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: lines.length >= 4 ? 10 : 14,
            width: "100%",
            direction: "rtl",
            unicodeBidi: "isolate",
            position: "relative",
            zIndex: 2,
          }}
        >
          {lines.map((line, idx) => {
            const dur = Math.max(0.25, line.endSec - line.startSec);
            const lineProgress = interpolate(
              absTimeSec,
              [line.startSec, line.startSec + dur],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.inOut(Easing.sin),
              }
            );
            const isActive =
              absTimeSec >= line.startSec - 0.05 && absTimeSec <= line.endSec + 0.18;
            const isDone = absTimeSec > line.endSec + 0.18;

            return (
              <div
                key={`${idx}-${line.startSec}`}
                style={{
                  position: "relative",
                  display: "inline-block",
                  padding: "4px 18px",
                  maxWidth: "100%",
                  borderRadius: 12,
                  transition: "none",
                  transform: isActive ? "scale(1.025)" : "scale(1)",
                }}
              >
                {/* Tight per-line RTL stabilo bar */}
                {lineProgress > 0.002 && (
                  <div
                    style={{
                      position: "absolute",
                      left: 4,
                      right: 4,
                      top: "14%",
                      bottom: "12%",
                      backgroundColor: DH_COLORS.stabilo,
                      opacity: isActive ? 0.62 : isDone ? 0.28 : 0.45,
                      mixBlendMode: "multiply",
                      borderRadius: 10,
                      transformOrigin: "right center",
                      transform: `scaleX(${lineProgress})`,
                      pointerEvents: "none",
                    }}
                  />
                )}
                <span
                  style={{
                    position: "relative",
                    fontFamily: "Amiri, serif",
                    fontSize: effectiveFontSize,
                    fontWeight: 700,
                    color:
                      isActive || lineProgress > 0
                        ? DH_COLORS.primary
                        : "rgba(30, 29, 27, 0.72)",
                    lineHeight: lines.length >= 4 ? 1.65 : 1.78,
                    display: "inline-block",
                  }}
                >
                  {line.text}
                </span>
              </div>
            );
          })}
        </div>

        {/* Italic Indonesian translation */}
        {translation && translationSec !== undefined && transOpacity > 0.01 && (
          <div
            style={{
              marginTop: lines.length >= 4 ? 22 : 28,
              paddingTop: 18,
              borderTop: "1.8px solid rgba(200, 169, 107, 0.48)",
              fontFamily: "Georgia, Lora, serif",
              fontSize: lines.length >= 4 ? 26 : 29,
              fontStyle: "italic",
              lineHeight: 1.45,
              color: DH_COLORS.primaryMuted,
              opacity: transOpacity,
              maxWidth: 820,
              position: "relative",
              zIndex: 2,
            }}
          >
            “{translation}”
          </div>
        )}

        {/* Optional verdict stamp */}
        {stampText && stampP > 0.01 && (
          <div
            style={{
              marginTop: 22,
              padding: "12px 28px",
              borderRadius: 14,
              border: `3px solid ${stampColor}`,
              backgroundColor:
                stampColor === DH_COLORS.sage ? DH_COLORS.sageSoft : DH_COLORS.brickSoft,
              color: stampColor,
              fontFamily: "Amiri, Georgia, serif",
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: "0.04em",
              transform: `scale(${interpolate(stampP, [0, 1], [1.45, 1])}) rotate(-2deg)`,
              opacity: interpolate(stampP, [0, 0.45], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              boxShadow: "0 10px 22px rgba(30, 29, 27, 0.14)",
              position: "relative",
              zIndex: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
            }}
          >
            <span>{stampText}</span>
            {stampSubtext && (
              <span
                style={{
                  fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
                  fontSize: 19,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {stampSubtext}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
