import React from "react";
import { DH_COLORS, DH_SCENES, DH_TRIGGERS } from "../constants";
import { BeatStage, SceneShell } from "../components/SceneShell";
import { KitabTextCard } from "../components/KitabTextCard";
import { TasyjirNode } from "../components/TasyjirTree";

export const Scene2UzurRealita: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { startSec, endSec } = DH_SCENES.scene2;

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="BAGIAN 2"
      title="Kapan Boleh Pindah & Uji Realita"
      reserveSubtitle={absTimeSec < DH_TRIGGERS.s2KasyafUzur}
    >
      {/* Beat 1: Question intro */}
      <BeatStage absTimeSec={absTimeSec} startSec={147.48} endSec={155.9}>
        <div style={{ width: 920 }}>
          <TasyjirNode
            kicker="PERTANYAAN"
            title="Apakah syariat menutup mata bila memang ada kesulitan?"
            badge="TIDAK"
            badgeColor={DH_COLORS.sage}
            tone="gold"
            absTimeSec={absTimeSec}
            triggerSec={148.0}
          />
        </div>
      </BeatStage>

      {/* Beat 2: Kasyaf al-Qina' Juz 2 hlm. 535 — Uzur */}
      <BeatStage absTimeSec={absTimeSec} startSec={155.9} endSec={166.0}>
        <KitabTextCard
          badge="UZUR SYAR'I • HANBALI"
          kitabArabic="كشاف القناع"
          kitabLatin="Kasyaf al-Qina'"
          author="Imam al-Buhuti (w. 1051 H)"
          pageLabel="Juz 2 • hlm. 535"
          coverColor="#1F4438"
          lines={[
            {
              text: "وَجَازَتْ تَفْرِقَتُهُ إِذَا عَجَزَ عَنْ إِيصَالِهِ بِنَفْسِهِ",
              startSec: DH_TRIGGERS.s2KasyafUzurL1Start,
              endSec: DH_TRIGGERS.s2KasyafUzurL1End,
            },
            {
              text: "أَوْ بِمَنْ يُرْسِلُهُ مَعَهُ حَيْثُ نَحَرَهُ",
              startSec: DH_TRIGGERS.s2KasyafUzurL2Start,
              endSec: DH_TRIGGERS.s2KasyafUzurL2End,
            },
          ]}
          fontSize={40}
          translation="Boleh membagikannya di tempat ia menyembelih bila tidak mampu menyampaikannya sendiri atau lewat utusan."
          translationSec={160.2}
          absTimeSec={absTimeSec}
          enterSec={DH_TRIGGERS.s2KasyafUzur}
        />
      </BeatStage>

      {/* Beat 3: Mathalib Uli an-Nuha Juz 2 hlm. 366-367 */}
      <BeatStage absTimeSec={absTimeSec} startSec={166.0} endSec={184.5}>
        <KitabTextCard
          badge="RUJUKAN KITAB • HANBALI"
          kitabArabic="مطالب أولي النهى"
          kitabLatin="Mathalib Uli an-Nuha"
          author="Ar-Ruhaibani (w. 1243 H)"
          pageLabel="Juz 2 • hlm. 366–367"
          coverColor="#2C4257"
          lines={[
            {
              text: "وَلِعَجْزٍ عَنْ إِيصَالِهِ",
              startSec: DH_TRIGGERS.s2MathalibL1Start,
              endSec: DH_TRIGGERS.s2MathalibL1End,
            },
            {
              text: "أَيْ مَا وَجَبَ ذَبْحُهُ بِالْحَرَمِ",
              startSec: DH_TRIGGERS.s2MathalibL2Start,
              endSec: DH_TRIGGERS.s2MathalibL2End,
            },
            {
              text: "لِلْحَرَمِ حَتَّى بِوَكِيلِهِ",
              startSec: DH_TRIGGERS.s2MathalibL3Start,
              endSec: DH_TRIGGERS.s2MathalibL3End,
            },
            {
              text: "يَنْحَرُهُ حَيْثُ قَدَرَ",
              startSec: DH_TRIGGERS.s2MathalibL4Start,
              endSec: DH_TRIGGERS.s2MathalibL4End,
            },
          ]}
          fontSize={42}
          translation="Meskipun dengan perantara wakilnya — hanya bila gagal total, barulah disembelih di tempat ia mampu."
          translationSec={DH_TRIGGERS.s2WakilNote}
          absTimeSec={absTimeSec}
          enterSec={DH_TRIGGERS.s2Mathalib}
        />
      </BeatStage>

      {/* Beat 4: Uzur Lama vs Kondisi Modern */}
      <BeatStage absTimeSec={absTimeSec} startSec={184.5} endSec={204.6}>
        <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 22 }}>
          <TasyjirNode
            kicker="CONTOH UZUR KLASIK"
            title="Hadyu hampir mati di perjalanan atau pelanggaran ihram di tengah jalan"
            tone="brick"
            absTimeSec={absTimeSec}
            triggerSec={DH_TRIGGERS.s2Realita}
          />
          <TasyjirNode
            kicker="REALITA HARI INI"
            title="Akses Penyampaian Terbuka Luas"
            subtitle="Transportasi modern • Sistem perwakilan (wakalah) • Proyek Adahi Pemerintah Arab Saudi"
            badge="BUKAN KONDISI 'AJZ (TIDAK MAMPU)"
            badgeColor={DH_COLORS.sage}
            tone="sage"
            absTimeSec={absTimeSec}
            triggerSec={DH_TRIGGERS.s2Modern}
          />
        </div>
      </BeatStage>

      {/* Beat 5: Al-Inshaf Juz 8 hlm. 440 */}
      <BeatStage absTimeSec={absTimeSec} startSec={204.6} endSec={endSec}>
        <KitabTextCard
          badge="DEFINISI • HANBALI"
          kitabArabic="الإنصاف"
          kitabLatin="Al-Inshaf"
          author="Al-Mardawi (w. 885 H)"
          pageLabel="Juz 8 • hlm. 440"
          coverColor="#4B352A"
          lines={[
            {
              text: "مَسَاكِينُ الْحَرَمِ مَنْ كَانَ فِيهِ مِنْ أَهْلِهِ",
              startSec: DH_TRIGGERS.s2InshafL1Start,
              endSec: DH_TRIGGERS.s2InshafL1End,
            },
            {
              text: "وَمَنْ وَرَدَ إِلَيْهِ مِنَ الْحُجَّاجِ وَغَيْرِهِمْ",
              startSec: DH_TRIGGERS.s2InshafL2Start,
              endSec: DH_TRIGGERS.s2InshafL2End,
            },
          ]}
          fontSize={40}
          translation="Miskin Tanah Haram mencakup penduduk lokal maupun jamaah haji dan selainnya yang datang ke sana."
          translationSec={DH_TRIGGERS.s2InshafNote}
          stampText={absTimeSec >= 221.6 ? "Surplus ≠ Tidak Mampu" : undefined}
          stampSubtext="Daging berlebih bukan alasan memindahkan tempat"
          stampColor={DH_COLORS.sage}
          stampSec={221.6}
          absTimeSec={absTimeSec}
          enterSec={DH_TRIGGERS.s2Inshaf}
        />
      </BeatStage>
    </SceneShell>
  );
};
