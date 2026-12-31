import React from "react";
import { SM_KITAB, SM_SCENES, SM_TRIGGERS } from "../constants";
import { ArabicVerseBox } from "../components/ArabicVerseBox";
import { KitabReferenceCard } from "../components/KitabReferenceCard";
import { TasyjirNode } from "../components/TasyjirTree";
import { IbadahMalamSvg } from "../svg/IbadahMalamSvg";
import { BeatStage, SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

/**
 * Beat 7A (302.18..321.2s): HUGE 850px glowing night lantern & Mushaf (subtitle ON).
 * Beat 7B (321.2..334.6s): FULL-STAGE HR. Muslim (70px Amiri, subtitle OFF).
 * Beat 7C (334.6..348.5s): Huge lantern backdrop + calm commentary (subtitle ON).
 * Beat 7D (348.5..355.0s): Full-width Latha'if Al-Ma'arif KitabShowcase V2 (subtitle OFF).
 * Beat 7E (355.0..362.24s): Giant stacked 3-benefit Tasyjir cards (subtitle OFF).
 */
export const Scene7IbadahLalai: React.FC<Props> = ({ absTimeSec }) => {
  const { startSec, endSec } = SM_SCENES.scene7;
  const inKitab = absTimeSec >= 348.5 && absTimeSec < 355.0;
  const showSub =
    (absTimeSec >= startSec && absTimeSec < 321.2) ||
    (absTimeSec >= 334.6 && absTimeSec < 348.5);

  return (
    <>
      <SceneShell
        absTimeSec={absTimeSec}
        startSec={startSec}
        endSec={endSec}
        kicker="BABAK 7 • PELUANG EMAS"
        title={inKitab ? undefined : "Ibadah di Waktu Orang Lain Lalai"}
        reserveSubtitle={showSub}
      >
        {/* Beat 7A: Huge atmospheric glowing lantern & Mushaf */}
        <BeatStage absTimeSec={absTimeSec} startSec={startSec} endSec={321.3}>
          <IbadahMalamSvg absTimeSec={absTimeSec} startSec={startSec} size={860} />
        </BeatStage>

        {/* Beat 7B: Full-stage HR. Muslim */}
        <BeatStage absTimeSec={absTimeSec} startSec={321.2} endSec={334.7}>
          <ArabicVerseBox
            label="HR. MUSLIM"
            arabic="الْعِبَادَةُ فِي الْهَرْجِ كَهِجْرَةٍ إِلَيَّ"
            translation="Beribadah di tengah masa kekacauan dan kelalaian itu pahalanya seperti berhijrah kepada-Ku."
            absTimeSec={absTimeSec}
            enterSec={321.3}
            highlightStartSec={SM_TRIGGERS.s7HadisStart}
            highlightEndSec={SM_TRIGGERS.s7HadisEnd}
            showTranslationSec={SM_TRIGGERS.s7Translation}
          />
        </BeatStage>

        {/* Beat 7C: Lantern returns warmly during Imam An-Nawawi's reflection */}
        <BeatStage absTimeSec={absTimeSec} startSec={334.6} endSec={348.6}>
          <IbadahMalamSvg absTimeSec={absTimeSec} startSec={334.6} size={840} />
        </BeatStage>

        {/* Beat 7E: Giant stacked 3-benefit Tasyjir cards */}
        <BeatStage absTimeSec={absTimeSec} startSec={355.0} endSec={endSec}>
          <TasyjirNode
            kicker="FAEDAH 01"
            title="Dicintai Allah"
            subtitle="Menghidupkan waktu-waktu kelalaian dengan ketaatan"
            absTimeSec={absTimeSec}
            triggerSec={355.05}
            tone="gold"
          />
          <TasyjirNode
            kicker="FAEDAH 02"
            title="Menjaga Keikhlasan"
            subtitle="Amal tersembunyi di saat sepi jauh dari sifat riya'"
            absTimeSec={absTimeSec}
            triggerSec={SM_TRIGGERS.s7Sincere - 0.6}
            tone="sage"
          />
          <TasyjirNode
            kicker="FAEDAH 03"
            title="Penolak Musibah"
            subtitle="Menjadi sebab terhindarnya masyarakat dari bala"
            absTimeSec={absTimeSec}
            triggerSec={SM_TRIGGERS.s7Refusal - 1.0}
            tone="default"
          />
        </BeatStage>
      </SceneShell>

      {/* Beat 7D: Full-width Latha'if Al-Ma'arif KitabShowcase V2 on full canvas */}
      {absTimeSec < 355.1 && (
        <KitabReferenceCard
          kitab={SM_KITAB.lathaif}
          absTimeSec={absTimeSec}
          enterSec={SM_TRIGGERS.s7LathaifCard}
          exitSec={355.0}
        />
      )}
    </>
  );
};
