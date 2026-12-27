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
 * Subtitle 2 Baris bergaya editorial dengan kontras tinggi:
 * - Baris 1 (pengantar): ~38–44px, semibold, putih gading (#F8F4EC)
 * - Baris 2 (kata kunci): ~66–78px (skala responsif jika area samping sempit), extrabold, kuning emas hangat (#E8C15A)
 * - Muncul bertahap (fade-in + slide-up) mengikuti ketukan suara.
 * - Tanpa text-transform (kapitalisasi asli sesuai EYD).
 */
const ProgressiveSubtitleOverlay: React.FC<{
  cue: ProgressiveSubtitleCue;
  currentTimeSec: number;
}> = ({ cue, currentTimeSec }) => {
  const duration = Math.max(0.6, cue.end - cue.start);
  const fadeOut = interpolate(
    currentTimeSec,
    [Math.max(cue.start + 0.3, cue.end - 0.28), cue.end],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.ease),
    }
  );

  // Baris 1 muncul lebih dulu
  const leadProg = interpolate(
    currentTimeSec,
    [cue.start, cue.start + Math.min(0.42, duration * 0.32)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  // Baris 2 (kata kunci) menyusul dengan jeda halus mengikuti alur suara
  const heroDelay = duration * (cue.heroDelayRatio ?? 0.26);
  const heroStart = cue.start + Math.min(0.65, Math.max(0.22, heroDelay));
  const heroProg = interpolate(
    currentTimeSec,
    [heroStart, heroStart + Math.min(0.46, duration * 0.36)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const pos = cue.position;
  const isSideColumn =
    pos === "wall-top-left" ||
    pos === "wall-top-left-low" ||
    pos === "side-sky-right";
  const isCompactAboveHead =
    pos === "top-sky-compact" || pos === "top-sky-above-abu";
  const isSkyRight = pos === "top-sky-right";

  const wrapperStyle: React.CSSProperties =
    pos === "bottom-low"
      ? {
          position: "absolute",
          left: 64,
          right: 64,
          bottom: 168,
          alignItems: "center",
          textAlign: "center",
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
        : pos === "top-sky-above-abu"
          ? {
              position: "absolute",
              left: "46%",
              right: 52,
              top: 148,
              alignItems: "flex-end",
              textAlign: "right",
            }
          : pos === "top-sky-left"
            ? {
                position: "absolute",
                left: 64,
                right: 220,
                top: 185,
                alignItems: "flex-start",
                textAlign: "left",
              }
            : pos === "top-sky-right"
              ? {
                  position: "absolute",
                  left: 240,
                  right: 60,
                  top: 176,
                  alignItems: "flex-end",
                  textAlign: "right",
                }
              : pos === "side-sky-right"
                ? {
                    position: "absolute",
                    left: "48%",
                    right: 54,
                    top: 230,
                    alignItems: "flex-end",
                    textAlign: "right",
                  }
                : pos === "wall-top-left"
                  ? {
                      position: "absolute",
                      left: 64,
                      right: "46%",
                      top: 245,
                      alignItems: "flex-start",
                      textAlign: "left",
                    }
                  : pos === "wall-top-left-low"
                    ? {
                        position: "absolute",
                        left: 64,
                        right: "48%",
                        top: 340,
                        alignItems: "flex-start",
                        textAlign: "left",
                      }
                    : {
                        // top-sky (centered in open upper sky)
                        position: "absolute",
                        left: 64,
                        right: 64,
                        top: 176,
                        alignItems: "center",
                        textAlign: "center",
                      };

  const heroLen = cue.hero.length;
  const leadFontSize =
    pos === "top-sky-above-abu"
      ? 30
      : pos === "top-sky-compact"
        ? 32
        : isSideColumn
          ? 36
          : isSkyRight
            ? 38
            : 40;
  const heroFontSize =
    pos === "top-sky-above-abu"
      ? heroLen <= 14
        ? 48
        : 42
      : pos === "top-sky-compact"
        ? heroLen <= 14
          ? 54
          : heroLen <= 20
            ? 48
            : 44
        : isSideColumn
          ? heroLen <= 14
            ? 60
            : heroLen <= 18
              ? 52
              : 46
          : isSkyRight
            ? heroLen <= 14
              ? 64
              : heroLen <= 20
                ? 56
                : 48
            : heroLen <= 14
              ? 74
              : heroLen <= 20
                ? 66
                : 56;

  return (
    <div
      style={{
        ...wrapperStyle,
        display: "flex",
        flexDirection: "column",
        gap: isCompactAboveHead ? 3 : 6,
        opacity: fadeOut,
        pointerEvents: "none",
        zIndex: 18,
      }}
    >
      <div
        style={{
          fontFamily: SANS_FONT,
          fontSize: leadFontSize,
          fontWeight: 600,
          lineHeight: 1.18,
          color: "#F8F4EC",
          opacity: leadProg,
          transform: `translateY(${interpolate(leadProg, [0, 1], [12, 0])}px)`,
          textShadow:
            "0 4px 18px rgba(20, 12, 5, 0.88), 0 1px 6px rgba(20, 12, 5, 0.8)",
        }}
      >
        {cue.lead}
      </div>

      <div
        style={{
          fontFamily: SANS_FONT,
          fontSize: heroFontSize,
          fontWeight: 800,
          lineHeight: 1.06,
          letterSpacing: "-0.02em",
          color: cue.heroColor ?? "#E8C15A",
          opacity: heroProg,
          transform: `translateY(${interpolate(heroProg, [0, 1], [16, 0])}px)`,
          textShadow:
            "0 6px 26px rgba(18, 10, 4, 0.92), 0 2px 10px rgba(18, 10, 4, 0.82), 0 0 24px rgba(232, 193, 90, 0.24)",
        }}
      >
        {cue.hero}
      </div>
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
