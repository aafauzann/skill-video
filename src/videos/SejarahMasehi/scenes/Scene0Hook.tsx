import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import { SM_COLORS, SM_SCENES, SM_TRIGGERS } from "../constants";
import { BeatStage, SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

const QUESTIONS = [
  {
    num: "01",
    text: "Dari mana asal-usul tahun Masehi ini?",
    triggerSec: SM_TRIGGERS.s0Q1,
    tone: "gold" as const,
  },
  {
    num: "02",
    text: "Bagaimana hukum perayaan malam tahun baru di Indonesia?",
    triggerSec: SM_TRIGGERS.s0Q2,
    tone: "brick" as const,
  },
  {
    num: "03",
    text: "Bolehkah kita tetap memakai kalendernya?",
    triggerSec: SM_TRIGGERS.s0Q3,
    tone: "sage" as const,
  },
  {
    num: "04",
    text: "Amalan apa yang terbaik saat itu?",
    triggerSec: SM_TRIGGERS.s0Q4,
    tone: "default" as const,
  },
];

/**
 * V3 Hook (0..29.04s):
 * Beat 0A (0..11.7s, noFadeIn): Tear-off calendar stack ("31 DES" -> "MALAM RAYA" -> "1 JAN")
 *   with subtle burst rings echoing Indonesia's lively night celebration (subtitle ON).
 * Beat 0B (11.7..29.04s): 4 crisp stacked question cards + trace pill (subtitle OFF).
 */
export const Scene0Hook: React.FC<Props> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const { startSec, endSec } = SM_SCENES.scene0;

  const peel1 = interpolate(absTimeSec, [2.2, 3.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const peel2 = interpolate(absTimeSec, [5.6, 6.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const traceP = spring({
    frame: Math.max(0, (absTimeSec - SM_TRIGGERS.s0Trace) * fps),
    fps,
    config: { damping: 15, stiffness: 145 },
  });

  const bob = Math.sin(absTimeSec * 2.2) * 5;
  const sparkBurst = (t0: number, period = 2.4) => {
    const phase = ((Math.max(0, absTimeSec - t0)) % period) / period;
    return {
      r: interpolate(phase, [0, 1], [16, 120]),
      op: interpolate(phase, [0, 0.25, 0.8, 1], [0, 0.65, 0.2, 0]),
    };
  };
  const sp1 = sparkBurst(5.2, 2.2);
  const sp2 = sparkBurst(6.1, 2.6);

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      noFadeIn
      reserveSubtitle={absTimeSec < 11.7}
    >
      {/* Beat 0A: Tear-off calendar stack + festive monoline spark bursts */}
      <BeatStage absTimeSec={absTimeSec} startSec={0} endSec={11.85} noFadeIn>
        <div
          style={{
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 23,
            fontWeight: 800,
            letterSpacing: "0.2em",
            color: SM_COLORS.sage,
          }}
        >
          SEJARAH &amp; FIKIH • MALAM TAHUN BARU
        </div>

        <div
          style={{
            position: "relative",
            width: 680,
            height: 490,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Subtle animated SWF firework line bursts behind calendar */}
          {absTimeSec >= 5.0 && (
            <svg
              width={680}
              height={490}
              viewBox="0 0 680 490"
              style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
            >
              {[
                { cx: 105, cy: 130, sp: sp1, col: SM_COLORS.gold },
                { cx: 575, cy: 165, sp: sp2, col: SM_COLORS.terracotta },
              ].map((b, bi) => (
                <g key={bi} opacity={b.sp.op}>
                  {Array.from({ length: 8 }).map((_, i) => {
                    const ang = (i * Math.PI) / 4;
                    const r1 = b.sp.r * 0.45;
                    const r2 = b.sp.r;
                    return (
                      <line
                        key={i}
                        x1={b.cx + Math.cos(ang) * r1}
                        y1={b.cy + Math.sin(ang) * r1}
                        x2={b.cx + Math.cos(ang) * r2}
                        y2={b.cy + Math.sin(ang) * r2}
                        stroke={b.col}
                        strokeWidth={4}
                        strokeLinecap="round"
                      />
                    );
                  })}
                  <circle cx={b.cx} cy={b.cy} r={b.sp.r * 0.25} fill="none" stroke={b.col} strokeWidth={2.5} />
                </g>
              ))}
            </svg>
          )}

          {/* Giant 430px Tear-Off Calendar Stack */}
          <div style={{ position: "relative", width: 430, height: 455, transform: `translateY(${bob}px)` }}>
            {/* Base: 1 JAN */}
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
              <div
                style={{
                  backgroundColor: SM_COLORS.sage,
                  padding: "22px 34px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ width: 18, height: 18, borderRadius: "50%", backgroundColor: SM_COLORS.gold }} />
                <span
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 34,
                    fontWeight: 800,
                    letterSpacing: "0.22em",
                    color: "#FDFCF9",
                  }}
                >
                  JAN
                </span>
                <span style={{ width: 18, height: 18, borderRadius: "50%", backgroundColor: SM_COLORS.gold }} />
              </div>
              <div style={{ padding: "40px 20px", textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: "Georgia, Lora, serif",
                    fontSize: 224,
                    fontWeight: 700,
                    lineHeight: 0.9,
                    color: SM_COLORS.primary,
                  }}
                >
                  1
                </div>
                <div
                  style={{
                    marginTop: 18,
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 25,
                    fontWeight: 800,
                    letterSpacing: "0.14em",
                    color: SM_COLORS.goldDeep,
                  }}
                >
                  TAHUN MASEHI
                </div>
              </div>
            </div>

            {/* Peeling page 2: MALAM RAMAI */}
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
                <div
                  style={{
                    backgroundColor: SM_COLORS.gold,
                    padding: "22px 30px",
                    textAlign: "center",
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 28,
                    fontWeight: 800,
                    color: SM_COLORS.primary,
                    letterSpacing: "0.14em",
                  }}
                >
                  MALAM PERGANTIAN
                </div>
                <div style={{ padding: "50px 20px", textAlign: "center" }}>
                  <div style={{ fontFamily: "Georgia, serif", fontSize: 184, fontWeight: 700, lineHeight: 0.92, color: SM_COLORS.terracotta }}>
                    31
                  </div>
                  <div
                    style={{
                      marginTop: 22,
                      fontFamily: "Plus Jakarta Sans, sans-serif",
                      fontSize: 23,
                      fontWeight: 800,
                      color: SM_COLORS.primaryMuted,
                    }}
                  >
                    KEMBANG API • KONVOI
                  </div>
                </div>
              </div>
            )}

            {/* Peeling page 1: DES 31 */}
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
                <div
                  style={{
                    backgroundColor: SM_COLORS.primary,
                    padding: "22px 34px",
                    textAlign: "center",
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 30,
                    fontWeight: 800,
                    color: SM_COLORS.gold,
                    letterSpacing: "0.16em",
                  }}
                >
                  DES
                </div>
                <div style={{ padding: "50px 20px", textAlign: "center" }}>
                  <div style={{ fontFamily: "Georgia, serif", fontSize: 192, fontWeight: 700, lineHeight: 0.92, color: SM_COLORS.primary }}>
                    31
                  </div>
                  <div
                    style={{
                      marginTop: 18,
                      fontFamily: "Plus Jakarta Sans, sans-serif",
                      fontSize: 24,
                      fontWeight: 700,
                      color: SM_COLORS.primaryMuted,
                    }}
                  >
                    MALAM TAHUN BARU
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 6 }}>
          <div style={{ fontFamily: "Georgia, Lora, serif", fontSize: 64, fontWeight: 700, lineHeight: 1.12, color: SM_COLORS.primary }}>
            Sejarah Tahun Masehi
          </div>
          <div style={{ fontFamily: "Georgia, Lora, serif", fontSize: 64, fontWeight: 700, lineHeight: 1.15, color: SM_COLORS.sage }}>
            &amp; Sikap Islam
          </div>
        </div>
      </BeatStage>

      {/* Beat 0B: 4 crisp stacked question cards (subtitle hidden) */}
      <BeatStage absTimeSec={absTimeSec} startSec={11.7} endSec={endSec}>
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <div style={{ fontFamily: "Georgia, Lora, serif", fontSize: 56, fontWeight: 700, color: SM_COLORS.primary, lineHeight: 1.15 }}>
            Pernah Kepikiran Nggak?
          </div>
          <div style={{ width: 140, height: 5, backgroundColor: SM_COLORS.gold, borderRadius: 3, margin: "16px auto 0" }} />
        </div>

        <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 20 }}>
          {QUESTIONS.map((q) => {
            if (absTimeSec < q.triggerSec - 0.1) return null;
            const p = spring({
              frame: Math.max(0, (absTimeSec - q.triggerSec) * fps),
              fps,
              config: { damping: 14, stiffness: 155 },
            });
            const border =
              q.tone === "gold"
                ? SM_COLORS.gold
                : q.tone === "brick"
                  ? SM_COLORS.brick
                  : q.tone === "sage"
                    ? SM_COLORS.sage
                    : SM_COLORS.primary;
            const bg =
              q.tone === "gold"
                ? SM_COLORS.goldSoft
                : q.tone === "brick"
                  ? SM_COLORS.brickSoft
                  : q.tone === "sage"
                    ? SM_COLORS.sageSoft
                    : SM_COLORS.paperCard;
            return (
              <div
                key={q.num}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  padding: "26px 34px",
                  borderRadius: 24,
                  backgroundColor: bg,
                  border: `3px solid ${border}`,
                  boxShadow: "0 14px 30px rgba(30,29,27,0.09)",
                  opacity: interpolate(p, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                  transform: `translateY(${interpolate(p, [0, 1], [32, 0])}px) scale(${interpolate(p, [0, 1], [0.94, 1])})`,
                }}
              >
                <div
                  style={{
                    width: 66,
                    height: 66,
                    borderRadius: 18,
                    backgroundColor: border,
                    color: "#FDFCF9",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Georgia, serif",
                    fontSize: 30,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {q.num}
                </div>
                <div
                  style={{
                    fontFamily: "Georgia, Lora, serif",
                    fontSize: 35,
                    fontWeight: 700,
                    color: SM_COLORS.primary,
                    lineHeight: 1.24,
                  }}
                >
                  {q.text}
                </div>
              </div>
            );
          })}
        </div>

        {absTimeSec >= SM_TRIGGERS.s0Trace - 0.1 && (
          <div
            style={{
              marginTop: 8,
              padding: "16px 38px",
              borderRadius: 999,
              backgroundColor: SM_COLORS.sage,
              color: "#FDFCF9",
              fontFamily: "Plus Jakarta Sans, sans-serif",
              fontSize: 29,
              fontWeight: 800,
              letterSpacing: "0.03em",
              opacity: interpolate(traceP, [0, 0.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              transform: `scale(${interpolate(traceP, [0, 1], [0.86, 1])})`,
            }}
          >
            Yuk, bahas pelan-pelan dari akarnya →
          </div>
        )}
      </BeatStage>
    </SceneShell>
  );
};
