import React from "react";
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
import { BilalPart3EndCard } from "../components/bilal/BilalPart3EndCard";
import { BilalDustOverlay } from "../components/bilal/WatercolorOverlays";
import { WatermarkOverlay } from "../components/WatermarkOverlay";
import {
  BILAL3_BATTLE_COUNTER,
  BILAL3_CHAPTER_LABEL,
  BILAL3_END_CARD_START_SEC,
  BILAL3_END_SEC,
  BILAL3_FOOTER,
  BILAL3_FPS,
  BILAL3_SCENES,
  BILAL3_SUBTITLE_CUES,
  BILAL3_TITLE_OVERLAY,
  BILAL3_TOTAL_FRAMES,
  Bilal3Scene,
  ProgressiveSubtitleCue,
} from "../data/bilal-part3-timeline";

export { BILAL3_FPS, BILAL3_TOTAL_FRAMES };

const { fontFamily: SANS_FONT } = loadPlusJakartaSans("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const SCENE_CROSSFADE_SEC = 0.65;

const renderProgressiveText = (
  text: string,
  currentTimeSec: number,
  startSec: number,
  endSec: number,
  options?: {
    yOffset?: number;
  }
) => {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return null;

  const yOffset = options?.yOffset ?? 8;

  // Sebar kemunculan kata secara halus sepanjang durasi suara (82% span untuk menyisakan waktu baca)
  const span = Math.max(0.35, (endSec - startSec) * 0.82);
  const stepSec = words.length <= 1 ? 0 : span / words.length;
  const wordFade = Math.min(0.32, Math.max(0.16, stepSec * 1.4));

  return words.map((word, idx) => {
    const wStart = startSec + idx * stepSec;
    const prog = interpolate(
      currentTimeSec,
      [wStart, wStart + wordFade],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      }
    );
    const ty = interpolate(prog, [0, 1], [yOffset, 0]);

    return (
      <span
        key={`${idx}-${word}`}
        style={{
          display: "inline-block",
          whiteSpace: "nowrap",
          opacity: prog,
          transform: `translateY(${ty}px)`,
          marginRight: idx < words.length - 1 ? "0.26em" : 0,
        }}
      >
        {word}
      </span>
    );
  });
};

const SceneLayer: React.FC<{
  scene: Bilal3Scene;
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
 * Judul pembuka elegan (1.5–2 detik pertama di atas 01-lembah-badar.png)
 */
const OpeningTitleOverlay: React.FC<{ currentTimeSec: number }> = ({
  currentTimeSec,
}) => {
  if (currentTimeSec > BILAL3_TITLE_OVERLAY.end + 0.05) return null;

  const fadeIn = interpolate(currentTimeSec, [0, 0.35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(
    currentTimeSec,
    [BILAL3_TITLE_OVERLAY.fadeOutStart, BILAL3_TITLE_OVERLAY.end],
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
        top: 300,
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
          color: "#FFF9EC",
          textShadow:
            "0 6px 28px rgba(24, 14, 6, 0.85), 0 2px 10px rgba(24, 14, 6, 0.72)",
        }}
      >
        {BILAL3_TITLE_OVERLAY.title}
      </div>
      <div
        style={{
          marginTop: 12,
          fontFamily: SANS_FONT,
          fontSize: 40,
          fontWeight: 700,
          letterSpacing: "0.06em",
          color: "#F7D97E",
          textShadow:
            "0 4px 20px rgba(24, 14, 6, 0.85), 0 1px 6px rgba(24, 14, 6, 0.75)",
        }}
      >
        {BILAL3_TITLE_OVERLAY.subtitle}
      </div>
    </div>
  );
};

/**
 * Overlay kecil rapi perbandingan pasukan pada Scene 2 (313 vs 1.000)
 */
const BattleCounterBadge: React.FC<{ currentTimeSec: number }> = ({
  currentTimeSec,
}) => {
  if (
    currentTimeSec < BILAL3_BATTLE_COUNTER.start - 0.1 ||
    currentTimeSec > BILAL3_BATTLE_COUNTER.end + 0.1
  ) {
    return null;
  }

  const fadeIn = interpolate(
    currentTimeSec,
    [BILAL3_BATTLE_COUNTER.start, BILAL3_BATTLE_COUNTER.start + 0.45],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const fadeOut = interpolate(
    currentTimeSec,
    [BILAL3_BATTLE_COUNTER.end - 0.4, BILAL3_BATTLE_COUNTER.end],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.ease),
    }
  );
  const opacity = Math.min(fadeIn, fadeOut);
  const ty = interpolate(fadeIn, [0, 1], [10, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        bottom: 220,
        display: "flex",
        justifyContent: "center",
        opacity,
        transform: `translateY(${ty}px)`,
        pointerEvents: "none",
        zIndex: 18,
      }}
    >
      <div
        style={{
          fontFamily: SANS_FONT,
          fontSize: 28,
          fontWeight: 700,
          letterSpacing: "0.02em",
          color: "#FFF6DC",
          backgroundColor: "rgba(32, 22, 13, 0.72)",
          border: "1px solid rgba(246, 214, 132, 0.42)",
          borderRadius: 999,
          padding: "12px 30px",
          boxShadow: "0 10px 28px rgba(14, 9, 4, 0.45)",
          whiteSpace: "pre",
        }}
      >
        {BILAL3_BATTLE_COUNTER.label}
      </div>
    </div>
  );
};

