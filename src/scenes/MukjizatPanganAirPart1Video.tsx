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
import { MukjizatVisual } from "../components/mukjizat/MukjizatVisuals";
import {
  MUKJIZAT_AUDIO_FILE,
  MUKJIZAT_COLORS,
  MUKJIZAT_FPS,
  MUKJIZAT_SCENES,
  MUKJIZAT_TOTAL_FRAMES,
  MUKJIZAT_TRANSITION_FRAMES,
  MukjizatSceneConfig,
} from "../data/mukjizat-pangan-air-part1";

export { MUKJIZAT_FPS, MUKJIZAT_TOTAL_FRAMES };

const { fontFamily: AMIRI_FONT } = loadAmiri("normal", {
  weights: ["400", "700"],
  subsets: ["arabic", "latin"],
});

const { fontFamily: INTER_FONT } = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const SERIF_FONT = 'Georgia, "Times New Roman", serif';

const MukjizatSceneView: React.FC<{ scene: MukjizatSceneConfig }> = ({
  scene,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const absTimeSec = (scene.startFrame + localFrame) / fps;
  const dur = Math.max(1, scene.durationInFrames);

  const fadeIn = interpolate(
    localFrame,
    [0, MUKJIZAT_TRANSITION_FRAMES],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.ease),
    }
  );
  const fadeOut = interpolate(
    localFrame,
    [dur - MUKJIZAT_TRANSITION_FRAMES, dur],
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
  const bgScale = interpolate(progress, [0, 1], [1.0, 1.05]);

  const cardReveal = interpolate(localFrame, [6, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const cardY = interpolate(cardReveal, [0, 1], [16, 0]);

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity, overflow: "hidden" }}>
      {/* Latar belakang ilustrasi kertas krem editorial dengan Ken Burns halus */}
      <Img
        src={staticFile(scene.bgImage)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${bgScale})`,
          opacity: scene.kitabScan ? 0.35 : 0.72,
        }}
      />

      {/* Lapisan kertas krem lembut untuk menjaga keterbacaan tipografi */}
      <AbsoluteFill
        style={{
          backgroundColor: scene.kitabScan
            ? "rgba(245, 239, 230, 0.74)"
            : "rgba(245, 239, 230, 0.38)",
        }}
      />

      {/* Header editorial atas */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 16,
          opacity: cardReveal,
          transform: `translateY(${cardY}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span
            style={{
              width: 30,
              height: 1.5,
              backgroundColor: MUKJIZAT_COLORS.accent,
            }}
          />
          <span
            style={{
              fontFamily: INTER_FONT,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: MUKJIZAT_COLORS.secondary,
              textTransform: "uppercase",
            }}
          >
            {scene.label}
          </span>
          <span
            style={{
              width: 30,
              height: 1.5,
              backgroundColor: MUKJIZAT_COLORS.accent,
            }}
          />
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: SERIF_FONT,
            fontSize: scene.title.length > 28 ? 54 : 62,
            fontWeight: 700,
            lineHeight: 1.18,
            color: MUKJIZAT_COLORS.ink,
            letterSpacing: "-0.015em",
          }}
        >
          {scene.title}
        </h1>
      </div>

      {/* Konten tengah: Scan Kitab Asli (bila ada) atau Visual Editorial Animasi */}
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          top: scene.kitabScan ? 320 : 380,
          bottom: 390,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
        }}
      >
        {scene.kitabScan ? (
          <>
            <div
              style={{
                backgroundColor: "#FAF6EE",
                border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
                borderTop: `4px solid ${MUKJIZAT_COLORS.accent}`,
                borderRadius: 18,
                padding: "20px 20px 18px",
                boxShadow: "0 16px 40px rgba(30, 30, 30, 0.12)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
                maxWidth: 740,
                opacity: cardReveal,
                transform: `translateY(${cardY}px) scale(${interpolate(
                  progress,
                  [0, 1],
                  [0.98, 1.02]
                )})`,
              }}
            >
              <Img
                src={staticFile(scene.kitabScan.src)}
                style={{
                  width: scene.arabicQuote ? 520 : 620,
                  maxHeight: scene.arabicQuote ? 610 : 820,
                  objectFit: "contain",
                  borderRadius: 6,
                  mixBlendMode: "multiply",
                }}
              />
              <div
                style={{
                  width: "100%",
                  borderTop: `1px solid ${MUKJIZAT_COLORS.paperBorder}`,
                  paddingTop: 12,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 22,
                    fontWeight: 700,
                    color: MUKJIZAT_COLORS.ink,
                  }}
                >
                  {scene.kitabScan.caption}
                </div>
                <div
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 20,
                    fontWeight: 500,
                    color: MUKJIZAT_COLORS.accent,
                    marginTop: 4,
                  }}
                >
                  {scene.kitabScan.source}
                </div>
              </div>
            </div>

            {scene.arabicQuote && (
              <div
                style={{
                  backgroundColor: MUKJIZAT_COLORS.paperCard,
                  border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
                  borderLeft: `5px solid ${MUKJIZAT_COLORS.accent}`,
                  borderRadius: 16,
                  padding: "20px 32px",
                  maxWidth: 820,
                  textAlign: "center",
                  boxShadow: "0 10px 26px rgba(30, 30, 30, 0.08)",
                  opacity: cardReveal,
                }}
              >
                <div
                  style={{
                    fontFamily: AMIRI_FONT,
                    fontSize: 46,
                    fontWeight: 700,
                    lineHeight: 1.85,
                    color: MUKJIZAT_COLORS.ink,
                    direction: "rtl",
                    unicodeBidi: "isolate",
                  }}
                >
                  {scene.arabicQuote.arabic}
                </div>
                <div
                  style={{
                    fontFamily: SERIF_FONT,
                    fontSize: 26,
                    fontStyle: "italic",
                    color: MUKJIZAT_COLORS.inkMuted,
                    marginTop: 6,
                  }}
                >
                  {scene.arabicQuote.translation}
                </div>
              </div>
            )}
          </>
        ) : (
          <MukjizatVisual
            visual={scene.visual}
            localFrame={localFrame}
            absTimeSec={absTimeSec}
            fontFamily={INTER_FONT}
            serifFont={SERIF_FONT}
          />
        )}
      </div>

      {/* Subtitle zona aman bawah */}
      <Subtitle
        cues={scene.subtitles}
        currentTimeSec={absTimeSec}
        fontFamily={INTER_FONT}
      />
    </AbsoluteFill>
  );
};

/**
 * Komposisi video edukasi vertikal:
 * "Mukjizat Nabi Muhammad: Air dari Sela Jari & Memperbanyak Makanan — Bagian 1"
 * (1080×1920, 30 fps, ~147,94 detik).
 */
export const MukjizatPanganAirPart1Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const totalProgress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames)));

  return (
    <AbsoluteFill style={{ backgroundColor: MUKJIZAT_COLORS.paper }}>
      <Audio src={staticFile(MUKJIZAT_AUDIO_FILE)} />

      {MUKJIZAT_SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          name={`${scene.sceneNumber}. ${scene.label}`}
          from={scene.startFrame}
          durationInFrames={scene.durationInFrames}
        >
          <MukjizatSceneView scene={scene} />
        </Sequence>
      ))}

      {/* Garis progres tipis terracotta di tepi atas */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          backgroundColor: "rgba(30,30,30,0.08)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${totalProgress * 100}%`,
            backgroundColor: MUKJIZAT_COLORS.accent,
          }}
        />
      </div>

      {/* Watermark wajib monogram MN di pojok kanan bawah */}
      <WatermarkOverlay tone="light-bg" opacity={0.35} />
    </AbsoluteFill>
  );
};
