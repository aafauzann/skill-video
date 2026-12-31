import React from "react";
import { Img, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import { SM_COLORS, SM_KITAB_LIST, SM_SCENES, SM_TRIGGERS } from "../constants";
import { SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

const SUMMARY_POINTS = [
  { text: "Pakai Masehi sebatas administrasi & muamalah", triggerSec: SM_TRIGGERS.s8Point1 },
  { text: "Jaga kalender Hijriah untuk seluruh ibadah", triggerSec: SM_TRIGGERS.s8Point2 },
  { text: "Hindari tasyabbuh & hura-hura", triggerSec: SM_TRIGGERS.s8Point3 },
  { text: "Hidupkan waktu lalai dengan zikir & ketaatan", triggerSec: SM_TRIGGERS.s8Point4 },
];

export const Scene8Ending: React.FC<Props> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const { startSec, endSec } = SM_SCENES.scene8;

  const shelfP = interpolate(absTimeSec, [startSec + 0.6, startSec + 1.4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="RINGKASAN • RUJUKAN UTAMA"
      title="Sikap Bijak Seorang Muslim"
      noFadeOut
    >
      {/* 4 Checklist Points */}
      <div
        style={{
          width: 920,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          marginTop: 6,
        }}
      >
        {SUMMARY_POINTS.map((item, idx) => {
          const p = spring({
            frame: Math.max(0, (absTimeSec - item.triggerSec) * fps),
            fps,
            config: { damping: 22, stiffness: 145 },
          });
          const op = Math.max(0.18, interpolate(p, [0, 0.8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
          const checkDraw = interpolate(absTimeSec, [item.triggerSec, item.triggerSec + 0.45], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                padding: "20px 26px",
                borderRadius: 16,
                backgroundColor: SM_COLORS.paperCard,
                border: `1.8px solid ${op > 0.5 ? SM_COLORS.gold : SM_COLORS.primarySoft}`,
                boxShadow: "0 8px 20px rgba(30, 42, 36, 0.08)",
                opacity: op,
                transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
              }}
            >
              <svg width={44} height={44} viewBox="0 0 44 44" style={{ flexShrink: 0 }}>
                <circle
                  cx="22"
                  cy="22"
                  r="19"
                  fill={SM_COLORS.goldSoft}
                  stroke={SM_COLORS.gold}
                  strokeWidth="2.5"
                />
                <path
                  d="M 13 22 L 19 28 L 31 15"
                  fill="none"
                  stroke={SM_COLORS.gold}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={36}
                  strokeDashoffset={36 * (1 - checkDraw)}
                />
              </svg>
              <div
                style={{
                  fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
                  fontSize: 28,
                  fontWeight: 700,
                  color: SM_COLORS.primary,
                  lineHeight: 1.3,
                }}
              >
                {item.text}
              </div>
            </div>
          );
        })}
      </div>

      {/* Horizontal row of 6 kitab cover miniatures */}
      <div
        style={{
          marginTop: 34,
          width: 940,
          opacity: shelfP,
          transform: `translateY(${interpolate(shelfP, [0, 1], [18, 0])}px)`,
        }}
      >
        <div
          style={{
            textAlign: "center",
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: SM_COLORS.gold,
            marginBottom: 16,
          }}
        >
          6 KITAB RUJUKAN MU&apos;TABAR
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 14,
            padding: "18px 20px",
            borderRadius: 16,
            backgroundColor: "rgba(252, 249, 242, 0.85)",
            border: `1.5px solid rgba(179, 139, 77, 0.45)`,
          }}
        >
          {SM_KITAB_LIST.map((kitab) => (
            <div
              key={kitab.id}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: "100%",
                  aspectRatio: "2 / 2.85",
                  borderRadius: 6,
                  overflow: "hidden",
                  border: `1.5px solid ${SM_COLORS.gold}`,
                  boxShadow: "0 8px 18px rgba(30, 42, 36, 0.16)",
                  backgroundColor: "#ffffff",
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
                  fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
                  fontSize: 15,
                  fontWeight: 700,
                  color: SM_COLORS.primary,
                  textAlign: "center",
                  lineHeight: 1.2,
                  minHeight: 32,
                }}
              >
                {kitab.title}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 14,
            textAlign: "center",
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 16,
            color: SM_COLORS.primary,
            opacity: 0.65,
            borderTop: `1px solid rgba(179, 139, 77, 0.35)`,
            paddingTop: 12,
          }}
        >
          Tafsir Al-Maraghi • Fath Al-Bari • Al-Majmu&apos; • Nihayat Al-Muhtaj • Hasyiyah Al-Bajuri • Latha&apos;if Al-Ma&apos;arif
        </div>
      </div>
    </SceneShell>
  );
};
