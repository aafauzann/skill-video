import React from "react";
import { SM_KITAB, SM_SCENES, SM_TRIGGERS } from "../constants";
import { ArabicVerseBox } from "../components/ArabicVerseBox";
import { KitabReferenceCard } from "../components/KitabReferenceCard";
import { IbadahMalamSvg } from "../svg/IbadahMalamSvg";
import { BeatStage, SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

/**
 * V3/V4 Scene 6 (370.88..468.62s): Peluang Emas Ibadah di Waktu Orang Lain Lalai.
 * Subtitle ON only 370.88..382.6s and 426.6..433.8s (pure IbadahMalamSvg beats).
 * Ihya' 'Ulum Ad-Din quote is displayed DIRECTLY on the authentic kitab scan
 * (no typed ArabicVerseBox mimicking the kitab!).
 */
export const Scene6IbadahLalai: React.FC<Props> = ({ absTimeSec }) => {
  const { startSec, endSec } = SM_SCENES.scene6;
  const inKitab =
    (absTimeSec >= SM_TRIGGERS.s6MuslimCard && absTimeSec < 426.65) ||
    absTimeSec >= SM_TRIGGERS.s6IhyaCard;
  const showSub =
    (absTimeSec >= startSec && absTimeSec < 382.6) ||
    (absTimeSec >= 426.6 && absTimeSec < SM_TRIGGERS.s6IhyaCard);

  return (
    <>
      <SceneShell
        absTimeSec={absTimeSec}
        startSec={startSec}
        endSec={endSec}
        kicker="BABAK 6 • PELUANG EMAS"
        title={inKitab ? undefined : "Ibadah di Waktu Orang Lain Lalai"}
        reserveSubtitle={showSub}
      >
        {/* Beat 6A: Atmospheric glowing lantern & Mushaf (subtitle ON) */}
        <BeatStage absTimeSec={absTimeSec} startSec={startSec} endSec={382.75}>
          <IbadahMalamSvg absTimeSec={absTimeSec} startSec={startSec} size={860} />
        </BeatStage>

        {/* Beat 6B: Full-stage HR. Muslim (short Prophetic hadith) */}
        <BeatStage absTimeSec={absTimeSec} startSec={382.6} endSec={396.7}>
          <ArabicVerseBox
            label="HR. MUSLIM • NO. 2948"
            lines={[
              {
                text: "الْعِبَادَةُ فِي الْهَرْجِ كَهِجْرَةٍ إِلَيَّ",
                startSec: SM_TRIGGERS.s6HadisStart,
                endSec: SM_TRIGGERS.s6HadisEnd,
              },
            ]}
            fontSize={64}
            translation="Beribadah di tengah masa kekacauan dan kelalaian itu pahalanya seperti berhijrah kepada-Ku."
            absTimeSec={absTimeSec}
            enterSec={382.75}
            highlightStartSec={SM_TRIGGERS.s6HadisStart}
            highlightEndSec={SM_TRIGGERS.s6HadisEnd}
            showTranslationSec={SM_TRIGGERS.s6HadisTrans}
          />
        </BeatStage>

        {/* Beat 6C: Lantern returns for Imam Al-Ghazali intro (subtitle ON) */}
        <BeatStage absTimeSec={absTimeSec} startSec={426.6} endSec={SM_TRIGGERS.s6IhyaCard + 0.1}>
          <IbadahMalamSvg absTimeSec={absTimeSec} startSec={426.6} size={840} />
        </BeatStage>
      </SceneShell>

      {/* 4 sequential KitabReferenceCards rendered OUTSIDE SceneShell */}
      {absTimeSec < 402.45 && (
        <KitabReferenceCard
          kitab={SM_KITAB.muslim}
          absTimeSec={absTimeSec}
          enterSec={SM_TRIGGERS.s6MuslimCard}
          exitSec={402.35}
        />
      )}
      {absTimeSec >= 402.3 && absTimeSec < 414.35 && (
        <KitabReferenceCard
          kitab={SM_KITAB.syarhMuslim}
          absTimeSec={absTimeSec}
          enterSec={SM_TRIGGERS.s6SyarhMuslimCard}
          exitSec={414.25}
        />
      )}
      {absTimeSec >= 414.2 && absTimeSec < 426.65 && (
        <KitabReferenceCard
          kitab={SM_KITAB.lathaif}
          absTimeSec={absTimeSec}
          enterSec={SM_TRIGGERS.s6LathaifCard}
          exitSec={426.55}
        />
      )}
      {/* Go straight to the authentic Ihya' 'Ulum Ad-Din kitab scan as the narrator recites! */}
      {absTimeSec >= SM_TRIGGERS.s6IhyaCard - 0.1 && (
        <KitabReferenceCard
          kitab={SM_KITAB.ihya}
          absTimeSec={absTimeSec}
          enterSec={SM_TRIGGERS.s6IhyaCard}
          exitSec={endSec - 0.1}
        />
      )}
    </>
  );
};
