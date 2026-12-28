import React from "react";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CameraRig } from "./components/CameraRig";
import { FocusHighlight } from "./components/FocusHighlight";
import { PhoneMockup } from "./components/PhoneMockup";
import { Subtitles } from "./components/Subtitles";
import { TapIndicator } from "./components/TapIndicator";
import { TroubleshootCard } from "./components/TroubleshootCard";
import { WatermarkOverlay } from "./components/WatermarkOverlay";
import {
  ALJAM3_AUDIO_FILE,
  ALJAM3_COLORS,
  ALJAM3_SCENES,
  ScreenStep,
  TutorialScene,
} from "./data/scenes";
import { ALJAM3_SUBTITLES } from "./data/subtitles";

const { fontFamily: SANS_FONT } = loadPlusJakartaSans("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

/** Render satu tangkapan layar di dalam layar HP dengan transisi halaman web */
const AnimatedScreen: React.FC<{
  step: ScreenStep;
  scrollY?: { startFrame: number; endFrame: number; distancePct: number };
}> = ({ step, scrollY }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < step.startFrame) return null;
  const rel = frame - step.startFrame;

  const progress =
    step.transition === "none"
      ? 1
      : spring({
          frame: rel,
          fps,
          config: { damping: 200, stiffness: 120 },
          durationInFrames: 16,
        });

  let opacity = 1;
  let transform = "none";

  if (step.transition === "dissolve") {
    opacity = progress;
  } else if (step.transition === "slide-left") {
    opacity = interpolate(progress, [0, 0.25, 1], [0, 1, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    transform = `translateX(${interpolate(progress, [0, 1], [100, 0])}%)`;
  } else if (step.transition === "slide-up") {
    opacity = interpolate(progress, [0, 0.2, 1], [0, 1, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    transform = `translateY(${interpolate(progress, [0, 1], [100, 0])}%)`;
  }

  const scrollOffset = scrollY
    ? interpolate(
        frame,
        [scrollY.startFrame, scrollY.endFrame],
        [0, -scrollY.distancePct],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        }
      )
    : 0;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        transform,
        overflow: "hidden",
      }}
    >
      <Img
        src={staticFile(step.image)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "top center",
          transform: scrollOffset !== 0 ? `translateY(${scrollOffset}%)` : undefined,
        }}
      />
    </div>
  );
};