/**
 * Subtitle progresif berkapitalisasi EYD asli (tanpa text-transform) — gaya Part 2.
 */
const ProgressiveSubtitleOverlay: React.FC<{
  cue: ProgressiveSubtitleCue;
  currentTimeSec: number;
}> = ({ cue, currentTimeSec }) => {
  const fadeOut = interpolate(
    currentTimeSec,
    [Math.max(cue.start + 0.25, cue.end - 0.3), cue.end],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.ease),
    }
  );

  const pos = cue.position ?? "top-left";
  const isCentered =
    pos === "top-center" ||
    pos === "top-sky" ||
    pos === "upper-mid" ||
    pos === "center" ||
    pos === "bottom-center" ||
    pos === "bottom-low";
  const isCompactSky = pos === "top-sky" || pos === "top-right";

  const wrapperStyle: React.CSSProperties =
    pos === "center"
      ? {
          position: "absolute",
          left: 72,
          right: 72,
          top: "46%",
          transform: "translateY(-50%)",
          alignItems: "center",
          textAlign: "center",
        }
      : pos === "upper-mid"
        ? {
            position: "absolute",
            left: 72,
            right: 72,
            top: 340,
            alignItems: "center",
            textAlign: "center",
          }
        : pos === "top-sky"
          ? {
              position: "absolute",
              left: 64,
              right: 64,
              top: 170,
              alignItems: "center",
              textAlign: "center",
            }
          : pos === "top-right"
            ? {
                position: "absolute",
                left: "50%",
                right: 56,
                top: 185,
                alignItems: "flex-end",
                textAlign: "right",
              }
            : pos === "top-center"
              ? {
                  position: "absolute",
                  left: 72,
                  right: 72,
                  top: 220,
                  alignItems: "center",
                  textAlign: "center",
                }
              : pos === "bottom-low"
                ? {
                    position: "absolute",
                    left: 64,
                    right: 64,
                    bottom: 168,
                    alignItems: "center",
                    textAlign: "center",
                  }
                : pos === "bottom-center"
                  ? {
                      position: "absolute",
                      left: 72,
                      right: 72,
                      bottom: 210,
                      alignItems: "center",
                      textAlign: "center",
                    }
                  : pos === "bottom-left"
                    ? {
                        position: "absolute",
                        left: 76,
                        right: 84,
                        bottom: 210,
                        alignItems: "flex-start",
                        textAlign: "left",
                      }
                    : {
                        position: "absolute",
                        left: 76,
                        right: 84,
                        top: 215,
                        alignItems: "flex-start",
                        textAlign: "left",
                      };

  // Hitung alokasi waktu bertahap mengikuti durasi suara cue
  const leadWords = cue.lead ? cue.lead.split(/\s+/).filter(Boolean).length : 0;
  const heroWords = cue.hero ? cue.hero.split(/\s+/).filter(Boolean).length : 0;
  const followWords = cue.follow
    ? cue.follow.split(/\s+/).filter(Boolean).length
    : 0;
  const totalWords = Math.max(1, leadWords + heroWords + followWords);
  const speakSpan = Math.max(0.5, (cue.end - cue.start - 0.35) * 0.78);

  const leadStart = cue.start;
  const leadEnd = leadStart + (leadWords / totalWords) * speakSpan;
  const heroStart = leadEnd;
  const heroEnd = heroStart + (heroWords / totalWords) * speakSpan;
  const followStart = heroEnd;
  const followEnd = followStart + (followWords / totalWords) * speakSpan;

  const heroLen = cue.hero?.length ?? 0;
  const heroFontSize =
    pos === "top-right"
      ? heroLen <= 12
        ? 54
        : heroLen <= 18
          ? 46
          : 42
      : isCompactSky
        ? heroLen <= 8
          ? 68
          : heroLen <= 14
            ? 58
            : heroLen <= 20
              ? 52
              : 46
        : heroLen <= 8
          ? 78
          : heroLen <= 14
            ? 66
            : heroLen <= 20
              ? 58
              : 50;
  const leadFontSize = isCompactSky ? 34 : 36;
  const followFontSize = isCompactSky ? 32 : 34;
  const heroColor = cue.heroColor ?? "#F7D36C";

  return (
    <div
      style={{
        ...wrapperStyle,
        display: "flex",
        flexDirection: "column",
        gap: isCompactSky ? 6 : 8,
        opacity: fadeOut,
        pointerEvents: "none",
        zIndex: 16,
      }}
    >
      {cue.lead && (
        <div
          style={{
            fontFamily: SANS_FONT,
            fontSize: leadFontSize,
            fontWeight: 600,
            lineHeight: 1.18,
            color: "#FDF9F0",
            textShadow:
              "0 4px 18px rgba(24, 14, 6, 0.88), 0 1px 6px rgba(24, 14, 6, 0.78)",
          }}
        >
          {renderProgressiveText(cue.lead, currentTimeSec, leadStart, leadEnd, {
            yOffset: 10,
          })}
        </div>
      )}

      {cue.hero && (
        <div
          style={{
            fontFamily: SANS_FONT,
            fontSize: heroFontSize,
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: "-0.02em",
            color: heroColor,
            textShadow:
              "0 6px 24px rgba(22, 13, 5, 0.9), 0 0 28px rgba(235, 192, 78, 0.25)",
          }}
        >
          {renderProgressiveText(cue.hero, currentTimeSec, heroStart, heroEnd, {
            yOffset: 12,
          })}
        </div>
      )}

      {cue.follow && (
        <div
          style={{
            fontFamily: SANS_FONT,
            fontSize: followFontSize,
            fontWeight: 500,
            lineHeight: 1.24,
            color: "rgba(253, 248, 236, 0.96)",
            marginTop: 2,
            textAlign:
              pos === "top-right" ? "right" : isCentered ? "center" : "left",
            textShadow:
              "0 4px 18px rgba(22, 13, 5, 0.88), 0 1px 6px rgba(22, 13, 5, 0.78)",
          }}
        >
          {renderProgressiveText(
            cue.follow,
            currentTimeSec,
            followStart,
            followEnd,
            { yOffset: 8 }
          )}
        </div>
      )}
    </div>
  );
};

