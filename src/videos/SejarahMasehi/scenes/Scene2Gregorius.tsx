import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { SM_COLORS, SM_SCENES, SM_TRIGGERS } from "../constants";
import { KoreksiOrbitSvg } from "../svg/KoreksiOrbitSvg";
import { SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

export const Scene2Gregorius: React.FC<Props> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const { startSec, endSec } = SM_SCENES.scene2;

  const pill1 = interpolate(absTimeSec, [SM_TRIGGERS.s2ElevenMin, SM_TRIGGERS.s2ElevenMin + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pill2 = interpolate(absTimeSec, [SM_TRIGGERS.s2TenDays, SM_TRIGGERS.s2TenDays + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pill3 = interpolate(absTimeSec, [SM_TRIGGERS.s2Equinox, SM_TRIGGERS.s2Equinox + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const cardSpring = spring({
    frame: Math.max(0, (absTimeSec - SM_TRIGGERS.s2Gregorius) * fps),
    fps,
    config: { damping: 22, stiffness: 135 },
  });
  const strikeP = interpolate(absTimeSec, [SM_TRIGGERS.s2Jump - 0.1, SM_TRIGGERS.s2Jump + 0.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const oct15P = interpolate(absTimeSec, [SM_TRIGGERS.s2Oct15 - 0.1, SM_TRIGGERS.s2Oct15 + 0.45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const leapP = interpolate(absTimeSec, [SM_TRIGGERS.s2Leap, SM_TRIGGERS.s2Leap + 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const gregP = interpolate(absTimeSec, [SM_TRIGGERS.s2Gregorian - 0.2, SM_TRIGGERS.s2Gregorian + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="BABAK 2 • KOREKSI ASTRONOMI (1582 M)"
      title="Selisih 11 Menit & Gregorius XIII"
    >
      <KoreksiOrbitSvg absTimeSec={absTimeSec} startSec={startSec} size={520} />

      {/* 3-step compact data drift strip */}
      <div
        style={{
          display: "flex",
          width: 940,
          justifyContent: "space-between",
          alignItems: "stretch",
          gap: 12,
        }}
      >
        {[
          { op: pill1, main: "+11 menit", sub: "kelebihan / tahun", color: SM_COLORS.gold },
          { op: pill2, main: "10 hari", sub: "menumpuk >1.200 thn", color: SM_COLORS.brick },
          { op: pill3, main: "21 → 11 Mar", sub: "ekuinoks mundur", color: SM_COLORS.primary },
        ].map((item, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              padding: "16px 14px",
              borderRadius: 14,
              backgroundColor: SM_COLORS.paperCard,
              border: `1.8px solid ${item.color}`,
              textAlign: "center",
              opacity: Math.max(0.18, item.op),
              transform: `translateY(${interpolate(item.op, [0, 1], [14, 0])}px)`,
              boxShadow: "0 8px 18px rgba(30,42,36,0.07)",
            }}
          >
            <div style={{ fontFamily: "Plus Jakarta Sans, Inter, sans-serif", fontSize: 30, fontWeight: 800, color: item.color }}>
              {item.main}
            </div>
            <div style={{ fontFamily: "Plus Jakarta Sans, Inter, sans-serif", fontSize: 19, color: SM_COLORS.primaryMuted, marginTop: 4 }}>
              {item.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Animated October 1582 Leap Card */}
      {absTimeSec >= SM_TRIGGERS.s2Gregorius - 0.1 && (
        <div
          style={{
            width: 940,
            marginTop: 8,
            padding: "24px 28px",
            borderRadius: 18,
            backgroundColor: SM_COLORS.paperCard,
            border: `2px solid ${SM_COLORS.gold}`,
            boxShadow: "0 14px 30px rgba(30, 42, 36, 0.11)",
            opacity: interpolate(cardSpring, [0, 0.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            transform: `translateY(${interpolate(cardSpring, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              textAlign: "center",
              fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: SM_COLORS.gold,
              marginBottom: 16,
            }}
          >
            REFORMASI PAUS GREGORIUS XIII • OKTOBER 1582
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            {/* Kamis 4 Okt */}
            <div
              style={{
                flex: 1,
                padding: "16px 12px",
                borderRadius: 12,
                border: `1.5px solid ${SM_COLORS.primary}`,
                backgroundColor: "#FAF6EE",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 18, color: SM_COLORS.primaryMuted, fontWeight: 600 }}>Kamis</div>
              <div style={{ fontSize: 38, fontWeight: 800, color: SM_COLORS.primary }}>4 Okt</div>
            </div>

            {/* Strikethrough 5–14 Okt */}
            <div
              style={{
                flex: 1.15,
                position: "relative",
                padding: "16px 12px",
                borderRadius: 12,
                border: `1.5px dashed ${SM_COLORS.brick}`,
                backgroundColor: SM_COLORS.brickSoft,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 17, color: SM_COLORS.brick, fontWeight: 700 }}>Dihapus</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: SM_COLORS.brick, opacity: 0.78 }}>5–14 Okt</div>
              <div
                style={{
                  position: "absolute",
                  left: 12,
                  right: 12,
                  top: "58%",
                  height: 4,
                  backgroundColor: SM_COLORS.brick,
                  borderRadius: 2,
                  transformOrigin: "left center",
                  transform: `scaleX(${strikeP}) rotate(-4deg)`,
                }}
              />
            </div>

            {/* Jumat 15 Okt */}
            <div
              style={{
                flex: 1,
                padding: "16px 12px",
                borderRadius: 12,
                border: `2px solid ${SM_COLORS.olive}`,
                backgroundColor: SM_COLORS.oliveSoft,
                textAlign: "center",
                opacity: Math.max(0.25, oct15P),
                transform: `scale(${interpolate(oct15P, [0, 1], [0.92, 1])})`,
              }}
            >
              <div style={{ fontSize: 18, color: SM_COLORS.olive, fontWeight: 700 }}>Jumat</div>
              <div style={{ fontSize: 38, fontWeight: 800, color: SM_COLORS.olive }}>15 Okt</div>
            </div>
          </div>

          <div
            style={{
              marginTop: 18,
              display: "flex",
              justifyContent: "center",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            {leapP > 0.01 && (
              <div
                style={{
                  padding: "8px 18px",
                  borderRadius: 999,
                  backgroundColor: SM_COLORS.goldSoft,
                  border: `1px solid ${SM_COLORS.gold}`,
                  fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
                  fontSize: 20,
                  fontWeight: 700,
                  color: SM_COLORS.primary,
                  opacity: leapP,
                }}
              >
                Kabisat Abad ÷ 400
              </div>
            )}
            {gregP > 0.01 && (
              <div
                style={{
                  padding: "8px 18px",
                  borderRadius: 999,
                  backgroundColor: SM_COLORS.olive,
                  fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#FCF9F2",
                  opacity: gregP,
                }}
              >
                Kalender Gregorian
              </div>
            )}
          </div>
        </div>
      )}
    </SceneShell>
  );
};
