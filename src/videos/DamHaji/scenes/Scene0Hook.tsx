import React from "react";
import { DH_COLORS, DH_SCENES, DH_TRIGGERS } from "../constants";
import { BeatStage, SceneShell } from "../components/SceneShell";
import { KitabTextCard } from "../components/KitabTextCard";
import { TasyjirNode } from "../components/TasyjirTree";
import { KaabahHaramSvg, MeatDistributionSvg } from "../svg/Illustrations";

export const Scene0Hook: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { startSec, endSec } = DH_SCENES.scene0;

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="FIKIH HAJI & DAM"
      title="Bolehkah Dam Haji Disembelih di Indonesia?"
      noFadeIn
      reserveSubtitle={absTimeSec < DH_TRIGGERS.s0Fatwa}
    >
      {/* Beat 1: Idul Adha surplus vs shortage */}
      <BeatStage absTimeSec={absTimeSec} startSec={0} endSec={15.5} noFadeIn>
        <MeatDistributionSvg absTimeSec={absTimeSec} />
      </BeatStage>

      {/* Beat 2: Bridge to Dam Haji & Tanah Haram */}
      <BeatStage absTimeSec={absTimeSec} startSec={15.5} endSec={28.8}>
        <KaabahHaramSvg absTimeSec={absTimeSec} />
      </BeatStage>

      {/* Beat 3: Fatwa Dar al-Ifta' Mesir — Kaidah & Ungkapan */}
      <BeatStage absTimeSec={absTimeSec} startSec={28.8} endSec={48.9}>
        <KitabTextCard
          badge="FATWA KONTEMPORER"
          kitabArabic="دار الإفتاء المصرية"
          kitabLatin="Dar al-Ifta' Mesir"
          author="Syaikh Syauqi 'Allam"
          coverColor="#2C4257"
          lines={[
            {
              text: "الْإِنْسَانُ مُقَدَّمٌ عَلَى الْمَكَانِ",
              startSec: DH_TRIGGERS.s0KaidahStart,
              endSec: DH_TRIGGERS.s0KaidahEnd,
            },
            {
              text: "إِنَّ هٰذَا الْإِنْسَانَ بُنْيَانُ اللهِ",
              startSec: DH_TRIGGERS.s0BunyanStart,
              endSec: DH_TRIGGERS.s0BunyanEnd,
            },
          ]}
          fontSize={48}
          translation="Manusia lebih didahulukan daripada tempat — sesungguhnya manusia ini adalah bangunan Allah."
          translationSec={DH_TRIGGERS.s0KaidahTrans}
          absTimeSec={absTimeSec}
          enterSec={DH_TRIGGERS.s0Fatwa}
        />
      </BeatStage>

      {/* Beat 4: Critical Question */}
      <BeatStage absTimeSec={absTimeSec} startSec={48.9} endSec={endSec}>
        <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 24 }}>
          <TasyjirNode
            kicker="TAPI TUNGGU DULU"
            title="Kalimat yang menyentuh tetap wajib diuji dengan dalil."
            tone="gold"
            absTimeSec={absTimeSec}
            triggerSec={49.0}
          />
          <TasyjirNode
            kicker="PERTANYAAN UTAMA"
            title="Cukupkah alasan daging melimpah untuk memindahkan tempat penyembelihan dam?"
            badge="YUK KITA BEDAH"
            badgeColor={DH_COLORS.sage}
            tone="sage"
            absTimeSec={absTimeSec}
            triggerSec={DH_TRIGGERS.s0Question}
          />
        </div>
      </BeatStage>
    </SceneShell>
  );
};
