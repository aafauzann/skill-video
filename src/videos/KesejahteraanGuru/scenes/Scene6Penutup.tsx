import React from "react";
import { spring, useVideoConfig } from "remotion";
import { KG_COLORS, KG_SCENES, KG_TRIGGERS } from "../constants";
import { BeatStage, SceneShell } from "../components/SceneShell";
import { RuangBelajarSvg } from "../svg/Illustrations";

const CLOSING_POINTS = [
  { text: "Kemuliaan di mimbar baru utuh bila keadilan sampai ke dapur guru paling bawah.", trigger: KG_TRIGGERS.s6Check1 },
  { text: "Mengajar bukan kerja sampingan, melainkan fondasi utama peradaban.", trigger: KG_TRIGGERS.s6Check2 },
  { text: "Agar lompatan ilmiah generasi tak lagi tertahan di garis start.", trigger: KG_TRIGGERS.s6Check3 },
];

export const Scene6Penutup: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const stampP = spring({
    frame: Math.max(0, (absTimeSec - KG_TRIGGERS.s6Stamp) * fps),
    fps,
    config: { damping: 11, stiffness: 200 },
  });

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={KG_SCENES.scene6.startSec}
      endSec={KG_SCENES.scene6.endSec}
      kicker="REFLEKSI PERADABAN"
      title="Keadilan di Ruang Belajar"
      noFadeOut
      reserveSubtitle={absTimeSec >= 282.8 && absTimeSec < 291.4}
    >
      {/* Beat 1: Warning stamp card */}
      <BeatStage absTimeSec={absTimeSec} startSec={KG_SCENES.scene6.startSec} endSec={KG_TRIGGERS.s6RuangBelajar}>
        <div
          style={{
            width: 920,
            padding: "56px 44px",
            borderRadius: 30,
            backgroundColor: KG_COLORS.brickSoft,
            border: `3.5px solid ${KG_COLORS.brick}`,
            textAlign: "center",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 23, fontWeight: 800, letterSpacing: "0.14em", color: KG_COLORS.brick }}>
            BUKAN SEKADAR ISU ANGGARAN
          </div>
          <div style={{ fontFamily: "Georgia, Lora, serif", fontSize: 40, fontWeight: 700, color: KG_COLORS.primary, lineHeight: 1.35 }}>
            Membiarkan ketimpangan kesejahteraan guru sama saja
          </div>
          {absTimeSec >= KG_TRIGGERS.s6Stamp - 0.1 && (
            <div
              style={{
                padding: "20px 36px",
                borderRadius: 20,
                backgroundColor: KG_COLORS.brick,
                color: "#FDFCF9",
                fontFamily: "Georgia, serif",
                fontSize: 34,
                fontWeight: 700,
                transform: `scale(${stampP}) rotate(-1.5deg)`,
                boxShadow: "0 14px 32px rgba(140, 59, 50, 0.28)",
              }}
            >
              “Mensubsidi Kemunduran Ilmiah Secara Cicilan”
            </div>
          )}
        </div>
      </BeatStage>

      {/* Beat 2: Sunrise Ruang Belajar SVG (Subtitle ON) */}
      <BeatStage absTimeSec={absTimeSec} startSec={KG_TRIGGERS.s6RuangBelajar} endSec={KG_TRIGGERS.s6Closing}>
        <RuangBelajarSvg absTimeSec={absTimeSec} startSec={KG_TRIGGERS.s6RuangBelajar} />
      </BeatStage>

      {/* Beat 3: Closing Checklist & References */}
      <BeatStage absTimeSec={absTimeSec} startSec={KG_TRIGGERS.s6Closing} endSec={KG_SCENES.scene6.endSec + 1}>
        <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 22 }}>
          {CLOSING_POINTS.map((pt, idx) => {
            const shown = absTimeSec >= pt.trigger - 0.2;
            const p = spring({
              frame: Math.max(0, (absTimeSec - pt.trigger) * fps),
              fps,
              config: { damping: 14, stiffness: 165 },
            });
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  padding: "26px 32px",
                  borderRadius: 24,
                  backgroundColor: KG_COLORS.paperCard,
                  border: `3px solid ${shown ? KG_COLORS.sage : KG_COLORS.border}`,
                  boxShadow: shown ? "0 14px 30px rgba(30, 29, 27, 0.08)" : "none",
                  opacity: shown ? 1 : 0.22,
                  transform: `translateY(${shown ? (1 - p) * 18 : 10}px)`,
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{
                    minWidth: 56,
                    height: 56,
                    borderRadius: "50%",
                    backgroundColor: KG_COLORS.sage,
                    color: "#FDFCF9",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 30,
                    fontWeight: 800,
                  }}
                >
                  ✓
                </div>
                <div
                  style={{
                    fontFamily: "Georgia, Lora, serif",
                    fontSize: 30,
                    fontWeight: 700,
                    color: KG_COLORS.primary,
                    lineHeight: 1.35,
                  }}
                >
                  {pt.text}
                </div>
              </div>
            );
          })}

          <div
            style={{
              marginTop: 18,
              padding: "16px 28px",
              borderRadius: 999,
              backgroundColor: KG_COLORS.goldSoft,
              border: `2px solid ${KG_COLORS.gold}`,
              textAlign: "center",
              fontFamily: "Plus Jakarta Sans, sans-serif",
              fontSize: 21,
              fontWeight: 700,
              color: KG_COLORS.sage,
            }}
          >
            Rujukan: As-Sirah Al-Halabiyah, hlm. 574 • Perpres No. 11/2024
          </div>
        </div>
      </BeatStage>
    </SceneShell>
  );
};
