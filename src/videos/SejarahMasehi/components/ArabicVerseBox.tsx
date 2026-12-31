import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import { SM_COLORS } from "../constants";

export interface ArabicLine {
  text: string;
  startSec?: number;
  endSec?: number;
}

interface ArabicVerseBoxProps {
  label: string;
  /** Single line or newline-separated multi-line Arabic text. */
  arabic?: string;
  /** Explicit per-line Arabic text with optional exact per-line highlight timings. */
  lines?: ArabicLine[];
  fontSize?: number;
  translation?: string;
  absTimeSec: number;
  enterSec: number;
  highlightStartSec: number;
  highlightEndSec: number;
  showTranslationSec?: number;
  style?: React.CSSProperties;
}

const stripHarakat = (s: string) => s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "").trim();

/**
 * Full-stage majestic Arabic ayah / hadith card (Amiri, RTL isolate, vertical badge stack).
 * Stabilo kuning (#FFDC36) highlights strictly LINE BY LINE from right to left (RTL),
 * never sweeping multiple lines simultaneously with a single tall block.
 */
export const ArabicVerseBox: React.FC<ArabicVerseBoxProps> = ({
  label,
  arabic = "",
  lines,
  fontSize,
  translation,
  absTimeSec,
  enterSec,
  highlightStartSec,
  highlightEndSec,
  showTranslationSec,
  style,
}) => {
  const { fps } = useVideoConfig();

  const resolvedLines: ArabicLine[] = React.useMemo(() => {
    if (lines && lines.length > 0) return lines;
    return arabic
      .split("\n")
      .map((t) => t.trim())
      .filter(Boolean)
      .map((text) => ({ text }));
  }, [arabic, lines]);

  // Compute sequential time slices across lines when explicit per-line timestamps aren't provided
  const timedLines = React.useMemo(() => {
    const safeEnd = Math.max(highlightStartSec + 0.5, highlightEndSec);
    const weights = resolvedLines.map((l) => Math.max(1, stripHarakat(l.text).length));
    const totalWeight = weights.reduce((acc, w) => acc + w, 0);
    let cursor = highlightStartSec;
    return resolvedLines.map((line, idx) => {
      const span = ((safeEnd - highlightStartSec) * weights[idx]) / totalWeight;
      const autoStart = cursor;
      const autoEnd = idx === resolvedLines.length - 1 ? safeEnd : cursor + span;
      cursor = autoEnd;
      return {
        text: line.text,
        startSec: line.startSec ?? autoStart,
        endSec: line.endSec ?? autoEnd,
      };
    });
  }, [resolvedLines, highlightStartSec, highlightEndSec]);

  if (absTimeSec < enterSec - 0.05) return null;

  const enterP = spring({
    frame: Math.max(0, (absTimeSec - enterSec) * fps),
    fps,
    config: { damping: 20, stiffness: 120, mass: 0.9 },
  });

  const transOpacity =
    translation && showTranslationSec !== undefined
      ? interpolate(absTimeSec, [showTranslationSec, showTranslationSec + 0.55], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const maxPlainLen = Math.max(...resolvedLines.map((l) => stripHarakat(l.text).length), 1);
  const autoFontSize =
    fontSize ??
    (resolvedLines.length === 1 && maxPlainLen < 28
      ? 68
      : maxPlainLen <= 28
        ? 58
        : maxPlainLen <= 36
          ? 52
          : 46);

  return (
    <div
      style={{
        width: 940,
        margin: "0 auto",
        padding: resolvedLines.length >= 4 ? "46px 38px" : "56px 42px",
        backgroundColor: SM_COLORS.paperCard,
        border: `2.5px solid ${SM_COLORS.gold}`,
        borderRadius: 28,
        boxShadow: "0 20px 50px rgba(30, 29, 27, 0.12)",
        opacity: interpolate(enterP, [0, 0.7], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        transform: `translateY(${interpolate(enterP, [0, 1], [32, 0])}px) scale(${interpolate(enterP, [0, 1], [0.94, 1])})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        position: "relative",
        boxSizing: "border-box",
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

      {/* Decorative top badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          marginBottom: resolvedLines.length >= 4 ? 22 : 30,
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
        <span
          style={{
            width: 9,
            height: 9,
            borderRadius: "50%",
            backgroundColor: SM_COLORS.gold,
          }}
        />
        {label}
      </div>

      {/* Sequential line-by-line Arabic text with individual tight RTL stabilo */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: resolvedLines.length >= 4 ? 10 : 14,
          width: "100%",
          direction: "rtl",
          unicodeBidi: "isolate",
        }}
      >
        {timedLines.map((line, idx) => {
          const lineProgress = interpolate(
            absTimeSec,
            [line.startSec, Math.max(line.startSec + 0.25, line.endSec)],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.inOut(Easing.sin),
            }
          );

          return (
            <div
              key={`${idx}-${line.text}`}
              style={{
                position: "relative",
                display: "inline-block",
                padding: "2px 14px",
              }}
            >
              {/* Tight per-line RTL stabilo bar */}
              {lineProgress > 0.001 && (
                <div
                  style={{
                    position: "absolute",
                    left: 4,
                    right: 4,
                    top: "18%",
                    bottom: "14%",
                    backgroundColor: SM_COLORS.stabilo,
                    opacity: 0.44,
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
                  fontSize: autoFontSize,
                  fontWeight: 700,
                  color: SM_COLORS.primary,
                  lineHeight: resolvedLines.length >= 4 ? 1.55 : 1.72,
                  whiteSpace: "nowrap",
                  display: "inline-block",
                }}
              >
                {line.text}
              </span>
            </div>
          );
        })}
      </div>

      {translation && showTranslationSec !== undefined && transOpacity > 0.01 && (
        <div
          style={{
            marginTop: resolvedLines.length >= 4 ? 24 : 32,
            paddingTop: resolvedLines.length >= 4 ? 20 : 24,
            borderTop: `1.8px solid rgba(200, 169, 107, 0.48)`,
            fontFamily: "Georgia, Lora, serif",
            fontSize: resolvedLines.length >= 4 ? 29 : 33,
            fontStyle: "italic",
            lineHeight: 1.48,
            color: SM_COLORS.primaryMuted,
            opacity: transOpacity,
            maxWidth: 830,
          }}
        >
          “{translation}”
        </div>
      )}
    </div>
  );
};
