import React from "react";
import { spring, useVideoConfig } from "remotion";
import { KG_COLORS, KG_SCENES, KG_TRIGGERS } from "../constants";
import { BeatStage, SceneShell } from "../components/SceneShell";
import { TypoKitabCard } from "../components/TypoKitabCard";
import { TukarMenulisSvg } from "../svg/Illustrations";

const RANSOM_TIERS = [
  { amount: "4.000 Dirham", desc: "Lapisan harta tertinggi", widthPct: 100, trigger: KG_TRIGGERS.s1Tier4000 },
  { amount: "3.000 Dirham", desc: "Lapisan menengah atas", widthPct: 80, trigger: KG_TRIGGERS.s1Tier3000 },
  { amount: "2.000 Dirham", desc: "Lapisan menengah", widthPct: 60, trigger: KG_TRIGGERS.s1Tier2000 },
  { amount: "1.000 Dirham", desc: "Lapisan terendah berharta", widthPct: 40, trigger: KG_TRIGGERS.s1Tier1000 },
];

export const Scene1RujukanBadar: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const badgeP = spring({
    frame: Math.max(0, (absTimeSec - KG_TRIGGERS.s1BadgeNilai) * fps),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={KG_SCENES.scene1.startSec}
      endSec={KG_SCENES.scene1.endSec}
      kicker="RUJUKAN SIRAH"
      title="As-Sirah Al-Halabiyah"
      reserveSubtitle={false}
    >
      {/* Beat 1: Classic Leather-Gold Kitab Plaque */}
      <BeatStage absTimeSec={absTimeSec} startSec={KG_SCENES.scene1.startSec} endSec={KG_TRIGGERS.s1Tebusan}>
        <TypoKitabCard
          arabicTitle="السيرة الحلبية"
          title="As-Sirah Al-Halabiyah"
          fullTitle="Insan Al-‘Uyun fi Sirat Al-Amin wa Al-Ma’mun"
          author="Ali bin Burhanuddin Al-Halabi Asy-Syafi’i"
          pageLabel="Halaman 574"
          summary="Tebusan tawanan Perang Badar disusun bertingkat sesuai harta — dan yang tidak berharta namun pandai menulis menebus dirinya dengan mengajar 10 anak Madinah."
          absTimeSec={absTimeSec}
          startSec={KG_SCENES.scene1.startSec}
          highlightSec={KG_TRIGGERS.s1Halaman}
        />
      </BeatStage>

      {/* Beat 2: Tiered ransom silver bars */}
      <BeatStage absTimeSec={absTimeSec} startSec={KG_TRIGGERS.s1Tebusan} endSec={KG_TRIGGERS.s1Tukar}>
        <div
          style={{
            width: 920,
            padding: "40px 38px",
            borderRadius: 28,
            backgroundColor: KG_COLORS.paperCard,
            border: `2.5px solid ${KG_COLORS.gold}`,
            boxShadow: "0 18px 42px rgba(30, 29, 27, 0.1)",
            display: "flex",
            flexDirection: "column",
            gap: 24,
            boxSizing: "border-box",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: KG_COLORS.sage,
                marginBottom: 8,
              }}
            >
              TEBUSAN TAWANAN BADAR
            </div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 38, fontWeight: 700, color: KG_COLORS.primary }}>
              Disusun Bertingkat Sesuai Harta
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 8 }}>
            {RANSOM_TIERS.map((tier) => {
              const p = spring({
                frame: Math.max(0, (absTimeSec - tier.trigger) * fps),
                fps,
                config: { damping: 16, stiffness: 130 },
              });
              const active = absTimeSec >= tier.trigger - 0.1;
              return (
                <div
                  key={tier.amount}
                  style={{
                    opacity: active ? 1 : 0.25,
                    transform: `translateY(${active ? 0 : 12}px)`,
                    transition: "opacity 0.2s",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      marginBottom: 8,
                    }}
                  >
                    <span style={{ fontFamily: "Georgia, serif", fontSize: 32, fontWeight: 700, color: KG_COLORS.primary }}>
                      {tier.amount}
                    </span>
                    <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 23, color: KG_COLORS.primaryMuted }}>
                      {tier.desc}
                    </span>
                  </div>
                  <div
                    style={{
                      width: "100%",
                      height: 36,
                      borderRadius: 12,
                      backgroundColor: KG_COLORS.paperMuted,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${tier.widthPct * Math.max(0.08, p)}%`,
                        borderRadius: 12,
                        background: `linear-gradient(90deg, ${KG_COLORS.sage} 0%, ${KG_COLORS.gold} 100%)`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </BeatStage>

      {/* Beat 3: Teaching exchanged for freedom */}
      <BeatStage absTimeSec={absTimeSec} startSec={KG_TRIGGERS.s1Tukar} endSec={KG_SCENES.scene1.endSec}>
        <TukarMenulisSvg absTimeSec={absTimeSec} startSec={KG_TRIGGERS.s1Tukar} />
        <div
          style={{
            width: 900,
            padding: "28px 34px",
            borderRadius: 24,
            backgroundColor: KG_COLORS.sageSoft,
            border: `3px solid ${KG_COLORS.sage}`,
            textAlign: "center",
            boxSizing: "border-box",
            transform: `scale(${0.92 + 0.08 * Math.min(1, badgeP)})`,
            opacity: absTimeSec >= KG_TRIGGERS.s1BadgeNilai - 0.5 ? 1 : 0.75,
          }}
        >
          <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 22, fontWeight: 800, letterSpacing: "0.12em", color: KG_COLORS.sage, marginBottom: 8 }}>
            ARTINYA GAMBLANG
          </div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 34, fontWeight: 700, color: KG_COLORS.primary, lineHeight: 1.35 }}>
            Mengajar diakui sebagai <span style={{ color: KG_COLORS.sage }}>nilai tukar yang sah & terukur</span>
          </div>
        </div>
      </BeatStage>
    </SceneShell>
  );
};
