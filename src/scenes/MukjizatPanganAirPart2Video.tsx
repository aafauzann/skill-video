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

const Mukjizat2SceneView: React.FC<{ scene: Mukjizat2SceneConfig }> = ({
  scene,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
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
  const bgScale = interpolate(progress, [0, 1], [1.0, 1.05]);

  const cardReveal = interpolate(localFrame, [6, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const cardY = interpolate(cardReveal, [0, 1], [16, 0]);

  const isHeroLineArt = scene.visual === "bagan-kimia";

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
          top: isHeroLineArt ? "43%" : scene.visual === "syubhat-1" || scene.visual === "syubhat-2" || scene.visual === "syubhat-4" ? "39%" : "50%",
          width: isHeroLineArt ? 880 : scene.kitabScan ? 920 : 940,
          height: isHeroLineArt ? 880 : scene.kitabScan ? 920 : 940,
          objectFit: "contain",
          mixBlendMode: "multiply",
          opacity: scene.bgOpacity ?? 0.28,
          transform: `translate(-50%, -50%) scale(${bgScale})`,
        }}
      />

      {/* Header editorial atas */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 44,
          right: 44,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 18,
          opacity: cardReveal,
          transform: `translateY(${cardY}px)`,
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
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: "0.18em",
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
            fontSize: scene.title.length > 28 ? 62 : 70,
            fontWeight: 700,
            lineHeight: 1.15,
            color: MUKJIZAT_COLORS.ink,
            letterSpacing: "-0.015em",
          }}
        >
          {scene.title}
        </h1>
      </div>

      {/* Konten tengah: Cover Kitab (muncul -> mengecil ke atas) -> Ibarot lebar + stabilo, atau Tasyjir/Bagan */}
      <div
        style={{
          position: "absolute",
          left: scene.kitabScan ? 28 : 36,
          right: scene.kitabScan ? 28 : 36,
          top: scene.kitabScan ? 290 : 330,
          bottom: 340,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
        }}
      >
        {scene.kitabScan ? (
          (() => {
            const hasCover = Boolean(scene.kitabScan.coverSrc);
            // Animasi cover: 0..14 masuk, 38..62 mengecil ke atas
            const coverIn = interpolate(localFrame, [0, 14], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });
            const coverShrink = hasCover
              ? interpolate(localFrame, [38, 62], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.inOut(Easing.cubic),
                })
              : 1;
            const coverScale =
              interpolate(coverIn, [0, 1], [0.82, 1.0]) *
              interpolate(coverShrink, [0, 1], [1.0, 0.32]);
            const coverTranslateY = interpolate(
              coverShrink,
              [0, 1],
              [0, scene.arabicQuote ? -430 : -405]
            );
            const coverOpacity =
              coverIn * interpolate(coverShrink, [0.75, 1], [1, 0.92]);

            // Animasi ibarot keluar setelah cover mengecil ke atas
            const ibarotReveal = hasCover
              ? interpolate(localFrame, [48, 68], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                })
              : cardReveal;
            const ibarotY = interpolate(ibarotReveal, [0, 1], [44, 0]);
            const ibarotScale = interpolate(ibarotReveal, [0, 1], [0.92, 1.0]);

            return (
              <>
                {scene.kitabScan.coverSrc && (
                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      marginLeft: -240,
                      marginTop: -345,
                      width: 480,
                      height: 690,
                      borderRadius: 16,
                      overflow: "hidden",
                      boxShadow: "0 24px 60px rgba(20, 15, 10, 0.34)",
                      border: "3px solid #D4B475",
                      backgroundColor: "#14110D",
                      opacity: coverOpacity,
                      transform: `translateY(${coverTranslateY}px) scale(${coverScale})`,
                      transformOrigin: "center center",
                      zIndex: 4,
                      pointerEvents: "none",
                    }}
                  >
                    <Img
                      src={staticFile(scene.kitabScan.coverSrc)}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                )}

                <div
                  style={{
                    width: "100%",
                    maxWidth: 1024,
                    marginTop: hasCover ? 116 : 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "stretch",
                    gap: 12,
                    opacity: ibarotReveal,
                    transform: `translateY(${ibarotY}px) scale(${ibarotScale})`,
                    zIndex: 2,
                  }}
                >
                  {/* Nama kitab rujukan diletakkan di luar kotak ibarot, bagian kiri atas */}
                  <div
                    style={{
                      alignSelf: "flex-start",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "10px 22px",
                      borderRadius: 999,
                      backgroundColor: "#FFFDF8",
                      border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
                      borderLeft: `5px solid ${MUKJIZAT_COLORS.accent}`,
                      boxShadow: "0 10px 24px rgba(30, 22, 14, 0.12)",
                    }}
                  >
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        backgroundColor: MUKJIZAT_COLORS.accent,
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: INTER_FONT,
                        fontSize: 25,
                        fontWeight: 700,
                        color: MUKJIZAT_COLORS.ink,
                        letterSpacing: "0.01em",
                      }}
                    >
                      {scene.kitabScan.source}
                    </span>
                  </div>

                  {/* Kotak ibarot utama dengan bayangan tegas */}
                  <div
                    style={{
                      backgroundColor: "#FFFDF8",
                      border: `1.5px solid rgba(30, 22, 14, 0.12)`,
                      borderTop: `5px solid ${MUKJIZAT_COLORS.accent}`,
                      borderRadius: 18,
                      padding: "22px 18px 20px",
                      boxShadow:
                        "0 28px 64px rgba(30, 22, 14, 0.24), 0 10px 24px rgba(30, 22, 14, 0.14)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 14,
                      width: "100%",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        borderRadius: 8,
                        overflow: "hidden",
                        backgroundColor: "#FFFFFF",
                      }}
                    >
                      <Img
                        src={staticFile(scene.kitabScan.src)}
                        style={{
                          display: "block",
                          width: "100%",
                          height: "auto",
                        }}
                      />
                      {scene.kitabScan.highlights?.map((hl, idx) => {
                        const startFrame = Math.round((hl.delaySec ?? 2.3) * fps);
                        const sweep = interpolate(
                          localFrame,
                          [startFrame, startFrame + 18],
                          [0, 1],
                          {
                            extrapolateLeft: "clamp",
                            extrapolateRight: "clamp",
                            easing: Easing.out(Easing.cubic),
                          }
                        );
                        return (
                          <div
                            key={idx}
                            style={{
                              position: "absolute",
                              top: `${hl.top}%`,
                              height: `${hl.height}%`,
                              left: `${hl.left + hl.width * (1 - sweep)}%`,
                              width: `${hl.width * sweep}%`,
                              backgroundColor: "rgba(255, 224, 61, 0.56)",
                              borderRadius: 4,
                              mixBlendMode: "multiply",
                              pointerEvents: "none",
                            }}
                          />
                        );
                      })}
                    </div>

                    <div
                      style={{
                        width: "100%",
                        borderTop: `1px solid ${MUKJIZAT_COLORS.paperBorder}`,
                        paddingTop: 14,
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: INTER_FONT,
                          fontSize: 28,
                          fontWeight: 600,
                          color: MUKJIZAT_COLORS.inkMuted,
                        }}
                      >
                        {scene.kitabScan.caption}
                      </div>
                    </div>
                  </div>
                </div>

                {scene.arabicQuote && (
                  <div
                    style={{
                      backgroundColor: MUKJIZAT_COLORS.paperCard,
                      border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
                      borderLeft: `6px solid ${MUKJIZAT_COLORS.accent}`,
                      borderRadius: 18,
                      padding: "24px 36px",
                      width: "100%",
                      maxWidth: 980,
                      textAlign: "center",
                      boxShadow: "0 14px 34px rgba(30, 30, 30, 0.12)",
                      opacity: ibarotReveal,
                      transform: `translateY(${ibarotY}px)`,
                      zIndex: 2,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: AMIRI_FONT,
                        fontSize: 54,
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
                        fontSize: 30,
                        fontStyle: "italic",
                        color: MUKJIZAT_COLORS.inkMuted,
                        marginTop: 8,
                      }}
                    >
                      {scene.arabicQuote.translation}
                    </div>
                  </div>
                )}
              </>
            );
          })()
        ) : (
          <MukjizatPart2Visual
            visual={scene.visual}
            localFrame={localFrame}
            absTimeSec={absTimeSec}
            fontFamily={INTER_FONT}
            serifFont={SERIF_FONT}
            arabicFont={AMIRI_FONT}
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
 * "Mukjizat Nabi Muhammad: 4 Syubhat Materialis & Jawaban Syaikh Husain al-Jisr — Bagian 2"
 * (1080×1920, 30 fps, ~151,20 detik).
 */
export const MukjizatPanganAirPart2Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const totalProgress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames)));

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
