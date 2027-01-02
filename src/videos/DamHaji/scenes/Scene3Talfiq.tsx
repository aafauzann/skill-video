import React from "react";
import { DH_COLORS, DH_SCENES, DH_TRIGGERS } from "../constants";
import { BeatStage, SceneShell } from "../components/SceneShell";
import { KitabTextCard } from "../components/KitabTextCard";
import { TasyjirNode } from "../components/TasyjirTree";

export const Scene3Talfiq: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { startSec, endSec } = DH_SCENES.scene3;

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="BAGIAN 3"
      title="Membongkar Celah Talfiq Madzhab"
      reserveSubtitle={absTimeSec < DH_TRIGGERS.s3Dusuqi}
    >
      {/* Beat 1: Intro Talfiq */}
      <BeatStage absTimeSec={absTimeSec} startSec={226.56} endSec={236.5}>
        <div style={{ width: 920 }}>
          <TasyjirNode
            kicker="PERTANYAAN KRITIS"
            title="Bolehkah talfiq (menggabungkan pendapat madzhab) agar dam disembelih di Indonesia?"
            tone="gold"
            absTimeSec={absTimeSec}
            triggerSec={227.5}
          />
        </div>
      </BeatStage>

      {/* Beat 2: Hasyiyah ad-Dusuqi Juz 1 hlm. 20 */}
      <BeatStage absTimeSec={absTimeSec} startSec={236.5} endSec={245.7}>
        <KitabTextCard
          badge="RUJUKAN KITAB • MALIKI"
          kitabArabic="حاشية الدسوقي"
          kitabLatin="Hasyiyah ad-Dusuqi"
          author="Imam ad-Dusuqi (w. 1230 H)"
          pageLabel="Juz 1 • hlm. 20"
          coverColor="#5C2F2B"
          lines={[
            {
              text: "شَرْطُ التَّلْفِيقِ فِي الْعِبَادَاتِ",
              startSec: 237.8,
              endSec: 241.8,
            },
            {
              text: "أَلَّا يُذْهِبَ حِكْمَةَ الشَّرِيعَةِ",
              startSec: 242.0,
              endSec: 245.1,
            },
          ]}
          fontSize={44}
          translation="Menukil kelonggaran talfiq dalam ibadah selama tidak menghilangkan hikmah syariat."
          translationSec={240.9}
          absTimeSec={absTimeSec}
          enterSec={DH_TRIGGERS.s3Dusuqi}
        />
      </BeatStage>

      {/* Beat 3: Ad-Durar al-Bahiyyah — Ibadah Mahdhah vs Maliyah */}
      <BeatStage absTimeSec={absTimeSec} startSec={245.7} endSec={265.8}>
        <KitabTextCard
          badge="KAIDAH • SYAIKH USAMAH"
          kitabArabic="الدرر البهية"
          kitabLatin="Ad-Durar al-Bahiyyah"
          author="Syaikh Usamah"
          pageLabel="Mahdhah vs Maliyah"
          coverColor="#3A3E59"
          lines={[
            {
              text: "النَّوْعُ الْأَوَّلُ الْعِبَادَةُ الْمَحْضَةُ",
              startSec: DH_TRIGGERS.s3DurarL1Start,
              endSec: DH_TRIGGERS.s3DurarL1End,
            },
            {
              text: "أَمَّا الْعِبَادَةُ الْمَالِيَّةُ",
              startSec: DH_TRIGGERS.s3DurarL2Start,
              endSec: DH_TRIGGERS.s3DurarL2End,
            },
            {
              text: "فَيَجِبُ التَّشْدِيدُ فِيهَا احْتِيَاطًا",
              startSec: DH_TRIGGERS.s3DurarL3Start,
              endSec: DH_TRIGGERS.s3DurarL3End,
            },
            {
              text: "خَشْيَةَ ضَيَاعِ حُقُوقِ الْفُقَرَاءِ",
              startSec: DH_TRIGGERS.s3DurarL4Start,
              endSec: DH_TRIGGERS.s3DurarL4End,
            },
          ]}
          fontSize={42}
          translation="Ibadah maliyah wajib diperketat demi kehati-hatian agar hak fakir miskin tidak hilang."
          translationSec={258.2}
          stampText={absTimeSec >= DH_TRIGGERS.s3DurarBadge ? "Dam Tamattu' = Ibadah Maliyah" : undefined}
          stampColor={DH_COLORS.sage}
          stampSec={DH_TRIGGERS.s3DurarBadge}
          absTimeSec={absTimeSec}
          enterSec={DH_TRIGGERS.s3Durar}
        />
      </BeatStage>

      {/* Beat 4: Busyral Karim hlm. 110 */}
      <BeatStage absTimeSec={absTimeSec} startSec={265.8} endSec={276.6}>
        <KitabTextCard
          badge="RUJUKAN KITAB • SYAFI'I"
          kitabArabic="بشرى الكريم"
          kitabLatin="Busyral Karim"
          author="Syaikh Sa'id Ba'asyin"
          pageLabel="hlm. 110"
          coverColor="#254E46"
          lines={[
            {
              text: "فَيَجُوزُ تَقْدِيمُ دَمِ التَّمَتُّعِ لَا صَوْمِهِ",
              startSec: DH_TRIGGERS.s3BusyralL1Start,
              endSec: DH_TRIGGERS.s3BusyralL1End,
            },
            {
              text: "عَلَى الْإِحْرَامِ بِالْحَجِّ",
              startSec: DH_TRIGGERS.s3BusyralL2Start,
              endSec: DH_TRIGGERS.s3BusyralL2End,
            },
          ]}
          fontSize={44}
          translation="Boleh mendahulukan dam tamattu' (bukan puasanya) sebelum ihram haji."
          translationSec={270.4}
          absTimeSec={absTimeSec}
          enterSec={DH_TRIGGERS.s3Busyral}
        />
      </BeatStage>

      {/* Beat 5: Fatawa al-Lajnah ad-Da'imah Juz 2 hlm. 649 */}
      <BeatStage absTimeSec={absTimeSec} startSec={276.6} endSec={endSec}>
        <KitabTextCard
          badge="FATWA ULAMA"
          kitabArabic="فتاوى اللجنة الدائمة"
          kitabLatin="Fatawa al-Lajnah ad-Da'imah"
          author="Al-Lajnah ad-Da'imah"
          pageLabel="Juz 2 • hlm. 649"
          coverColor="#3D4F3C"
          lines={[
            {
              text: "وَهٰذَا الدَّمُ مِنَ الْعِبَادَاتِ الْمَالِيَّةِ",
              startSec: DH_TRIGGERS.s3LajnahL1Start,
              endSec: DH_TRIGGERS.s3LajnahL1End,
            },
            {
              text: "الَّتِي تَدْخُلُهَا النِّيَابَةُ",
              startSec: DH_TRIGGERS.s3LajnahL2Start,
              endSec: DH_TRIGGERS.s3LajnahL2End,
            },
          ]}
          fontSize={44}
          translation="Dam ini termasuk ibadah maliyah yang dapat diwakilkan (niyabah)."
          translationSec={DH_TRIGGERS.s3Simpulan}
          stampText={absTimeSec >= 290.2 ? "Talfiq ≠ Pindah Tempat" : undefined}
          stampSubtext="Status maliyah justru memperketat hak mustahik"
          stampColor={DH_COLORS.brick}
          stampSec={290.2}
          absTimeSec={absTimeSec}
          enterSec={DH_TRIGGERS.s3Lajnah}
        />
      </BeatStage>
    </SceneShell>
  );
};
