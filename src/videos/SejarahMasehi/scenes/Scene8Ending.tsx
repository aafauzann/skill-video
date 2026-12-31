import React from "react";
import { Img, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import { SM_COLORS, SM_KITAB_GALLERY, SM_SCENES, SM_TRIGGERS } from "../constants";
import { TypoKitabCover } from "../components/KitabReferenceCard";
import { BeatStage, SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

const SUMMARY_POINTS = [
  { text: "Jauhi tasyabbuh & hura-hura yang merugikan", triggerSec: SM_TRIGGERS.s8Point1 },
  { text: "Gunakan Masehi sebatas kerja & administrasi", triggerSec: SM_TRIGGERS.s8Point2 },
  { text: "Hidupkan malam lalai untuk dekat kepada Allah", triggerSec: SM_TRIGGERS.s8Point3 },
];

/**
 * V3 Scene 8 (503.88..520.03s):
 * Beat 8A (503.88..514.8s): 3-point closing summary checklist (subtitle OFF).
 * Beat 8B (514.8..520.03s): Proud 4×2 grid of 8 kitab covers (supports TypoKitabCover!).
 */
export const Scene8Ending: React.FC<Props> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const { startSec, endSec } = SM_SCENES.scene8;

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="PENUTUP • RUJUKAN UTAMA"
      title={absTimeSec < SM_TRIGGERS.s8Shelf ? "Sikap Bijak Seorang Muslim" : "8 Kitab Rujukan Utama"}
      noFadeOut
      reserveSubtitle={false}
    >
      <BeatStage absTimeSec={absTimeSec} startSec={startSec} endSec={SM_TRIGGERS.s8Shelf + 0.1}>
        <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 30 }}>
          {SUMMARY_POINTS.map((item, idx) => {
            const p = spring({
              frame: Math.max(0, (absTimeSec - item.triggerSec) * fps),
              fps,
              config: { damping: 14, stiffness: 160 },
            });
            const checkDraw = interpolate(
              absTimeSec,
              [item.triggerSec + 0.18, item.triggerSec + 0.65],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 28,
                  padding: "36px 36px",
                  borderRadius: 26,
                  backgroundColor: SM_COLORS.paperCard,
                  border: `3px solid ${SM_COLORS.gold}`,
                  boxShadow: "0 14px 32px rgba(30,29,27,0.1)",
                  opacity: interpolate(p, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                  transform: `translateY(${interpolate(p, [0, 1], [32, 0])}px) scale(${interpolate(p, [0, 1], [0.94, 1])})`,
                }}
              >
                <svg width={68} height={68} viewBox="0 0 64 64" style={{ flexShrink: 0 }}>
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
                    fontSize: 38,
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

      <BeatStage absTimeSec={absTimeSec} startSec={SM_TRIGGERS.s8Shelf} endSec={endSec + 1}>
        <div
          style={{
            width: 920,
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "28px 20px",
          }}
        >
          {SM_KITAB_GALLERY.map((kitab, idx) => {
            const p = spring({
              frame: Math.max(0, (absTimeSec - (SM_TRIGGERS.s8Shelf + idx * 0.1)) * fps),
              fps,
              config: { damping: 14, stiffness: 155 },
            });
            const isTypo = kitab.coverSrc.startsWith("typo:");
            return (
              <div
                key={kitab.id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                  opacity: interpolate(p, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                  transform: `translateY(${interpolate(p, [0, 1], [30, 0])}px) scale(${interpolate(p, [0, 1], [0.9, 1])})`,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "2 / 2.85",
                    borderRadius: 10,
                    overflow: "hidden",
                    border: `2.5px solid ${SM_COLORS.gold}`,
                    boxShadow: "0 14px 28px rgba(30,29,27,0.22)",
                    backgroundColor: "#FFFFFF",
                  }}
                >
                  {isTypo ? (
                    <TypoKitabCover
                      bg={kitab.coverSrc.slice(5)}
                      arabicTitle={kitab.arabicTitle}
                      title={kitab.title}
                      author={kitab.author}
                      compact
                    />
                  ) : (
                    <Img
                      src={staticFile(kitab.coverSrc)}
                      alt={kitab.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                  )}
                </div>
                <div
                  style={{
                    fontFamily: "Georgia, Lora, serif",
                    fontSize: 19,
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
        <div
          style={{
            marginTop: 12,
            fontFamily: "Plus Jakarta Sans, sans-serif",
            fontSize: 22,
            fontWeight: 600,
            color: SM_COLORS.primaryMuted,
            textAlign: "center",
          }}
        >
          + Al-Minhaj (Syarh Muslim) • Latha&apos;if Al-Ma&apos;arif
        </div>
      </BeatStage>
    </SceneShell>
  );
};
