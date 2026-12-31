import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { KG_COLORS, KG_SCENES, KG_TRIGGERS } from "../constants";
import { BeatStage, SceneShell } from "../components/SceneShell";
import { TasyjirNode } from "../components/TasyjirTree";

export const Scene4RealitasIndonesia: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const monthsCount = Math.round(
    interpolate(absTimeSec, [KG_TRIGGERS.s4Equiv + 0.5, KG_TRIGGERS.s4Bulan187 + 0.6], [0, 187], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const yearBadgeP = spring({
    frame: Math.max(0, (absTimeSec - KG_TRIGGERS.s4LimaBelasTahun) * fps),
    fps,
    config: { damping: 12, stiffness: 185 },
  });
  const verdictP = spring({
    frame: Math.max(0, (absTimeSec - KG_TRIGGERS.s4Verdict) * fps),
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={KG_SCENES.scene4.startSec}
      endSec={KG_SCENES.scene4.endSec}
      kicker="POTRET INDONESIA 2026"
      title="Jurang Antar-Sesama Guru"
      reserveSubtitle={false}
    >
      {/* Beat 1: Honorer & Insentif Pusat */}
      <BeatStage absTimeSec={absTimeSec} startSec={KG_SCENES.scene4.startSec} endSec={KG_TRIGGERS.s4Equiv}>
        <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 26 }}>
          <TasyjirNode
            kicker="INSENTIF PUSAT (ACUAN 2026)"
            title="Rp 400.000 / bulan"
            subtitle="Skema kenaikan insentif yang dibahas untuk guru honorer"
            tone="brick"
            absTimeSec={absTimeSec}
            triggerSec={KG_SCENES.scene4.startSec + 0.4}
          />
          <TasyjirNode
            kicker="TUNJANGAN NON-ASN TERTENTU"
            title="Rp 2.000.000 / bulan"
            subtitle="Sesuai ketentuan dan validitas data yang berlaku"
            tone="gold"
            absTimeSec={absTimeSec}
            triggerSec={KG_TRIGGERS.s4Honorer + 7.2}
          />
          <TasyjirNode
            kicker="SEKOLAH / YAYASAN DAERAH"
            title="Bergantung BOS & Lokal"
            subtitle="Honor harian masih sangat rentan pada kemampuan lokal sekolah"
            tone="default"
            absTimeSec={absTimeSec}
            triggerSec={KG_TRIGGERS.s4Honorer + 14.2}
          />
        </div>
      </BeatStage>

      {/* Beat 2: Shock Equivalence Rp 75 Jt / Rp 400 Rb = 187 bulan (>15 tahun) */}
      <BeatStage absTimeSec={absTimeSec} startSec={KG_TRIGGERS.s4Equiv} endSec={KG_TRIGGERS.s4Ladder}>
        <div
          style={{
            width: 920,
            padding: "56px 40px",
            borderRadius: 30,
            backgroundColor: KG_COLORS.paperCard,
            border: `3px solid ${KG_COLORS.brick}`,
            boxShadow: "0 20px 50px rgba(140, 59, 50, 0.14)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            textAlign: "center",
            boxSizing: "border-box",
          }}
        >
          <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, letterSpacing: "0.14em", color: KG_COLORS.brick }}>
            PERBANDINGAN SEDERHANA
          </div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 38, fontWeight: 700, color: KG_COLORS.primary }}>
            Rp 75.000.000 ÷ Rp 400.000
          </div>
          <div style={{ width: 180, height: 4, backgroundColor: KG_COLORS.gold, borderRadius: 2 }} />
          <div style={{ fontFamily: "Georgia, serif", fontSize: 108, fontWeight: 700, color: KG_COLORS.brick, lineHeight: 1 }}>
            {monthsCount}
          </div>
          <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 34, fontWeight: 800, color: KG_COLORS.primary }}>
            BULAN INSENTIF
          </div>
          {absTimeSec >= KG_TRIGGERS.s4LimaBelasTahun - 0.1 && (
            <div
              style={{
                marginTop: 12,
                padding: "16px 42px",
                borderRadius: 999,
                backgroundColor: KG_COLORS.brick,
                color: "#FDFCF9",
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 30,
                fontWeight: 800,
                letterSpacing: "0.08em",
                transform: `scale(${yearBadgeP})`,
                boxShadow: "0 12px 26px rgba(140, 59, 50, 0.28)",
              }}
            >
              LEBIH DARI 15 TAHUN
            </div>
          )}
        </div>
      </BeatStage>

      {/* Beat 3: Multi-tier Teacher Welfare Ladder */}
      <BeatStage absTimeSec={absTimeSec} startSec={KG_TRIGGERS.s4Ladder} endSec={KG_SCENES.scene4.endSec}>
        <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 22 }}>
          <TasyjirNode
            kicker="LAPISAN 1 • PPPK GOL. IX (PERPRES 11/2024)"
            title="Rp 3.203.600 – Rp 5.261.500"
            subtitle="Gaji pokok sebelum tunjangan melekat"
            tone="sage"
            absTimeSec={absTimeSec}
            triggerSec={KG_TRIGGERS.s4Pppk}
          />
          <TasyjirNode
            kicker="LAPISAN 2 • NON-ASN BERSERTIFIKASI"
            title="TPG Rp 2.000.000 / bulan"
            subtitle="Tanpa inpassing, syarat data & SKTP valid (acuan 2026)"
            tone="gold"
            absTimeSec={absTimeSec}
            triggerSec={KG_TRIGGERS.s4Tpg}
          />
          <TasyjirNode
            kicker="LAPISAN PUNCAK • SWASTA BESAR / INTERNASIONAL"
            title="Kompetitif & Layak"
            subtitle="Kesejahteraan mulai terasa seimbang dengan beban profesi"
            tone="default"
            absTimeSec={absTimeSec}
            triggerSec={KG_TRIGGERS.s4Swasta}
          />
          {absTimeSec >= KG_TRIGGERS.s4Verdict - 0.1 && (
            <div
              style={{
                marginTop: 8,
                padding: "20px 30px",
                borderRadius: 20,
                backgroundColor: KG_COLORS.brick,
                color: "#FDFCF9",
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 27,
                fontWeight: 800,
                textAlign: "center",
                letterSpacing: "0.04em",
                transform: `scale(${0.9 + 0.1 * verdictP})`,
                boxShadow: "0 14px 28px rgba(140, 59, 50, 0.25)",
              }}
            >
              Jurang paling tajam justru ada di antara sesama guru
            </div>
          )}
        </div>
      </BeatStage>
    </SceneShell>
  );
};
