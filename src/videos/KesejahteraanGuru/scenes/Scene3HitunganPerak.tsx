import React from "react";
import { spring, useVideoConfig } from "remotion";
import { KG_COLORS, KG_SCENES, KG_TRIGGERS } from "../constants";
import { SceneShell } from "../components/SceneShell";

interface StepItem {
  num: string;
  label: string;
  value: string;
  note?: string;
  trigger: number;
  accent?: "gold" | "sage" | "terracotta";
}

const STEPS: StepItem[] = [
  {
    num: "01",
    label: "Angka Kitab (Tebusan Badar)",
    value: "1.000 – 4.000 Dirham",
    trigger: KG_TRIGGERS.s3Step1,
    accent: "gold",
  },
  {
    num: "02",
    label: "Patokan Dirham Syar’i (2,975 g/dirham)",
    value: "2.975 – 11.900 g Perak",
    trigger: KG_TRIGGERS.s3Step2,
    accent: "gold",
  },
  {
    num: "03",
    label: "Acuan Perak Des 2026 (Rp 25.241 – Rp 29.900/g)",
    value: "Rp 75 Jt – Rp 355 Jt",
    note: "per paket 10 anak",
    trigger: KG_TRIGGERS.s3Step3,
    accent: "sage",
  },
  {
    num: "04",
    label: "Rata-rata Kasar per Anak",
    value: "Rp 7,5 Jt – Rp 35,6 Jt",
    note: "bukan gaji bulanan — tapi ukuran mahalnya mencerdaskan",
    trigger: KG_TRIGGERS.s3Step4,
    accent: "terracotta",
  },
];

export const Scene3HitunganPerak: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={KG_SCENES.scene3.startSec}
      endSec={KG_SCENES.scene3.endSec}
      kicker="SIMULASI BOBOT PERAK"
      title="Menakar Nilai Mengajar"
      reserveSubtitle={false}
    >
      <div
        style={{
          width: 920,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {STEPS.map((s) => {
          const shown = absTimeSec >= s.trigger - 0.15;
          const p = spring({
            frame: Math.max(0, (absTimeSec - s.trigger) * fps),
            fps,
            config: { damping: 16, stiffness: 150 },
          });
          const borderColor =
            s.accent === "sage"
              ? KG_COLORS.sage
              : s.accent === "terracotta"
                ? KG_COLORS.terracotta
                : KG_COLORS.gold;
          const bgColor =
            s.accent === "sage"
              ? KG_COLORS.sageSoft
              : s.accent === "terracotta"
                ? KG_COLORS.brickSoft
                : KG_COLORS.paperCard;

          return (
            <div
              key={s.num}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                padding: "26px 32px",
                borderRadius: 24,
                backgroundColor: bgColor,
                border: `3px solid ${shown ? borderColor : KG_COLORS.border}`,
                boxShadow: shown ? "0 14px 32px rgba(30, 29, 27, 0.09)" : "none",
                opacity: shown ? 1 : 0.25,
                transform: `translateY(${shown ? (1 - p) * 20 : 12}px) scale(${shown ? 0.96 + 0.04 * p : 0.97})`,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  minWidth: 72,
                  height: 72,
                  borderRadius: 20,
                  backgroundColor: shown ? borderColor : KG_COLORS.paperMuted,
                  color: "#FDFCF9",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 28,
                  fontWeight: 800,
                }}
              >
                {s.num}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 23,
                    fontWeight: 700,
                    color: KG_COLORS.primaryMuted,
                    marginBottom: 6,
                  }}
                >
                  {s.label}
                </div>
                <div
                  style={{
                    fontFamily: "Georgia, Lora, serif",
                    fontSize: s.num === "03" || s.num === "04" ? 42 : 36,
                    fontWeight: 700,
                    color: KG_COLORS.primary,
                    lineHeight: 1.15,
                  }}
                >
                  {s.value}
                </div>
                {s.note && shown && (
                  <div
                    style={{
                      marginTop: 6,
                      fontFamily: "Plus Jakarta Sans, sans-serif",
                      fontSize: 22,
                      fontWeight: 600,
                      color: s.accent === "terracotta" ? KG_COLORS.terracotta : KG_COLORS.sage,
                      fontStyle: "italic",
                    }}
                  >
                    {s.note}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <div
          style={{
            marginTop: 8,
            textAlign: "center",
            fontFamily: "Plus Jakarta Sans, sans-serif",
            fontSize: 20,
            color: KG_COLORS.primaryMuted,
            opacity: absTimeSec >= KG_TRIGGERS.s3Step3 ? 0.9 : 0.4,
          }}
        >
          *Estimasi simulasi berbasis berat dirham syar’i (2,975 g perak) & kisaran harga perak akhir Des 2026
        </div>
      </div>
    </SceneShell>
  );
};
