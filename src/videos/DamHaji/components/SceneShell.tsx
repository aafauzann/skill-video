import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useVideoConfig } from "remotion";
import { DH_COLORS, DH_SAFE } from "../constants";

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
    : interpolate(absTimeSec, [startSec, startSec + 0.38], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const fadeOut = noFadeOut
    ? 1
    : interpolate(absTimeSec, [endSec - 0.38, endSec], [1, 0], {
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
        paddingTop: DH_SAFE.top,
        paddingLeft: DH_SAFE.left,
        paddingRight: DH_SAFE.right,
        paddingBottom: reserveSubtitle ? 370 : 275,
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
                color: DH_COLORS.sage,
                marginBottom: 8,
              }}
            >
              {kicker}
            </div>
          )}
          {title && (
            <div
              style={{
                fontFamily: "Georgia, Lora, serif",
                fontSize: 48,
                fontWeight: 700,
                color: DH_COLORS.primary,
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
              backgroundColor: DH_COLORS.gold,
              borderRadius: 2,
              margin: "14px auto 0",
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
    : interpolate(absTimeSec, [startSec, startSec + 0.38], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
  const exit = interpolate(absTimeSec, [endSec - 0.32, endSec], [1, 0], {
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
        gap: 24,
        opacity: enter * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px) scale(${interpolate(exit, [0, 1], [0.97, 1])})`,
      }}
    >
      {children}
    </div>
  );
};
