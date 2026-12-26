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
import { BilalPart2EndCard } from "../components/bilal/BilalPart2EndCard";
import { BilalDustOverlay } from "../components/bilal/WatercolorOverlays";
import { WatermarkOverlay } from "../components/WatermarkOverlay";
import {
  ArabicCardData,
  BILAL2_ARABIC_CARDS,
  BILAL2_CHAPTER_LABEL,
  BILAL2_END_CARD_START_SEC,
  BILAL2_END_SEC,
  BILAL2_FOOTER,
  BILAL2_FPS,
  BILAL2_SCENES,
  BILAL2_SUBTITLE_CUES,
  BILAL2_TITLE_OVERLAY,
  BILAL2_TOTAL_FRAMES,
  Bilal2Scene,
  ProgressiveSubtitleCue,
} from "../data/bilal-part2-timeline";

export { BILAL2_FPS, BILAL2_TOTAL_FRAMES };

const { fontFamily: AMIRI_FONT } = loadAmiri("normal", {
  weights: ["400", "700"],
  subsets: ["arabic", "latin"],
});

const { fontFamily: SANS_FONT } = loadPlusJakartaSans("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const SCENE_CROSSFADE_SEC = 0.65;

/**
 * Menandai rentang kata yang termasuk frasa highlight tanpa mengubah kapitalisasi asli (EYD).
 */
const buildHighlightMask = (
  words: string[],
  highlights: string[] = []
): boolean[] => {
  const mask = new Array<boolean>(words.length).fill(false);
  if (highlights.length === 0) return mask;

  const stripPunct = (w: string) =>
    w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");

  for (const phrase of highlights) {
    const pWords = phrase.split(/\s+/).filter(Boolean);
    if (pWords.length === 0) continue;
    for (let i = 0; i <= words.length - pWords.length; i++) {
      let match = true;
      for (let j = 0; j < pWords.length; j++) {
        if (stripPunct(words[i + j]) !== stripPunct(pWords[j])) {
          match = false;
          break;
        }
      }
      if (match) {
        for (let j = 0; j < pWords.length; j++) {
          mask[i + j] = true;
        }
      }
    }
  }
  return mask;
};

const renderProgressiveText = (
  text: string,
  currentTimeSec: number,
  startSec: number,
  endSec: number,
  options?: {
    highlights?: string[];
    highlightColor?: string;
    dir?: "rtl" | "ltr";
    yOffset?: number;
  }
) => {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return null;

  const highlightMask = buildHighlightMask(words, options?.highlights);
  const highlightColor = options?.highlightColor ?? "#F8D774";
  const dir = options?.dir ?? "ltr";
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
    const isHighlighted = highlightMask[idx];

    return (
      <span
        key={`${dir}-${idx}-${word}`}
        style={{
          display: "inline-block",
          whiteSpace: "nowrap",
          opacity: prog,
          transform: `translateY(${ty}px)`,
          color: isHighlighted ? highlightColor : undefined,
          fontWeight: isHighlighted ? 700 : undefined,
          marginRight: dir === "ltr" && idx < words.length - 1 ? "0.26em" : 0,
          marginLeft: dir === "rtl" && idx < words.length - 1 ? "0.24em" : 0,
        }}
      >
        {word}
      </span>
    );
  });
};

