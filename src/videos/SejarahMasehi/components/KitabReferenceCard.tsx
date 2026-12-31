import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { KitabAsset, SM_COLORS } from "../constants";

interface KitabReferenceCardProps {
  kitab: KitabAsset;
  absTimeSec: number;
  enterSec: number;
  exitSec?: number;
  compact?: boolean;
  style?: React.CSSProperties;
}

/**
 * Displays a classical kitab cover side-by-side with the cropped authentic scan,
 * animated with high-damping spring slide-up and RTL steady highlighter (#B38B4D).
 * No zoom-pan is applied so Arabic scan ink stays crisp and legible on mobile.
 */
export const KitabReferenceCard: React.FC<KitabReferenceCardProps> = ({
  kitab,
  absTimeSec,
  enterSec,
  exitSec,
  compact = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (absTimeSec < enterSec - 0.05) {
    return null;
  }

  const localEnterFrame = Math.max(0, (absTimeSec - enterSec) * fps);
  const enterSpring = spring({
    frame: localEnterFrame,
    fps,
    config: { damping: 24, stiffness: 150, mass: 0.9 },
  });

  const translateY = interpolate(enterSpring, [0, 1], [34, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterOpacity = interpolate(enterSpring, [0, 0.7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitOpacity =
    exitSec !== undefined
      ? interpolate(absTimeSec, [exitSec - 0.45, exitSec], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const opacity = enterOpacity * exitOpacity;
  if (opacity <= 0.01 && frame >= 0) {
    return null;
  }

  const coverW = compact ? 88 : 102;
  const maxScanH = compact ? 235 : 300;
  const aspect = kitab.scanWidth / kitab.scanHeight;
  const availableW = 940 - coverW - 36 - 20; // inner card width minus cover, padding, gap
  const scanW = Math.min(availableW, maxScanH * aspect);
  const scanH = scanW / aspect;

  return (
    <div
      style={{
        width: 960,
        margin: "0 auto",
        opacity,
        transform: `translateY(${translateY}px)`,
        ...style,
      }}
    >
      <div
        style={{
          backgroundColor: SM_COLORS.paperCard,
          border: `1.5px solid ${SM_COLORS.gold}`,
          borderRadius: 16,
          padding: compact ? "14px 18px" : "18px 20px",
          boxShadow: "0 12px 32px rgba(30, 42, 36, 0.11)",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 18,
        }}
      >
        {/* Sampul Kitab Kecil */}
        <div
          style={{
            flexShrink: 0,
            width: coverW,
            borderRadius: 6,
            overflow: "hidden",
            border: `1.5px solid ${SM_COLORS.gold}`,
            boxShadow: "0 6px 14px rgba(30, 42, 36, 0.18)",
            backgroundColor: "#ffffff",
          }}
        >
          <Img
            src={staticFile(kitab.coverSrc)}
            alt={kitab.title}
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          />
        </div>

        {/* SS Ibarot Asli + RTL Steady Highlighter */}
        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <div
              style={{
                fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
                fontWeight: 700,
                fontSize: compact ? 18 : 20,
                color: SM_COLORS.primary,
                letterSpacing: "0.01em",
              }}
            >
              {kitab.title}
            </div>
            <div
              style={{
                fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
                fontWeight: 500,
                fontSize: 15,
                color: SM_COLORS.gold,
                letterSpacing: "0.06em",
              }}
            >
              RUJUKAN ASLI
            </div>
          </div>

          <div
            style={{
              position: "relative",
              width: "100%",
              backgroundColor: "#FFFFFF",
              border: `1px solid ${SM_COLORS.gold}`,
              borderRadius: 8,
              overflow: "hidden",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "6px 6px",
            }}
          >
            <div
              style={{
                position: "relative",
                width: scanW,
                height: scanH,
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile(kitab.scanSrc)}
                alt={kitab.label}
                style={{
                  width: "100%",
                  height: "100%",
                  display: "block",
                  objectFit: "contain",
                }}
              />
              {kitab.highlights.map((hl, idx) => {
                const dur = hl.durationSec ?? 0.75;
                const progress = interpolate(
                  absTimeSec,
                  [hl.triggerSec, hl.triggerSec + dur],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );
                if (progress <= 0) return null;
                return (
                  <div
                    key={idx}
                    style={{
                      position: "absolute",
                      left: `${hl.left}%`,
                      top: `${hl.top}%`,
                      width: `${hl.width}%`,
                      height: `${hl.height}%`,
                      backgroundColor: SM_COLORS.gold,
                      opacity: 0.28,
                      borderRadius: 3,
                      mixBlendMode: "multiply",
                      transformOrigin: "right center",
                      transform: `scaleX(${progress})`,
                      pointerEvents: "none",
                    }}
                  />
                );
              })}
            </div>
          </div>

          <div
            style={{
              fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
              fontSize: compact ? 15 : 17,
              color: SM_COLORS.primary,
              opacity: 0.75,
              display: "flex",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
            <span>{kitab.label}</span>
            <span style={{ fontStyle: "italic" }}>{kitab.author}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