/** Renderer per adegan tutorial */
const TutorialSceneView: React.FC<{
  scene: TutorialScene;
  index: number;
  total: number;
}> = ({ scene, index, total }) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const durFrames = Math.round(scene.durationSec * fps);

  const sceneFadeIn = interpolate(localFrame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sceneFadeOut = interpolate(
    localFrame,
    [Math.max(10, durFrames - 10), durFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const outroBadge =
    scene.isOutro && localFrame >= Math.round(5.6 * fps)
      ? spring({
          frame: localFrame - Math.round(5.6 * fps),
          fps,
          config: { damping: 20, stiffness: 120 },
        })
      : 0;

  return (
    <AbsoluteFill style={{ opacity: Math.min(sceneFadeIn, sceneFadeOut) }}>
      <PhoneMockup
        stepLabel={scene.stepLabel}
        brand={scene.brand}
        stepIndex={index}
        totalSteps={total}
        fontFamily={SANS_FONT}
      >
        <CameraRig keyframes={scene.zoomKeyframes}>
          {scene.screens.map((step, i) => (
            <AnimatedScreen
              key={`${scene.id}-${step.image}-${i}`}
              step={step}
              scrollY={scene.scrollY}
            />
          ))}

          {/* Penanda area penting (soft pulse box/circle) */}
          {scene.highlights.map((box, i) => (
            <FocusHighlight key={`${scene.id}-hl-${i}`} box={box} />
          ))}

          {/* Simulasi sentuhan jari (ripple) */}
          {scene.taps.map((tap, i) => (
            <TapIndicator
              key={`${scene.id}-tap-${i}`}
              frame={tap.frame}
              x={tap.x}
              y={tap.y}
              brand={tap.brand ?? scene.brand}
            />
          ))}

          {/* Toast animasi singkat (mis. "✓ Tersalin!") */}
          {scene.toasts?.map((t, i) => {
            if (localFrame < t.startFrame || localFrame > t.endFrame) return null;
            const p = spring({
              frame: localFrame - t.startFrame,
              fps,
              config: { damping: 18, stiffness: 150 },
            });
            const out = interpolate(localFrame, [t.endFrame - 10, t.endFrame], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const bg =
              t.brand === "google"
                ? ALJAM3_COLORS.googleBlue
                : ALJAM3_COLORS.terracotta;
            return (
              <div
                key={`${scene.id}-toast-${i}`}
                style={{
                  position: "absolute",
                  left: "50%",
                  bottom: 64,
                  transform: `translateX(-50%) translateY(${interpolate(p, [0, 1], [16, 0])}px) scale(${interpolate(p, [0, 1], [0.9, 1])})`,
                  opacity: Math.min(p, out),
                  padding: "10px 24px",
                  borderRadius: 999,
                  backgroundColor: bg,
                  color: "#FFFFFF",
                  fontFamily: SANS_FONT,
                  fontSize: 20,
                  fontWeight: 700,
                  boxShadow: "0 10px 24px rgba(0, 0, 0, 0.22)",
                  zIndex: 45,
                  pointerEvents: "none",
                }}
              >
                {t.text}
              </div>
            );
          })}
        </CameraRig>

        {/* Overlay kartu solusi bahasa Google kustom untuk Scene 6 */}
        {scene.isTroubleshoot && <TroubleshootCard fontFamily={SANS_FONT} />}

        {/* Badge penutup "Selamat Mencoba!" di Scene 10 */}
        {scene.isOutro && outroBadge > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(247, 245, 240, 0.65)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              opacity: outroBadge,
              zIndex: 55,
            }}
          >
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 999,
                backgroundColor: ALJAM3_COLORS.terracotta,
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 38,
                fontWeight: 800,
                boxShadow: "0 12px 28px rgba(168, 66, 27, 0.35)",
                transform: `scale(${interpolate(outroBadge, [0, 1], [0.7, 1])})`,
              }}
            >
              ✓
            </div>
            <div
              style={{
                fontFamily: SANS_FONT,
                fontSize: 36,
                fontWeight: 800,
                color: ALJAM3_COLORS.ink,
                letterSpacing: "-0.02em",
              }}
            >
              Selamat Mencoba!
            </div>
            <div
              style={{
                fontFamily: SANS_FONT,
                fontSize: 19,
                fontWeight: 600,
                color: ALJAM3_COLORS.muted,
              }}
            >
              aljam3.com/mcp × Gemini Web
            </div>
          </div>
        )}
      </PhoneMockup>
    </AbsoluteFill>
  );
};

/**
 * VideoTutorial — Komposisi utama 9:16 (1080×1920, 30 fps)
 * "Cara Menambah Konektor Aljam3 di Gemini Web".
 */
export const VideoTutorial: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const absTimeSec = frame / fps;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ALJAM3_COLORS.bg,
        backgroundImage: `radial-gradient(${ALJAM3_COLORS.dot} 1.5px, transparent 1.5px)`,
        backgroundSize: "28px 28px",
      }}
    >
      {/* Audio narasi utama langsung dari public/ (di-encode aman via staticFile) */}
      <Audio src={staticFile(ALJAM3_AUDIO_FILE)} />

      {/* 10 scene tutorial interaktif dengan Auto-Zoom & Pan */}
      {ALJAM3_SCENES.map((scene, index) => (
        <Sequence
          key={scene.id}
          name={scene.stepLabel}
          from={Math.round(scene.startSec * fps)}
          durationInFrames={Math.round(scene.durationSec * fps)}
        >
          <TutorialSceneView
            scene={scene}
            index={index}
            total={ALJAM3_SCENES.length}
          />
        </Sequence>
      ))}

      {/* Subtitle progresif per kata di area aman bawah (bottom: 180px) */}
      <Subtitles
        cues={ALJAM3_SUBTITLES}
        absTimeSec={absTimeSec}
        fontFamily={SANS_FONT}
      />

      {/* Watermark monogram MN wajib di layer paling atas */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 999,
          pointerEvents: "none",
        }}
      >
        <WatermarkOverlay tone="light-bg" opacity={0.25} />
      </div>
    </AbsoluteFill>
  );
};
