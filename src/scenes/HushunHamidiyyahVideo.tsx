import React from "react";
import { loadFont as loadAmiri } from "@remotion/google-fonts/Amiri";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Subtitle } from "../components/Subtitle";
import { WatermarkOverlay } from "../components/WatermarkOverlay";
import {
  HUSHUN_AUDIO_FILE,
  HUSHUN_COLORS,
  HUSHUN_FPS,
  HUSHUN_SCENES,
  HUSHUN_TOTAL_FRAMES,
  HUSHUN_TRANSITION_FRAMES,
  HushunSceneConfig,
} from "../hushunScenes";

export { HUSHUN_FPS, HUSHUN_TOTAL_FRAMES };

const { fontFamily: AMIRI_FONT } = loadAmiri("normal", {
  weights: ["400", "700"],
  subsets: ["arabic", "latin"],
});

const { fontFamily: INTER_FONT } = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const SERIF_FONT = 'Georgia, "Times New Roman", serif';

/**
 * Layer satu adegan dengan transisi fade halus (15 frame) dan efek Ken Burns lembut
 * (scale 1.0 -> 1.06 perlahan) agar gambar kertas krem tetap terasa hidup.
 */
const HushunSceneView: React.FC<{ scene: HushunSceneConfig }> = ({ scene }) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const absTimeSec = (scene.startFrame + localFrame) / fps;

  const dur = Math.max(1, scene.durationInFrames);
  const fadeIn = interpolate(
    localFrame,
    [0, HUSHUN_TRANSITION_FRAMES],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.ease),
    }
  );
  const fadeOut = interpolate(
    localFrame,
    [dur - HUSHUN_TRANSITION_FRAMES, dur],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.ease),
    }
  );
  const sceneOpacity = Math.min(fadeIn, fadeOut);

  const progress = interpolate(localFrame, [0, dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let scale = 1.0;
  let translateY = 0;
  if (scene.kenBurns === "zoom-in") {
    scale = interpolate(progress, [0, 1], [1.0, 1.06]);
  } else if (scene.kenBurns === "zoom-out") {
    scale = interpolate(progress, [0, 1], [1.06, 1.0]);
  } else if (scene.kenBurns === "pan-up") {
    scale = 1.05;
    translateY = interpolate(progress, [0, 1], [14, -14]);
  } else {
    scale = 1.05;
    translateY = interpolate(progress, [0, 1], [-14, 14]);
  }

  const cardReveal = interpolate(localFrame, [10, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const cardY = interpolate(cardReveal, [0, 1], [16, 0]);

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity, overflow: "hidden" }}>
      {/* Latar belakang ilustrasi editorial kertas krem penuh 1080x1920 + Ken Burns */}
      <Img
        src={staticFile(scene.image)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translateY(${translateY}px)`,
        }}
      />

      {/* Area header atas: label kecil + judul serif editorial */}
      <div
        style={{
          position: "absolute",
          top: 112,
          left: 76,
          right: 76,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 16,
          opacity: cardReveal,
          transform: `translateY(${cardY}px)`,
        }}
      >
        {scene.label && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <span
              style={{
                width: 30,
                height: 1.5,
                backgroundColor: HUSHUN_COLORS.accent,
              }}
            />
            <span
              style={{
                fontFamily: INTER_FONT,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "0.2em",
                color: HUSHUN_COLORS.secondary,
                textTransform: "uppercase",
              }}
            >
              {scene.label}
            </span>
            <span
              style={{
                width: 30,
                height: 1.5,
                backgroundColor: HUSHUN_COLORS.accent,
              }}
            />
          </div>
        )}

        {scene.title && (
          <h1
            style={{
              margin: 0,
              fontFamily: SERIF_FONT,
              fontSize: scene.title.length > 26 ? 56 : 64,
              fontWeight: 700,
              lineHeight: 1.18,
              color: HUSHUN_COLORS.ink,
              letterSpacing: "-0.015em",
            }}
          >
            {scene.title}
          </h1>
        )}
      </div>

      {/* Kartu Dalil Arab (QS. Yasin: 38 / HR. Ahmad) */}
      {scene.arabicCard && (
        <div
          style={{
            position: "absolute",
            left: 68,
            right: 68,
            top: 250,
            opacity: cardReveal,
            transform: `translateY(${cardY}px)`,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "100%",
              backgroundColor: "rgba(245, 239, 230, 0.90)",
              border: `1.5px solid ${HUSHUN_COLORS.paperBorder}`,
              borderTop: `3px solid ${HUSHUN_COLORS.accent}`,
              borderRadius: 20,
              padding: "36px 40px",
              boxShadow: "0 12px 36px rgba(30, 30, 30, 0.08)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: INTER_FONT,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: HUSHUN_COLORS.accent,
                textTransform: "uppercase",
              }}
            >
              {scene.arabicCard.label}
            </div>

            <div
              style={{
                fontFamily: AMIRI_FONT,
                fontSize: scene.arabicCard.arabic.length > 75 ? 46 : 52,
                fontWeight: 700,
                lineHeight: 1.85,
                color: HUSHUN_COLORS.ink,
                direction: "rtl",
                unicodeBidi: "isolate",
              }}
            >
              {scene.arabicCard.arabic}
            </div>

            <div
              style={{
                width: 120,
                height: 1.5,
                backgroundColor: HUSHUN_COLORS.rule,
              }}
            />

            <p
              style={{
                margin: 0,
                fontFamily: SERIF_FONT,
                fontSize: 29,
                fontStyle: "italic",
                lineHeight: 1.5,
                color: HUSHUN_COLORS.ink,
              }}
            >
              {scene.arabicCard.translation}
            </p>

            <div
              style={{
                fontFamily: INTER_FONT,
                fontSize: 22,
                fontWeight: 500,
                color: HUSHUN_COLORS.secondary,
              }}
            >
              {scene.arabicCard.source}
            </div>
          </div>
        </div>
      )}

      {/* Kartu Rujukan Kitab (Al-Hushun al-Hamidiyyah / Al-Fadhl al-Mubin) */}
      {scene.bookCard && (
        <div
          style={{
            position: "absolute",
            left: 84,
            right: 84,
            top: 250,
            opacity: cardReveal,
            transform: `translateY(${cardY}px)`,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "100%",
              backgroundColor: "rgba(245, 239, 230, 0.90)",
              border: `1.5px solid ${HUSHUN_COLORS.paperBorder}`,
              borderLeft: `4px solid ${HUSHUN_COLORS.accent}`,
              borderRadius: 16,
              padding: "32px 40px",
              boxShadow: "0 10px 30px rgba(30, 30, 30, 0.07)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                fontFamily: INTER_FONT,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: "0.2em",
                color: HUSHUN_COLORS.accent,
                textTransform: "uppercase",
              }}
            >
              {scene.bookCard.eyebrow}
            </div>

            <div
              style={{
                fontFamily: SERIF_FONT,
                fontSize: 48,
                fontWeight: 700,
                lineHeight: 1.2,
                color: HUSHUN_COLORS.ink,
              }}
            >
              {scene.bookCard.title}
            </div>

            <div
              style={{
                fontFamily: INTER_FONT,
                fontSize: 28,
                fontWeight: 600,
                color: HUSHUN_COLORS.secondary,
              }}
            >
              {scene.bookCard.author}
            </div>

            {scene.bookCard.detail && (
              <div
                style={{
                  fontFamily: INTER_FONT,
                  fontSize: 23,
                  fontWeight: 400,
                  color: HUSHUN_COLORS.ink,
                  opacity: 0.78,
                  marginTop: 4,
                }}
              >
                {scene.bookCard.detail}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Kutipan Penutup Editorial (Scene 11) */}
      {scene.closingQuote && (
        <div
          style={{
            position: "absolute",
            left: 84,
            right: 84,
            top: 320,
            opacity: cardReveal,
            transform: `translateY(${cardY}px)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              width: 140,
              height: 2,
              backgroundColor: HUSHUN_COLORS.accent,
            }}
          />
          <p
            style={{
              margin: 0,
              fontFamily: SERIF_FONT,
              fontSize: 46,
              fontStyle: "italic",
              fontWeight: 700,
              lineHeight: 1.45,
              color: HUSHUN_COLORS.ink,
            }}
          >
            {scene.closingQuote}
          </p>
          <div
            style={{
              width: 140,
              height: 2,
              backgroundColor: HUSHUN_COLORS.accent,
            }}
          />
        </div>
      )}

      {/* Komponen <Subtitle /> terpisah di zona aman bawah */}
      <Subtitle
        cues={scene.subtitles}
        currentTimeSec={absTimeSec}
        fontFamily={INTER_FONT}
      />
    </AbsoluteFill>
  );
};

/**
 * Komposisi utama video edukasi vertikal:
 * "Jawaban Ulama atas Mukjizat Berhentinya Matahari & Hukum Kelembaman"
 * (1080×1920, 30 fps, ~468,78 detik).
 */
export const HushunHamidiyyahVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: HUSHUN_COLORS.paper }}>
      {/* Audio narasi utama */}
      <Audio src={staticFile(HUSHUN_AUDIO_FILE)} />

      {/* 15 adegan editorial berurutan dengan transisi fade 15 frame & Ken Burns */}
      {HUSHUN_SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          name={`${scene.sceneNumber}. ${scene.label ?? scene.id}`}
          from={scene.startFrame}
          durationInFrames={scene.durationInFrames}
        >
          <HushunSceneView scene={scene} />
        </Sequence>
      ))}

      {/* Watermark monogram MN kecil & transparan halus di pojok kanan bawah */}
      <WatermarkOverlay tone="light-bg" opacity={0.35} />
    </AbsoluteFill>
  );
};
