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
import transcriptData from "../../../public/dam-haji/transcript.json";
import {
  DH_AUDIO_FILE,
  DH_BG_PAPER,
  DH_COLORS,
  DH_SCENES,
  DH_SFX,
  DH_TRIGGERS,
  DH_WATERMARK_TEXT,
} from "./constants";
import {
  ProgressiveSubtitle,
  TranscriptWord,
} from "./components/ProgressiveSubtitle";
import { Scene0Hook } from "./scenes/Scene0Hook";
import { Scene1AturanDasar } from "./scenes/Scene1AturanDasar";
import { Scene2UzurRealita } from "./scenes/Scene2UzurRealita";
import { Scene3Talfiq } from "./scenes/Scene3Talfiq";
import { Scene4UjiDalil } from "./scenes/Scene4UjiDalil";
import { Scene5Penutup } from "./scenes/Scene5Penutup";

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
  // Scene transitions
  { ...DH_SFX.whoosh, timeSec: DH_SCENES.scene1.startSec },
  { ...DH_SFX.whoosh, timeSec: DH_SCENES.scene2.startSec },
  { ...DH_SFX.whoosh, timeSec: DH_SCENES.scene3.startSec },
  { ...DH_SFX.whoosh, timeSec: DH_SCENES.scene4.startSec },
  { ...DH_SFX.whoosh, timeSec: DH_SCENES.scene5.startSec },

  // Key kitab / card reveals
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s0Fatwa },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s0Question },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s1Quran },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s1Kasyaf1 },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s1Kasyaf535 },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s1Poin1 },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s1Poin2 },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s1Poin3 },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s2KasyafUzur },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s2Mathalib },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s2Modern },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s2Inshaf },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s3Dusuqi },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s3Durar },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s3Busyral },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s3Lajnah },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s4Buhuti460 },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s4Uji2 },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s4Mawardi },
  { ...DH_SFX.pop, timeSec: DH_TRIGGERS.s5Taabbudi },

  // Arabic stabilo highlights
  { ...DH_SFX.cling, timeSec: DH_TRIGGERS.s0KaidahStart },
  { ...DH_SFX.cling, timeSec: DH_TRIGGERS.s1MaidahStart },
  { ...DH_SFX.cling, timeSec: DH_TRIGGERS.s1Kasyaf1L1Start },
  { ...DH_SFX.cling, timeSec: DH_TRIGGERS.s1Kasyaf535L1Start },
  { ...DH_SFX.cling, timeSec: DH_TRIGGERS.s2MathalibL1Start },
  { ...DH_SFX.cling, timeSec: DH_TRIGGERS.s2InshafL1Start },
  { ...DH_SFX.cling, timeSec: DH_TRIGGERS.s3DurarL1Start },
  { ...DH_SFX.cling, timeSec: DH_TRIGGERS.s3BusyralL1Start },
  { ...DH_SFX.cling, timeSec: DH_TRIGGERS.s3LajnahL1Start },
  { ...DH_SFX.cling, timeSec: DH_TRIGGERS.s4Buhuti460Start },

  // Verdict stamps
  { ...DH_SFX.centang, timeSec: DH_TRIGGERS.s1TempatSama },
  { ...DH_SFX.centang, timeSec: DH_TRIGGERS.s3DurarBadge },
  { ...DH_SFX.centang, timeSec: DH_TRIGGERS.s4IjmaStamp },
  { ...DH_SFX.tetot, timeSec: DH_TRIGGERS.s4GharibStamp },
];

export const DamHajiVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const absTimeSec = frame / fps;
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames - 1)));

  return (
    <AbsoluteFill style={{ backgroundColor: DH_COLORS.paperBase, overflow: "hidden" }}>
      {/* Warm textured paper background */}
      <Img
        src={staticFile(DH_BG_PAPER)}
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

      {/* Thin editorial outer border */}
      <div
        style={{
          position: "absolute",
          top: 40,
          right: 40,
          bottom: 40,
          left: 40,
          border: `1.5px solid ${DH_COLORS.border}`,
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
            backgroundColor: DH_COLORS.sage,
          }}
        />
      </div>

      {/* Primary Narration Audio */}
      <Audio src={staticFile(DH_AUDIO_FILE)} volume={1} />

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
      {absTimeSec < DH_SCENES.scene0.endSec + 0.42 && <Scene0Hook absTimeSec={absTimeSec} />}
      {absTimeSec >= DH_SCENES.scene1.startSec - 0.1 &&
        absTimeSec < DH_SCENES.scene1.endSec + 0.42 && <Scene1AturanDasar absTimeSec={absTimeSec} />}
      {absTimeSec >= DH_SCENES.scene2.startSec - 0.1 &&
        absTimeSec < DH_SCENES.scene2.endSec + 0.42 && <Scene2UzurRealita absTimeSec={absTimeSec} />}
      {absTimeSec >= DH_SCENES.scene3.startSec - 0.1 &&
        absTimeSec < DH_SCENES.scene3.endSec + 0.42 && <Scene3Talfiq absTimeSec={absTimeSec} />}
      {absTimeSec >= DH_SCENES.scene4.startSec - 0.1 &&
        absTimeSec < DH_SCENES.scene4.endSec + 0.42 && <Scene4UjiDalil absTimeSec={absTimeSec} />}
      {absTimeSec >= DH_SCENES.scene5.startSec - 0.1 && <Scene5Penutup absTimeSec={absTimeSec} />}

      {/* Floating Hybrid F4 subtitle — strictly HIDDEN on kitab cards/tasyjir/stamps */}
      <ProgressiveSubtitle words={TRANSCRIPT} absTimeSec={absTimeSec} />

      {/* Centered bottom text watermark (NO MN watermark) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 220,
          textAlign: "center",
          fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
          fontSize: 22,
          fontWeight: 600,
          letterSpacing: "0.04em",
          color: DH_COLORS.primary,
          opacity: 0.42,
          pointerEvents: "none",
          zIndex: 60,
        }}
      >
        {DH_WATERMARK_TEXT}
      </div>
    </AbsoluteFill>
  );
};
