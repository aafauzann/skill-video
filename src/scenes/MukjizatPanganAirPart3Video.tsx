import React from "react";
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
import { validateCaptions } from "../components/subtitleTiming";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { hybridCaptionsPart3 } from "./mukjizatPart3Timing";
import { WatermarkOverlay } from "../components/WatermarkOverlay";
import { MukjizatPart3Visual } from "../components/mukjizat/MukjizatPart3Visuals";
import {
  MUKJIZAT3_AUDIO_FILE,
  MUKJIZAT3_FPS,
  MUKJIZAT3_SCENES,
  MUKJIZAT3_TOTAL_FRAMES,
  MUKJIZAT3_TRANSITION_FRAMES,
  MUKJIZAT_COLORS,
  Mukjizat3SceneConfig,
} from "../data/mukjizat-pangan-air-part3";

export { MUKJIZAT3_FPS, MUKJIZAT3_TOTAL_FRAMES };

validateCaptions(hybridCaptionsPart3, MUKJIZAT3_TOTAL_FRAMES / MUKJIZAT3_FPS);

const { fontFamily: jakarta } = loadJakarta("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

const HybridSubtitle: React.FC<{ time: number }> = ({ time }) => {
  const cue = hybridCaptionsPart3.find(
    (c) => time >= c.startSec && time < c.endSec
  );
  if (!cue) return null;
  const lines = cue.segments[0].text.split("\n");
  const firstLineWords = lines[0].split(" ").length;
  return (
    <div
      style={{
        position: "absolute",
        top: 1630,
        left: 48,
        right: 48,
        transform: "translateY(-50%)",
        whiteSpace: "pre-wrap",
        textAlign: "center",
        fontFamily: jakarta,
        fontWeight: 700,
        fontSize: 40,
        lineHeight: 1.38,
        pointerEvents: "none",
      }}
    >
      {cue.words.map((word, i) => (
        <span
          key={i}
          style={{
            visibility: time < word.startSec ? "hidden" : "visible",
            color: time < word.endSec ? "#A3482C" : "#211E1B",
          }}
        >
          {i === 0 ? "" : i === firstLineWords ? "\n" : " "}
          {word.text}
        </span>
      ))}
    </div>
  );
};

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
  mark: { left: number; top: number; width: number; height: number; delaySec: number },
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

const Mukjizat3SceneView: React.FC<{ scene: Mukjizat3SceneConfig }> = ({
  scene,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localTimeSec = localFrame / fps;
  const dur = Math.max(1, scene.durationInFrames);

  const fadeIn = interpolate(
    localFrame,
    [0, MUKJIZAT3_TRANSITION_FRAMES],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.ease),
    }
  );
  const fadeOut = interpolate(
    localFrame,
    [dur - MUKJIZAT3_TRANSITION_FRAMES, dur],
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

  const isTopBgIllustration =
    scene.visual === "bagan-sulap-gugur" ||
    scene.visual === "bagan-bukti-fisik" ||
    scene.visual === "pertanyaan-lapar" ||
    scene.visual === "bagan-sunnatullah";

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
          top: isTopBgIllustration ? "39%" : "50%",
          width: isTopBgIllustration ? 860 : 960,
          height: isTopBgIllustration ? 860 : 960,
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

          // 1) Sampul kitab muncul besar di tengah layar (frame 0..14), diam sebentar (14..32),
          //    lalu bergerak pelan & mengecil ke pojok kiri atas bingkai ganda (frame 32..56).
          const coverEnter = interpolate(localFrame, [0, 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });
          const coverGlide = interpolate(localFrame, [32, 56], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.inOut(Easing.cubic),
          });

          const coverW = interpolate(coverGlide, [0, 1], [440, pos.cover.width]);
          const coverH = interpolate(coverGlide, [0, 1], [630, pos.cover.height]);
          const coverLeft = interpolate(
            coverGlide,
            [0, 1],
            [(1080 - 440) / 2, pos.cover.left]
          );
          const coverTop = interpolate(coverGlide, [0, 1], [620, pos.cover.top]);
          const coverScale = interpolate(coverEnter, [0, 1], [0.86, 1.0]);
          const coverRadius = interpolate(coverGlide, [0, 1], [18, 12]);

          // 2) Baru setelah kitab bergerak ke kiri atas, bingkai ganda & ibarot keluar (frame 48..66).
          const ibarotReveal = interpolate(localFrame, [48, 66], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });
          const ibarotLiftY = interpolate(ibarotReveal, [0, 1], [28, 0]);
          const ibarotScale = interpolate(ibarotReveal, [0, 1], [0.96, 1.0]);

          return (
            <div style={{ position: "absolute", inset: 0 }}>
              {/* Bingkai ganda, scan ibarot, stabilo RTL & kapsul terjemahan */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: ibarotReveal,
                  transform: `translateY(${ibarotLiftY}px) scale(${ibarotScale})`,
                  transformOrigin: "center 960px",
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
                      border: `1.5px solid rgba(184, 93, 67, 0.28)`,
                      pointerEvents: "none",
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

              {/* Sampul kitab: tampil besar di tengah lalu bergerak pelan ke kiri atas */}
              <div
                style={{
                  position: "absolute",
                  left: coverLeft,
                  top: coverTop,
                  width: coverW,
                  height: coverH,
                  borderRadius: coverRadius,
                  overflow: "hidden",
                  border: "3px solid #D4B475",
                  boxShadow: "0 24px 52px rgba(20, 15, 10, 0.34)",
                  backgroundColor: "#14110D",
                  opacity: coverEnter,
                  transform: `scale(${coverScale})`,
                  transformOrigin: "center center",
                  zIndex: 7,
                }}
              >
                <Img
                  src={staticFile(ks.coverSrc)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
            </div>
          );
        })()
      ) : (
        <div
          style={{
            position: "absolute",
            left: 44,
            right: 44,
            top: 320,
            bottom: 340,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
          }}
        >
          <MukjizatPart3Visual
            visual={scene.visual}
            localFrame={localFrame}
            absTimeSec={(scene.startFrame + localFrame) / fps}
            fontFamily={INTER_FONT}
            serifFont={SERIF_FONT}
          />
        </div>
      )}

    </AbsoluteFill>
  );
};

/**
 * Komposisi video edukasi vertikal:
 * "Mukjizat Nabi Muhammad: Tuduhan Sulap, Hikmah Lapar & Sunnatullah — Bagian 3"
 * (1080×1920, 30 fps, ~115,50 detik) — Hybrid F4 subtitle, V2 Profil Besar 968px,
 * animasi kitab tengah -> kiri atas, stabilo RTL, dan sampul kitab di kartu penutup.
 */
export const MukjizatPanganAirPart3Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const totalProgress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames)));

  return (
    <AbsoluteFill style={{ backgroundColor: MUKJIZAT_COLORS.paper }}>
      <Audio src={staticFile(MUKJIZAT3_AUDIO_FILE)} />

      {MUKJIZAT3_SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          name={`${scene.sceneNumber}. ${scene.label}`}
          from={scene.startFrame}
          durationInFrames={scene.durationInFrames}
        >
          <Mukjizat3SceneView scene={scene} />
        </Sequence>
      ))}

      {/* Subtitle Hybrid F4 (Plus Jakarta Sans Bold 700, absolut frame / fps) */}
      <HybridSubtitle time={frame / fps} />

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
