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
import { MukjizatPart2Visual } from "../components/mukjizat/MukjizatPart2Visuals";
import {
  MUKJIZAT2_AUDIO_FILE,
  MUKJIZAT2_FPS,
  MUKJIZAT2_SCENES,
  MUKJIZAT2_TOTAL_FRAMES,
  MUKJIZAT2_TRANSITION_FRAMES,
  MUKJIZAT_COLORS,
  Mukjizat2SceneConfig,
} from "../data/mukjizat-pangan-air-part2";

export { MUKJIZAT2_FPS, MUKJIZAT2_TOTAL_FRAMES };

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
 * Profil Besar (Full-Width Mobile) untuk layout V2 (kanvas 1080×1920):
 * - paper: { left: 32, top: 580, width: 1016, height: 800 }
 * - cover: { left: 68, top: 472, width: 168, height: 246 }
 * - scan: { left: 56, top: round(978 - h/2), width: 968, height: h }
 * - caption: { left: 74, top: 1218, width: 932, height: 130 }
 * - subtitleTop: 1480
 */
function getV2Layout(scanWidth: number, scanHeight: number) {
  const targetWidth = 968;
  const h = Math.round((scanHeight * targetWidth) / scanWidth);
  const top = Math.round(978 - h / 2);
  return {
    paper: { left: 32, top: 580, width: 1016, height: 800 },
    cover: { left: 68, top: 472, width: 168, height: 246 },
    scan: { left: 56, top, width: targetWidth, height: h },
    caption: { left: 74, top: 1218, width: 932, height: 130 },
    subtitleTop: 1480,
  };
}

function getRtlSweepRect(
  scan: { left: number; top: number; width: number; height: number },
  mark: {
    left: number;
    top: number;
    width: number;
    height: number;
    delaySec: number;
  },
  seconds: number
) {
  const duration = Math.min(1.2, mark.width / 75 + 0.18);
  const progress = Math.max(0, Math.min(1, (seconds - mark.delaySec) / duration));
  const width = (scan.width * mark.width * progress) / 100;
  return {
    left: scan.left + (scan.width * (mark.left + mark.width)) / 100 - width,
    top: scan.top + (scan.height * mark.top) / 100,
    width,
    height: (scan.height * mark.height) / 100,
  };
}

