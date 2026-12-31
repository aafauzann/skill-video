import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { SM_COLORS, SM_SCENES, SM_TRIGGERS } from "../constants";
import { BeatStage, SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

const STEPS = [
  {
    num: "1",
    title: "Tetap di Rumah & Tutup Pintu",
    subtitle: "Hindari keramaian jalanan dan hura-hura malam tahun baru",
    triggerSec: SM_TRIGGERS.s7Step1,
    tone: "sage" as const,
  },
  {
    num: "2",
    title: "Matikan TV & Jauhkan HP",
    subtitle: "Jaga hati dan pandangan dari hiburan yang melalaikan",
    triggerSec: SM_TRIGGERS.s7Step2,
    tone: "gold" as const,
  },
  {
    num: "3",
    title: "Tidur Ba'da Isya → Tahajud",
    subtitle: "Bersegera tidur agar bisa bangun di sepertiga malam",
    triggerSec: SM_TRIGGERS.s7Step3,
    tone: "default" as const,
  },
  {
    num: "4",
    title: "Belum Bisa Tidur? Basahi Lisan",
    subtitle: "Perbanyak tahlil, surat Al-Ikhlas, dan istighfar",
    triggerSec: SM_TRIGGERS.s7Step4,
    tone: "sage" as const,
  },
];

/**
 * V3 Scene 7 (468.62..503.88s): 4 bold sequential practical step cards (subtitle OFF).
 */
export const Scene7AmalanPraktis: React.FC<Props> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const { startSec, endSec } = SM_SCENES.scene7;

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="BABAK 7 • ANJURAN PRAKTIS"
      title="Amalan di Malam Tahun Baru"
      reserveSubtitle={false}
    >
      <BeatStage absTimeSec={absTimeSec} startSec={startSec} endSec={endSec}>
        <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 24 }}>
          {STEPS.map((step) => {
            const show = absTimeSec >= step.triggerSec - 0.15;
            if (!show) return null;
            const p = spring({
              frame: Math.max(0, (absTimeSec - step.triggerSec) * fps),
              fps,
              config: { damping: 14, stiffness: 155 },
            });
            const border =
              step.tone === "gold"
                ? SM_COLORS.gold
                : step.tone === "sage"
                  ? SM_COLORS.sage
                  : SM_COLORS.primary;
            const bg =
              step.tone === "gold"
                ? SM_COLORS.goldSoft
                : step.tone === "sage"
                  ? SM_COLORS.sageSoft
                  : SM_COLORS.paperCard;
            return (
              <div
                key={step.num}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 26,
                  padding: "30px 34px",
                  borderRadius: 26,
                  backgroundColor: bg,
                  border: `3px solid ${border}`,
                  boxShadow: "0 16px 34px rgba(30,29,27,0.1)",
                  opacity: interpolate(p, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                  transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px) scale(${interpolate(p, [0, 1], [0.94, 1])})`,
                }}
              >
                <div
                  style={{
                    width: 78,
                    height: 78,
                    borderRadius: 22,
                    backgroundColor: border,
                    color: "#FDFCF9",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Georgia, serif",
                    fontSize: 42,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {step.num}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "Georgia, Lora, serif",
                      fontSize: 38,
                      fontWeight: 700,
                      color: SM_COLORS.primary,
                      lineHeight: 1.2,
                    }}
                  >
                    {step.title}
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
                      fontSize: 26,
                      fontWeight: 500,
                      color: SM_COLORS.primaryMuted,
                      lineHeight: 1.35,
                    }}
                  >
                    {step.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </BeatStage>
    </SceneShell>
  );
};
