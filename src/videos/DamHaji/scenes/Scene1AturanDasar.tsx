import React from "react";
import { DH_COLORS, DH_SCENES, DH_TRIGGERS } from "../constants";
import { BeatStage, SceneShell } from "../components/SceneShell";
import { KitabTextCard } from "../components/KitabTextCard";
import { TasyjirNode } from "../components/TasyjirTree";
import { KaabahHaramSvg } from "../svg/Illustrations";

export const Scene1AturanDasar: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { startSec, endSec } = DH_SCENES.scene1;

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="BAGIAN 1"
      title="Aturan Dasar & Pembedaan Konsep"
      reserveSubtitle={false}
    >
      {/* Beat 1: Chapter intro */}
      <BeatStage absTimeSec={absTimeSec} startSec={64.0} endSec={70.1}>
        <KaabahHaramSvg absTimeSec={absTimeSec} />
      </BeatStage>

      {/* Beat 2: Al-Qur'an — Al-Ma'idah 95 & Al-Hajj 33 */}
      <BeatStage absTimeSec={absTimeSec} startSec={70.1} endSec={87.2}>
        <KitabTextCard
          badge="AL-QUR'AN AL-KARIM"
          kitabArabic="القرآن الكريم"
          kitabLatin="QS. Al-Ma'idah: 95 & Al-Hajj: 33"
          author="Dalil Pokok Tempat Hadyu"
          coverColor="#1F4438"
          lines={[
            {
              text: "هَدْيًا بَالِغَ الْكَعْبَةِ",
              startSec: DH_TRIGGERS.s1MaidahStart,
              endSec: DH_TRIGGERS.s1MaidahEnd,
            },
            {
              text: "ثُمَّ مَحِلُّهَا إِلَى الْبَيْتِ الْعَتِيقِ",
              startSec: DH_TRIGGERS.s1HajjStart,
              endSec: DH_TRIGGERS.s1HajjEnd,
            },
          ]}
          fontSize={52}
          translation="Sebagai hadyu yang sampai ke Ka'bah; kemudian tempat penyembelihannya adalah di sekitar Baitul 'Atiq."
          translationSec={DH_TRIGGERS.s1MaidahTrans}
          absTimeSec={absTimeSec}
          enterSec={DH_TRIGGERS.s1Quran}
        />
      </BeatStage>

      {/* Beat 3: Kasyaf al-Qina' — Peruntukan hadyu (92.44-97.36) */}
      <BeatStage absTimeSec={absTimeSec} startSec={87.2} endSec={98.2}>
        <KitabTextCard
          badge="RUJUKAN KITAB • HANBALI"
          kitabArabic="كشاف القناع"
          kitabLatin="Kasyaf al-Qina'"
          author="Imam al-Buhuti (w. 1051 H)"
          pageLabel="Peruntukan Hadyu"
          coverColor="#1F4438"
          lines={[
            {
              text: "وَكُلُّ هَدْيٍ أَوْ إِطْعَامٍ يَتَعَلَّقُ بِحَرَمٍ أَوْ إِحْرَامٍ",
              startSec: DH_TRIGGERS.s1Kasyaf1L1Start,
              endSec: DH_TRIGGERS.s1Kasyaf1L1End,
            },
            {
              text: "فَهُوَ لِمَسَاكِينِ الْحَرَمِ",
              startSec: DH_TRIGGERS.s1Kasyaf1L2Start,
              endSec: DH_TRIGGERS.s1Kasyaf1L2End,
            },
          ]}
          fontSize={42}
          absTimeSec={absTimeSec}
          enterSec={DH_TRIGGERS.s1Kasyaf1}
        />
      </BeatStage>

      {/* Beat 4: Kasyaf al-Qina' — Kewajiban tempat (100.34-105.76) */}
      <BeatStage absTimeSec={absTimeSec} startSec={98.2} endSec={113.2}>
        <KitabTextCard
          badge="RUJUKAN KITAB • HANBALI"
          kitabArabic="كشاف القناع"
          kitabLatin="Kasyaf al-Qina'"
          author="Imam al-Buhuti (w. 1051 H)"
          pageLabel="Kewajiban Tempat"
          coverColor="#1F4438"
          lines={[
            {
              text: "وَكُلُّ هَدْيٍ قُلْنَا إِنَّهُ لِمَسَاكِينِ الْحَرَمِ",
              startSec: DH_TRIGGERS.s1Kasyaf2Start,
              endSec: DH_TRIGGERS.s1Kasyaf2L1End,
            },
            {
              text: "فَإِنَّهُ يَلْزَمُ ذَبْحُهُ فِي الْحَرَمِ",
              startSec: DH_TRIGGERS.s1Kasyaf2L2Start,
              endSec: DH_TRIGGERS.s1Kasyaf2L2End,
            },
          ]}
          fontSize={44}
          translation="Setiap hadyu yang diperuntukkan bagi fakir miskin Tanah Haram, wajib disembelih di Tanah Haram."
          translationSec={DH_TRIGGERS.s1Kasyaf2Trans}
          absTimeSec={absTimeSec}
          enterSec={98.3}
        />
      </BeatStage>

      {/* Beat 5: Kasyaf al-Qina' Juz 2 hlm. 535 — Penyampaian */}
      <BeatStage absTimeSec={absTimeSec} startSec={113.2} endSec={126.7}>
        <KitabTextCard
          badge="RUJUKAN KITAB • HANBALI"
          kitabArabic="كشاف القناع"
          kitabLatin="Kasyaf al-Qina'"
          author="Imam al-Buhuti (w. 1051 H)"
          pageLabel="Juz 2 • hlm. 535"
          coverColor="#1F4438"
          lines={[
            {
              text: "وَيَلْزَمُهُ تَفْرِقَةُ لَحْمِهِ فِيهِ أَيْ فِي الْحَرَمِ",
              startSec: DH_TRIGGERS.s1Kasyaf535L1Start,
              endSec: DH_TRIGGERS.s1Kasyaf535L1End,
            },
            {
              text: "أَوْ إِطْلَاقُهُ بَعْدَ ذَبْحِهِ لِمَسَاكِينِهِ",
              startSec: DH_TRIGGERS.s1Kasyaf535L2Start,
              endSec: DH_TRIGGERS.s1Kasyaf535L2End,
            },
          ]}
          fontSize={42}
          translation="Wajib membagikan dagingnya di Tanah Haram, atau menyerahkannya setelah disembelih kepada fakir miskinnya."
          translationSec={120.5}
          absTimeSec={absTimeSec}
          enterSec={DH_TRIGGERS.s1Kasyaf535}
        />
      </BeatStage>

      {/* Beat 6: Tasyjir 3 Hal yang Wajib Dipisahkan */}
      <BeatStage absTimeSec={absTimeSec} startSec={126.7} endSec={endSec}>
        <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 20 }}>
          <TasyjirNode
            kicker="POIN 1"
            title="Tempat Penyembelihan"
            subtitle="Tetap di dalam batas Tanah Haram."
            tone="sage"
            absTimeSec={absTimeSec}
            triggerSec={DH_TRIGGERS.s1Poin1}
          />
          <TasyjirNode
            kicker="POIN 2"
            title="Sasaran Distribusi"
            subtitle="Fakir miskin Tanah Haram."
            tone="gold"
            absTimeSec={absTimeSec}
            triggerSec={DH_TRIGGERS.s1Poin2}
          />
          <TasyjirNode
            kicker="POIN 3"
            title="Mekanisme Penyampaian"
            subtitle="Daging dibagikan setelah disembelih di sana, atau hewan diserahkan kepada penduduk Tanah Haram."
            badge={absTimeSec >= DH_TRIGGERS.s1TempatSama ? "TEMPATNYA TETAP SAMA" : undefined}
            badgeColor={DH_COLORS.sage}
            tone="default"
            absTimeSec={absTimeSec}
            triggerSec={DH_TRIGGERS.s1Poin3}
          />
        </div>
      </BeatStage>
    </SceneShell>
  );
};
