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
import { loadFont as loadLora } from "@remotion/google-fonts/Lora";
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
import { Scene4HukumPerayaan } from "./scenes/Scene4HukumPerayaan";
import { Scene5KalenderFikih } from "./scenes/Scene5KalenderFikih";
import { Scene6IbadahLalai } from "./scenes/Scene6IbadahLalai";
import { Scene7AmalanPraktis } from "./scenes/Scene7AmalanPraktis";
import { Scene8Ending } from "./scenes/Scene8Ending";

loadAmiri("normal", { weights: ["400", "700"] });
loadLora("normal", { weights: ["400", "700"] });
loadJakarta("normal", { weights: ["400", "500", "600", "700", "800"] });

const TRANSCRIPT = transcriptData as TranscriptWord[];

interface SfxCue {
  src: string;
  volume: number;
  timeSec: number;
}

const SFX_CUES: SfxCue[] = [
  // Scene & Kitab transitions
  { ...SM_SFX.whoosh, timeSec: SM_SCENES.scene1.startSec },
  { ...SM_SFX.whoosh, timeSec: SM_SCENES.scene2.startSec },
  { ...SM_SFX.whoosh, timeSec: SM_SCENES.scene3.startSec },
  { ...SM_SFX.whoosh, timeSec: SM_TRIGGERS.s3MaraghiCard },
  { ...SM_SFX.whoosh, timeSec: SM_SCENES.scene4.startSec },
  { ...SM_SFX.whoosh, timeSec: SM_TRIGGERS.s4BajuriCard },
  { ...SM_SFX.whoosh, timeSec: SM_TRIGGERS.s4FatawaCard },
  { ...SM_SFX.whoosh, timeSec: SM_TRIGGERS.s4TuhfahCard },
  { ...SM_SFX.whoosh, timeSec: SM_SCENES.scene5.startSec },
  { ...SM_SFX.whoosh, timeSec: SM_TRIGGERS.s5MajmuCard },
  { ...SM_SFX.whoosh, timeSec: SM_TRIGGERS.s5NihayahCard },
  { ...SM_SFX.whoosh, timeSec: SM_SCENES.scene6.startSec },
  { ...SM_SFX.whoosh, timeSec: SM_TRIGGERS.s6MuslimCard },
  { ...SM_SFX.whoosh, timeSec: SM_TRIGGERS.s6SyarhMuslimCard },
  { ...SM_SFX.whoosh, timeSec: SM_TRIGGERS.s6LathaifCard },
  { ...SM_SFX.whoosh, timeSec: SM_TRIGGERS.s6IhyaCard },
  { ...SM_SFX.whoosh, timeSec: SM_SCENES.scene7.startSec },
  { ...SM_SFX.whoosh, timeSec: SM_SCENES.scene8.startSec },

  // Calendar peel & card pops
  { ...SM_SFX.pop, timeSec: 2.2 },
  { ...SM_SFX.pop, timeSec: 5.6 },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s0Q1 },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s0Q2 },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s0Q3 },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s0Q4 },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s1Caesar },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s1Dionysius },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s5IbadahBranch },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s5MuamalahBranch },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s7Step1 },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s7Step2 },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s7Step3 },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s7Step4 },
  { ...SM_SFX.pop, timeSec: SM_TRIGGERS.s8Shelf },

  // Stabilo kuning RTL cues (Arabic recitations + Kitab scans)
  { ...SM_SFX.cling, timeSec: SM_TRIGGERS.s3AyahStart },
  { ...SM_SFX.cling, timeSec: 192.6 },
  { ...SM_SFX.cling, timeSec: SM_TRIGGERS.s4HadisStart },
  { ...SM_SFX.cling, timeSec: 241.0 },
  { ...SM_SFX.cling, timeSec: 251.5 },
  { ...SM_SFX.cling, timeSec: 289.5 },
  { ...SM_SFX.cling, timeSec: 334.0 },
  { ...SM_SFX.cling, timeSec: 360.2 },
  { ...SM_SFX.cling, timeSec: SM_TRIGGERS.s6HadisStart },
  { ...SM_SFX.cling, timeSec: 398.9 },
  { ...SM_SFX.cling, timeSec: 407.0 },
  { ...SM_SFX.cling, timeSec: 418.2 },
  { ...SM_SFX.cling, timeSec: SM_TRIGGERS.s6IhyaAyahStart },
  { ...SM_SFX.cling, timeSec: 445.65 },

  // Legal badges & Ending checkmarks
  { ...SM_SFX.centang, timeSec: SM_TRIGGERS.s4Allowed },
  { ...SM_SFX.centang, timeSec: SM_TRIGGERS.s5IbadahBadge },
  { ...SM_SFX.centang, timeSec: SM_TRIGGERS.s5MuamalahBadge },
  { ...SM_SFX.centang, timeSec: SM_TRIGGERS.s8Point1 },
  { ...SM_SFX.centang, timeSec: SM_TRIGGERS.s8Point2 },
  { ...SM_SFX.centang, timeSec: SM_TRIGGERS.s8Point3 },

  // Calendar slash 5-14 Okt 1582 & haram stamp
  { ...SM_SFX.tetot, timeSec: SM_TRIGGERS.s2Jump - 0.5 },
  { ...SM_SFX.tetot, timeSec: 278.5 },
];

