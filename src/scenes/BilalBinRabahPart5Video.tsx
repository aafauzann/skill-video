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
import { BilalPart5EndCard } from "../components/bilal/BilalPart5EndCard";
import { BilalDustOverlay } from "../components/bilal/WatercolorOverlays";
import { WatermarkOverlay } from "../components/WatermarkOverlay";
import {
  BILAL5_ARABIC_OVERLAYS,
  BILAL5_CHAPTER_LABEL,
  BILAL5_END_CARD_START_SEC,
  BILAL5_END_SEC,
  BILAL5_FOOTER,
  BILAL5_FPS,
  BILAL5_SCENES,
  BILAL5_SUBTITLE_CUES,
  BILAL5_TITLE_OVERLAY,
  BILAL5_TOTAL_FRAMES,
  Bilal5ArabicOverlay,
  Bilal5Scene,
  ProgressiveSubtitleCue,
} from "../data/bilal-part5-timeline";

export { BILAL5_FPS, BILAL5_TOTAL_FRAMES };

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
  scene: Bilal5Scene;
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

  const base = scene.baseScale ?? 1.03;
  let scale = base;
  let translateX = 0;
  let translateY = 0;

  if (scene.motion === "zoom-in") {
    scale = interpolate(progress, [0, 1], [base, base + 0.08]);
    translateY = interpolate(progress, [0, 1], [6, -10]);
  } else if (scene.motion === "zoom-out") {
    scale = interpolate(progress, [0, 1], [base + 0.08, base]);
    translateY = interpolate(progress, [0, 1], [-8, 8]);
  } else if (scene.motion === "pan-right") {
    scale = base + 0.06;
    translateX = interpolate(progress, [0, 1], [-14, 14]);
    translateY = interpolate(progress, [0, 1], [-3, 3]);
  } else {
    scale = base + 0.06;
    translateX = interpolate(progress, [0, 1], [14, -14]);
    translateY = interpolate(progress, [0, 1], [3, -3]);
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
          transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
          filter: scene.filter,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Judul pembuka elegan (1.5–2 detik pertama di atas 01-madinah-berduka.png)
 */
const OpeningTitleOverlay: React.FC<{ currentTimeSec: number }> = ({
  currentTimeSec,
}) => {
  if (currentTimeSec > BILAL5_TITLE_OVERLAY.end + 0.05) return null;

  const fadeIn = interpolate(currentTimeSec, [0, 0.35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(
    currentTimeSec,
    [BILAL5_TITLE_OVERLAY.fadeOutStart, BILAL5_TITLE_OVERLAY.end],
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
          fontSize: 82,
          fontWeight: 800,
          lineHeight: 1.08,
          letterSpacing: "-0.02em",
          color: "#F8F4EC",
          textShadow:
            "0 6px 28px rgba(20, 12, 5, 0.85), 0 2px 10px rgba(20, 12, 5, 0.72)",
        }}
      >
        {BILAL5_TITLE_OVERLAY.title}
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
            "0 4px 20px rgba(20, 12, 5, 0.85), 0 1px 6px rgba(20, 12, 5, 0.75)",
        }}
      >
        {BILAL5_TITLE_OVERLAY.subtitle}
      </div>
    </div>
  );
};

/**
 * Overlay teks Arab (font Amiri/Naskhi, berharakat jelas) + terjemahan miring
 * ditempatkan di ruang langit atas.
 */
const ArabicCalligraphyOverlay: React.FC<{
  overlay: Bilal5ArabicOverlay;
  currentTimeSec: number;
}> = ({ overlay, currentTimeSec }) => {
  if (
    currentTimeSec < overlay.start - 0.1 ||
    currentTimeSec > overlay.end + 0.1
  ) {
    return null;
  }

  const fadeIn = interpolate(
    currentTimeSec,
    [overlay.start, overlay.start + 0.4],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const fadeOut = interpolate(
    currentTimeSec,
    [overlay.fadeOutStart, overlay.end],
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
    [overlay.start + 0.28, overlay.start + 0.72],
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
        left: 56,
        right: 56,
        top: overlay.top,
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
          fontSize: overlay.fontSize,
          fontWeight: 700,
          lineHeight: 1.5,
          color: "#F8F4EC",
          textShadow:
            "0 6px 26px rgba(20, 12, 5, 0.92), 0 2px 10px rgba(20, 12, 5, 0.82), 0 0 28px rgba(232, 193, 90, 0.35)",
        }}
      >
        {overlay.arabic}
      </div>
      <div
        style={{
          marginTop: 6,
          fontFamily: SANS_FONT,
          fontSize: overlay.translationSize,
          fontWeight: 600,
          fontStyle: "italic",
          lineHeight: 1.28,
          color: "#E8C15A",
          opacity: transFadeIn,
          transform: `translateY(${interpolate(transFadeIn, [0, 1], [8, 0])}px)`,
          textShadow:
            "0 4px 18px rgba(20, 12, 5, 0.92), 0 1px 6px rgba(20, 12, 5, 0.82)",
        }}
      >
        {overlay.translation}
      </div>
    </div>
  );
};

