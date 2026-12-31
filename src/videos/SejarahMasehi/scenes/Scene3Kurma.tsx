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
 * V3 Scene 3 (126.14..197.42s):
 * Beat 3A (126.14..148.4s): Bold Roman Senate vs Birth Date stamp (subtitle OFF).
 * Beat 3B (148.4..155.0s): Swaying palm transition (subtitle ON).
 * Beat 3C (155.0..173.9s): Full-stage QS. Maryam: 25 with SEQUENTIAL 2-LINE RTL stabilo! (subtitle OFF).
 * Beat 3D (173.9..182.3s): HUGE 860px swaying palm with falling ruthab (subtitle ON).
 * Beat 3E (182.3..190.4s): Bold Agu-Sep vs Des-Jan cards (subtitle OFF).
 * Beat 3F (190.4..197.42s): Full-width Tafsir Al-Maraghi KitabShowcase (outside SceneShell!).
 */
export const Scene3Kurma: React.FC<Props> = ({ absTimeSec }) => {
  const { startSec, endSec } = SM_SCENES.scene3;
  const showSubtitle =
    (absTimeSec >= 148.4 && absTimeSec < 155.0) || (absTimeSec >= 173.9 && absTimeSec < 182.3);

  return (
    <>
      <SceneShell
        absTimeSec={absTimeSec}
        startSec={startSec}
        endSec={endSec}
        kicker="BABAK 3 • SEJARAH & ISYARAT AL-QUR'AN"
        title={absTimeSec >= 190.4 ? undefined : "1 Januari Bukan Lahir Nabi Isa a.s."}
        reserveSubtitle={showSubtitle}
      >
        <BeatStage absTimeSec={absTimeSec} startSec={startSec} endSec={148.55}>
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

        <BeatStage absTimeSec={absTimeSec} startSec={148.4} endSec={155.15}>
          <KurmaRuthabSvg absTimeSec={absTimeSec} startSec={148.4} size={820} />
        </BeatStage>

        <BeatStage absTimeSec={absTimeSec} startSec={155.0} endSec={174.05}>
          <ArabicVerseBox
            label="QS. MARYAM: 25"
            lines={[
              { text: "وَهُزِّي إِلَيْكِ بِجِذْعِ النَّخْلَةِ", startSec: 158.8, endSec: 161.8 },
              { text: "تُسَاقِطْ عَلَيْكِ رُطَبًا جَنِيًّا", startSec: 161.8, endSec: 164.75 },
            ]}
            fontSize={58}
            translation="Goyanglah pangkal pohon kurma itu ke arahmu, niscaya pohon itu akan menggugurkan buah kurma yang masak lagi segar."
            absTimeSec={absTimeSec}
            enterSec={SM_TRIGGERS.s3AyahLabel}
            highlightStartSec={SM_TRIGGERS.s3AyahStart}
            highlightEndSec={SM_TRIGGERS.s3AyahEnd}
            showTranslationSec={SM_TRIGGERS.s3Translation}
          />
        </BeatStage>

        <BeatStage absTimeSec={absTimeSec} startSec={173.9} endSec={182.45}>
          <KurmaRuthabSvg absTimeSec={absTimeSec} startSec={173.9} size={860} />
        </BeatStage>

        <BeatStage absTimeSec={absTimeSec} startSec={182.3} endSec={190.55}>
          <TasyjirNode
            kicker="PANEN RUTHAB PALESTINA"
            title="Agustus – September"
            subtitle="Buah kurma masak segar (ruthab) secara alami hanya panen di puncak musim panas"
            badge="MUSIM PANAS ✓"
            badgeColor={SM_COLORS.sage}
            absTimeSec={absTimeSec}
            triggerSec={182.35}
            tone="sage"
          />
          <TasyjirNode
            kicker="AKHIR DESEMBER – JANUARI"
            title="Puncak Musim Dingin"
            subtitle="Bukan musim alami pohon kurma berbuah segar di kawasan Palestina"
            badge="MUSIM DINGIN ✗"
            badgeColor={SM_COLORS.brick}
            absTimeSec={absTimeSec}
            triggerSec={183.3}
            tone="brick"
          />
        </BeatStage>
      </SceneShell>

      <KitabReferenceCard
        kitab={SM_KITAB.maraghi}
        absTimeSec={absTimeSec}
        enterSec={SM_TRIGGERS.s3MaraghiCard}
        exitSec={endSec - 0.1}
      />
    </>
  );
};
