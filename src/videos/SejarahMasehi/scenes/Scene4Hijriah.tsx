import React from "react";
import { SM_COLORS, SM_KITAB, SM_SCENES, SM_TRIGGERS } from "../constants";
import { ArabicVerseBox } from "../components/ArabicVerseBox";
import { KitabReferenceCard } from "../components/KitabReferenceCard";
import { AnimatedBranch, TasyjirNode } from "../components/TasyjirTree";
import { HilalHijriahSvg } from "../svg/HilalHijriahSvg";
import { BeatStage, SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

/**
 * Beat 4A (184.06..197.8s): FULL-STAGE QS. At-Taubah: 36 (subtitle OFF).
 * Beat 4B (197.8..209.4s): HUGE 850px Masjid Nabawi night skyline & pulsing hilal (subtitle ON).
 * Beat 4C (209.4..216.0s): Full-width Fath Al-Bari KitabShowcase V2 (subtitle OFF).
 * Beat 4D (216.0..219.96s): Bold 3-step vertical Tasyjir Umar r.a. → Hijrah → 1 Muharram (subtitle OFF).
 */
export const Scene4Hijriah: React.FC<Props> = ({ absTimeSec }) => {
  const { startSec, endSec } = SM_SCENES.scene4;
  const inKitab = absTimeSec >= 209.4 && absTimeSec < 216.0;

  return (
    <>
      <SceneShell
        absTimeSec={absTimeSec}
        startSec={startSec}
        endSec={endSec}
        kicker="BABAK 4 • KALENDER QAMARIYAH"
        title={inKitab ? undefined : "Lahirnya Kalender Hijriah"}
        reserveSubtitle={absTimeSec >= 197.8 && absTimeSec < 209.4}
      >
        {/* Beat 4A: Full-stage QS. At-Taubah: 36 */}
        <BeatStage absTimeSec={absTimeSec} startSec={startSec} endSec={197.9}>
          <ArabicVerseBox
            label="QS. AT-TAUBAH: 36"
            arabic="إِنَّ عِدَّةَ الشُّهُورِ عِندَ اللَّهِ اثْنَا عَشَرَ شَهْرًا فِي كِتَابِ اللَّهِ"
            translation="Sesungguhnya bilangan bulan di sisi Allah ialah dua belas bulan dalam ketetapan Allah."
            absTimeSec={absTimeSec}
            enterSec={startSec + 0.5}
            highlightStartSec={SM_TRIGGERS.s4AyahStart}
            highlightEndSec={SM_TRIGGERS.s4AyahEnd}
            showTranslationSec={194.5}
          />
        </BeatStage>

        {/* Beat 4B: HUGE atmospheric Masjid Nabawi & Hilal night sky */}
        <BeatStage absTimeSec={absTimeSec} startSec={197.8} endSec={209.5}>
          <HilalHijriahSvg absTimeSec={absTimeSec} startSec={197.8} size={860} />
        </BeatStage>

        {/* Beat 4D: Bold 3-step Tasyjir */}
        <BeatStage absTimeSec={absTimeSec} startSec={216.0} endSec={endSec}>
          <div style={{ position: "relative", width: 920, height: 920 }}>
            <svg
              width={920}
              height={920}
              viewBox="0 0 920 920"
              style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
            >
              <AnimatedBranch x1={460} y1={206} x2={460} y2={316} absTimeSec={absTimeSec} triggerSec={216.7} strokeWidth={6} />
              <AnimatedBranch x1={460} y1={526} x2={460} y2={636} absTimeSec={absTimeSec} triggerSec={SM_TRIGGERS.s4Muharram - 0.5} strokeWidth={6} />
            </svg>

            <div style={{ position: "absolute", top: 10, left: 0, right: 0 }}>
              <TasyjirNode kicker="17 HIJRIAH" title="Musyawarah Umar r.a." subtitle="Para sahabat menyepakati perlunya penanggalan resmi" absTimeSec={absTimeSec} triggerSec={216.05} tone="gold" />
            </div>
            <div style={{ position: "absolute", top: 316, left: 0, right: 0 }}>
              <TasyjirNode kicker="PATOKAN TAHUN" title="Peristiwa Hijrah Nabi ﷺ" subtitle="Pemisah tegas antara kebenaran dan kebatilan" absTimeSec={absTimeSec} triggerSec={216.7} tone="default" />
            </div>
            <div style={{ position: "absolute", top: 636, left: 0, right: 0 }}>
              <TasyjirNode kicker="BULAN PERTAMA" title="1 Muharram" badge="AWAL TAHUN ISLAM" badgeColor={SM_COLORS.sage} absTimeSec={absTimeSec} triggerSec={SM_TRIGGERS.s4Muharram - 0.5} tone="sage" />
            </div>
          </div>
        </BeatStage>
      </SceneShell>

      {/* Beat 4C: Full-width Fath Al-Bari KitabShowcase V2 on full canvas */}
      {absTimeSec < 216.1 && (
        <KitabReferenceCard
          kitab={SM_KITAB.fathulBari}
          absTimeSec={absTimeSec}
          enterSec={SM_TRIGGERS.s4UmarCard}
          exitSec={216.0}
        />
      )}
    </>
  );
};