/**
 * Render kalimat dengan dukungan sorotan kata emas tipis *...* (tanpa mengubah kapitalisasi EYD).
 */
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

/**
 * Subtitle editorial organik & fleksibel:
 * - Hanya menonjolkan kata/frasa yang memang perlu ditekankan (tidak semua baris ke-2 besar).
 * - 5 varian ritme: plain, inline-accent, hero-below, hero-above, hero-only.
 * - Posisi bebas mengikuti area kosong tiap ilustrasi (atas, kiri/kanan tengah, bawah kiri/kanan/tengah).
 */
const ProgressiveSubtitleOverlay: React.FC<{
  cue: ProgressiveSubtitleCue;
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

  const isNarrowSide =
    pos === "top-right-abu" ||
    pos === "mid-left" ||
    pos === "mid-right" ||
    pos === "mid-right-low" ||
    pos === "wall-top-left" ||
    pos === "wall-mid-left";
  const isCompactTop = pos === "top-sky-compact" || pos === "top-right-abu";

  const wrapperStyle: React.CSSProperties =
    pos === "top-center"
      ? {
          position: "absolute",
          left: 64,
          right: 64,
          top: 176,
          alignItems: "center",
          textAlign: "center",
        }
      : pos === "top-left"
        ? {
            position: "absolute",
            left: 64,
            right: 220,
            top: 178,
            alignItems: "flex-start",
            textAlign: "left",
          }
        : pos === "top-right"
          ? {
              position: "absolute",
              left: 240,
              right: 60,
              top: 176,
              alignItems: "flex-end",
              textAlign: "right",
            }
          : pos === "top-sky-compact"
            ? {
                position: "absolute",
                left: 56,
                right: 56,
                top: 164,
                alignItems: "center",
                textAlign: "center",
              }
            : pos === "top-right-abu"
              ? {
                  position: "absolute",
                  left: "46%",
                  right: 52,
                  top: 148,
                  alignItems: "flex-end",
                  textAlign: "right",
                }
              : pos === "mid-left"
                ? {
                    position: "absolute",
                    left: 56,
                    right: "63%",
                    top: 420,
                    alignItems: "flex-start",
                    textAlign: "left",
                  }
                : pos === "mid-right"
                  ? {
                      position: "absolute",
                      left: "52%",
                      right: 54,
                      top: 320,
                      alignItems: "flex-end",
                      textAlign: "right",
                    }
                  : pos === "mid-right-low"
                    ? {
                        position: "absolute",
                        left: "54%",
                        right: 54,
                        top: 560,
                        alignItems: "flex-end",
                        textAlign: "right",
                      }
                    : pos === "wall-top-left"
                      ? {
                          position: "absolute",
                          left: 64,
                          right: "46%",
                          top: 235,
                          alignItems: "flex-start",
                          textAlign: "left",
                        }
                      : pos === "wall-mid-left"
                        ? {
                            position: "absolute",
                            left: 64,
                            right: "48%",
                            top: 400,
                            alignItems: "flex-start",
                            textAlign: "left",
                          }
                        : pos === "bottom-left"
                          ? {
                              position: "absolute",
                              left: 64,
                              right: 260,
                              bottom: 182,
                              alignItems: "flex-start",
                              textAlign: "left",
                            }
                          : pos === "bottom-right"
                            ? {
                                position: "absolute",
                                left: 260,
                                right: 72,
                                bottom: 188,
                                alignItems: "flex-end",
                                textAlign: "right",
                              }
                            : {
                                // bottom-center
                                position: "absolute",
                                left: 68,
                                right: 68,
                                bottom: 178,
                                alignItems: "center",
                                textAlign: "center",
                              };

  const baseSize = isCompactTop ? 33 : isNarrowSide ? 35 : 38;
  const lineCount = Math.max(1, cue.lines.length);
  const stepSec = Math.min(0.45, Math.max(0.2, (duration * 0.56) / lineCount));

  const getLineStyle = (idx: number, text: string): React.CSSProperties => {
    const cleanLen = text.replace(/\*/g, "").length;
    const isHeroLine =
      cue.variant === "hero-only" ||
      (cue.variant === "hero-below" && idx === cue.lines.length - 1) ||
      (cue.variant === "hero-above" && idx === 0);

    if (isHeroLine) {
      const heroSize = isCompactTop
        ? cleanLen <= 12
          ? 52
          : cleanLen <= 18
            ? 46
            : 40
        : isNarrowSide
          ? cleanLen <= 10
            ? 60
            : cleanLen <= 15
              ? 52
              : 44
          : cleanLen <= 12
            ? 68
            : cleanLen <= 18
              ? 58
              : 50;

      return {
        fontFamily: SANS_FONT,
        fontSize: heroSize,
        fontWeight: 800,
        lineHeight: 1.06,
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
        gap: isCompactTop ? 3 : 5,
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
              ? renderInlineAccentText(line, accentColor, isNarrowSide ? 4 : 5, baseSize)
              : line}
          </div>
        );
      })}
    </div>
  );
};

