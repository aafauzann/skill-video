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
import { BilalPart1EndCard } from "../components/bilal/BilalPart1EndCard";
import { BilalDustOverlay } from "../components/bilal/WatercolorOverlays";
import { WatermarkOverlay } from "../components/WatermarkOverlay";
import {
  BILAL1_AHAD_OVERLAY,
  BILAL1_CHAPTER_LABEL,
  BILAL1_END_CARD_START_SEC,
  BILAL1_END_SEC,
  BILAL1_FOOTER,
  BILAL1_FPS,
  BILAL1_SCENES,
  BILAL1_SUBTITLE_CUES,
  BILAL1_TITLE_OVERLAY,
  BILAL1_TOTAL_FRAMES,
  Bilal1Scene,
  ProgressiveSubtitleCue,
} from "../data/bilal-part1-timeline";

export { BILAL1_FPS, BILAL1_TOTAL_FRAMES };

const { fontFamily: SANS_FONT } = loadPlusJakartaSans("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const { fontFamily: AMIRI_FONT } = loadAmiri("normal", {
  weights: ["400", "700"],
  subsets: ["arabic"],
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
  scene: Bilal1Scene;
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
 * Judul pembuka elegan (1.5–2 detik pertama di atas 01-padang-pasir-makkah.png)
 */
const OpeningTitleOverlay: React.FC<{ currentTimeSec: number }> = ({
  currentTimeSec,
}) => {
  if (currentTimeSec > BILAL1_TITLE_OVERLAY.end + 0.05) return null;

  const fadeIn = interpolate(currentTimeSec, [0, 0.35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(
    currentTimeSec,
    [BILAL1_TITLE_OVERLAY.fadeOutStart, BILAL1_TITLE_OVERLAY.end],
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
        top: 235,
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
        {BILAL1_TITLE_OVERLAY.title}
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
        {BILAL1_TITLE_OVERLAY.subtitle}
      </div>
    </div>
  );
};

/**
 * Overlay bersih pada Scene 5 yang menampilkan teks Arab "أَحَدٌ... أَحَدٌ..."
 * beserta terjemahannya "Yang Maha Esa... Yang Maha Esa..." secara bertahap.
 * Diletakkan di celah langit atas agar tidak menindih wajah Bilal.
 */
const AhadArabicOverlay: React.FC<{ currentTimeSec: number }> = ({
  currentTimeSec,
}) => {
  if (
    currentTimeSec < BILAL1_AHAD_OVERLAY.start - 0.1 ||
    currentTimeSec > BILAL1_AHAD_OVERLAY.end + 0.1
  ) {
    return null;
  }

  const fadeOut = interpolate(
    currentTimeSec,
    [BILAL1_AHAD_OVERLAY.end - 0.45, BILAL1_AHAD_OVERLAY.end],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.ease),
    }
  );

  const word1Prog = interpolate(
    currentTimeSec,
    [
      BILAL1_AHAD_OVERLAY.firstAhadSec - 0.05,
      BILAL1_AHAD_OVERLAY.firstAhadSec + 0.4,
    ],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const word2Prog = interpolate(
    currentTimeSec,
    [
      BILAL1_AHAD_OVERLAY.secondAhadSec - 0.05,
      BILAL1_AHAD_OVERLAY.secondAhadSec + 0.4,
    ],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const mean1Prog = interpolate(
    currentTimeSec,
    [
      BILAL1_AHAD_OVERLAY.firstMeaningSec - 0.05,
      BILAL1_AHAD_OVERLAY.firstMeaningSec + 0.45,
    ],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const mean2Prog = interpolate(
    currentTimeSec,
    [
      BILAL1_AHAD_OVERLAY.secondMeaningSec - 0.05,
      BILAL1_AHAD_OVERLAY.secondMeaningSec + 0.45,
    ],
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
        top: 255,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        opacity: fadeOut,
        pointerEvents: "none",
        zIndex: 18,
      }}
    >
      <div
        dir="rtl"
        style={{
          fontFamily: AMIRI_FONT,
          fontSize: 64,
          fontWeight: 700,
          lineHeight: 1.5,
          color: "#FFF8E4",
          textShadow:
            "0 6px 26px rgba(22, 13, 5, 0.9), 0 2px 10px rgba(22, 13, 5, 0.8), 0 0 24px rgba(247, 211, 108, 0.3)",
          display: "flex",
          gap: 28,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <span
          style={{
            opacity: word1Prog,
            transform: `translateY(${interpolate(word1Prog, [0, 1], [12, 0])}px)`,
          }}
        >
          أَحَدٌ...
        </span>
        <span
          style={{
            opacity: word2Prog,
            transform: `translateY(${interpolate(word2Prog, [0, 1], [12, 0])}px)`,
          }}
        >
          أَحَدٌ...
        </span>
      </div>

      <div
        style={{
          marginTop: 14,
          fontFamily: SANS_FONT,
          fontSize: 33,
          fontWeight: 500,
          fontStyle: "italic",
          lineHeight: 1.35,
          color: "#F7D97E",
          textShadow:
            "0 4px 18px rgba(22, 13, 5, 0.9), 0 1px 6px rgba(22, 13, 5, 0.82)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 12,
        }}
      >
        <span
          style={{
            opacity: mean1Prog,
            transform: `translateY(${interpolate(mean1Prog, [0, 1], [8, 0])}px)`,
          }}
        >
          “Yang Maha Esa...
        </span>
        <span
          style={{
            opacity: mean2Prog,
            transform: `translateY(${interpolate(mean2Prog, [0, 1], [8, 0])}px)`,
          }}
        >
          Yang Maha Esa...”
        </span>
      </div>
    </div>
  );
};

/**
 * Subtitle progresif berkapitalisasi EYD asli (tanpa text-transform) — gaya Part 2 & Part 3.
 * Posisi ditentukan per-cue di celah kosong agar tidak menindih gambar/tokoh utama.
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

  const pos = cue.position ?? "top-center";
  const isCentered =
    pos === "top-center" ||
    pos === "upper-mid" ||
    pos === "center" ||
    pos === "bottom-center";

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
            top: 320,
            alignItems: "center",
            textAlign: "center",
          }
        : pos === "top-center"
          ? {
              position: "absolute",
              left: 72,
              right: 72,
              top: 196,
              alignItems: "center",
              textAlign: "center",
            }
          : pos === "bottom-center"
            ? {
                position: "absolute",
                left: 72,
                right: 72,
                bottom: 176,
                alignItems: "center",
                textAlign: "center",
              }
            : pos === "bottom-left"
              ? {
                  position: "absolute",
                  left: 76,
                  right: 84,
                  bottom: 184,
                  alignItems: "flex-start",
                  textAlign: "left",
                }
              : {
                  position: "absolute",
                  left: 76,
                  right: 84,
                  top: 205,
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
    heroLen <= 8 ? 80 : heroLen <= 14 ? 70 : heroLen <= 22 ? 58 : 50;
  const heroColor = cue.heroColor ?? "#F7D36C";

  return (
    <div
      style={{
        ...wrapperStyle,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        opacity: fadeOut,
        pointerEvents: "none",
        zIndex: 16,
      }}
    >
      {cue.lead && (
        <div
          style={{
            fontFamily: SANS_FONT,
            fontSize: 38,
            fontWeight: 600,
            lineHeight: 1.22,
            color: "#FDF9F0",
            textShadow:
              "0 4px 18px rgba(24, 14, 6, 0.9), 0 1px 6px rgba(24, 14, 6, 0.82)",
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
            lineHeight: 1.06,
            letterSpacing: "-0.02em",
            color: heroColor,
            textShadow:
              "0 6px 24px rgba(22, 13, 5, 0.92), 0 0 28px rgba(235, 192, 78, 0.25)",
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
            fontSize: 34,
            fontWeight: 500,
            lineHeight: 1.28,
            color: "rgba(253, 248, 236, 0.96)",
            marginTop: 2,
            textAlign: isCentered ? "center" : "left",
            textShadow:
              "0 4px 18px rgba(22, 13, 5, 0.9), 0 1px 6px rgba(22, 13, 5, 0.82)",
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

export const BilalBinRabahPart1Video: React.FC = () => {
  const frame = useCurrentFrame();
  const currentTimeSec = frame / BILAL1_FPS;

  // Fade-out lembut di 0.55 detik terakhir end-card
  const endFade = interpolate(
    currentTimeSec,
    [BILAL1_END_SEC - 0.55, BILAL1_END_SEC],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const activeCue = BILAL1_SUBTITLE_CUES.find(
    (c) => currentTimeSec >= c.start && currentTimeSec <= c.end
  );

  const showMainStory = currentTimeSec <= BILAL1_END_CARD_START_SEC + 0.55;

  return (
    <AbsoluteFill style={{ backgroundColor: "#24190F" }}>
      <Audio src={staticFile("audio/bilal-part1-narasi.wav")} volume={1.0} />

      <AbsoluteFill style={{ opacity: endFade }}>
        {showMainStory && (
          <AbsoluteFill>
            {/* 10+1 Ilustrasi dengan efek Ken Burns halus */}
            {BILAL1_SCENES.map((scene, idx) => (
              <SceneLayer
                key={scene.id}
                scene={scene}
                currentTimeSec={currentTimeSec}
                isFirst={idx === 0}
                isLast={idx === BILAL1_SCENES.length - 1}
              />
            ))}

            {/* Gradasi halus atas & bawah agar label chapter, subtitle & footer selalu terbaca */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 0,
                height: "34%",
                background:
                  "linear-gradient(180deg, rgba(24, 15, 7, 0.62) 0%, rgba(24, 15, 7, 0.24) 58%, rgba(24, 15, 7, 0) 100%)",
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
                  "linear-gradient(0deg, rgba(18, 11, 5, 0.84) 0%, rgba(18, 11, 5, 0.46) 48%, rgba(18, 11, 5, 0) 100%)",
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
              {BILAL1_CHAPTER_LABEL}
            </div>

            {/* Pembuka / Title Overlay (1.5–2 detik pertama) */}
            <OpeningTitleOverlay currentTimeSec={currentTimeSec} />

            {/* Overlay teks Arab & terjemahan pada Scene 5 */}
            <AhadArabicOverlay currentTimeSec={currentTimeSec} />

            {/* Subtitle progresif kalimat EYD di celah kosong (gaya Part 2 & Part 3) */}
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
              {BILAL1_FOOTER}
            </div>
          </AbsoluteFill>
        )}

        {/* End-Card Kitab Sumber Rujukan & Penutup */}
        <BilalPart1EndCard
          currentTimeSec={currentTimeSec}
          sansFont={SANS_FONT}
        />

        {/* Watermark monogram wajib Skill-video di layer paling atas (seperti Part 2 & Part 3) */}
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
              currentTimeSec >= BILAL1_END_CARD_START_SEC + 0.1
                ? "light-bg"
                : "dark-bg"
            }
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
