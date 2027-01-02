import React from "react";
import { DH_COLORS, DH_SCENES, DH_TRIGGERS } from "../constants";
import { BeatStage, SceneShell } from "../components/SceneShell";
import { KitabTextCard } from "../components/KitabTextCard";
import { TasyjirNode } from "../components/TasyjirTree";
import { HadyuCaravanSvg } from "../svg/Illustrations";

export const Scene4UjiDalil: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { startSec, endSec } = DH_SCENES.scene4;

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="BAGIAN 4"
      title="Menguji Dalil & Meneladani Nabi ﷺ"
      reserveSubtitle={false}
    >
      {/* Beat 1: Intro 2 argumen fatwa Dar al-Ifta' */}
      <BeatStage absTimeSec={absTimeSec} startSec={294.32} endSec={305.3}>
        <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 20 }}>
          <TasyjirNode
            kicker="AUDIT ILMIAH"
            title="Menguji 2 Argumen Utama Fatwa Dar al-Ifta'"
            tone="gold"
            absTimeSec={absTimeSec}
            triggerSec={295.0}
          />
          <TasyjirNode
            kicker="ARGUMEN #1"
            title="Klaim kemaslahatan di luar ketentuan tempat"
            tone="brick"
            absTimeSec={absTimeSec}
            triggerSec={DH_TRIGGERS.s4Uji1}
          />
        </div>
      </BeatStage>

      {/* Beat 2: Uji #1 — Kasyaf al-Qina' Juz 2 hlm. 460 */}
      <BeatStage absTimeSec={absTimeSec} startSec={305.3} endSec={321.1}>
        <KitabTextCard
          badge="UJI #1 • BATAS MASLAHAT"
          kitabArabic="كشاف القناع"
          kitabLatin="Kasyaf al-Qina'"
          author="Imam al-Buhuti (w. 1051 H)"
          pageLabel="Juz 2 • hlm. 460"
          coverColor="#1F4438"
          lines={[
            {
              text: "ثُمَّ مَحِلُّهَا إِلَى الْبَيْتِ الْعَتِيقِ",
              startSec: DH_TRIGGERS.s4Buhuti460Start,
              endSec: DH_TRIGGERS.s4Buhuti460End,
            },
          ]}
          fontSize={52}
          translation="Kemaslahatan bekerja di dalam batas dalil — bukan menggugurkan ketentuan tempat tanpa uzur yang sah."
          translationSec={DH_TRIGGERS.s4Buhuti460Note}
          absTimeSec={absTimeSec}
          enterSec={DH_TRIGGERS.s4Buhuti460}
        />
      </BeatStage>

      {/* Beat 3: Uji #2 — Riwayat "Bunyanullah" & Takhrij al-Kasysyaf Juz 1 hlm. 346 */}
      <BeatStage absTimeSec={absTimeSec} startSec={321.1} endSec={341.0}>
        <KitabTextCard
          badge="UJI #2 • TAKHRIJ HADIS"
          kitabArabic="تخريج الكشاف"
          kitabLatin="Takhrij Ahadits al-Kasysyaf"
          author="Imam az-Zaila'i (w. 762 H)"
          pageLabel="Juz 1 • hlm. 346"
          coverColor="#613630"
          lines={[
            {
              text: "إِنَّ هٰذَا الْإِنْسَانَ بُنْيَانُ اللهِ",
              startSec: DH_TRIGGERS.s4ZailaiL1Start,
              endSec: DH_TRIGGERS.s4ZailaiL1End,
            },
            {
              text: "فَمَلْعُونٌ مَنْ هَدَمَ بُنْيَانَهُ",
              startSec: DH_TRIGGERS.s4ZailaiL2Start,
              endSec: DH_TRIGGERS.s4ZailaiL2End,
            },
          ]}
          fontSize={44}
          translation="Dinilai sangat asing dan lemah untuk mengubah ketetapan nash."
          translationSec={336.8}
          stampText={absTimeSec >= DH_TRIGGERS.s4GharibStamp ? "غَرِيبٌ جِدًّا" : undefined}
          stampSubtext="Sangat Asing & Lemah"
          stampColor={DH_COLORS.brick}
          stampSec={DH_TRIGGERS.s4GharibStamp}
          absTimeSec={absTimeSec}
          enterSec={DH_TRIGGERS.s4Uji2}
        />
      </BeatStage>

      {/* Beat 4: Al-Hawi al-Kabir Juz 2 hlm. 299 — Ijma' */}
      <BeatStage absTimeSec={absTimeSec} startSec={341.0} endSec={354.0}>
        <KitabTextCard
          badge="IJMA' ULAMA • SYAFI'I"
          kitabArabic="الحاوي الكبير"
          kitabLatin="Al-Hawi al-Kabir"
          author="Imam al-Mawardi (w. 450 H)"
          pageLabel="Juz 2 • hlm. 299"
          coverColor="#2E3B4E"
          lines={[
            {
              text: "عَدَمُ جَوَازِ الذَّبْحِ وَالتَّفْرِقَةِ",
              startSec: 347.1,
              endSec: 349.8,
            },
            {
              text: "خَارِجَ الْحَرَمِ — إِجْمَاعًا",
              startSec: 350.0,
              endSec: 353.0,
            },
          ]}
          fontSize={46}
          translation="Menegaskan ketidaksahan penyembelihan & pembagian dam di luar Tanah Haram, serta menukil adanya ijma'."
          translationSec={347.1}
          stampText={absTimeSec >= DH_TRIGGERS.s4IjmaStamp ? "IJMA' ULAMA" : undefined}
          stampColor={DH_COLORS.sage}
          stampSec={DH_TRIGGERS.s4IjmaStamp}
          absTimeSec={absTimeSec}
          enterSec={DH_TRIGGERS.s4Mawardi}
        />
      </BeatStage>

      {/* Beat 5: Teladan Nabi ﷺ — Haji Wada' (Musnad Abi Ya'la 4/93) */}
      <BeatStage absTimeSec={absTimeSec} startSec={354.0} endSec={endSec}>
        <div style={{ width: 920, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <HadyuCaravanSvg absTimeSec={absTimeSec} />
          <TasyjirNode
            kicker="MUSNAD ABI YA'LA • JUZ 4 HLM. 93"
            title="Riwayat Jabir r.a. — Haji Wada'"
            subtitle="Rasulullah ﷺ tetap menuntun 100 ekor unta hadyu bersama para sahabat menuju Tanah Haram."
            badge="TELADAN NABI ﷺ"
            badgeColor={DH_COLORS.sage}
            tone="gold"
            absTimeSec={absTimeSec}
            triggerSec={355.0}
          />
        </div>
      </BeatStage>
    </SceneShell>
  );
};
