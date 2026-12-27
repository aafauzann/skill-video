import React from "react";
import { loadFont as loadAmiri } from "@remotion/google-fonts/Amiri";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { AmmarPart1EndCard } from "../components/bilal/AmmarPart1EndCard";
import { BilalDustOverlay } from "../components/bilal/WatercolorOverlays";
import { WatermarkOverlay } from "../components/WatermarkOverlay";
import {
  AMMAR1_CHAPTER_LABEL,
  AMMAR1_END_CARD_START_SEC,
  AMMAR1_END_SEC,
  AMMAR1_FOOTER,
  AMMAR1_FPS,
  AMMAR1_HADITH_OVERLAY,
  AMMAR1_SCENES,
  AMMAR1_SUBTITLE_CUES,
  AMMAR1_TITLE_OVERLAY,
  AMMAR1_TOTAL_FRAMES,
  Ammar1Scene,
  Ammar1SubtitleCue,
} from "../data/ammar-part1-timeline";

export { AMMAR1_FPS, AMMAR1_TOTAL_FRAMES };

const { fontFamily: SANS_FONT } = loadPlusJakartaSans("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const { fontFamily: AMIRI_FONT } = loadAmiri("normal", {
  weights: ["400", "700"],
  subsets: ["arabic", "latin"],
});

const SCENE_CROSSFADE_SEC = 0.65;

const SceneLayer: React.FC<{
  scene: Ammar1Scene;
  currentTimeSec: number;
  isFirst: boolean;
  isLast: boolean;
}> = ({ scene, currentTimeSec, isFirst, isLast }) => {
  const visibleStart = isFirst
    ? scene.start
    : scene.start - SCENE_CROSSFADE_SEC * 0.5;
  const visibleEnd = isLast
    ? scene.end
    : scene.end + SCENE_CROSSFADE_SEC * 0.5;

  if (
    currentTimeSec < visibleStart - 0.1 ||
    currentTimeSec > visibleEnd + 0.1
  ) {
    return null;
  }

  const fadeIn = isFirst
    ? 1
    : interpolate(
        currentTimeSec,
        [visibleStart, visibleStart + SCENE_CROSSFADE_SEC],
        [0, 1],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.ease),
        }
      );

  const fadeOut = isLast
    ? 1
    : interpolate(
        currentTimeSec,
        [visibleEnd - SCENE_CROSSFADE_SEC, visibleEnd],
        [1, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.ease),
        }
      );

  const opacity = Math.min(fadeIn, fadeOut);
  const progress = interpolate(
    currentTimeSec,
    [scene.start, scene.end],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const base = scene.baseScale ?? 1.0;
  let scale = base;
  let translateX = 0;
  let translateY = 0;

  if (scene.motion === "zoom-in") {
    scale = interpolate(progress, [0, 1], [base, base + 0.05]);
    translateY = interpolate(progress, [0, 1], [0, -2]);
  } else if (scene.motion === "zoom-out") {
    scale = interpolate(progress, [0, 1], [base + 0.05, base]);
    translateY = interpolate(progress, [0, 1], [-2, 0]);
  } else if (scene.motion === "pan-right") {
    scale = base + 0.04;
    translateX = interpolate(progress, [0, 1], [-10, 10]);
  } else {
    scale = base + 0.04;
    translateX = interpolate(progress, [0, 1], [10, -10]);
  }

  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden" }}>
      <Img
        src={staticFile(scene.src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: scene.objectPosition ?? "50% 50%",
          transformOrigin: scene.transformOrigin ?? "50% 80%",
          transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
          filter: scene.filter,
        }}
      />
    </AbsoluteFill>
  );
};

