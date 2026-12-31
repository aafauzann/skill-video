import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import { KG_COLORS, KG_SCENES, KG_TRIGGERS } from "../constants";
import { BeatStage, SceneShell } from "../components/SceneShell";
import { PahlawanTanpaJasaSvg } from "../svg/Illustrations";

export const Scene0Hook: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const arcP = interpolate(absTimeSec, [KG_TRIGGERS.s0Timeline + 0.5, KG_TRIGGERS.s0Timeline + 2.4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const stampP = spring({
    frame: Math.max(0, (absTimeSec - KG_TRIGGERS.s0JauhSekali) * fps),
    fps,
    config: { damping: 12, stiffness: 190 },
  });

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={KG_SCENES.scene0.startSec}
      endSec={KG_SCENES.scene0.endSec}
      kicker="KESEJAHTERAAN GURU"
      title="Lebih dari Sekadar Julukan"
      noFadeIn
      reserveSubtitle={absTimeSec < 12.6}
    >
      {/* Beat 1: Pure illustration hook (Subtitle ON) */}
      <BeatStage absTimeSec={absTimeSec} startSec={0} endSec={12.6} noFadeIn>
        <PahlawanTanpaJasaSvg absTimeSec={absTimeSec} startSec={0} />
      </BeatStage>

      {/* Beat 2: Timeline distance visual (Subtitle OFF) */}
      <BeatStage absTimeSec={absTimeSec} startSec={12.6} endSec={KG_SCENES.scene0.endSec}>
        <div
          style={{
            width: 920,
            padding: "46px 40px",
            borderRadius: 28,
            backgroundColor: KG_COLORS.paperCard,
            border: `2.5px solid ${KG_COLORS.gold}`,
            boxShadow: "0 18px 44px rgba(30, 29, 27, 0.1)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
              fontSize: 23,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: KG_COLORS.sage,
            }}
          >
            GARIS LURUS SEJARAH
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              gap: 20,
            }}
          >
            <div
              style={{
                flex: 1,
                padding: "28px 20px",
                borderRadius: 22,
                backgroundColor: KG_COLORS.sageSoft,
                border: `3px solid ${KG_COLORS.sage}`,
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: "Georgia, serif", fontSize: 42, fontWeight: 700, color: KG_COLORS.sage }}>
                2 H
              </div>
              <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 26, fontWeight: 700, color: KG_COLORS.primary, marginTop: 8 }}>
                Madinah
              </div>
              <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 22, color: KG_COLORS.primaryMuted, marginTop: 6 }}>
                Pasca-Perang Badar
              </div>
            </div>

            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <svg width={220} height={80} viewBox="0 0 220 80">
                <path
                  d="M 10 56 Q 110 -12 210 56"
                  fill="none"
                  stroke={KG_COLORS.goldDeep}
                  strokeWidth={5}
                  strokeDasharray="10 10"
                  strokeLinecap="round"
                  opacity={arcP}
                />
                <circle cx={10} cy={56} r={7} fill={KG_COLORS.sage} />
                <circle cx={210} cy={56} r={7} fill={KG_COLORS.terracotta} opacity={arcP} />
              </svg>
              <div
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 20,
                  fontWeight: 700,
                  color: KG_COLORS.goldDeep,
                  letterSpacing: "0.08em",
                }}
              >
                ± 1.400+ TAHUN
              </div>
            </div>

            <div
              style={{
                flex: 1,
                padding: "28px 20px",
                borderRadius: 22,
                backgroundColor: KG_COLORS.brickSoft,
                border: `3px solid ${KG_COLORS.brick}`,
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: "Georgia, serif", fontSize: 42, fontWeight: 700, color: KG_COLORS.brick }}>
                2026
              </div>
              <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 26, fontWeight: 700, color: KG_COLORS.primary, marginTop: 8 }}>
                Indonesia
              </div>
              <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 22, color: KG_COLORS.primaryMuted, marginTop: 6 }}>
                Realitas Hari Ini
              </div>
            </div>
          </div>

          <div
            style={{
              fontFamily: "Georgia, Lora, serif",
              fontSize: 32,
              fontWeight: 700,
              color: KG_COLORS.primary,
              textAlign: "center",
              lineHeight: 1.35,
            }}
          >
            Seberapa jauh jarak cara sistem menakar nilai mengajar?
          </div>

          {absTimeSec >= KG_TRIGGERS.s0JauhSekali - 0.1 && (
            <div
              style={{
                padding: "16px 46px",
                borderRadius: 999,
                backgroundColor: KG_COLORS.brick,
                color: "#FDFCF9",
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 32,
                fontWeight: 800,
                letterSpacing: "0.1em",
                transform: `scale(${stampP}) rotate(-2deg)`,
                boxShadow: "0 12px 26px rgba(140, 59, 50, 0.28)",
              }}
            >
              JAUH SEKALI
            </div>
          )}
        </div>
      </BeatStage>
    </SceneShell>
  );
};