export const BilalBinRabahPart5Video: React.FC = () => {
  const frame = useCurrentFrame();
  const currentTimeSec = frame / BILAL5_FPS;

  // Fade-out lembut di 0.55 detik terakhir end-card
  const endFade = interpolate(
    currentTimeSec,
    [BILAL5_END_SEC - 0.55, BILAL5_END_SEC],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const activeCue = BILAL5_SUBTITLE_CUES.find(
    (c) => currentTimeSec >= c.start && currentTimeSec <= c.end
  );

  const showMainStory = currentTimeSec <= BILAL5_END_CARD_START_SEC + 0.55;

  return (
    <AbsoluteFill style={{ backgroundColor: "#24190F" }}>
      <Audio src={staticFile("audio/bilal-part5-narasi.wav")} volume={1.0} />

      <AbsoluteFill style={{ opacity: endFade }}>
        {showMainStory && (
          <AbsoluteFill>
            {/* 10 Ilustrasi dengan efek Ken Burns halus */}
            {BILAL5_SCENES.map((scene, idx) => (
              <SceneLayer
                key={scene.id}
                scene={scene}
                currentTimeSec={currentTimeSec}
                isFirst={idx === 0}
                isLast={idx === BILAL5_SCENES.length - 1}
              />
            ))}

            {/* Gradasi halus atas & bawah agar label chapter, subtitle & footer selalu terbaca */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 0,
                height: "36%",
                background:
                  "linear-gradient(180deg, rgba(22, 14, 6, 0.62) 0%, rgba(22, 14, 6, 0.24) 58%, rgba(22, 14, 6, 0) 100%)",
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
                  "linear-gradient(0deg, rgba(18, 11, 5, 0.8) 0%, rgba(18, 11, 5, 0.36) 52%, rgba(18, 11, 5, 0) 100%)",
                pointerEvents: "none",
              }}
            />

            <BilalDustOverlay />

            {/* Satu-satunya label chapter kiri atas (26–28px) */}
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
              {BILAL5_CHAPTER_LABEL}
            </div>

            {/* Pembuka / Title Overlay (1.5–2 detik pertama) */}
            <OpeningTitleOverlay currentTimeSec={currentTimeSec} />

            {/* Overlay Teks Arab berharakat + Terjemahan miring (Scene 2 & Scene 8) */}
            {BILAL5_ARABIC_OVERLAYS.map((overlay) => (
              <ArabicCalligraphyOverlay
                key={overlay.id}
                overlay={overlay}
                currentTimeSec={currentTimeSec}
              />
            ))}

            {/* Subtitle 2 Baris progresif bergaya editorial di area kosong */}
            {activeCue && (
              <ProgressiveSubtitleOverlay
                cue={activeCue}
                currentTimeSec={currentTimeSec}
              />
            )}

            {/* Footer sumber tipis dan rapi di seluruh adegan (24–26px) */}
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
              {BILAL5_FOOTER}
            </div>
          </AbsoluteFill>
        )}

        {/* End-Card Penutup Seri & Kitab Sumber Rujukan */}
        <BilalPart5EndCard
          currentTimeSec={currentTimeSec}
          sansFont={SANS_FONT}
        />

        {/* Watermark monogram MN (lebar 68px, opasitas 40%) di layer paling atas */}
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
              currentTimeSec >= BILAL5_END_CARD_START_SEC + 0.1
                ? "light-bg"
                : "dark-bg"
            }
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