const OpeningTitleOverlay: React.FC<{ currentTimeSec: number }> = ({
  currentTimeSec,
}) => {
  if (currentTimeSec > AMMAR1_TITLE_OVERLAY.end + 0.05) return null;

  const fadeIn = interpolate(currentTimeSec, [0, 0.35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(
    currentTimeSec,
    [AMMAR1_TITLE_OVERLAY.fadeOutStart, AMMAR1_TITLE_OVERLAY.end],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.ease),
    }
  );
  const opacity = Math.min(fadeIn, fadeOut);
  const translateY = interpolate(fadeIn, [0, 1], [16, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        top: 255,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      <div
        style={{
          fontFamily: SANS_FONT,
          fontSize: 80,
          fontWeight: 800,
          lineHeight: 1.08,
          letterSpacing: "-0.02em",
          color: "#F8F4EC",
          textShadow:
            "0 6px 28px rgba(20, 12, 5, 0.88), 0 2px 10px rgba(20, 12, 5, 0.78)",
        }}
      >
        {AMMAR1_TITLE_OVERLAY.title}
      </div>
      <div
        style={{
          marginTop: 12,
          fontFamily: SANS_FONT,
          fontSize: 38,
          fontWeight: 700,
          letterSpacing: "0.04em",
          color: "#E8C15A",
          textShadow:
            "0 4px 20px rgba(20, 12, 5, 0.88), 0 1px 6px rgba(20, 12, 5, 0.78)",
        }}
      >
        {AMMAR1_TITLE_OVERLAY.subtitle}
      </div>
    </div>
  );
};

const HadithOverlay: React.FC<{ currentTimeSec: number }> = ({
  currentTimeSec,
}) => {
  if (
    currentTimeSec < AMMAR1_HADITH_OVERLAY.start - 0.1 ||
    currentTimeSec > AMMAR1_HADITH_OVERLAY.end + 0.1
  ) {
    return null;
  }

  const fadeIn = interpolate(
    currentTimeSec,
    [AMMAR1_HADITH_OVERLAY.start, AMMAR1_HADITH_OVERLAY.start + 0.45],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const fadeOut = interpolate(
    currentTimeSec,
    [AMMAR1_HADITH_OVERLAY.fadeOutStart, AMMAR1_HADITH_OVERLAY.end],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.ease),
    }
  );
  const opacity = Math.min(fadeIn, fadeOut);
  const ty = interpolate(fadeIn, [0, 1], [12, 0]);

  const transFadeIn = interpolate(
    currentTimeSec,
    [AMMAR1_HADITH_OVERLAY.start + 0.35, AMMAR1_HADITH_OVERLAY.start + 0.85],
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
        position: "absolute",
        left: 64,
        right: 64,
        top: AMMAR1_HADITH_OVERLAY.top,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        opacity,
        transform: `translateY(${ty}px)`,
        pointerEvents: "none",
        zIndex: 21,
      }}
    >
      <div
        dir="rtl"
        style={{
          fontFamily: `${AMIRI_FONT}, "Noto Naskh Arabic", serif`,
          fontSize: 48,
          fontWeight: 700,
          lineHeight: 1.65,
          color: "#F8F4EC",
          textShadow:
            "0 6px 26px rgba(10, 14, 24, 0.92), 0 2px 10px rgba(10, 14, 24, 0.82), 0 0 28px rgba(232, 193, 90, 0.32)",
        }}
      >
        {AMMAR1_HADITH_OVERLAY.arabic}
      </div>
      <div
        style={{
          marginTop: 18,
          fontFamily: SANS_FONT,
          fontSize: 29,
          fontWeight: 500,
          fontStyle: "italic",
          lineHeight: 1.38,
          color: "#E8C15A",
          maxWidth: 880,
          opacity: transFadeIn,
          transform: `translateY(${interpolate(transFadeIn, [0, 1], [8, 0])}px)`,
          textShadow:
            "0 4px 18px rgba(10, 14, 24, 0.92), 0 1px 6px rgba(10, 14, 24, 0.84)",
        }}
      >
        {AMMAR1_HADITH_OVERLAY.translation}
      </div>
    </div>
  );
};

const renderInlineAccentText = (
  text: string,
  accentColor: string,
  accentBoostPx: number,
  baseFontSize: number
) => {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return parts.map((part, idx) => {
    const isAccent = part.startsWith("*") && part.endsWith("*") && part.length > 2;
    const clean = isAccent ? part.slice(1, -1) : part;
    if (isAccent) {
      return (
        <span
          key={`${idx}-${clean}`}
          style={{
            color: accentColor,
            fontWeight: 800,
            fontSize: baseFontSize + accentBoostPx,
          }}
        >
          {clean}
        </span>
      );
    }
    return <React.Fragment key={`${idx}-${clean}`}>{clean}</React.Fragment>;
  });
};