const Mukjizat2SceneView: React.FC<{ scene: Mukjizat2SceneConfig }> = ({
  scene,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localTimeSec = localFrame / fps;
  const absTimeSec = (scene.startFrame + localFrame) / fps;
  const dur = Math.max(1, scene.durationInFrames);

  const fadeIn = interpolate(
    localFrame,
    [0, MUKJIZAT2_TRANSITION_FRAMES],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.ease),
    }
  );
  const fadeOut = interpolate(
    localFrame,
    [dur - MUKJIZAT2_TRANSITION_FRAMES, dur],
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
  const bgScale = interpolate(progress, [0, 1], [1.0, 1.04]);

  const headerReveal = interpolate(localFrame, [4, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const headerY = interpolate(headerReveal, [0, 1], [14, 0]);

  const isHeroLineArt = scene.visual === "bagan-kimia";
  const isTopBgIllustration =
    isHeroLineArt ||
    scene.visual === "syubhat-1" ||
    scene.visual === "syubhat-2" ||
    scene.visual === "syubhat-4";

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity, overflow: "hidden" }}>
      {/* Latar kertas krem editorial */}
      <AbsoluteFill style={{ backgroundColor: MUKJIZAT_COLORS.paper }} />

      {/* Ilustrasi line-art minimalis (multiply blend) */}
      <Img
        src={staticFile(scene.bgImage)}
        style={{
          position: "absolute",
          left: "50%",
          top: isHeroLineArt
            ? "43%"
            : isTopBgIllustration
              ? "39%"
              : "50%",
          width: isHeroLineArt ? 880 : isTopBgIllustration ? 860 : 960,
          height: isHeroLineArt ? 880 : isTopBgIllustration ? 860 : 960,
          objectFit: "contain",
          mixBlendMode: "multiply",
          opacity: scene.bgOpacity ?? 0.24,
          transform: `translate(-50%, -50%) scale(${bgScale})`,
        }}
      />

      {/* Header editorial atas (dijaga di atas y=472) */}
      <div
        style={{
          position: "absolute",
          top: 104,
          left: 52,
          right: 52,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 16,
          opacity: headerReveal,
          transform: `translateY(${headerY}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span
            style={{
              width: 34,
              height: 2,
              backgroundColor: MUKJIZAT_COLORS.accent,
            }}
          />
          <span
            style={{
              fontFamily: INTER_FONT,
              fontSize: 25,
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
              width: 34,
              height: 2,
              backgroundColor: MUKJIZAT_COLORS.accent,
            }}
          />
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: SERIF_FONT,
            fontSize: scene.title.length > 28 ? 60 : 68,
            fontWeight: 700,
            lineHeight: 1.16,
            color: MUKJIZAT_COLORS.ink,
            letterSpacing: "-0.015em",
          }}
        >
          {scene.title}
        </h1>
      </div>

      {/* Konten utama */}
      {scene.kitabScan ? (
        (() => {
          const ks = scene.kitabScan;
          const pos = getV2Layout(ks.scanWidth, ks.scanHeight);
          const reveal = interpolate(localFrame, [6, 26], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });
          const liftY = interpolate(reveal, [0, 1], [18, 0]);

          return (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: reveal,
                transform: `translateY(${liftY}px)`,
              }}
            >
              {/* Bingkai ganda krem (positions.paper) */}
              <div
                style={{
                  position: "absolute",
                  left: pos.paper.left,
                  top: pos.paper.top,
                  width: pos.paper.width,
                  height: pos.paper.height,
                  backgroundColor: "#FFFDF8",
                  borderRadius: 24,
                  border: `2px solid ${MUKJIZAT_COLORS.paperBorder}`,
                  boxShadow:
                    "0 28px 64px rgba(30, 22, 14, 0.2), 0 8px 20px rgba(30, 22, 14, 0.1)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 11,
                    borderRadius: 16,
                    border: "1.5px solid rgba(184, 93, 67, 0.28)",
                    pointerEvents: "none",
                  }}
                />
              </div>

              {/* Sampul kitab menggantung di kiri atas bingkai ganda (positions.cover) */}
              <div
                style={{
                  position: "absolute",
                  left: pos.cover.left,
                  top: pos.cover.top,
                  width: pos.cover.width,
                  height: pos.cover.height,
                  borderRadius: 12,
                  overflow: "hidden",
                  border: "3px solid #D4B475",
                  boxShadow: "0 20px 42px rgba(20, 15, 10, 0.32)",
                  backgroundColor: "#14110D",
                  zIndex: 5,
                }}
              >
                <Img
                  src={staticFile(ks.coverSrc)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>

              {/* Nama kitab di samping kanan sampul */}
              <div
                style={{
                  position: "absolute",
                  left: 266,
                  top: 618,
                  right: 64,
                  fontFamily: SERIF_FONT,
                  fontSize: 34,
                  fontWeight: 700,
                  lineHeight: 1.24,
                  color: MUKJIZAT_COLORS.ink,
                  zIndex: 5,
                }}
              >
                {ks.kitabTitle}
              </div>

              {/* Scan ibarot bersih (tanpa stabilo terbakar) */}
              <div
                style={{
                  position: "absolute",
                  left: pos.scan.left,
                  top: pos.scan.top,
                  width: pos.scan.width,
                  height: pos.scan.height,
                  backgroundColor: "#FFFFFF",
                  borderRadius: 8,
                  overflow: "hidden",
                  zIndex: 3,
                }}
              >
                <Img
                  src={staticFile(ks.src)}
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                  }}
                />
              </div>

              {/* Satu lapisan stabilo #FFDC36 RTL tepat di atas scan (koordinat absolut kanvas) */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  mixBlendMode: "multiply",
                  zIndex: 4,
                }}
              >
                {ks.highlights.map((hl, idx) => {
                  const rect = getRtlSweepRect(pos.scan, hl, localTimeSec);
                  if (rect.width <= 0.5) return null;
                  return (
                    <div
                      key={idx}
                      style={{
                        position: "absolute",
                        left: rect.left,
                        top: rect.top,
                        width: rect.width,
                        height: rect.height,
                        backgroundColor: "#FFDC36",
                        borderRadius: 4,
                      }}
                    />
                  );
                })}
              </div>

              {/* Kapsul terjemahan ringkas di tepi bawah bingkai (positions.caption) */}
              <div
                style={{
                  position: "absolute",
                  left: pos.caption.left,
                  top: pos.caption.top,
                  width: pos.caption.width,
                  height: pos.caption.height,
                  backgroundColor: "#F5EFE6",
                  border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
                  borderLeft: `6px solid ${MUKJIZAT_COLORS.accent}`,
                  borderRadius: 18,
                  padding: "16px 30px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  boxShadow: "0 10px 24px rgba(30, 22, 14, 0.12)",
                  zIndex: 6,
                }}
              >
                <span
                  style={{
                    fontFamily: SERIF_FONT,
                    fontSize: 27,
                    fontStyle: "italic",
                    lineHeight: 1.32,
                    color: MUKJIZAT_COLORS.ink,
                  }}
                >
                  {ks.caption}
                </span>
              </div>
            </div>
          );
        })()
      ) : (
        <div
          style={{
            position: "absolute",
            left: 36,
            right: 36,
            top: 320,
            bottom: 340,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
          }}
        >
          <MukjizatPart2Visual
            visual={scene.visual}
            localFrame={localFrame}
            absTimeSec={absTimeSec}
            fontFamily={INTER_FONT}
            serifFont={SERIF_FONT}
            arabicFont={AMIRI_FONT}
          />
        </div>
      )}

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
 * "Mukjizat Nabi Muhammad: 4 Syubhat Materialis & Jawaban Syaikh Husain al-Jisr — Bagian 2"
 * (1080×1920, 30 fps, ~151,20 detik) — Layout V2 Profil Besar Mobile 968px + Stabilo RTL.
 */
export const MukjizatPanganAirPart2Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const totalProgress = Math.min(
    1,
    Math.max(0, frame / Math.max(1, durationInFrames))
  );

  return (
    <AbsoluteFill style={{ backgroundColor: MUKJIZAT_COLORS.paper }}>
      <Audio src={staticFile(MUKJIZAT2_AUDIO_FILE)} />

      {MUKJIZAT2_SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          name={`${scene.sceneNumber}. ${scene.label}`}
          from={scene.startFrame}
          durationInFrames={scene.durationInFrames}
        >
          <Mukjizat2SceneView scene={scene} />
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
