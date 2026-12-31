import React from "react";
import { interpolate } from "remotion";
import { SM_COLORS, SM_KITAB, SM_SCENES, SM_TRIGGERS } from "../constants";
import { ArabicVerseBox } from "../components/ArabicVerseBox";
import { KitabReferenceCard } from "../components/KitabReferenceCard";
import { KurmaRuthabSvg } from "../svg/KurmaRuthabSvg";
import { SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

export const Scene3Kurma: React.FC<Props> = ({ absTimeSec }) => {
  const { startSec, endSec } = SM_SCENES.scene3;

  const showKitab = absTimeSec >= SM_TRIGGERS.s3MaraghiCard - 0.1;
  const cmpOpacity = interpolate(
    absTimeSec,
    [SM_TRIGGERS.s3Senate - 0.2, SM_TRIGGERS.s3Senate + 0.4],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const seasonHighlight = interpolate(
    absTimeSec,
    [SM_TRIGGERS.s3AugSep - 0.2, SM_TRIGGERS.s3AugSep + 0.4],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Shrink palm slightly when KitabReferenceCard enters so layout never crowds
  const palmSize = showKitab ? 305 : absTimeSec >= SM_TRIGGERS.s3AyahLabel ? 400 : 450;

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="BABAK 3 • FAKTA SEJARAH & ISYARAT AL-QUR'AN"
      title="1 Januari Bukan Lahirnya Nabi Isa a.s."
    >
      {/* Comparison strip: 1 Jan vs Ruthab Harvest */}
      {!showKitab && (
        <div
          style={{
            display: "flex",
            width: 940,
            gap: 16,
            opacity: Math.max(0.25, cmpOpacity),
          }}
        >
          <div
            style={{
              flex: 1,
              padding: "16px 18px",
              borderRadius: 14,
              backgroundColor: SM_COLORS.paperCard,
              border: `1.8px solid ${SM_COLORS.brick}`,
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 700, color: SM_COLORS.brick, letterSpacing: "0.06em" }}>
              1 JANUARI
            </div>
            <div style={{ fontSize: 25, fontWeight: 800, color: SM_COLORS.primary, marginTop: 4 }}>
              Awal Senat Romawi
            </div>
            <div style={{ fontSize: 18, color: SM_COLORS.primaryMuted, marginTop: 3 }}>
              Puncak musim dingin
            </div>
          </div>

          <div
            style={{
              flex: 1,
              padding: "16px 18px",
              borderRadius: 14,
              backgroundColor: seasonHighlight > 0.2 ? "#EEF3EE" : SM_COLORS.paperCard,
              border: `1.8px solid ${SM_COLORS.olive}`,
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 700, color: SM_COLORS.olive, letterSpacing: "0.06em" }}>
              PANEN RUTHAB
            </div>
            <div style={{ fontSize: 25, fontWeight: 800, color: SM_COLORS.primary, marginTop: 4 }}>
              Musim Panas (Agu–Sep)
            </div>
            <div style={{ fontSize: 18, color: SM_COLORS.primaryMuted, marginTop: 3 }}>
              Kurma matang segar
            </div>
          </div>
        </div>
      )}

      {/* QS. Maryam: 25 */}
      <ArabicVerseBox
        label="QS. MARYAM: 25"
        arabic="وَهُزِّي إِلَيْكِ بِجِذْعِ النَّخْلَةِ تُسَاقِطْ عَلَيْكِ رُطَبًا جَنِيًّا"
        translation="Goyanglah pangkal pohon kurma itu ke arahmu, niscaya ia menggugurkan buah kurma yang masak lagi segar."
        absTimeSec={absTimeSec}
        enterSec={SM_TRIGGERS.s3AyahLabel}
        highlightStartSec={SM_TRIGGERS.s3AyahStart}
        highlightEndSec={SM_TRIGGERS.s3AyahEnd}
        showTranslationSec={SM_TRIGGERS.s3Translation}
        compact
      />

      <KurmaRuthabSvg
        absTimeSec={absTimeSec}
        startSec={startSec + 0.2}
        size={palmSize}
      />

      {/* Tafsir Al-Maraghi Kitab Evidence Card */}
      <KitabReferenceCard
        kitab={SM_KITAB.maraghi}
        absTimeSec={absTimeSec}
        enterSec={SM_TRIGGERS.s3MaraghiCard}
        exitSec={endSec - 0.1}
        compact
      />
    </SceneShell>
  );
};
