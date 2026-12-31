import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import { SM_COLORS, SM_SCENES, SM_TRIGGERS } from "../constants";
import { BeatStage, SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

/**
 * Dynamic SWF-style Hook:
 * Beat 0A (0..8.1s): Giant tactile tear-off calendar stack ("31 DEC" peeling off to "1 JAN"!)
 * with main editorial title & subtitle active below.
 * Beat 0B (8.1..20.26s): Big full-width question cards (subtitle hidden).
 */
export const Scene0Hook: React.FC<Props> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const { startSec, endSec } = SM_SCENES.scene0;

  // Tear-off page peels upward between 1.6s..3.2s and again slightly
  const peel1 = interpolate(absTimeSec, [1.5, 2.7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const peel2 = interpolate(absTimeSec, [4.2, 5.4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const q1P = spring({
    frame: Math.max(0, (absTimeSec - SM_TRIGGERS.s0Title) * fps),
    fps,
    config: { damping: 14, stiffness: 155 },
  });
  const q2P = spring({
    frame: Math.max(0, (absTimeSec - SM_TRIGGERS.s0Jan1) * fps),
    fps,
    config: { damping: 14, stiffness: 155 },
  });
  const traceP = spring({
    frame: Math.max(0, (absTimeSec - SM_TRIGGERS.s0Trace) * fps),
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  const bob = Math.sin(absTimeSec * 2.2) * 6;

  return (
    <SceneShell absTimeSec={absTimeSec} startSec={startSec} endSec={endSec} noFadeIn reserveSubtitle={absTimeSec < 8.1}>
      {/* BEAT 0A: Giant animated tear-off calendar stack + Title */}
      <BeatStage absTimeSec={absTimeSec} startSec={0} endSec={8.4} noFadeIn>
        <div
          style={{
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: "0.2em",
            color: SM_COLORS.sage,
          }}
        >
          SEJARAH &amp; FIKIH • PENANGGALAN
        </div>

        {/* Giant 440px Tear-Off Calendar Stack */}
        <div style={{ position: "relative", width: 440, height: 470, transform: `translateY(${bob}px)` }}>
          {/* Base card: 1 JAN */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 34,
              backgroundColor: SM_COLORS.paperCard,
              border: `4px solid ${SM_COLORS.primary}`,
              boxShadow: "0 26px 56px rgba(30,29,27,0.18)",
              overflow: "hidden",
            }}
          >
            <div style={{ backgroundColor: SM_COLORS.sage, padding: "24px 36px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ width: 20, height: 20, borderRadius: "50%", backgroundColor: SM_COLORS.gold }} />
              <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 34, fontWeight: 800, letterSpacing: "0.22em", color: "#FDFCF9" }}>
                JAN
              </span>
              <span style={{ width: 20, height: 20, borderRadius: "50%", backgroundColor: SM_COLORS.gold }} />
            </div>
            <div style={{ padding: "44px 20px", textAlign: "center" }}>
              <div style={{ fontFamily: "Georgia, Lora, serif", fontSize: 228, fontWeight: 700, lineHeight: 0.9, color: SM_COLORS.primary }}>
                1
              </div>
              <div style={{ marginTop: 18, fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 26, fontWeight: 800, letterSpacing: "0.14em", color: SM_COLORS.goldDeep }}>
                TAHUN MASEHI
              </div>
            </div>
          </div>

          {/* Peeling page #2: Gajian */}
          {peel2 < 1 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 34,
                backgroundColor: "#FAF6EE",
                border: `4px solid ${SM_COLORS.gold}`,
                overflow: "hidden",
                transformOrigin: "top center",
                transform: `translateY(${-peel2 * 520}px) rotate(${peel2 * 14}deg)`,
                opacity: 1 - peel2 * 0.9,
              }}
            >
              <div style={{ backgroundColor: SM_COLORS.gold, padding: "24px 36px", textAlign: "center", fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 30, fontWeight: 800, color: SM_COLORS.primary, letterSpacing: "0.14em" }}>
                GAJIAN
              </div>
              <div style={{ padding: "54px 20px", textAlign: "center" }}>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 196, fontWeight: 700, lineHeight: 0.9, color: SM_COLORS.sage }}>
                  25
                </div>
                <div style={{ marginTop: 18, fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 26, fontWeight: 700, color: SM_COLORS.primaryMuted }}>
                  TANGGAL GAJIAN
                </div>
              </div>
            </div>
          )}

          {/* Peeling page #1: Jadwal Kerja */}
          {peel1 < 1 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 34,
                backgroundColor: SM_COLORS.paperCard,
                border: `4px solid ${SM_COLORS.primary}`,
                overflow: "hidden",
                transformOrigin: "top center",
                transform: `translateY(${-peel1 * 520}px) rotate(${-peel1 * 16}deg)`,
                opacity: 1 - peel1 * 0.9,
              }}
            >
              <div style={{ backgroundColor: SM_COLORS.primary, padding: "24px 36px", textAlign: "center", fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 30, fontWeight: 800, color: SM_COLORS.gold, letterSpacing: "0.14em" }}>
                DES
              </div>
              <div style={{ padding: "54px 20px", textAlign: "center" }}>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 196, fontWeight: 700, lineHeight: 0.9, color: SM_COLORS.primary }}>
                  31
                </div>
                <div style={{ marginTop: 18, fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 26, fontWeight: 700, color: SM_COLORS.primaryMuted }}>
                  JADWAL &amp; TENGGAT
                </div>
              </div>
            </div>
          )}
        </div>

        <div style={{ textAlign: "center", marginTop: 10 }}>
          <div style={{ fontFamily: "Georgia, Lora, serif", fontSize: 66, fontWeight: 700, lineHeight: 1.12, color: SM_COLORS.primary }}>
            Sejarah Tahun Masehi
          </div>
          <div style={{ fontFamily: "Georgia, Lora, serif", fontSize: 66, fontWeight: 700, lineHeight: 1.15, color: SM_COLORS.sage }}>
            &amp; Sikap Islam
          </div>
        </div>
      </BeatStage>

      {/* BEAT 0B: Full-width big readable question cards (no subtitle!) */}
      <BeatStage absTimeSec={absTimeSec} startSec={8.1} endSec={20.26}>
        <div style={{ textAlign: "center", marginBottom: 16 }}>
          <div style={{ fontFamily: "Georgia, Lora, serif", fontSize: 58, fontWeight: 700, color: SM_COLORS.primary, lineHeight: 1.15 }}>
            Pernah Kepikiran?
          </div>
          <div style={{ width: 140, height: 5, backgroundColor: SM_COLORS.gold, borderRadius: 3, margin: "18px auto 0" }} />
        </div>

        <div
          style={{
            width: 920,
            padding: "40px 42px",
            borderRadius: 28,
            backgroundColor: SM_COLORS.paperCard,
            border: `3px solid ${SM_COLORS.gold}`,
            boxShadow: "0 16px 38px rgba(30,29,27,0.1)",
            opacity: interpolate(q1P, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            transform: `translateY(${interpolate(q1P, [0, 1], [40, 0])}px) scale(${interpolate(q1P, [0, 1], [0.92, 1])})`,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800, color: SM_COLORS.goldDeep, letterSpacing: "0.14em", marginBottom: 10 }}>
            PERTANYAAN 01
          </div>
          <div style={{ fontFamily: "Georgia, Lora, serif", fontSize: 44, fontWeight: 700, color: SM_COLORS.primary, lineHeight: 1.25 }}>
            Dari mana kalender Masehi sebenarnya berasal?
          </div>
        </div>

        {absTimeSec >= SM_TRIGGERS.s0Jan1 - 0.1 && (
          <div
            style={{
              width: 920,
              padding: "40px 42px",
              borderRadius: 28,
              backgroundColor: SM_COLORS.sageSoft,
              border: `3px solid ${SM_COLORS.sage}`,
              boxShadow: "0 16px 38px rgba(30,29,27,0.1)",
              opacity: interpolate(q2P, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              transform: `translateY(${interpolate(q2P, [0, 1], [40, 0])}px) scale(${interpolate(q2P, [0, 1], [0.92, 1])})`,
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 800, color: SM_COLORS.sage, letterSpacing: "0.14em", marginBottom: 10 }}>
              PERTANYAAN 02
            </div>
            <div style={{ fontFamily: "Georgia, Lora, serif", fontSize: 44, fontWeight: 700, color: SM_COLORS.primary, lineHeight: 1.25 }}>
              Benarkah 1 Januari hari lahir Nabi Isa a.s.?
            </div>
          </div>
        )}

        {absTimeSec >= SM_TRIGGERS.s0Trace - 0.1 && (
          <div
            style={{
              marginTop: 10,
              padding: "16px 36px",
              borderRadius: 999,
              backgroundColor: SM_COLORS.sage,
              color: "#FDFCF9",
              fontFamily: "Plus Jakarta Sans, sans-serif",
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: "0.04em",
              opacity: interpolate(traceP, [0, 0.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              transform: `scale(${interpolate(traceP, [0, 1], [0.85, 1])})`,
            }}
          >
            Yuk, kita telusuri pelan-pelan →
          </div>
        )}
      </BeatStage>
    </SceneShell>
  );
};
