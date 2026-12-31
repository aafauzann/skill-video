import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import { SM_COLORS, SM_SCENES, SM_TRIGGERS } from "../constants";
import { KoreksiOrbitSvg } from "../svg/KoreksiOrbitSvg";
import { BeatStage, SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

const OCT_DAYS = Array.from({ length: 20 }, (_, i) => i + 1); // 1..20 Okt 1582

/**
 * Beat 2A (55.26..63.6s): HUGE 850px live orbiting Earth & counter-rotating armillary (subtitle ON).
 * Beat 2B (63.6..90.0s): Giant animated +11m → 10 hari → Ekuinoks 21 Mar → 11 Mar bars (subtitle OFF).
 * Beat 2C (90.0..115.16s): Dramatic October 1582 Calendar Grid where 5–14 Okt get slashed & tumble away!
 */
export const Scene2Gregorius: React.FC<Props> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const { startSec, endSec } = SM_SCENES.scene2;

  const pBar = interpolate(absTimeSec, [SM_TRIGGERS.s2ElevenMin, SM_TRIGGERS.s2TenDays + 0.6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const pShift = interpolate(absTimeSec, [SM_TRIGGERS.s2BackTo11 - 0.3, SM_TRIGGERS.s2BackTo11 + 0.6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const slashBase = SM_TRIGGERS.s2Jump - 0.5;
  const pOct15 = spring({
    frame: Math.max(0, (absTimeSec - SM_TRIGGERS.s2Oct15) * fps),
    fps,
    config: { damping: 12, stiffness: 180 },
  });
  const pLeap = interpolate(absTimeSec, [SM_TRIGGERS.s2Leap, SM_TRIGGERS.s2Leap + 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pGreg = interpolate(absTimeSec, [SM_TRIGGERS.s2Gregorian - 0.3, SM_TRIGGERS.s2Gregorian + 0.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="BABAK 2 • KOREKSI ASTRONOMI (1582 M)"
      title="Selisih 11 Menit & Gregorius XIII"
      reserveSubtitle={absTimeSec < 63.6}
    >
      {/* Beat 2A: Huge live orbital animation */}
      <BeatStage absTimeSec={absTimeSec} startSec={startSec} endSec={63.7}>
        <KoreksiOrbitSvg absTimeSec={absTimeSec} startSec={startSec} size={860} />
      </BeatStage>

      {/* Beat 2B: Giant Drift Accumulation Gauge */}
      <BeatStage absTimeSec={absTimeSec} startSec={63.6} endSec={90.2}>
        <div
          style={{
            width: 920,
            padding: "46px 40px",
            borderRadius: 30,
            backgroundColor: SM_COLORS.paperCard,
            border: `3px solid ${SM_COLORS.gold}`,
            boxShadow: "0 18px 44px rgba(30,29,27,0.12)",
          }}
        >
          <div style={{ textAlign: "center", fontSize: 25, fontWeight: 800, letterSpacing: "0.14em", color: SM_COLORS.brick }}>
            AKUMULASI SELISIH KALENDER JULIAN
          </div>
          <div style={{ textAlign: "center", fontFamily: "Georgia, serif", fontSize: 96, fontWeight: 700, color: SM_COLORS.primary, marginTop: 14 }}>
            +11 <span style={{ fontSize: 54, color: SM_COLORS.brick }}>menit/thn</span>
          </div>

          {/* Animated filling meter */}
          <div style={{ marginTop: 30, height: 48, borderRadius: 24, backgroundColor: SM_COLORS.paperMuted, border: `2.5px solid ${SM_COLORS.primary}`, overflow: "hidden", position: "relative" }}>
            <div style={{ width: `${Math.max(8, pBar * 100)}%`, height: "100%", backgroundColor: SM_COLORS.brick, borderRadius: 24 }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, fontSize: 26, fontWeight: 700, color: SM_COLORS.primaryMuted }}>
            <span>0 thn</span>
            <span style={{ color: SM_COLORS.brick }}>1.200+ thn → 10 HARI PENUH</span>
          </div>
        </div>

        {/* Visual Equinox slider 21 Mar -> 11 Mar */}
        <div
          style={{
            width: 920,
            padding: "38px 40px",
            borderRadius: 30,
            backgroundColor: SM_COLORS.sageSoft,
            border: `3px solid ${SM_COLORS.sage}`,
          }}
        >
          <div style={{ textAlign: "center", fontSize: 24, fontWeight: 800, letterSpacing: "0.12em", color: SM_COLORS.sage, marginBottom: 24 }}>
            AWAL MUSIM SEMI (EKUINOKS) BERGESER
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 20px" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 22, color: SM_COLORS.primaryMuted, fontWeight: 700 }}>SEHARUSNYA</div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 64, fontWeight: 700, color: SM_COLORS.sage }}>21 Mar</div>
            </div>
            <div style={{ fontSize: 64, color: SM_COLORS.brick, fontWeight: 800, transform: `translateX(${interpolate(pShift, [0, 1], [-18, 12])}px)` }}>
              →
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 22, color: SM_COLORS.brick, fontWeight: 700 }}>MUNDUR KE</div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 64, fontWeight: 700, color: SM_COLORS.brick }}>11 Mar</div>
            </div>
          </div>
          {absTimeSec >= SM_TRIGGERS.s2Easter - 0.2 && (
            <div style={{ marginTop: 22, textAlign: "center", fontSize: 28, fontWeight: 700, color: SM_COLORS.primary }}>
              Jadwal Paskah ikut melenceng jauh!
            </div>
          )}
        </div>
      </BeatStage>

      {/* Beat 2C: Giant Animated October 1582 Calendar Grid! */}
      <BeatStage absTimeSec={absTimeSec} startSec={90.0} endSec={endSec}>
        <div
          style={{
            width: 920,
            padding: "38px 34px",
            borderRadius: 30,
            backgroundColor: SM_COLORS.paperCard,
            border: `3px solid ${SM_COLORS.gold}`,
            boxShadow: "0 20px 50px rgba(30,29,27,0.14)",
          }}
        >
          <div style={{ textAlign: "center", fontSize: 26, fontWeight: 800, letterSpacing: "0.14em", color: SM_COLORS.sage, marginBottom: 8 }}>
            OKTOBER 1582
          </div>
          <div style={{ textAlign: "center", fontFamily: "Georgia, serif", fontSize: 40, fontWeight: 700, color: SM_COLORS.primary, marginBottom: 28 }}>
            Paus Gregorius XIII Menghapus 10 Hari
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}>
            {OCT_DAYS.map((day) => {
              const isDeleted = day >= 5 && day <= 14;
              const isOct4 = day === 4;
              const isOct15 = day === 15;
              const idx = day - 5;
              const killP = isDeleted
                ? interpolate(absTimeSec, [slashBase + idx * 0.08, slashBase + idx * 0.08 + 0.55], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : 0;

              return (
                <div
                  key={day}
                  style={{
                    position: "relative",
                    height: 118,
                    borderRadius: 18,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: isOct4
                      ? SM_COLORS.goldSoft
                      : isOct15
                        ? SM_COLORS.sage
                        : isDeleted
                          ? SM_COLORS.brickSoft
                          : SM_COLORS.paperMuted,
                    border: `3px solid ${isOct4 ? SM_COLORS.gold : isOct15 ? SM_COLORS.primary : isDeleted ? SM_COLORS.brick : SM_COLORS.border}`,
                    opacity: isDeleted ? 1 - killP * 0.65 : 1,
                    transform: isOct15 && absTimeSec >= SM_TRIGGERS.s2Oct15
                      ? `scale(${interpolate(pOct15, [0, 1], [1.22, 1])})`
                      : isDeleted
                        ? `rotate(${killP * (day % 2 === 0 ? 6 : -6)}deg) scale(${1 - killP * 0.12})`
                        : "none",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "Georgia, serif",
                      fontSize: 46,
                      fontWeight: 700,
                      color: isOct15 ? "#FDFCF9" : isDeleted ? SM_COLORS.brick : SM_COLORS.primary,
                    }}
                  >
                    {day}
                  </div>
                  {isOct4 && (
                    <div style={{ fontSize: 18, fontWeight: 800, color: SM_COLORS.goldDeep }}>KAMIS</div>
                  )}
                  {isOct15 && (
                    <div style={{ fontSize: 18, fontWeight: 800, color: "#E8C97E" }}>JUMAT</div>
                  )}
                  {isDeleted && killP > 0.05 && (
                    <div
                      style={{
                        position: "absolute",
                        left: 10,
                        right: 10,
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: SM_COLORS.brick,
                        transform: `rotate(-28deg) scaleX(${killP})`,
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 32, display: "flex", justifyContent: "center", gap: 22, flexWrap: "wrap" }}>
            {pLeap > 0.01 && (
              <div style={{ padding: "14px 30px", borderRadius: 999, backgroundColor: SM_COLORS.goldSoft, border: `2.5px solid ${SM_COLORS.gold}`, fontSize: 28, fontWeight: 800, color: SM_COLORS.primary, opacity: pLeap }}>
                Kabisat Abad ÷ 400
              </div>
            )}
            {pGreg > 0.01 && (
              <div style={{ padding: "14px 30px", borderRadius: 999, backgroundColor: SM_COLORS.sage, fontSize: 28, fontWeight: 800, color: "#FDFCF9", opacity: pGreg }}>
                Kalender Gregorian
              </div>
            )}
          </div>
        </div>
      </BeatStage>
    </SceneShell>
  );
};
