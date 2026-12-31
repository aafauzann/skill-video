import React from "react";
import { SM_COLORS, SM_KITAB, SM_SCENES, SM_TRIGGERS } from "../constants";
import { ArabicVerseBox } from "../components/ArabicVerseBox";
import { KitabReferenceCard } from "../components/KitabReferenceCard";
import { AnimatedBranch, TasyjirNode } from "../components/TasyjirTree";
import { HilalHijriahSvg } from "../svg/HilalHijriahSvg";
import { SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

export const Scene4Hijriah: React.FC<Props> = ({ absTimeSec }) => {
  const { startSec, endSec } = SM_SCENES.scene4;
  const showKitab = absTimeSec >= SM_TRIGGERS.s4UmarCard - 0.05;

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="BABAK 4 • KALENDER QAMARIYAH"
      title="Lahirnya Kalender Hijriah"
    >
      <ArabicVerseBox
        label="QS. AT-TAUBAH: 36"
        arabic="إِنَّ عِدَّةَ الشُّهُورِ عِندَ اللَّهِ اثْنَا عَشَرَ شَهْرًا فِي كِتَابِ اللَّهِ"
        translation="Sesungguhnya bilangan bulan di sisi Allah ialah dua belas bulan dalam ketetapan Allah."
        absTimeSec={absTimeSec}
        enterSec={SM_TRIGGERS.s4AyahLabel}
        highlightStartSec={SM_TRIGGERS.s4AyahStart}
        highlightEndSec={SM_TRIGGERS.s4AyahEnd}
        showTranslationSec={SM_TRIGGERS.s4Translation}
        compact
      />

      <HilalHijriahSvg
        absTimeSec={absTimeSec}
        startSec={startSec + 0.15}
        size={showKitab ? 300 : 390}
      />

      {/* Horizontal Mini-Tasyjir Flow */}
      <div style={{ position: "relative", width: 940, height: 112 }}>
        <svg
          width={940}
          height={112}
          viewBox="0 0 940 112"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <AnimatedBranch
            x1={296}
            y1={56}
            x2={334}
            y2={56}
            absTimeSec={absTimeSec}
            triggerSec={SM_TRIGGERS.s4Hijrah}
          />
          <AnimatedBranch
            x1={608}
            y1={56}
            x2={646}
            y2={56}
            absTimeSec={absTimeSec}
            triggerSec={SM_TRIGGERS.s4Muharram}
          />
        </svg>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 38 }}>
          <div style={{ flex: 1 }}>
            <TasyjirNode
              title="Umar r.a."
              subtitle="Musyawarah 17 H"
              absTimeSec={absTimeSec}
              triggerSec={SM_TRIGGERS.s4UmarCard}
              tone="gold"
              style={{ padding: "12px 10px" }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <TasyjirNode
              title="Hijrah Nabi"
              subtitle="Pemisah hak & batil"
              absTimeSec={absTimeSec}
              triggerSec={SM_TRIGGERS.s4Hijrah}
              tone="default"
              style={{ padding: "12px 10px" }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <TasyjirNode
              title="1 Muharram"
              subtitle="Awal tahun Islam"
              absTimeSec={absTimeSec}
              triggerSec={SM_TRIGGERS.s4Muharram}
              tone="olive"
              style={{ padding: "12px 10px", borderColor: SM_COLORS.olive }}
            />
          </div>
        </div>
      </div>

      {/* Fath Al-Bari Kitab Evidence */}
      <KitabReferenceCard
        kitab={SM_KITAB.fathulBari}
        absTimeSec={absTimeSec}
        enterSec={SM_TRIGGERS.s4UmarCard}
        exitSec={endSec - 0.1}
        compact
      />
    </SceneShell>
  );
};
