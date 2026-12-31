import React from "react";
import { interpolate } from "remotion";
import { SM_COLORS, SM_KITAB, SM_SCENES, SM_TRIGGERS } from "../constants";
import { ArabicVerseBox } from "../components/ArabicVerseBox";
import { KitabReferenceCard } from "../components/KitabReferenceCard";
import { IbadahMalamSvg } from "../svg/IbadahMalamSvg";
import { SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

export const Scene7IbadahLalai: React.FC<Props> = ({ absTimeSec }) => {
  const { startSec, endSec } = SM_SCENES.scene7;
  const showKitab = absTimeSec >= SM_TRIGGERS.s7LathaifCard - 0.05;

  const pLoved = interpolate(absTimeSec, [SM_TRIGGERS.s7Loved - 0.2, SM_TRIGGERS.s7Loved + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pSincere = interpolate(absTimeSec, [SM_TRIGGERS.s7Sincere - 0.2, SM_TRIGGERS.s7Sincere + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pRefusal = interpolate(absTimeSec, [SM_TRIGGERS.s7Refusal - 0.2, SM_TRIGGERS.s7Refusal + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="BABAK 7 • PELUANG EMAS"
      title="Ibadah di Waktu Orang Lain Lalai"
    >
      <ArabicVerseBox
        label="HR. MUSLIM"
        arabic="الْعِبَادَةُ فِي الْهَرْجِ كَهِجْرَةٍ إِلَيَّ"
        translation="Beribadah di tengah masa kekacauan dan kelalaian itu pahalanya seperti berhijrah kepada-Ku."
        absTimeSec={absTimeSec}
        enterSec={SM_TRIGGERS.s7HadisLabel}
        highlightStartSec={SM_TRIGGERS.s7HadisStart}
        highlightEndSec={SM_TRIGGERS.s7HadisEnd}
        showTranslationSec={SM_TRIGGERS.s7Translation}
        compact
      />

      <IbadahMalamSvg
        absTimeSec={absTimeSec}
        startSec={startSec + 0.15}
        size={showKitab ? 310 : 405}
      />

      {/* 3 crisp benefit nodes */}
      <div
        style={{
          width: 940,
          display: "flex",
          justifyContent: "space-between",
          gap: 14,
        }}
      >
        {[
          { label: "Dicintai Allah", sub: "Amal di saat sepi", op: Math.max(0.22, pLoved) },
          { label: "Menjaga Ikhlas", sub: "Jauh dari riya'", op: Math.max(0.22, pSincere) },
          { label: "Penolak Musibah", sub: "Penjaga umat", op: Math.max(0.22, pRefusal) },
        ].map((item, idx) => (
          <div
            key={idx}
            style={{
              flex: 1,
              padding: "16px 12px",
              borderRadius: 14,
              backgroundColor: item.op > 0.5 ? "#F9F3E4" : SM_COLORS.paperCard,
              border: `1.8px solid ${item.op > 0.5 ? SM_COLORS.gold : SM_COLORS.primarySoft}`,
              textAlign: "center",
              opacity: item.op,
              transform: `translateY(${interpolate(item.op, [0, 1], [12, 0])}px)`,
              boxShadow: "0 6px 16px rgba(30, 42, 36, 0.06)",
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800, color: SM_COLORS.primary }}>
              {item.label}
            </div>
            <div style={{ fontSize: 17, color: SM_COLORS.primaryMuted, marginTop: 4 }}>
              {item.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Latha'if Al-Ma'arif Kitab Evidence */}
      <KitabReferenceCard
        kitab={SM_KITAB.lathaif}
        absTimeSec={absTimeSec}
        enterSec={SM_TRIGGERS.s7LathaifCard}
        exitSec={endSec - 0.1}
        compact
      />
    </SceneShell>
  );
};