const SceneLayer: React.FC<{
  scene: Bilal2Scene;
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
      {scene.id === "abdullah-bercerita-bilal" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 52% 48%, rgba(28, 38, 62, 0.14) 0%, rgba(16, 22, 38, 0.42) 68%, rgba(10, 14, 24, 0.62) 100%)",
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/**
 * Judul pembuka elegan (1.5–2 detik pertama di atas 01-madinah-pagi.png)
 */
const OpeningTitleOverlay: React.FC<{ currentTimeSec: number }> = ({
  currentTimeSec,
}) => {
  if (currentTimeSec > BILAL2_TITLE_OVERLAY.end + 0.05) return null;

  const fadeIn = interpolate(currentTimeSec, [0, 0.35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(
    currentTimeSec,
    [BILAL2_TITLE_OVERLAY.fadeOutStart, BILAL2_TITLE_OVERLAY.end],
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
        {BILAL2_TITLE_OVERLAY.title}
      </div>
      <div
        style={{
          marginTop: 12,
          fontFamily: SANS_FONT,
          fontSize: 40,
          fontWeight: 700,
          letterSpacing: "0.08em",
          color: "#F7D97E",
          textShadow:
            "0 4px 20px rgba(24, 14, 6, 0.85), 0 1px 6px rgba(24, 14, 6, 0.75)",
        }}
      >
        {BILAL2_TITLE_OVERLAY.subtitle}
      </div>
    </div>
  );
};

/**
 * Subtitle progresif berkapitalisasi EYD asli (tanpa text-transform).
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
            top: 340,
            alignItems: "center",
            textAlign: "center",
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
    heroLen <= 8 ? 86 : heroLen <= 14 ? 74 : heroLen <= 20 ? 64 : 56;
  const heroColor = cue.heroColor ?? "#F7D36C";

  return (
    <div
      style={{
        ...wrapperStyle,
        display: "flex",
        flexDirection: "column",
        gap: 10,
        opacity: fadeOut,
        pointerEvents: "none",
        zIndex: 16,
      }}
    >
      {cue.lead && (
        <div
          style={{
            fontFamily: SANS_FONT,
            fontSize: 40,
            fontWeight: 600,
            lineHeight: 1.2,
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
            fontSize: 36,
            fontWeight: 500,
            lineHeight: 1.28,
            color: "rgba(253, 248, 236, 0.96)",
            marginTop: 4,
            textAlign: isCentered ? "center" : "left",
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

/**
 * Kartu tengah bersih (gelap-transparan hangat) yang menampilkan teks Arab
 * berharakat jelas DAN terjemahan Indonesia bersama-sama.
 */
const ArabicTranslationCard: React.FC<{
  card: ArabicCardData;
  currentTimeSec: number;
}> = ({ card, currentTimeSec }) => {
  if (currentTimeSec < card.start - 0.1 || currentTimeSec > card.end + 0.1) {
    return null;
  }

  const cardFadeIn = interpolate(
    currentTimeSec,
    [card.start, card.start + 0.45],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const cardFadeOut = interpolate(
    currentTimeSec,
    [card.end - 0.45, card.end],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.ease),
    }
  );
  const cardOpacity = Math.min(cardFadeIn, cardFadeOut);
  const cardY = interpolate(cardFadeIn, [0, 1], [16, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: "50%",
        transform: `translateY(calc(-50% + ${cardY}px))`,
        opacity: cardOpacity,
        zIndex: 18,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(32, 22, 13, 0.78)",
          border: "1px solid rgba(246, 214, 132, 0.34)",
          borderRadius: 24,
          padding: "46px 46px 44px 46px",
          boxShadow: "0 18px 48px rgba(14, 9, 4, 0.52)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 24,
        }}
      >
        {card.label && (
          <div
            style={{
              fontFamily: SANS_FONT,
              fontSize: 23,
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: "#F3D37E",
              opacity: 0.92,
            }}
          >
            {card.label}
          </div>
        )}

        {/* Teks Arab berharakat jelas — tampil BERSAMAAN dengan kartu & terjemahan */}
        <div
          dir="rtl"
          style={{
            fontFamily: AMIRI_FONT,
            fontSize: card.arabicFontSize,
            fontWeight: 700,
            lineHeight: 1.85,
            color: "#FFF6DC",
            unicodeBidi: "isolate",
            textShadow: "0 3px 16px rgba(16, 10, 4, 0.65)",
            width: "100%",
          }}
        >
          {card.arabicLines.map((line, lineIdx) => (
            <div key={`${card.id}-ar-${lineIdx}`}>{line}</div>
          ))}
        </div>

        {/* Garis tipis pemisah antara Arab dan terjemahan */}
        <div
          style={{
            width: 140,
            height: 1.5,
            backgroundColor: "rgba(246, 214, 132, 0.45)",
          }}
        />

        {/* Terjemahan Indonesia (muncul bertahap) */}
        <div
          style={{
            fontFamily: SANS_FONT,
            fontSize: 29,
            fontWeight: 500,
            fontStyle: "italic",
            lineHeight: 1.52,
            color: "rgba(253, 246, 232, 0.96)",
            maxWidth: 860,
          }}
        >
          {renderProgressiveText(
            card.translation,
            currentTimeSec,
            card.translationStart,
            card.translationEnd,
            {
              highlights: [
                "Makkah",
                "Madinah",
                "Majannah",
                "Syamah",
                "Thafil",
                "Allah",
                "al-Juhfah",
              ],
              highlightColor: "#F9D66E",
              yOffset: 6,
            }
          )}
        </div>
      </div>
    </div>
  );
};

export const BilalBinRabahPart2Video: React.FC = () => {
  const frame = useCurrentFrame();
  const currentTimeSec = frame / BILAL2_FPS;

  // Fade-out lembut di 0.55 detik terakhir end-card
  const endFade = interpolate(
    currentTimeSec,
    [BILAL2_END_SEC - 0.55, BILAL2_END_SEC],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const activeCue = BILAL2_SUBTITLE_CUES.find(
    (c) => currentTimeSec >= c.start && currentTimeSec <= c.end
  );

  const activeArabicCard = BILAL2_ARABIC_CARDS.find(
    (c) => currentTimeSec >= c.start && currentTimeSec <= c.end
  );

  const showMainStory = currentTimeSec <= BILAL2_END_CARD_START_SEC + 0.55;

  return (
    <AbsoluteFill style={{ backgroundColor: "#24190F" }}>
      <Audio src={staticFile("audio/bilal-part2-narasi.wav")} volume={1.0} />

      <AbsoluteFill style={{ opacity: endFade }}>
        {showMainStory && (
          <AbsoluteFill>
            {/* 11 Ilustrasi dengan efek Ken Burns halus */}
            {BILAL2_SCENES.map((scene, idx) => (
              <SceneLayer
                key={scene.id}
                scene={scene}
                currentTimeSec={currentTimeSec}
                isFirst={idx === 0}
                isLast={idx === BILAL2_SCENES.length - 1}
              />
            ))}

            {/* Gradasi halus atas & bawah agar label chapter, subtitle & footer selalu terbaca */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 0,
                height: "30%",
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
              {BILAL2_CHAPTER_LABEL}
            </div>

            {/* Pembuka / Title Overlay (1.5–2 detik pertama) */}
            <OpeningTitleOverlay currentTimeSec={currentTimeSec} />

            {/* Kartu teks Arab + terjemahan Indonesia bersama */}
            {activeArabicCard && (
              <ArabicTranslationCard
                card={activeArabicCard}
                currentTimeSec={currentTimeSec}
              />
            )}

            {/* Subtitle progresif kalimat EYD */}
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
              {BILAL2_FOOTER}
            </div>
          </AbsoluteFill>
        )}

        {/* End-Card Kitab Sumber Rujukan & Penutup */}
        <BilalPart2EndCard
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
              currentTimeSec >= BILAL2_END_CARD_START_SEC + 0.1
                ? "light-bg"
                : "dark-bg"
            }
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
