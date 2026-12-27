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
import { WatermarkOverlay } from "../components/WatermarkOverlay";
import {
  AMMAR_PART1_AUDIO_PATH,
  AMMAR_PART1_CHAPTER_LABEL,
  AMMAR_PART1_CLIFFHANGER_BADGE,
  AMMAR_PART1_CROSSFADE_FRAMES,
  AMMAR_PART1_HADITH_SCENE_06,
  AMMAR_PART1_SCENE_07_SOURCE,
  AMMAR_PART1_SCENES,
  AMMAR_PART1_SUBTITLES,
  AMMAR_PART1_TITLE_OVERLAY,
  AmmarPart1Scene,
  ProgressiveCue,
} from "../data/ammarPart1";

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

const PARTICLES: Particle[] = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: random(`ammar-p-x-${i}`) * 100,
  y: random(`ammar-p-y-${i}`) * 100,
  size: 2.2 + random(`ammar-p-s-${i}`) * 4.8,
  speedY: 1.4 + random(`ammar-p-vy-${i}`) * 3.2,
  driftX: (random(`ammar-p-vx-${i}`) - 0.5) * 2.2,
  phase: random(`ammar-p-ph-${i}`) * Math.PI * 2,
  baseOpacity: 0.16 + random(`ammar-p-op-${i}`) * 0.3,
}));