export const BilalBinRabahPart3Video: React.FC = () => {
  const frame = useCurrentFrame();
  const currentTimeSec = frame / BILAL3_FPS;

  // Fade-out lembut di 0.55 detik terakhir end-card
  const endFade = interpolate(
    currentTimeSec,
    [BILAL3_END_SEC - 0.55, BILAL3_END_SEC],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const activeCue = BILAL3_SUBTITLE_CUES.find(
    (c) => currentTimeSec >= c.start && currentTimeSec <= c.end
  );

  const showMainStory = currentTimeSec <= BILAL3_END_CARD_START_SEC + 0.55;

  return (
    <AbsoluteFill style={{ backgroundColor: "#24190F" }}>
      <Audio src={staticFile("audio/bilal-part3-narasi.wav")} volume={1.0} />

      <AbsoluteFill style={{ opacity: endFade }}>
        {showMainStory && (
          <AbsoluteFill>
            {/* 10 Ilustrasi dengan efek Ken Burns halus */}
            {BILAL3_SCENES.map((scene, idx) => (
              <SceneLayer
                key={scene.id}
                scene={scene}
                currentTimeSec={currentTimeSec}
                isFirst={idx === 0}
                isLast={idx === BILAL3_SCENES.length - 1}
              />
            ))}

            {/* Gradasi halus atas & bawah agar label chapter, subtitle & footer selalu terbaca */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 0,
                height: "32%",
                background:
                  "linear-gradient(180deg, rgba(24, 15, 7, 0.58) 0%, rgba(24, 15, 7, 0.2) 58%, rgba(24, 15, 7, 0) 100%)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: "36%",
                background:
                  "linear-gradient(0deg, rgba(18, 11, 5, 0.82) 0%, rgba(18, 11, 5, 0.44) 48%, rgba(18, 11, 5, 0) 100%)",
                pointerEvents: "none",
              }}
            />

            <BilalDustOverlay />

            {/* Satu-satunya label chapter kiri atas (26–28px) */}
            <div
              style={{
                position: "absolute",
                left: 68,
                top: 118,
                fontFamily: SANS_FONT,
                fontSize: 27,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: "rgba(253, 245, 226, 0.94)",
                textShadow: "0 2px 12px rgba(20, 12, 5, 0.8)",
                zIndex: 22,
              }}
            >
              {BILAL3_CHAPTER_LABEL}
            </div>

            {/* Pembuka / Title Overlay (1.5–2 detik pertama) */}
            <OpeningTitleOverlay currentTimeSec={currentTimeSec} />

            {/* Badge perbandingan pasukan pada Scene 2 */}
            <BattleCounterBadge currentTimeSec={currentTimeSec} />

            {/* Subtitle progresif kalimat EYD (gaya Part 2) */}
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
                color: "rgba(252, 244, 228, 0.88)",
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.82)",
                zIndex: 22,
              }}
            >
              {BILAL3_FOOTER}
            </div>
          </AbsoluteFill>
        )}

        {/* End-Card Kitab Sumber Rujukan & Penutup */}
        <BilalPart3EndCard
          currentTimeSec={currentTimeSec}
          sansFont={SANS_FONT}
        />

        {/* Watermark monogram wajib Skill-video di layer paling atas */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 60,
          }}
        >
          <WatermarkOverlay
            tone={
              currentTimeSec >= BILAL3_END_CARD_START_SEC + 0.1
                ? "light-bg"
                : "dark-bg"
            }
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
