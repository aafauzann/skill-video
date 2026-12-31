import React from "react";
import { SM_COLORS, SM_KITAB, SM_SCENES, SM_TRIGGERS } from "../constants";
import { ArabicVerseBox } from "../components/ArabicVerseBox";
import { KitabReferenceCard } from "../components/KitabReferenceCard";
import { TasyjirNode } from "../components/TasyjirTree";
import { BatasTasyabbuhSvg } from "../svg/BatasTasyabbuhSvg";
import { BeatStage, SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

/**
 * Beat 6A (255.32..267.4s): HUGE 820px animated justice scale & compass (subtitle ON).
 * Beat 6B (267.4..277.8s): FULL-STAGE HR. Abu Dawud (70px Amiri, subtitle OFF).
 * Beat 6C (277.8..289.2s): Full-width Hasyiyah Al-Bajuri KitabShowcase V2 (subtitle OFF).
 * Beat 6D (289.2..302.18s): Bold full-width MUBAH vs HARAM boundary cards (subtitle OFF).
 */
export const Scene6Tasyabbuh: React.FC<Props> = ({ absTimeSec }) => {
  const { startSec, endSec } = SM_SCENES.scene6;
  const inKitab = absTimeSec >= 277.8 && absTimeSec < 289.2;

  return (
    <>
      <SceneShell
        absTimeSec={absTimeSec}
        startSec={startSec}
        endSec={endSec}
        kicker="BABAK 6 • GARIS BATAS SYARIAT"
        title={inKitab ? undefined : "Menghindari Tasyabbuh"}
        reserveSubtitle={absTimeSec < 267.4}
      >
        {/* Beat 6A: Huge animated rocking scale & compass */}
        <BeatStage absTimeSec={absTimeSec} startSec={startSec} endSec={267.5}>
          <BatasTasyabbuhSvg absTimeSec={absTimeSec} startSec={startSec} size={840} />
        </BeatStage>

        {/* Beat 6B: Full-stage HR. Abu Dawud */}
        <BeatStage absTimeSec={absTimeSec} startSec={267.4} endSec={277.9}>
          <ArabicVerseBox
            label="HR. ABU DAWUD"
            arabic="مَنْ تَشَبَّهَ بِقَوْمٍ فَهُوَ مِنْهُمْ"
            translation="Barang siapa menyerupai suatu kaum, maka ia termasuk bagian dari mereka."
            absTimeSec={absTimeSec}
            enterSec={267.45}
            highlightStartSec={SM_TRIGGERS.s6HadisStart}
            highlightEndSec={SM_TRIGGERS.s6HadisEnd}
            showTranslationSec={SM_TRIGGERS.s6Translation}
          />
        </BeatStage>

        {/* Beat 6D: Bold stacked full-width boundary barrier */}
        <BeatStage absTimeSec={absTimeSec} startSec={289.2} endSec={endSec}>
          <TasyjirNode
            kicker="DIPERBOLEHKAN"
            title="Administrasi & Teknis"
            subtitle="Menggunakan tanggal Masehi untuk pekerjaan, surat-menyurat, & transaksi"
            badge="MUBAH"
            badgeColor={SM_COLORS.sage}
            absTimeSec={absTimeSec}
            triggerSec={289.3}
            tone="sage"
          />

          <div
            style={{
              width: 820,
              height: 6,
              borderRadius: 3,
              background: `linear-gradient(90deg, ${SM_COLORS.sage}, ${SM_COLORS.gold}, ${SM_COLORS.brick})`,
            }}
          />

          <TasyjirNode
            kicker="GARIS BATAS YANG DILARANG"
            title="Ritual & Syiar Agama Lain"
            subtitle="Ikut merayakan, hura-hura, kemaksiatan, atau ritual bukan syariat Islam"
            badge="HARAM • TASYABBUH"
            badgeColor={SM_COLORS.brick}
            absTimeSec={absTimeSec}
            triggerSec={293.5}
            tone="brick"
          />
        </BeatStage>
      </SceneShell>

      {/* Beat 6C: Full-width Hasyiyah Al-Bajuri KitabShowcase V2 on full canvas */}
      {absTimeSec < 289.3 && (
        <KitabReferenceCard
          kitab={SM_KITAB.bajuri}
          absTimeSec={absTimeSec}
          enterSec={SM_TRIGGERS.s6BajuriCard - 1.8}
          exitSec={289.2}
        />
      )}
    </>
  );
};
