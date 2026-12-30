import React from "react";
import { loadFont as loadAmiri } from "@remotion/google-fonts/Amiri";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AmmarPart5EndCard } from "../components/bilal/AmmarPart5EndCard";
import { WatermarkOverlay } from "../components/WatermarkOverlay";
import {
  AMMAR_PART5_AUDIO_PATH,
  AMMAR_PART5_CHAPTER_LABEL,
  AMMAR_PART5_CROSSFADE_FRAMES,
  AMMAR_PART5_END_CARD_START_SEC,
  AMMAR_PART5_SCENES,
  AMMAR_PART5_SUBTITLES,
  AmmarPart5Scene,
  SubtitleCue,
} from "../data/ammarPart5";

const { fontFamily: SANS_FONT } = loadPlusJakartaSans("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const { fontFamily: AMIRI_FONT } = loadAmiri("normal", {
  weights: ["400", "700"],
  subsets: ["arabic", "latin"],
});

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  phase: number;
  baseOpacity: number;
}

const PARTICLES: Particle[] = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: random(`ammar5-p-x-${i}`) * 100,
  y: random(`ammar5-p-y-${i}`) * 100,
  size: 2.0 + random(`ammar5-p-s-${i}`) * 4.4,
  speedY: 1.2 + random(`ammar5-p-vy-${i}`) * 2.8,
  driftX: (random(`ammar5-p-vx-${i}`) - 0.5) * 2.0,
  phase: random(`ammar5-p-ph-${i}`) * Math.PI * 2,
  baseOpacity: 0.14 + random(`ammar5-p-op-${i}`) * 0.24,
}));