const ProgressiveSubtitleOverlay: React.FC<{
  cue: Ammar1SubtitleCue;
  currentTimeSec: number;
}> = ({ cue, currentTimeSec }) => {
  const duration = Math.max(0.6, cue.end - cue.start);
  const fadeOut = interpolate(
    currentTimeSec,
    [Math.max(cue.start + 0.28, cue.end - 0.26), cue.end],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.ease),
    }
  );

  const pos = cue.position;
  const accentColor = cue.accentColor ?? "#E8C15A";

  const isNarrowSide = pos === "mid-left" || pos === "mid-right";

  const wrapperStyle: React.CSSProperties =
    pos === "top-center"
      ? {
          position: "absolute",
          left: 64,
          right: 64,
          top: 190,
          alignItems: "center",
          textAlign: "center",
        }
      : pos === "top-left"
        ? {
            position: "absolute",
            left: 64,
            right: 220,
            top: 190,
            alignItems: "flex-start",
            textAlign: "left",
          }
        : pos === "top-right"
          ? {
              position: "absolute",
              left: 220,
              right: 60,
              top: 190,
              alignItems: "flex-end",
              textAlign: "right",
            }
          : pos === "mid-left"
            ? {
                position: "absolute",
                left: 56,
                right: "52%",
                top: 380,
                alignItems: "flex-start",
                textAlign: "left",
              }
            : pos === "mid-right"
              ? {
                  position: "absolute",
                  left: "52%",
                  right: 56,
                  top: 380,
                  alignItems: "flex-end",
                  textAlign: "right",
                }
              : pos === "bottom-left"
                ? {
                    position: "absolute",
                    left: 64,
                    right: 240,
                    bottom: 182,
                    alignItems: "flex-start",
                    textAlign: "left",
                  }
                : pos === "bottom-right"
                  ? {
                      position: "absolute",
                      left: 240,
                      right: 72,
                      bottom: 188,
                      alignItems: "flex-end",
                      textAlign: "right",
                    }
                  : {
                      position: "absolute",
                      left: 68,
                      right: 68,
                      bottom: 180,
                      alignItems: "center",
                      textAlign: "center",
                    };

  const baseSize = isNarrowSide ? 36 : 40;
  const lineCount = Math.max(1, cue.lines.length);
  const stepSec = Math.min(0.45, Math.max(0.2, (duration * 0.56) / lineCount));

  const getLineStyle = (idx: number, text: string): React.CSSProperties => {
    const cleanLen = text.replace(/\*/g, "").length;
    const isHeroLine =
      cue.variant === "hero-only" ||
      (cue.variant === "hero-below" && idx === 1) ||
      (cue.variant === "hero-above" && idx === 0);

    if (isHeroLine) {
      const heroSize = cleanLen <= 14 ? 66 : cleanLen <= 20 ? 58 : 48;
      return {
        fontFamily: SANS_FONT,
        fontSize: heroSize,
        fontWeight: 800,
        lineHeight: 1.08,
        letterSpacing: "-0.02em",
        color: accentColor,
        textShadow:
          "0 6px 26px rgba(18, 10, 4, 0.92), 0 2px 10px rgba(18, 10, 4, 0.82), 0 0 24px rgba(232, 193, 90, 0.24)",
      };
    }

    return {
      fontFamily: SANS_FONT,
      fontSize: baseSize,
      fontWeight: cue.variant === "plain" ? 500 : 600,
      lineHeight: 1.24,
      color: "#F8F4EC",
      textShadow:
        "0 4px 18px rgba(18, 10, 4, 0.9), 0 1px 6px rgba(18, 10, 4, 0.82)",
    };
  };

  return (
    <div
      style={{
        ...wrapperStyle,
        display: "flex",
        flexDirection: "column",
        gap: 6,
        opacity: fadeOut,
        pointerEvents: "none",
        zIndex: 18,
      }}
    >
      {cue.lines.map((line, idx) => {
        const lineStart = cue.start + idx * stepSec;
        const prog = interpolate(
          currentTimeSec,
          [lineStart, lineStart + Math.min(0.4, duration * 0.34)],
          [0, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          }
        );
        const slideY = interpolate(prog, [0, 1], [12, 0]);
        const style = getLineStyle(idx, line);

        return (
          <div
            key={`${cue.id}-${idx}`}
            style={{
              ...style,
              opacity: prog,
              transform: `translateY(${slideY}px)`,
            }}
          >
            {cue.variant === "inline-accent"
              ? renderInlineAccentText(line, accentColor, 5, baseSize)
              : line}
          </div>
        );
      })}
    </div>
  );
};

