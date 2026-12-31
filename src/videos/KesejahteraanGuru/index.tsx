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
import transcriptData from "../../../public/kesejahteraan-guru/transcript.json";
import {
  KG_AUDIO_FILE,
  KG_BG_PAPER,
  KG_COLORS,
  KG_SCENES,
  KG_SFX,
  KG_TRIGGERS,
} from "./constants";
import {
  ProgressiveSubtitle,
  TranscriptWord,
} from "./components/ProgressiveSubtitle";
import { Scene0Hook } from "./scenes/Scene0Hook";
import { Scene1RujukanBadar } from "./scenes/Scene1RujukanBadar";
import { Scene2KonteksMadinah } from "./scenes/Scene2KonteksMadinah";
import { Scene3HitunganPerak } from "./scenes/Scene3HitunganPerak";
import { Scene4RealitasIndonesia } from "./scenes/Scene4RealitasIndonesia";
import { Scene5TigaKebocoran } from "./scenes/Scene5TigaKebocoran";
import { Scene6Penutup } from "./scenes/Scene6Penutup";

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
  { ...KG_SFX.whoosh, timeSec: KG_SCENES.scene1.startSec },
  { ...KG_SFX.whoosh, timeSec: KG_SCENES.scene2.startSec },
  { ...KG_SFX.whoosh, timeSec: KG_SCENES.scene3.startSec },
  { ...KG_SFX.whoosh, timeSec: KG_SCENES.scene4.startSec },
  { ...KG_SFX.whoosh, timeSec: KG_SCENES.scene5.startSec },
  { ...KG_SFX.whoosh, timeSec: KG_SCENES.scene6.startSec },

  // Card pops & branch arrivals
  { ...KG_SFX.pop, timeSec: KG_TRIGGERS.s0Timeline },
  { ...KG_SFX.pop, timeSec: KG_TRIGGERS.s1Tebusan },
  { ...KG_SFX.pop, timeSec: KG_TRIGGERS.s1Tukar },
  { ...KG_SFX.pop, timeSec: KG_TRIGGERS.s2Quraisy },
  { ...KG_SFX.pop, timeSec: KG_TRIGGERS.s2MadinahGap },
  { ...KG_SFX.pop, timeSec: KG_TRIGGERS.s3Step1 },
  { ...KG_SFX.pop, timeSec: KG_TRIGGERS.s3Step2 },
  { ...KG_SFX.pop, timeSec: KG_TRIGGERS.s3Step3 },
  { ...KG_SFX.pop, timeSec: KG_TRIGGERS.s3Step4 },
  { ...KG_SFX.pop, timeSec: KG_TRIGGERS.s4Pppk },
  { ...KG_SFX.pop, timeSec: KG_TRIGGERS.s4Tpg },
  { ...KG_SFX.pop, timeSec: KG_TRIGGERS.s4Swasta },
  { ...KG_SFX.pop, timeSec: KG_TRIGGERS.s5Bocor1 },
  { ...KG_SFX.pop, timeSec: KG_TRIGGERS.s5Bocor2 },
  { ...KG_SFX.pop, timeSec: KG_TRIGGERS.s5Bocor3 },

  // Highlights / badges / stamps
  { ...KG_SFX.cling, timeSec: KG_TRIGGERS.s1Halaman },
  { ...KG_SFX.cling, timeSec: KG_TRIGGERS.s3Step3Value },
  { ...KG_SFX.centang, timeSec: KG_TRIGGERS.s1BadgeNilai },
  { ...KG_SFX.centang, timeSec: KG_TRIGGERS.s2Output },
  { ...KG_SFX.centang, timeSec: KG_TRIGGERS.s6Check1 },
  { ...KG_SFX.centang, timeSec: KG_TRIGGERS.s6Check2 },
  { ...KG_SFX.centang, timeSec: KG_TRIGGERS.s6Check3 },
  { ...KG_SFX.tetot, timeSec: KG_TRIGGERS.s0JauhSekali },
  { ...KG_SFX.tetot, timeSec: KG_TRIGGERS.s4LimaBelasTahun },
  { ...KG_SFX.tetot, timeSec: KG_TRIGGERS.s6Stamp },
];

export const KesejahteraanGuruVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const absTimeSec = frame / fps;
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames - 1)));

  return (
    <AbsoluteFill style={{ backgroundColor: KG_COLORS.paperBase, overflow: "hidden" }}>
      {/* Warm textured paper background */}
      <Img
        src={staticFile(KG_BG_PAPER)}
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

      {/* Thin editorial border */}
      <div
        style={{
          position: "absolute",
          top: 40,
          right: 40,
          bottom: 40,
          left: 40,
          border: `1.5px solid ${KG_COLORS.border}`,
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
            backgroundColor: KG_COLORS.sage,
          }}
        />
      </div>

      {/* Primary Narration Audio */}
      <Audio src={staticFile(KG_AUDIO_FILE)} volume={1} />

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
      {absTimeSec < KG_SCENES.scene0.endSec + 0.45 && <Scene0Hook absTimeSec={absTimeSec} />}
      {absTimeSec >= KG_SCENES.scene1.startSec - 0.1 &&
        absTimeSec < KG_SCENES.scene1.endSec + 0.45 && <Scene1RujukanBadar absTimeSec={absTimeSec} />}
      {absTimeSec >= KG_SCENES.scene2.startSec - 0.1 &&
        absTimeSec < KG_SCENES.scene2.endSec + 0.45 && <Scene2KonteksMadinah absTimeSec={absTimeSec} />}
      {absTimeSec >= KG_SCENES.scene3.startSec - 0.1 &&
        absTimeSec < KG_SCENES.scene3.endSec + 0.45 && <Scene3HitunganPerak absTimeSec={absTimeSec} />}
      {absTimeSec >= KG_SCENES.scene4.startSec - 0.1 &&
        absTimeSec < KG_SCENES.scene4.endSec + 0.45 && (
          <Scene4RealitasIndonesia absTimeSec={absTimeSec} />
        )}
      {absTimeSec >= KG_SCENES.scene5.startSec - 0.1 &&
        absTimeSec < KG_SCENES.scene5.endSec + 0.45 && (
          <Scene5TigaKebocoran absTimeSec={absTimeSec} />
        )}
      {absTimeSec >= KG_SCENES.scene6.startSec - 0.1 && <Scene6Penutup absTimeSec={absTimeSec} />}

      {/* Floating Hybrid F4 subtitle — strictly HIDDEN on cards/tasyjir/kitab/data/checklist */}
      <ProgressiveSubtitle words={TRANSCRIPT} absTimeSec={absTimeSec} />

      {/* Subtle text watermark centered cleanly below subtitle line */}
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
          color: KG_COLORS.primary,
          opacity: 0.42,
          pointerEvents: "none",
          zIndex: 60,
        }}
      >
        a.afauzann
      </div>
    </AbsoluteFill>
  );
};