const AmbientParticles: React.FC<{
  mood: AmmarPart5Scene["particleMood"];
}> = ({ mood }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const color =
    mood === "ember"
      ? "#F5B864"
      : mood === "starlight"
        ? "#FFF1C9"
        : "#F3DCA2";
  const glow =
    mood === "ember"
      ? "rgba(235, 132, 48, 0.5)"
      : mood === "starlight"
        ? "rgba(255, 224, 150, 0.52)"
        : "rgba(218, 174, 86, 0.36)";

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden", zIndex: 10 }}>
      {PARTICLES.map((p) => {
        const py = (((p.y - t * p.speedY) % 108) + 108) % 108 - 4;
        const px =
          (((p.x + t * p.driftX + Math.sin(t * 0.8 + p.phase) * 1.4) % 106) + 106) %
            106 -
          3;
        const twinkle = 0.5 + 0.5 * Math.sin(t * 1.8 + p.phase);
        const edgeFade =
          py < 4
            ? interpolate(py, [-4, 4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : py > 94
              ? interpolate(py, [94, 104], [1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              : 1;

        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: `${px}%`,
              top: `${py}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: color,
              opacity: p.baseOpacity * twinkle * edgeFade,
              boxShadow: `0 0 ${p.size * 2.6}px ${glow}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const SceneLayer: React.FC<{
  scene: AmmarPart5Scene;
  isFirst: boolean;
  isLast: boolean;
}> = ({ scene, isFirst, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startFrame = Math.round(scene.startSec * fps);
  const endFrame = Math.round(scene.endSec * fps);

  const halfFade = AMMAR_PART5_CROSSFADE_FRAMES / 2;
  const visibleStart = isFirst ? startFrame : startFrame - halfFade;
  const visibleEnd = isLast ? endFrame : endFrame + halfFade;

  if (frame < visibleStart - 1 || frame > visibleEnd + 1) {
    return null;
  }

  const fadeIn = isFirst
    ? 1
    : interpolate(
        frame,
        [visibleStart, visibleStart + AMMAR_PART5_CROSSFADE_FRAMES],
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
        frame,
        [visibleEnd - AMMAR_PART5_CROSSFADE_FRAMES, visibleEnd],
        [1, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.ease),
        }
      );

  const opacity = Math.min(fadeIn, fadeOut);
  const progress = interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const localT = (frame - startFrame) / fps;
  const breath = Math.sin((localT * Math.PI * 2) / 7.5) * 0.006;
  const scale = Math.min(
    1.08,
    Math.max(1.0, interpolate(progress, [0, 1], [scene.scaleFrom, scene.scaleTo]) + breath)
  );
  const translateY = interpolate(progress, [0, 1], [scene.driftYFrom, scene.driftYTo]);
  const translateX = interpolate(
    progress,
    [0, 1],
    [scene.driftXFrom ?? 0, scene.driftXTo ?? 0]
  );

  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden" }}>
      <Img
        src={staticFile(scene.src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: scene.objectPosition,
          transformOrigin: "50% 50%",
          transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`,
          filter: scene.filter,
          willChange: "transform",
        }}
      />
    </AbsoluteFill>
  );
};

const renderProgressiveWords = (
  text: string,
  currentTimeSec: number,
  startSec: number,
  endSec: number,
  isArabic = false
) => {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return null;

  const span = Math.max(0.24, (endSec - startSec) * 0.78);
  const step = words.length <= 1 ? 0 : span / words.length;
  const wordFade = Math.min(0.22, Math.max(0.11, step * 1.25));

  return words.map((word, idx) => {
    const wStart = startSec + idx * step;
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
    const ty = interpolate(prog, [0, 1], [8, 0]);
    return (
      <span
        key={`${idx}-${word}`}
        style={{
          display: "inline-block",
          whiteSpace: "nowrap",
          opacity: prog,
          transform: `translateY(${ty}px)`,
          marginInlineEnd: isArabic ? (idx < words.length - 1 ? "0.26em" : 0) : 0,
          marginRight: !isArabic && idx < words.length - 1 ? "0.24em" : 0,
        }}
      >
        {word}
      </span>
    );
  });
};

const LargeMobileSubtitle: React.FC<{
  cue: SubtitleCue;
  currentTimeSec: number;
}> = ({ cue, currentTimeSec }) => {
  const fadeOut = interpolate(
    currentTimeSec,
    [Math.max(cue.startSec + 0.25, cue.endSec - 0.16), cue.endSec],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.ease),
    }
  );

  const isTop =
    cue.placement === "top-center" ||
    cue.placement === "top-left" ||
    cue.placement === "top-right";
  const isLeft = cue.placement === "top-left";
  const isRight = cue.placement === "top-right";

  const positionStyle: React.CSSProperties = isTop
    ? {
        position: "absolute",
        left: isLeft ? 76 : isRight ? 120 : 64,
        right: isRight ? 76 : isLeft ? 96 : 64,
        top: 222,
        alignItems: isLeft ? "flex-start" : isRight ? "flex-end" : "center",
        textAlign: isLeft ? "left" : isRight ? "right" : "center",
      }
    : {
        position: "absolute",
        left: 60,
        right: 60,
        bottom: cue.isArabic ? 290 : 300,
        alignItems: "center",
        textAlign: "center",
      };

  // Single-line Arabic quote (Amiri Bold, RTL, isolated bidi, no transliteration)
  if (cue.isArabic && cue.arabic) {
    return (
      <div
        style={{
          ...positionStyle,
          display: "flex",
          flexDirection: "column",
          opacity: fadeOut,
          pointerEvents: "none",
          zIndex: 28,
        }}
      >
        <div
          dir="rtl"
          style={{
            unicodeBidi: "isolate",
            fontFamily: `${AMIRI_FONT}, "Noto Naskh Arabic", serif`,
            fontSize: cue.arabicSize ?? 70,
            fontWeight: 700,
            lineHeight: 1.85,
            letterSpacing: 0,
            color: "#FFF9EC",
            whiteSpace: "nowrap",
            textShadow:
              "0 6px 26px rgba(14, 9, 4, 0.94), 0 2px 10px rgba(14, 9, 4, 0.9)",
          }}
        >
          {renderProgressiveWords(
            cue.arabic,
            currentTimeSec,
            cue.startSec,
            cue.endSec - 0.15,
            true
          )}
        </div>
        {cue.source && (
          <div
            style={{
              marginTop: 6,
              fontFamily: SANS_FONT,
              fontSize: 30,
              fontWeight: 500,
              lineHeight: 1.3,
              color: "#FDF9F0",
              opacity: 0.88,
              textShadow:
                "0 3px 14px rgba(14, 9, 4, 0.94), 0 1px 6px rgba(14, 9, 4, 0.88)",
            }}
          >
            {cue.source}
          </div>
        )}
      </div>
    );
  }

  const leadCount = cue.lead ? cue.lead.split(/\s+/).filter(Boolean).length : 0;
  const heroCount = cue.hero ? cue.hero.split(/\s+/).filter(Boolean).length : 0;
  const totalWords = Math.max(1, leadCount + heroCount);
  const speakSpan = Math.max(0.35, (cue.endSec - cue.startSec) * 0.72);

  const leadStart = cue.startSec;
  const heroStart =
    cue.heroStartSec ??
    (cue.lead ? leadStart + (leadCount / totalWords) * speakSpan : leadStart);
  const leadEnd = cue.hero ? Math.max(leadStart + 0.25, heroStart) : cue.endSec - 0.2;
  const heroEnd = Math.max(heroStart + 0.35, cue.endSec - 0.22);

  return (
    <div
      style={{
        ...positionStyle,
        display: "flex",
        flexDirection: "column",
        gap: 6,
        opacity: fadeOut,
        pointerEvents: "none",
        zIndex: 28,
      }}
    >
      {cue.lead && (
        <div
          style={{
            fontFamily: SANS_FONT,
            fontSize: cue.leadSize ?? 56,
            fontWeight: 600,
            lineHeight: 1.18,
            color: "#FDF9F0",
            maxWidth: 910,
            textShadow:
              "0 5px 22px rgba(14, 9, 4, 0.92), 0 2px 8px rgba(14, 9, 4, 0.88)",
          }}
        >
          {renderProgressiveWords(cue.lead, currentTimeSec, leadStart, leadEnd)}
        </div>
      )}
      {cue.hero && (
        <div
          style={{
            fontFamily: SANS_FONT,
            fontSize: cue.heroSize ?? 86,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
            color: "#F7D36C",
            maxWidth: 920,
            textShadow:
              "0 6px 26px rgba(14, 9, 4, 0.95), 0 2px 10px rgba(14, 9, 4, 0.9)",
          }}
        >
          {renderProgressiveWords(cue.hero, currentTimeSec, heroStart, heroEnd)}
        </div>
      )}
    </div>
  );
};

export const AmmarPart5Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentTimeSec = frame / fps;

  const activeScene =
    AMMAR_PART5_SCENES.find(
      (s) => currentTimeSec >= s.startSec && currentTimeSec < s.endSec
    ) ?? AMMAR_PART5_SCENES[AMMAR_PART5_SCENES.length - 1];

  const activeCue = AMMAR_PART5_SUBTITLES.find(
    (c) => currentTimeSec >= c.startSec && currentTimeSec <= c.endSec
  );

  // Subtle fade-out in final 12 frames (after EndCard hold)
  const globalEndFade = interpolate(
    frame,
    [Math.max(0, durationInFrames - 12), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Fade out dark-bg scene overlays smoothly as cream EndCard crossfades in
  const sceneOverlayOpacity = interpolate(
    currentTimeSec,
    [AMMAR_PART5_END_CARD_START_SEC, AMMAR_PART5_END_CARD_START_SEC + 0.3],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const showTopScrim = activeScene.scrim === "top" || activeScene.scrim === "both";
  const showBottomScrim =
    activeScene.scrim === "bottom" || activeScene.scrim === "both";

  return (
    <AbsoluteFill style={{ backgroundColor: "#F4EBD8" }}>
      <Audio src={staticFile(AMMAR_PART5_AUDIO_PATH)} volume={1.0} />

      <AbsoluteFill style={{ opacity: globalEndFade }}>
        {/* Main illustrated scenes */}
        {currentTimeSec <= AMMAR_PART5_END_CARD_START_SEC + 0.45 && (
          <AbsoluteFill style={{ backgroundColor: "#1D140C" }}>
            {AMMAR_PART5_SCENES.map((scene, idx) => (
              <SceneLayer
                key={scene.id}
                scene={scene}
                isFirst={idx === 0}
                isLast={idx === AMMAR_PART5_SCENES.length - 1}
              />
            ))}

            {/* Warm cream crumpled-paper texture overlay to harmonize all 15 illustrations */}
            <Img
              src={staticFile("images/bilal/cream-paper-lucek.png")}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.14,
                mixBlendMode: "soft-light",
                pointerEvents: "none",
                zIndex: 8,
              }}
            />

            <AmbientParticles mood={activeScene.particleMood} />

            {/* Soft gradients only where text lives */}
            {showTopScrim && (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 0,
                  height: "36%",
                  background:
                    "linear-gradient(180deg, rgba(16, 10, 5, 0.72) 0%, rgba(16, 10, 5, 0.34) 55%, rgba(16, 10, 5, 0) 100%)",
                  pointerEvents: "none",
                  zIndex: 12,
                }}
              />
            )}
            {showBottomScrim && (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: "42%",
                  background:
                    "linear-gradient(0deg, rgba(14, 9, 4, 0.88) 0%, rgba(14, 9, 4, 0.56) 58%, rgba(14, 9, 4, 0) 100%)",
                  pointerEvents: "none",
                  zIndex: 12,
                }}
              />
            )}
            {/* Subtle top bar backing for chapter label even on bottom-scrim scenes */}
            {!showTopScrim && (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 0,
                  height: "16%",
                  background:
                    "linear-gradient(180deg, rgba(16, 10, 5, 0.58) 0%, rgba(16, 10, 5, 0) 100%)",
                  pointerEvents: "none",
                  zIndex: 12,
                }}
              />
            )}

            {/* Part label in upper safe zone */}
            <div
              style={{
                position: "absolute",
                left: 76,
                top: 126,
                fontFamily: SANS_FONT,
                fontSize: 33,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: "#FDF9F0",
                textShadow: "0 3px 14px rgba(0, 0, 0, 0.85)",
                opacity: sceneOverlayOpacity,
                pointerEvents: "none",
                zIndex: 22,
              }}
            >
              {AMMAR_PART5_CHAPTER_LABEL}
            </div>

            {/* Large mobile-first subtitles & single-line RTL Arabic quotes */}
            {activeCue && (
              <div style={{ opacity: sceneOverlayOpacity }}>
                <LargeMobileSubtitle
                  cue={activeCue}
                  currentTimeSec={currentTimeSec}
                />
              </div>
            )}

            {/* Scene MN monogram (fades out cleanly before EndCard MN takes over) */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: sceneOverlayOpacity,
                pointerEvents: "none",
                zIndex: 35,
              }}
            >
              <WatermarkOverlay
                tone="dark-bg"
                width={62}
                opacity={0.36}
                right={48}
                bottom={222}
              />
            </div>
          </AbsoluteFill>
        )}

        {/* Continuation EndCard on warm cream paper */}
        <AmmarPart5EndCard
          currentTimeSec={currentTimeSec}
          sansFont={SANS_FONT}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