export const SejarahMasehiVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const absTimeSec = frame / fps;
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames - 1)));

  return (
    <AbsoluteFill style={{ backgroundColor: SM_COLORS.paperBase, overflow: "hidden" }}>
      {/* Warm textured crumpled paper background */}
      <Img
        src={staticFile(SM_BG_PAPER)}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.44,
          mixBlendMode: "multiply",
          pointerEvents: "none",
        }}
      />

      {/* Editorial thin border matching 2d-edukasi.md / Demo2D */}
      <div
        style={{
          position: "absolute",
          top: 40,
          right: 40,
          bottom: 40,
          left: 40,
          border: `1.5px solid ${SM_COLORS.border}`,
          opacity: 0.75,
          pointerEvents: "none",
          zIndex: 5,
        }}
      />

      {/* Top thin progress bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 7,
          backgroundColor: "rgba(30, 29, 27, 0.08)",
          zIndex: 50,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress * 100}%`,
            backgroundColor: SM_COLORS.sage,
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

      {/* Active Scene */}
      {absTimeSec < SM_SCENES.scene0.endSec + 0.45 && <Scene0Hook absTimeSec={absTimeSec} />}
      {absTimeSec >= SM_SCENES.scene1.startSec - 0.1 &&
        absTimeSec < SM_SCENES.scene1.endSec + 0.45 && <Scene1Romawi absTimeSec={absTimeSec} />}
      {absTimeSec >= SM_SCENES.scene2.startSec - 0.1 &&
        absTimeSec < SM_SCENES.scene2.endSec + 0.45 && <Scene2Gregorius absTimeSec={absTimeSec} />}
      {absTimeSec >= SM_SCENES.scene3.startSec - 0.1 &&
        absTimeSec < SM_SCENES.scene3.endSec + 0.45 && <Scene3Kurma absTimeSec={absTimeSec} />}
      {absTimeSec >= SM_SCENES.scene4.startSec - 0.1 &&
        absTimeSec < SM_SCENES.scene4.endSec + 0.45 && (
          <Scene4HukumPerayaan absTimeSec={absTimeSec} />
        )}
      {absTimeSec >= SM_SCENES.scene5.startSec - 0.1 &&
        absTimeSec < SM_SCENES.scene5.endSec + 0.45 && (
          <Scene5KalenderFikih absTimeSec={absTimeSec} />
        )}
      {absTimeSec >= SM_SCENES.scene6.startSec - 0.1 &&
        absTimeSec < SM_SCENES.scene6.endSec + 0.45 && (
          <Scene6IbadahLalai absTimeSec={absTimeSec} />
        )}
      {absTimeSec >= SM_SCENES.scene7.startSec - 0.1 &&
        absTimeSec < SM_SCENES.scene7.endSec + 0.45 && (
          <Scene7AmalanPraktis absTimeSec={absTimeSec} />
        )}
      {absTimeSec >= SM_SCENES.scene8.startSec - 0.1 && <Scene8Ending absTimeSec={absTimeSec} />}

      {/* Floating Hybrid F4 subtitle — strictly HIDDEN during Tasyjir/Arabic/Kitab/Checklist! */}
      <ProgressiveSubtitle words={TRANSCRIPT} absTimeSec={absTimeSec} />

      {/* Subtle watermark aligned with 2d-edukasi.md (opacity 0.36, above safe zone bottom 280px) */}
      <Img
        src={staticFile(SM_WATERMARK)}
        alt="MN"
        style={{
          position: "absolute",
          right: 68,
          bottom: 290,
          width: 56,
          height: "auto",
          opacity: 0.36,
          pointerEvents: "none",
          zIndex: 60,
        }}
      />
    </AbsoluteFill>
  );
};
