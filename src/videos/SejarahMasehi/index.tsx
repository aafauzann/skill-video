import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadAmiri } from "@remotion/google-fonts/Amiri";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import transcriptData from "../../../public/sejarah-masehi/transcript.json";
import {
  SM_AUDIO_FILE,
  SM_BG_PAPER,
  SM_COLORS,
  SM_SCENES,
  SM_SFX,
  SM_TRIGGERS,
  SM_WATERMARK,
} from "./constants";
import {
  ProgressiveSubtitle,
  TranscriptWord,
} from "./components/ProgressiveSubtitle";
import { Scene0Hook } from "./scenes/Scene0Hook";
import { Scene1Romawi } from "./scenes/Scene1Romawi";
import { Scene2Gregorius } from "./scenes/Scene2Gregorius";
import { Scene3Kurma } from "./scenes/Scene3Kurma";
import { Scene4Hijriah } from "./scenes/Scene4Hijriah";
import { Scene5TasyjirFikih } from "./scenes/Scene5TasyjirFikih";
import { Scene6Tasyabbuh } from "./scenes/Scene6Tasyabbuh";
import { Scene7IbadahLalai } from "./scenes/Scene7IbadahLalai";
import { Scene8Ending } from "./scenes/Scene8Ending";

loadAmiri("normal", { weights: ["400", "700"] });
loadJakarta("normal", { weights: ["400", "500", "600", "700", "800"] });

const TRANSCRIPT = transcriptData as TranscriptWord[];

interface SfxCue {
  src: string;
  volume: number;
  timeSec: number;
}

const SFX_CUES: SfxCue[] = [
  // Scene transitions & Kitab card entrances
  { ...SM_SFX.whoosh, timeSec: SM_SCENES.scene1.startSec },
  { ...SM_SFX.whoosh, timeSec: SM_SCENES.scene2.startSec },
  { ...SM_SFX.whoosh, timeSec: SM_SCENES.scene3.startSec },
  { ...SM_SFX.whoosh, timeSec: SM_TRIGGERS.s3MaraghiCard },
  { ...SM_SFX.whoosh, timeSec: SM_SCENES.scene4.startSec },
  { ...SM_SFX.whoosh, timeSec: SM_TRIGGERS.s4UmarCard },
  { ...SM_SFX.whoosh, timeSec: SM_SCENES.scene5.startSec },
  { ...SM_SFX.whoosh, timeSec: SM_TRIGGERS.s5MajmuCard },
  { ...SM_SFX.whoosh, timeSec: SM_TRIGGERS.s5NihayahCard },
  { ...SM_SFX.whoosh, timeSec: SM_SCENES.scene6.startSec },
  { ...SM_SFX.whoosh, timeSec: SM_TRIGGERS.s6BajuriCard },
  { ...SM_SFX.whoosh, timeSec: SM_SCENES.scene7.startSec },
  { ...SM_SFX.whoosh, timeSec: SM_TRIGGERS.s7LathaifCard },
  { ...SM_SFX.whoosh, timeSec: SM_SCENES.scene8.startSec },

  // Tasyjir nodes
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s1Caesar },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s1Dionysius },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s4Hijrah },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s4Muharram },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s5IbadahBranch },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s5MuamalahBranch },

  // RTL steady highlighter cues
  { ...SM_SFX.cling, timeSec: SM_TRIGGERS.s3AyahStart },
  { ...SM_SFX.cling, timeSec: 181.26 },
  { ...SM_SFX.cling, timeSec: SM_TRIGGERS.s4AyahStart },
  { ...SM_SFX.cling, timeSec: 213.76 },
  { ...SM_SFX.cling, timeSec: 232.38 },
  { ...SM_SFX.cling, timeSec: 245.86 },
  { ...SM_SFX.cling, timeSec: SM_TRIGGERS.s6HadisStart },
  { ...SM_SFX.cling, timeSec: 284.08 },
  { ...SM_SFX.cling, timeSec: SM_TRIGGERS.s7HadisStart },
  { ...SM_SFX.cling, timeSec: 358.92 },

  // Legal badges & Ending checkmarks
  { ...SM_SFX.centang, timeSec: SM_TRIGGERS.s5IbadahBadge },
  { ...SM_SFX.centang, timeSec: SM_TRIGGERS.s5MuamalahBadge },
  { ...SM_SFX.centang, timeSec: SM_TRIGGERS.s8Point1 },
  { ...SM_SFX.centang, timeSec: SM_TRIGGERS.s8Point2 },
  { ...SM_SFX.centang, timeSec: SM_TRIGGERS.s8Point3 },
  { ...SM_SFX.centang, timeSec: SM_TRIGGERS.s8Point4 },

  // Subtle strikethrough cue on 5–14 Okt 1582
  { ...SM_SFX.tetot, timeSec: SM_TRIGGERS.s2Jump },
];

