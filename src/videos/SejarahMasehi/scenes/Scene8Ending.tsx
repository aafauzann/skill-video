import React from "react";
import { Img, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import { SM_COLORS, SM_KITAB_LIST, SM_SCENES, SM_TRIGGERS } from "../constants";
import { BeatStage, SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

const SUMMARY_POINTS = [
  { text: "Pakai Masehi sebatas administrasi & muamalah", triggerSec: SM_TRIGGERS.s8Point1 },
  { text: "Jaga kalender Hijriah untuk seluruh ibadah", triggerSec: SM_TRIGGERS.s8Point2 },
  { text: "Hindari tasyabbuh & hura-hura", triggerSec: SM_TRIGGERS.s8Point3 },
  { text: "Hidupkan waktu lalai dengan zikir & ketaatan", triggerSec: SM_TRIGGERS.s8Point4 },
];

/**
 * Beat 8A (362.24..374.0s): Giant readable 4-point animated checklist (NO subtitle).
 * Beat 8B (374.0..378.47s): Bold 3×2 showcase grid of ALL 6 kitab covers (BIG & proud!).
 */
export const Scene8Ending: React.FC<Props> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const { startSec, endSec } = SM_SCENES.scene8;

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="RINGKASAN • RUJUKAN UTAMA"
      title={absTimeSec < SM_TRIGGERS.s8Shelf ? "Sikap Bijak Seorang Muslim" : "6 Kitab Rujukan Mu'tabar"}
      noFadeOut
      reserveSubtitle={false}
    >
      {/* Beat 8A: Giant mobile-first checklist */}
      <BeatStage absTimeSec={absTimeSec} startSec={startSec} endSec={SM_TRIGGERS.s8Shelf + 0.1}>
        <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 26 }}>
          {SUMMARY_POINTS.map((item, idx) => {
            const p = spring({
              frame: Math.max(0, (absTimeSec - (startSec + 0.35 + idx * 0.65)) * fps),
              fps,
              config: { damping: 14, stiffness: 160 },
            });
            const checkDraw = interpolate(
              absTimeSec,
              [startSec + 0.55 + idx * 0.65, startSec + 1.0 + idx * 0.65],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 26,
                  padding: "32px 34px",
                  borderRadius: 24,
                  backgroundColor: SM_COLORS.paperCard,
                  border: `3px solid ${SM_COLORS.gold}`,
                  boxShadow: "0 14px 32px rgba(30,29,27,0.1)",
                  opacity: interpolate(p, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                  transform: `translateY(${interpolate(p, [0, 1], [32, 0])}px) scale(${interpolate(p, [0, 1], [0.94, 1])})`,
                }}
              >
                <svg width={64} height={64} viewBox="0 0 64 64" style={{ flexShrink: 0 }}>
                  <circle cx="32" cy="32" r="28" fill={SM_COLORS.sage} />
                  <path
                    d="M 19 33 L 28 42 L 45 23"
                    fill="none"
                    stroke="#FDFCF9"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={46}
                    strokeDashoffset={46 * (1 - checkDraw)}
                  />
                </svg>
                <div
                  style={{
                    fontFamily: "Georgia, Lora, serif",
                    fontSize: 36,
                    fontWeight: 700,
                    color: SM_COLORS.primary,
                    lineHeight: 1.28,
                  }}
                >
                  {item.text}
                </div>
              </div>
            );
          })}
        </div>
      </BeatStage>

      {/* Beat 8B: Proud HUGE 3×2 grid of all 6 kitab covers */}
      <BeatStage absTimeSec={absTimeSec} startSec={SM_TRIGGERS.s8Shelf} endSec={endSec + 1}>
        <div
          style={{
            width: 920,
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "30px 26px",
          }}
        >
          {SM_KITAB_LIST.map((kitab, idx) => {
            const p = spring({
              frame: Math.max(0, (absTimeSec - (SM_TRIGGERS.s8Shelf + idx * 0.14)) * fps),
              fps,
              config: { damping: 14, stiffness: 155 },
            });
            return (
              <div
                key={kitab.id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 12,
                  opacity: interpolate(p, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                  transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px) scale(${interpolate(p, [0, 1], [0.9, 1])})`,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "2 / 2.85",
                    borderRadius: 12,
                    overflow: "hidden",
                    border: `3px solid ${SM_COLORS.gold}`,
                    boxShadow: "0 16px 32px rgba(30,29,27,0.22)",
                    backgroundColor: "#FFFFFF",
                  }}
                >
                  <Img
                    src={staticFile(kitab.coverSrc)}
                    alt={kitab.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: "Georgia, Lora, serif",
                    fontSize: 22,
                    fontWeight: 700,
                    color: SM_COLORS.primary,
                    textAlign: "center",
                    lineHeight: 1.2,
                  }}
                >
                  {kitab.title}
                </div>
              </div>
            );
          })}
        </div>
      </BeatStage>
    </SceneShell>
  );
};
