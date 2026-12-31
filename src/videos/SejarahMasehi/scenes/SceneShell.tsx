import React from "react";
import { AbsoluteFill, interpolate, spring, useVideoConfig } from "remotion";
import { SM_COLORS, SM_SAFE } from "../constants";

interface SceneShellProps {
  absTimeSec: number;
  startSec: number;
  endSec: number;
  kicker?: string;
  title?: string;
  noFadeIn?: boolean;
  noFadeOut?: boolean;
  children: React.ReactNode;
}

/**
 * Shared editorial frame for every scene: smooth cross-fade (anti white-flash),
 * safe-zone padding, top kicker label, bold serif/editorial heading, and gold rule.
 */
export const SceneShell: React.FC<SceneShellProps> = ({
  absTimeSec,
  startSec,
  endSec,
  kicker,
  title,
  noFadeIn = false,
  noFadeOut = false,
  children,
}) => {
  const { fps } = useVideoConfig();

  const fadeIn = noFadeIn
    ? 1
    : interpolate(absTimeSec, [startSec, startSec + 0.45], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const fadeOut = noFadeOut
    ? 1
    : interpolate(absTimeSec, [endSec - 0.45, endSec], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const opacity = fadeIn * fadeOut;

  const headSpring = spring({
    frame: Math.max(0, (absTimeSec - startSec) * fps),
    fps,
    config: { damping: 24, stiffness: 140 },
  });

  return (
    <AbsoluteFill
      style={{
        opacity,
        paddingTop: SM_SAFE.top,
        paddingLeft: SM_SAFE.left,
        paddingRight: SM_SAFE.right,
        paddingBottom: 340, // Reserve clean space for progressive subtitle & Reels UI
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {(kicker || title) && (
        <div
          style={{
            width: "100%",
            textAlign: "center",
            marginBottom: 20,
            transform: `translateY(${noFadeIn ? 0 : interpolate(headSpring, [0, 1], [14, 0])}px)`,
          }}
        >
          {kicker && (
            <div
              style={{
                fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
                fontSize: 21,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: SM_COLORS.gold,
                marginBottom: 8,
              }}
            >
              {kicker}
            </div>
          )}
          {title && (
            <div
              style={{
                fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
                fontSize: 44,
                fontWeight: 800,
                color: SM_COLORS.primary,
                lineHeight: 1.18,
                letterSpacing: "-0.015em",
              }}
            >
              {title}
            </div>
          )}
          <div
            style={{
              width: 110,
              height: 3,
              backgroundColor: SM_COLORS.gold,
              borderRadius: 2,
              margin: "14px auto 0",
              opacity: 0.85,
            }}
          />
        </div>
      )}

      <div
        style={{
          flex: 1,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 18,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
