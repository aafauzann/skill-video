import React from "react";
import { SM_COLORS, SM_KITAB, SM_SCENES, SM_TRIGGERS } from "../constants";
import { ArabicVerseBox } from "../components/ArabicVerseBox";
import { KitabReferenceCard } from "../components/KitabReferenceCard";
import { TasyjirNode } from "../components/TasyjirTree";
import { KurmaRuthabSvg } from "../svg/KurmaRuthabSvg";
import { BeatStage, SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

/**
 * Beat 3A (115.16..142.4s): Giant comparison "1 Jan = Senat Romawi ≠ Lahir Nabi Isa a.s."
 * Beat 3B (142.4..161.2s): FULL-STAGE QS. Maryam: 25 (60px Amiri, subtitle OFF).
 * Beat 3C (161.2..169.3s): HUGE 850px animated swaying palm tree & falling ruthab! (subtitle ON).
 * Beat 3D (169.3..177.8s): Bold season comparison cards (Agu–Sep ✓ vs Des–Jan ✗, subtitle OFF).
 * Beat 3E (177.8..184.06s): Full-width Tafsir Al-Maraghi KitabShowcase V2! (subtitle OFF).
 */
export const Scene3Kurma: React.FC<Props> = ({ absTimeSec }) => {
  const { startSec, endSec } = SM_SCENES.scene3;
  const showSubtitle = (absTimeSec >= 115.16 && absTimeSec < 119.5) || (absTimeSec >= 136.2 && absTimeSec < 142.4) || (absTimeSec >= 161.2 && absTimeSec < 169.3);

  return (
    <>
      <SceneShell
        absTimeSec={absTimeSec}
        startSec={startSec}
        endSec={endSec}
        kicker="BABAK 3 • SEJARAH & ISYARAT AL-QUR'AN"
        title={absTimeSec >= 177.8 ? undefined : "1 Januari Bukan Lahir Nabi Isa a.s."}
        reserveSubtitle={showSubtitle}
      >
        {/* Beat 3A: Bold Roman Senate vs Birth Date stamp */}
        <BeatStage absTimeSec={absTimeSec} startSec={startSec} endSec={142.5}>
          <TasyjirNode
            kicker="1 JANUARI"
            title="Awal Senat Romawi"
            subtitle="Ditetapkan sebagai awal tahun sipil bangsa Romawi — bukan catatan kelahiran Nabi Isa a.s."
            badge={absTimeSec >= SM_TRIGGERS.s3NotJan1 ? "BUKAN HARI LAHIR" : undefined}
            badgeColor={SM_COLORS.brick}
            absTimeSec={absTimeSec}
            triggerSec={startSec + 0.3}
            tone="brick"
          />
          {absTimeSec >= SM_TRIGGERS.s3Mismatch - 0.5 && (
            <TasyjirNode
              kicker="CATATAN SEJARAH & PENELITI"
              title="Selisih Beberapa Tahun"
              subtitle="Perhitungan tahun 1 M oleh Dionysius Exiguus sendiri dinilai meleset beberapa tahun"
              absTimeSec={absTimeSec}
              triggerSec={SM_TRIGGERS.s3Mismatch - 0.5}
              tone="gold"
            />
          )}
        </BeatStage>

        {/* Beat 3B: Full-stage QS. Maryam: 25 */}
        <BeatStage absTimeSec={absTimeSec} startSec={142.4} endSec={161.3}>
          <ArabicVerseBox
            label="QS. MARYAM: 25"
            arabic="وَهُزِّي إِلَيْكِ بِجِذْعِ النَّخْلَةِ تُسَاقِطْ عَلَيْكِ رُطَبًا جَنِيًّا"
            translation="Goyanglah pangkal pohon kurma itu ke arahmu, niscaya pohon itu akan menggugurkan buah kurma yang masak lagi segar."
            absTimeSec={absTimeSec}
            enterSec={SM_TRIGGERS.s3AyahLabel}
            highlightStartSec={SM_TRIGGERS.s3AyahStart}
            highlightEndSec={SM_TRIGGERS.s3AyahEnd}
            showTranslationSec={SM_TRIGGERS.s3Translation}
          />
        </BeatStage>

        {/* Beat 3C: HUGE 850px swaying palm with falling golden ruthab */}
        <BeatStage absTimeSec={absTimeSec} startSec={161.2} endSec={169.4}>
          <KurmaRuthabSvg absTimeSec={absTimeSec} startSec={161.2} size={860} />
        </BeatStage>

        {/* Beat 3D: Bold season comparison */}
        <BeatStage absTimeSec={absTimeSec} startSec={169.3} endSec={177.9}>
          <TasyjirNode
            kicker="PANEN RUTHAB PALESTINA"
            title="Agustus – September"
            subtitle="Buah kurma masak segar (ruthab) secara alami hanya panen di puncak musim panas"
            badge="MUSIM PANAS ✓"
            badgeColor={SM_COLORS.sage}
            absTimeSec={absTimeSec}
            triggerSec={169.35}
            tone="sage"
          />
          <TasyjirNode
            kicker="AKHIR DESEMBER – JANUARI"
            title="Puncak Musim Dingin"
            subtitle="Bukan musim alami pohon kurma berbuah segar di kawasan Palestina"
            badge="MUSIM DINGIN ✗"
            badgeColor={SM_COLORS.brick}
            absTimeSec={absTimeSec}
            triggerSec={170.3}
            tone="brick"
          />
        </BeatStage>
      </SceneShell>

      {/* Beat 3E: Full-width Tafsir Al-Maraghi KitabShowcase V2 on full canvas */}
      <KitabReferenceCard
        kitab={SM_KITAB.maraghi}
        absTimeSec={absTimeSec}
        enterSec={SM_TRIGGERS.s3MaraghiCard}
        exitSec={endSec - 0.1}
      />
    </>
  );
};