export const SejarahMasehiVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const absTimeSec = frame / fps;
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames - 1)));

  return (
    <AbsoluteFill style={{ backgroundColor: SM_COLORS.paperBase, overflow: "hidden" }}>
      {/* Crumpled warm paper background texture */}
      <Img
        src={staticFile(SM_BG_PAPER)}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.52,
          mixBlendMode: "multiply",
          pointerEvents: "none",
        }}
      />

      {/* Editorial thin frame border */}
      <div
        style={{
          position: "absolute",
          top: 34,
          right: 34,
          bottom: 34,
          left: 34,
          border: `1.5px solid rgba(179, 139, 77, 0.4)`,
          pointerEvents: "none",
          zIndex: 5,
        }}
      />

      {/* Top thin antique-gold progress bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: "rgba(30, 42, 36, 0.08)",
          zIndex: 50,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress * 100}%`,
            backgroundColor: SM_COLORS.gold,
          }}
        />
      </div>

      {/* Primary Narration Audio */}
      <Audio src={staticFile(SM_AUDIO_FILE)} volume={1} />

      {/* Mapped SFX Cues */}
      {SFX_CUES.map((cue, idx) => (
        <Sequence
          key={idx}
          from={Math.max(0, Math.round(cue.timeSec * fps))}
          durationInFrames={Math.round(fps * 1.5)}
          layout="none"
        >
          <Audio src={staticFile(cue.src)} volume={cue.volume} />
        </Sequence>
      ))}

      {/* Active Scene (cross-fade overlapping edges slightly so no blank/white frame) */}
      {absTimeSec < SM_SCENES.scene0.endSec + 0.45 && <Scene0Hook absTimeSec={absTimeSec} />}
      {absTimeSec >= SM_SCENES.scene1.startSec - 0.1 &&
        absTimeSec < SM_SCENES.scene1.endSec + 0.45 && <Scene1Romawi absTimeSec={absTimeSec} />}
      {absTimeSec >= SM_SCENES.scene2.startSec - 0.1 &&
        absTimeSec < SM_SCENES.scene2.endSec + 0.45 && <Scene2Gregorius absTimeSec={absTimeSec} />}
      {absTimeSec >= SM_SCENES.scene3.startSec - 0.1 &&
        absTimeSec < SM_SCENES.scene3.endSec + 0.45 && <Scene3Kurma absTimeSec={absTimeSec} />}
      {absTimeSec >= SM_SCENES.scene4.startSec - 0.1 &&
        absTimeSec < SM_SCENES.scene4.endSec + 0.45 && <Scene4Hijriah absTimeSec={absTimeSec} />}
      {absTimeSec >= SM_SCENES.scene5.startSec - 0.1 &&
        absTimeSec < SM_SCENES.scene5.endSec + 0.45 && (
          <Scene5TasyjirFikih absTimeSec={absTimeSec} />
        )}
      {absTimeSec >= SM_SCENES.scene6.startSec - 0.1 &&
        absTimeSec < SM_SCENES.scene6.endSec + 0.45 && (
          <Scene6Tasyabbuh absTimeSec={absTimeSec} />
        )}
      {absTimeSec >= SM_SCENES.scene7.startSec - 0.1 &&
        absTimeSec < SM_SCENES.scene7.endSec + 0.45 && (
          <Scene7IbadahLalai absTimeSec={absTimeSec} />
        )}
      {absTimeSec >= SM_SCENES.scene8.startSec - 0.1 && <Scene8Ending absTimeSec={absTimeSec} />}

      {/* Progressive Subtitle (hidden automatically during Arabic recitations) */}
      <ProgressiveSubtitle words={TRANSCRIPT} absTimeSec={absTimeSec} />

      {/* Persistent MN Monogram Watermark (bottom-right safe zone, 70px, opacity 0.75) */}
      <Img
        src={staticFile(SM_WATERMARK)}
        alt="MN"
        style={{
          position: "absolute",
          right: 60,
          bottom: 120,
          width: 70,
          height: "auto",
          opacity: 0.75,
          pointerEvents: "none",
          zIndex: 60,
        }}
      />
    </AbsoluteFill>
  );
};