const AntigravityParticles: React.FC<{
  mood: AmmarPart1Scene["particleMood"];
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
      ? "rgba(235, 132, 48, 0.55)"
      : mood === "starlight"
        ? "rgba(255, 224, 150, 0.6)"
        : "rgba(218, 174, 86, 0.42)";

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden", zIndex: 10 }}>
      {PARTICLES.map((p) => {
        const py = ((p.y - t * p.speedY) % 108 + 108) % 108 - 4;
        const px =
          ((p.x + t * p.driftX + Math.sin(t * 0.8 + p.phase) * 1.4) % 106 + 106) %
            106 -
          3;
        const twinkle = 0.5 + 0.5 * Math.sin(t * 1.8 + p.phase);
        const edgeFade =
          py < 4
            ? interpolate(py, [-4, 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
            : py > 94
              ? interpolate(py, [94, 104], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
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
              boxShadow: `0 0 ${p.size * 2.8}px ${glow}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const SceneLayer: React.FC<{
  scene: AmmarPart1Scene;
  isFirst: boolean;
  isLast: boolean;
  totalFrames: number;
}> = ({ scene, isFirst, isLast, totalFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startFrame = Math.round(scene.startSec * fps);
  const endFrame =
    scene.endSec === null ? totalFrames : Math.round(scene.endSec * fps);

  const halfFade = AMMAR_PART1_CROSSFADE_FRAMES / 2;
  const visibleStart = isFirst ? startFrame : startFrame - halfFade;
  const visibleEnd = isLast ? endFrame : endFrame + halfFade;

  if (frame < visibleStart - 1 || frame > visibleEnd + 1) {
    return null;
  }

  const fadeIn = isFirst
    ? 1
    : interpolate(
        frame,
        [visibleStart, visibleStart + AMMAR_PART1_CROSSFADE_FRAMES],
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
        [visibleEnd - AMMAR_PART1_CROSSFADE_FRAMES, visibleEnd],
        [1, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.ease),
        }
      );

  const opacity = Math.min(fadeIn, fadeOut);
  const duration = Math.max(1, endFrame - startFrame);
  const progress = interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Antigravity motion: slow vertical drift + gentle scale breathing (1.0 -> 1.07)
  const localT = (frame - startFrame) / fps;
  const breath = Math.sin((localT * Math.PI * 2) / 7.5) * 0.008;
  const scale = Math.min(
    1.07,
    Math.max(1.0, interpolate(progress, [0, 1], [scene.scaleFrom, scene.scaleTo]) + breath)
  );
  const driftFloat = Math.sin((localT * Math.PI * 2) / 6.0) * 5;
  const translateY =
    interpolate(progress, [0, 1], [scene.driftYFrom, scene.driftYTo]) + driftFloat;

  // Slightly deeper antigravity drift for long scenes
  const sceneSpanBoost = duration > fps * 18 ? 1.15 : 1;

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
          transform: `translate3d(0, ${translateY * sceneSpanBoost}px, 0) scale(${scale})`,
          filter: scene.filter,
          willChange: "transform",
        }}
      />
    </AbsoluteFill>
  );
};

const OpeningTitleOverlay: React.FC<{ currentTimeSec: number }> = ({
  currentTimeSec,
}) => {
  if (currentTimeSec > AMMAR_PART1_TITLE_OVERLAY.endSec + 0.05) return null;

  const fadeIn = interpolate(currentTimeSec, [0, 0.35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(
    currentTimeSec,
    [AMMAR_PART1_TITLE_OVERLAY.fadeOutStartSec, AMMAR_PART1_TITLE_OVERLAY.endSec],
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
        top: 230,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: "none",
        zIndex: 22,
      }}
    >
      <div
        style={{
          fontFamily: SANS_FONT,
          fontSize: 78,
          fontWeight: 800,
          lineHeight: 1.08,
          letterSpacing: "-0.02em",
          color: "#FFF9EE",
          textShadow:
            "0 6px 28px rgba(18, 10, 4, 0.9), 0 2px 10px rgba(18, 10, 4, 0.8)",
        }}
      >
        {AMMAR_PART1_TITLE_OVERLAY.title}
      </div>
      <div
        style={{
          marginTop: 12,
          fontFamily: SANS_FONT,
          fontSize: 34,
          fontWeight: 700,
          letterSpacing: "0.05em",
          color: "#F3D175",
          textShadow:
            "0 4px 20px rgba(18, 10, 4, 0.9), 0 1px 6px rgba(18, 10, 4, 0.8)",
        }}
      >
        {AMMAR_PART1_TITLE_OVERLAY.subtitle}
      </div>
    </div>
  );
};

const Scene06HadithOverlay: React.FC<{ currentTimeSec: number }> = ({
  currentTimeSec,
}) => {
  if (
    currentTimeSec < AMMAR_PART1_HADITH_SCENE_06.startSec - 0.1 ||
    currentTimeSec > AMMAR_PART1_HADITH_SCENE_06.endSec + 0.1
  ) {
    return null;
  }

  const fadeIn = interpolate(
    currentTimeSec,
    [AMMAR_PART1_HADITH_SCENE_06.startSec, AMMAR_PART1_HADITH_SCENE_06.startSec + 0.55],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const fadeOut = interpolate(
    currentTimeSec,
    [AMMAR_PART1_HADITH_SCENE_06.fadeOutStartSec, AMMAR_PART1_HADITH_SCENE_06.endSec],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.ease),
    }
  );
  const opacity = Math.min(fadeIn, fadeOut);
  const ty = interpolate(fadeIn, [0, 1], [14, 0]);

  const translationIn = interpolate(
    currentTimeSec,
    [AMMAR_PART1_HADITH_SCENE_06.startSec + 0.45, AMMAR_PART1_HADITH_SCENE_06.startSec + 1.0],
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
        top: 215,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        opacity,
        transform: `translateY(${ty}px)`,
        pointerEvents: "none",
        zIndex: 24,
      }}
    >
      <div
        style={{
          background:
            "linear-gradient(180deg, rgba(14, 18, 28, 0.56) 0%, rgba(14, 18, 28, 0.34) 100%)",
          border: "1px solid rgba(243, 209, 117, 0.28)",
          borderRadius: 20,
          padding: "28px 34px 24px",
          backdropFilter: "blur(4px)",
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.38)",
          maxWidth: 940,
        }}
      >
        <div
          dir="rtl"
          style={{
            fontFamily: `${AMIRI_FONT}, "Noto Naskh Arabic", serif`,
            fontSize: 48,
            fontWeight: 700,
            lineHeight: 1.72,
            color: "#FFF9EE",
            textShadow:
              "0 4px 22px rgba(8, 12, 22, 0.92), 0 0 24px rgba(243, 209, 117, 0.26)",
          }}
        >
          {AMMAR_PART1_HADITH_SCENE_06.arabic}
        </div>
        <div
          style={{
            marginTop: 14,
            fontFamily: SANS_FONT,
            fontSize: 27,
            fontWeight: 500,
            fontStyle: "italic",
            lineHeight: 1.4,
            color: "#F3D684",
            opacity: translationIn,
            transform: `translateY(${interpolate(translationIn, [0, 1], [6, 0])}px)`,
            textShadow: "0 3px 14px rgba(8, 12, 22, 0.9)",
          }}
        >
          {AMMAR_PART1_HADITH_SCENE_06.translation}
        </div>
      </div>
    </div>
  );
};

const renderProgressiveWords = (
  text: string,
  currentTimeSec: number,
  startSec: number,
  endSec: number
) => {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return null;

  const span = Math.max(0.28, (endSec - startSec) * 0.8);
  const step = words.length <= 1 ? 0 : span / words.length;
  const wordFade = Math.min(0.26, Math.max(0.14, step * 1.4));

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
          marginRight: idx < words.length - 1 ? "0.25em" : 0,
        }}
      >
        {word}
      </span>
    );
  });
};

const ProgressiveSubtitle: React.FC<{
  cue: ProgressiveCue;
  currentTimeSec: number;
  hasSourceBelow: boolean;
}> = ({ cue, currentTimeSec, hasSourceBelow }) => {
  const fadeOut = interpolate(
    currentTimeSec,
    [Math.max(cue.startSec + 0.25, cue.endSec - 0.24), cue.endSec],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.ease),
    }
  );

  const leadCount = cue.lead ? cue.lead.split(/\s+/).filter(Boolean).length : 0;
  const heroCount = cue.hero ? cue.hero.split(/\s+/).filter(Boolean).length : 0;
  const followCount = cue.follow
    ? cue.follow.split(/\s+/).filter(Boolean).length
    : 0;
  const totalWords = Math.max(1, leadCount + heroCount + followCount);
  const speakSpan = Math.max(0.4, (cue.endSec - cue.startSec - 0.2) * 0.8);

  const leadStart = cue.startSec;
  const leadEnd = leadStart + (leadCount / totalWords) * speakSpan;
  const heroStart = leadEnd;
  const heroEnd = heroStart + (heroCount / totalWords) * speakSpan;
  const followStart = heroEnd;
  const followEnd = followStart + (followCount / totalWords) * speakSpan;

  const heroLen = cue.hero?.length ?? 0;
  const heroFontSize = cue.isQuote
    ? heroLen > 24
      ? 44
      : 52
    : heroLen <= 14
      ? 60
      : heroLen <= 22
        ? 52
        : 46;

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 152,
        bottom: hasSourceBelow ? 316 : 272,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 6,
        opacity: fadeOut,
        pointerEvents: "none",
        zIndex: 26,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          padding: cue.isQuote ? "18px 26px" : "10px 18px",
          borderRadius: 18,
          backgroundColor: cue.isQuote
            ? "rgba(18, 13, 8, 0.54)"
            : "rgba(18, 12, 6, 0.34)",
          border: cue.isQuote
            ? "1px solid rgba(243, 209, 117, 0.26)"
            : "none",
        }}
      >
        {cue.lead && (
          <div
            style={{
              fontFamily: SANS_FONT,
              fontSize: 34,
              fontWeight: 600,
              lineHeight: 1.2,
              color: "#FFF9EE",
              textShadow:
                "0 4px 16px rgba(12, 8, 4, 0.94), 0 1px 5px rgba(12, 8, 4, 0.9)",
            }}
          >
            {renderProgressiveWords(cue.lead, currentTimeSec, leadStart, leadEnd)}
          </div>
        )}
        {cue.hero && (
          <div
            style={{
              fontFamily: SANS_FONT,
              fontSize: heroFontSize,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#F6D472",
              textShadow:
                "0 5px 22px rgba(12, 8, 4, 0.96), 0 0 22px rgba(246, 212, 114, 0.22)",
            }}
          >
            {renderProgressiveWords(cue.hero, currentTimeSec, heroStart, heroEnd)}
          </div>
        )}
        {cue.follow && (
          <div
            style={{
              fontFamily: SANS_FONT,
              fontSize: cue.isQuote ? 30 : 32,
              fontWeight: 500,
              fontStyle: cue.isQuote ? "italic" : "normal",
              lineHeight: 1.24,
              color: "rgba(255, 248, 232, 0.96)",
              textShadow:
                "0 4px 16px rgba(12, 8, 4, 0.94), 0 1px 5px rgba(12, 8, 4, 0.9)",
            }}
          >
            {renderProgressiveWords(
              cue.follow,
              currentTimeSec,
              followStart,
              followEnd
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const CliffhangerBadge: React.FC<{ currentTimeSec: number }> = ({
  currentTimeSec,
}) => {
  if (currentTimeSec < AMMAR_PART1_CLIFFHANGER_BADGE.startSec - 0.1) return null;

  const fadeIn = interpolate(
    currentTimeSec,
    [
      AMMAR_PART1_CLIFFHANGER_BADGE.startSec,
      AMMAR_PART1_CLIFFHANGER_BADGE.startSec + 0.45,
    ],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const ty = interpolate(fadeIn, [0, 1], [12, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 64,
        top: 230,
        display: "flex",
        justifyContent: "center",
        opacity: fadeIn,
        transform: `translateY(${ty}px)`,
        pointerEvents: "none",
        zIndex: 25,
      }}
    >
      <div
        style={{
          fontFamily: SANS_FONT,
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: "#FFF6DE",
          backgroundColor: "rgba(38, 18, 10, 0.72)",
          border: "1.5px solid rgba(246, 186, 98, 0.65)",
          borderRadius: 999,
          padding: "12px 30px",
          boxShadow: "0 10px 28px rgba(0, 0, 0, 0.45)",
        }}
      >
        {AMMAR_PART1_CLIFFHANGER_BADGE.label}
      </div>
    </div>
  );
};

const SourceKitabLabel: React.FC<{
  text: string;
  opacity: number;
}> = ({ text, opacity }) => {
  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 140,
        bottom: 224,
        display: "flex",
        justifyContent: "center",
        textAlign: "center",
        opacity: opacity * 0.72,
        pointerEvents: "none",
        zIndex: 28,
      }}
    >
      <div
        style={{
          fontFamily: SANS_FONT,
          fontSize: 22,
          fontWeight: 500,
          letterSpacing: "0.02em",
          lineHeight: 1.32,
          color: "#F3E8D2",
          textShadow: "0 2px 10px rgba(0, 0, 0, 0.88)",
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const AmmarPart1Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentTimeSec = frame / fps;
  const totalSec = durationInFrames / fps;

  // Determine active scene for subtle particle mood
  const activeScene =
    AMMAR_PART1_SCENES.find((s) => {
      const end = s.endSec ?? totalSec;
      return currentTimeSec >= s.startSec && currentTimeSec < end;
    }) ?? AMMAR_PART1_SCENES[AMMAR_PART1_SCENES.length - 1];

  const activeCue = AMMAR_PART1_SUBTITLES.find(
    (c) => currentTimeSec >= c.startSec && currentTimeSec <= c.endSec
  );

  // Subtle fade-out in the final 10 frames so video ends cleanly without abrupt cut
  const endFade = interpolate(
    frame,
    [Math.max(0, durationInFrames - 10), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Scene 06 source kitab opacity (synchronized with the Arabic hadith card)
  const scene06SourceOpacity =
    currentTimeSec >= AMMAR_PART1_HADITH_SCENE_06.startSec &&
    currentTimeSec <= AMMAR_PART1_HADITH_SCENE_06.endSec
      ? Math.min(
          interpolate(
            currentTimeSec,
            [
              AMMAR_PART1_HADITH_SCENE_06.startSec,
              AMMAR_PART1_HADITH_SCENE_06.startSec + 0.5,
            ],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          ),
          interpolate(
            currentTimeSec,
            [
              AMMAR_PART1_HADITH_SCENE_06.fadeOutStartSec,
              AMMAR_PART1_HADITH_SCENE_06.endSec,
            ],
            [1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          )
        )
      : 0;

  // Scene 07 source kitab opacity (closing section before & alongside Part 2 CTA)
  const scene07SourceOpacity =
    currentTimeSec >= AMMAR_PART1_SCENE_07_SOURCE.startSec
      ? interpolate(
          currentTimeSec,
          [
            AMMAR_PART1_SCENE_07_SOURCE.startSec,
            AMMAR_PART1_SCENE_07_SOURCE.startSec + 0.6,
          ],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        )
      : 0;

  const hasSourceBelow =
    scene06SourceOpacity > 0.05 || scene07SourceOpacity > 0.05;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1D140C" }}>
      <Audio src={staticFile(AMMAR_PART1_AUDIO_PATH)} volume={1.0} />

      <AbsoluteFill style={{ opacity: endFade }}>
        {/* 7 full-bleed 9:16 scenes with antigravity drift, breathing & 10-frame cross-dissolve */}
        {AMMAR_PART1_SCENES.map((scene, idx) => (
          <SceneLayer
            key={scene.id}
            scene={scene}
            isFirst={idx === 0}
            isLast={idx === AMMAR_PART1_SCENES.length - 1}
            totalFrames={durationInFrames}
          />
        ))}

        {/* Warm cream crumpled-paper texture overlay to harmonize all 7 illustrations */}
        <Img
          src={staticFile("images/bilal/cream-paper-lucek.png")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.16,
            mixBlendMode: "soft-light",
            pointerEvents: "none",
            zIndex: 8,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 50% 45%, rgba(246, 232, 200, 0.04) 0%, rgba(24, 15, 8, 0.34) 100%)",
            pointerEvents: "none",
            zIndex: 9,
          }}
        />

        {/* Thin floating dust / ember / starlight particles */}
        <AntigravityParticles mood={activeScene.particleMood} />

        {/* Soft top & bottom gradients for crisp typography contrast in safe zones */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: "30%",
            background:
              "linear-gradient(180deg, rgba(16, 10, 5, 0.62) 0%, rgba(16, 10, 5, 0.18) 60%, rgba(16, 10, 5, 0) 100%)",
            pointerEvents: "none",
            zIndex: 12,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: "38%",
            background:
              "linear-gradient(0deg, rgba(14, 9, 4, 0.86) 0%, rgba(14, 9, 4, 0.48) 50%, rgba(14, 9, 4, 0) 100%)",
            pointerEvents: "none",
            zIndex: 12,
          }}
        />

        {/* Subtle chapter label in upper safe zone */}
        <div
          style={{
            position: "absolute",
            left: 64,
            top: 126,
            fontFamily: SANS_FONT,
            fontSize: 25,
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: "rgba(255, 246, 224, 0.88)",
            textShadow: "0 2px 12px rgba(0, 0, 0, 0.82)",
            pointerEvents: "none",
            zIndex: 20,
          }}
        >
          {AMMAR_PART1_CHAPTER_LABEL}
        </div>

        {/* Opening hook title */}
        <OpeningTitleOverlay currentTimeSec={currentTimeSec} />

        {/* Scene 06 Arabic hadith quote + short translation (Sirah adab) */}
        <Scene06HadithOverlay currentTimeSec={currentTimeSec} />

        {/* Scene 07 cliffhanger badge */}
        <CliffhangerBadge currentTimeSec={currentTimeSec} />

        {/* Progressive high-contrast subtitles inside Shorts lower safe zone */}
        {activeCue && (
          <ProgressiveSubtitle
            cue={activeCue}
            currentTimeSec={currentTimeSec}
            hasSourceBelow={hasSourceBelow}
          />
        )}

        {/* Source kitab labels (quiet warm cream, opacity 0.72, above YT Shorts UI) */}
        <SourceKitabLabel
          text={AMMAR_PART1_HADITH_SCENE_06.sourceLabel}
          opacity={scene06SourceOpacity}
        />
        <SourceKitabLabel
          text={AMMAR_PART1_SCENE_07_SOURCE.label}
          opacity={scene07SourceOpacity}
        />

        {/* Geometric monogram watermark MN in bottom-right outside Shorts UI area */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 40,
          }}
        >
          <WatermarkOverlay
            tone="dark-bg"
            width={60}
            opacity={0.36}
            right={48}
            bottom={222}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