export const AmmarBinYasirPart1Video: React.FC = () => {
  const frame = useCurrentFrame();
  const currentTimeSec = frame / AMMAR1_FPS;

  const endFade = interpolate(
    currentTimeSec,
    [AMMAR1_END_SEC - 0.55, AMMAR1_END_SEC],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const activeCue = AMMAR1_SUBTITLE_CUES.find(
    (c) => currentTimeSec >= c.start && currentTimeSec <= c.end
  );

  const showMainStory = currentTimeSec <= AMMAR1_END_CARD_START_SEC + 0.55;

  return (
    <AbsoluteFill style={{ backgroundColor: "#24190F" }}>
      <Audio src={staticFile("audio/ammar-part1-narasi.wav")} volume={1.0} />

      <AbsoluteFill style={{ opacity: endFade }}>
        {showMainStory && (
          <AbsoluteFill>
            {AMMAR1_SCENES.map((scene, idx) => (
              <SceneLayer
                key={scene.id}
                scene={scene}
                currentTimeSec={currentTimeSec}
                isFirst={idx === 0}
                isLast={idx === AMMAR1_SCENES.length - 1}
              />
            ))}

            {/* Gradasi halus atas & bawah agar teks selalu terbaca elegan */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 0,
                height: "36%",
                background:
                  "linear-gradient(180deg, rgba(22, 14, 6, 0.58) 0%, rgba(22, 14, 6, 0.22) 58%, rgba(22, 14, 6, 0) 100%)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: "30%",
                background:
                  "linear-gradient(0deg, rgba(18, 11, 5, 0.78) 0%, rgba(18, 11, 5, 0.34) 52%, rgba(18, 11, 5, 0) 100%)",
                pointerEvents: "none",
              }}
            />

            <BilalDustOverlay />

            {/* Label chapter tunggal kiri atas */}
            <div
              style={{
                position: "absolute",
                left: 68,
                top: 112,
                fontFamily: SANS_FONT,
                fontSize: 27,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: "#F8F4EC",
                textShadow: "0 2px 12px rgba(20, 12, 5, 0.85)",
                zIndex: 22,
              }}
            >
              {AMMAR1_CHAPTER_LABEL}
            </div>

            <OpeningTitleOverlay currentTimeSec={currentTimeSec} />

            <HadithOverlay currentTimeSec={currentTimeSec} />

            {activeCue && (
              <ProgressiveSubtitleOverlay
                cue={activeCue}
                currentTimeSec={currentTimeSec}
              />
            )}

            {/* Footer sumber tipis */}
            <div
              style={{
                position: "absolute",
                left: 68,
                right: 68,
                bottom: 108,
                fontFamily: SANS_FONT,
                fontSize: 24,
                fontWeight: 500,
                textAlign: "center",
                color: "rgba(248, 244, 236, 0.88)",
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.82)",
                zIndex: 22,
              }}
            >
              {AMMAR1_FOOTER}
            </div>
          </AbsoluteFill>
        )}

        <AmmarPart1EndCard
          currentTimeSec={currentTimeSec}
          sansFont={SANS_FONT}
        />

        {/* Watermark monogram MN */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 60,
          }}
        >
          <WatermarkOverlay
            width={68}
            opacity={0.4}
            tone={
              currentTimeSec >= AMMAR1_END_CARD_START_SEC + 0.1
                ? "light-bg"
                : "dark-bg"
            }
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
