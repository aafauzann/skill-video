import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useVideoConfig } from "remotion";
import { SM_COLORS, SM_SAFE } from "../constants";

interface SceneShellProps {
  absTimeSec: number;
  startSec: number;
  endSec: number;
  kicker?: string;
  title?: string;
  noFadeIn?: boolean;
  noFadeOut?: boolean;
  reserveSubtitle?: boolean;
  children: React.ReactNode;
}

/**
 * Editorial stage wrapper with Georgia/Lora serif headings (aligned with 2d-edukasi.md),
 * generous safe zones, and crisp cross-fades.
 */
export const SceneShell: React.FC<SceneShellProps> = ({
  absTimeSec,
  startSec,
  endSec,
  kicker,
  title,
  noFadeIn = false,
  noFadeOut = false,
  reserveSubtitle = true,
  children,
}) => {
  const { fps } = useVideoConfig();

  const fadeIn = noFadeIn
    ? 1
    : interpolate(absTimeSec, [startSec, startSec + 0.4], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const fadeOut = noFadeOut
    ? 1
    : interpolate(absTimeSec, [endSec - 0.4, endSec], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const opacity = fadeIn * fadeOut;

  const headSpring = spring({
    frame: Math.max(0, (absTimeSec - startSec) * fps),
    fps,
    config: { damping: 20, stiffness: 145 },
  });

  return (
    <AbsoluteFill
      style={{
        opacity,
        paddingTop: SM_SAFE.top,
        paddingLeft: SM_SAFE.left,
        paddingRight: SM_SAFE.right,
        paddingBottom: reserveSubtitle ? 380 : 280,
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
            marginBottom: 24,
            transform: `translateY(${noFadeIn ? 0 : interpolate(headSpring, [0, 1], [16, 0])}px)`,
          }}
        >
          {kicker && (
            <div
              style={{
                fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: SM_COLORS.sage,
                marginBottom: 10,
              }}
            >
              {kicker}
            </div>
          )}
          {title && (
            <div
              style={{
                fontFamily: "Georgia, Lora, serif",
                fontSize: 52,
                fontWeight: 700,
                color: SM_COLORS.primary,
                lineHeight: 1.15,
              }}
            >
              {title}
            </div>
          )}
          <div
            style={{
              width: 136,
              height: 4,
              backgroundColor: SM_COLORS.gold,
              borderRadius: 2,
              margin: "16px auto 0",
            }}
          />
        </div>
      )}

      <div
        style={{
          flex: 1,
          width: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/** Helper to smoothly crossfade beats inside one scene (no harsh cuts or overlapping clutter). */
export const BeatStage: React.FC<{
  absTimeSec: number;
  startSec: number;
  endSec: number;
  noFadeIn?: boolean;
  children: React.ReactNode;
}> = ({ absTimeSec, startSec, endSec, noFadeIn = false, children }) => {
  if (absTimeSec < startSec - 0.1 || absTimeSec > endSec + 0.1) return null;

  const enter = noFadeIn
    ? 1
    : interpolate(absTimeSec, [startSec, startSec + 0.42], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
  const exit = interpolate(absTimeSec, [endSec - 0.35, endSec], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [28, 0])}px) scale(${interpolate(exit, [0, 1], [0.97, 1])})`,
      }}
    >
      {children}
    </div>
  );
};
