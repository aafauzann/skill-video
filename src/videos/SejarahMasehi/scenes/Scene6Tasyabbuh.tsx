import React from "react";
import { interpolate } from "remotion";
import { SM_COLORS, SM_KITAB, SM_SCENES, SM_TRIGGERS } from "../constants";
import { ArabicVerseBox } from "../components/ArabicVerseBox";
import { KitabReferenceCard } from "../components/KitabReferenceCard";
import { BatasTasyabbuhSvg } from "../svg/BatasTasyabbuhSvg";
import { SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

export const Scene6Tasyabbuh: React.FC<Props> = ({ absTimeSec }) => {
  const { startSec, endSec } = SM_SCENES.scene6;
  const showKitab = absTimeSec >= SM_TRIGGERS.s6BajuriCard - 0.05;
  const splitOpacity = interpolate(
    absTimeSec,
    [SM_TRIGGERS.s6Tasyabbuh, SM_TRIGGERS.s6Tasyabbuh + 0.6],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="BABAK 6 • GARIS BATAS SYARIAT"
      title="Menghindari Tasyabbuh"
    >
      <ArabicVerseBox
        label="HR. ABU DAWUD"
        arabic="مَنْ تَشَبَّهَ بِقَوْمٍ فَهُوَ مِنْهُمْ"
        translation="Barang siapa menyerupai suatu kaum, maka ia termasuk bagian dari mereka."
        absTimeSec={absTimeSec}
        enterSec={SM_TRIGGERS.s6HadisLabel}
        highlightStartSec={SM_TRIGGERS.s6HadisStart}
        highlightEndSec={SM_TRIGGERS.s6HadisEnd}
        showTranslationSec={SM_TRIGGERS.s6Translation}
        compact
      />

      <BatasTasyabbuhSvg
        absTimeSec={absTimeSec}
        startSec={startSec + 0.15}
        size={showKitab ? 305 : 395}
      />

      {/* Crisp boundary divider */}
      <div
        style={{
          width: 940,
          display: "flex",
          alignItems: "stretch",
          borderRadius: 16,
          overflow: "hidden",
          border: `1.8px solid ${SM_COLORS.gold}`,
          boxShadow: "0 10px 24px rgba(30, 42, 36, 0.08)",
          opacity: Math.max(0.25, splitOpacity),
        }}
      >
        <div
          style={{
            flex: 1,
            padding: "18px 20px",
            backgroundColor: "#EEF3EE",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: "0.08em", color: SM_COLORS.olive }}>
            MUBAH
          </div>
          <div style={{ fontSize: 25, fontWeight: 800, color: SM_COLORS.primary, marginTop: 4 }}>
            Administrasi &amp; Teknis
          </div>
          <div style={{ fontSize: 18, color: SM_COLORS.primaryMuted, marginTop: 3 }}>
            Tanggal sipil, kerja &amp; transaksi
          </div>
        </div>

        <div style={{ width: 4, backgroundColor: SM_COLORS.gold }} />

        <div
          style={{
            flex: 1,
            padding: "18px 20px",
            backgroundColor: "#F8EFED",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: "0.08em", color: SM_COLORS.brick }}>
            HARAM • TASYABBUH
          </div>
          <div style={{ fontSize: 25, fontWeight: 800, color: SM_COLORS.primary, marginTop: 4 }}>
            Ritual &amp; Syiar Agama Lain
          </div>
          <div style={{ fontSize: 18, color: SM_COLORS.primaryMuted, marginTop: 3 }}>
            Perayaan keagamaan &amp; hura-hura
          </div>
        </div>
      </div>

      {/* Hasyiyah Al-Bajuri Kitab Evidence */}
      <KitabReferenceCard
        kitab={SM_KITAB.bajuri}
        absTimeSec={absTimeSec}
        enterSec={SM_TRIGGERS.s6BajuriCard}
        exitSec={endSec - 0.1}
        compact
      />
    </SceneShell>
  );
};
