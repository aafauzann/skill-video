import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { SM_COLORS, SM_KITAB, SM_SCENES, SM_TRIGGERS } from "../constants";
import { ArabicVerseBox } from "../components/ArabicVerseBox";
import { KitabReferenceCard } from "../components/KitabReferenceCard";
import { AnimatedBranch, TasyjirNode } from "../components/TasyjirTree";
import { BatasTasyabbuhSvg } from "../svg/BatasTasyabbuhSvg";
import { BeatStage, SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

const HURA_ITEMS = [
  { text: "Kembang api & petasan", triggerSec: SM_TRIGGERS.s4Fireworks },
  { text: "Konvoi bising ganggu pengguna jalan", triggerSec: SM_TRIGGERS.s4Convoy },
  { text: "Begadang sampai tinggal salat Subuh", triggerSec: SM_TRIGGERS.s4Subuh },
  { text: "Mabuk-mabukan & campur baur bebas", triggerSec: SM_TRIGGERS.s4Drunk },
  { text: "Mudarat & tabdzir (sia-sia harta)", triggerSec: SM_TRIGGERS.s4Tabdzir },
];

const MUBAH_SYARAT = [
  "Tidak ada niat menyerupai syiar agama lain",
  "Bebas dari maksiat dan hura-hura",
  "Tidak membuang-buang harta (tabdzir)",
  "Tidak melalaikan kewajiban salat",
];

/**
 * V3 Scene 4 (197.42..320.20s): Hukum 3 bentuk perayaan malam tahun baru di Indonesia.
 * Subtitle ON only 197.42..205.5s (pure animated BatasTasyabbuhSvg).
 * All KitabReferenceCards rendered OUTSIDE <SceneShell> on full 1080×1920 canvas.
 */
export const Scene4HukumPerayaan: React.FC<Props> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const { startSec, endSec } = SM_SCENES.scene4;
  const inKitab =
    (absTimeSec >= SM_TRIGGERS.s4BajuriCard && absTimeSec < 261.55) ||
    (absTimeSec >= SM_TRIGGERS.s4TuhfahCard && absTimeSec < 295.35);

  const stageTitle =
    absTimeSec < 213.9
      ? "Hukum Perayaan Malam Tahun Baru"
      : absTimeSec < 261.5
        ? "1. Menyerupai Syiar Agama Lain"
        : absTimeSec < 295.3
          ? "2. Hura-Hura & Maksiat"
          : "3. Kumpul Keluarga Biasa";

  return (
    <>
      <SceneShell
        absTimeSec={absTimeSec}
        startSec={startSec}
        endSec={endSec}
        kicker="BABAK 4 • FIKIH MAZHAB SYAFI'I"
        title={inKitab ? undefined : stageTitle}
        reserveSubtitle={absTimeSec < 205.5}
      >
        {/* Beat 4A: Animated balance scale intro (subtitle ON) */}
        <BeatStage absTimeSec={absTimeSec} startSec={startSec} endSec={205.65}>
          <BatasTasyabbuhSvg absTimeSec={absTimeSec} startSec={startSec} size={820} />
        </BeatStage>

        {/* Beat 4B: 3-Branch Overview Tasyjir */}
        <BeatStage absTimeSec={absTimeSec} startSec={205.5} endSec={214.05}>
          <div style={{ position: "relative", width: 920, height: 1000 }}>
            <svg
              width={920}
              height={1000}
              viewBox="0 0 920 1000"
              style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
            >
              <AnimatedBranch x1={460} y1={196} x2={460} y2={288} absTimeSec={absTimeSec} triggerSec={208.5} strokeWidth={6} />
              <AnimatedBranch x1={460} y1={468} x2={460} y2={530} absTimeSec={absTimeSec} triggerSec={210.0} strokeWidth={6} />
              <AnimatedBranch x1={460} y1={710} x2={460} y2={772} absTimeSec={absTimeSec} triggerSec={211.5} strokeWidth={6} />
            </svg>

            <div style={{ position: "absolute", top: 10, left: 0, right: 0 }}>
              <TasyjirNode
                kicker="PRINSIP PEMETAAN ADIL"
                title="Niat & Isi Acara"
                subtitle="Tidak menyamaratakan semua kegiatan malam tahun baru"
                absTimeSec={absTimeSec}
                triggerSec={205.55}
                tone="gold"
              />
            </div>

            <div style={{ position: "absolute", top: 288, left: 40, right: 40 }}>
              <TasyjirNode
                kicker="KATEGORI 01"
                title="Syiar Agama Lain (Tasyabbuh)"
                badge="HARAM"
                badgeColor={SM_COLORS.brick}
                absTimeSec={absTimeSec}
                triggerSec={208.6}
                tone="brick"
                style={{ padding: "20px 28px" }}
              />
            </div>

            <div style={{ position: "absolute", top: 530, left: 40, right: 40 }}>
              <TasyjirNode
                kicker="KATEGORI 02"
                title="Hura-Hura, Maksiat & Tabdzir"
                badge="HARAM"
                badgeColor={SM_COLORS.brick}
                absTimeSec={absTimeSec}
                triggerSec={210.1}
                tone="brick"
                style={{ padding: "20px 28px" }}
              />
            </div>

            <div style={{ position: "absolute", top: 772, left: 40, right: 40 }}>
              <TasyjirNode
                kicker="KATEGORI 03"
                title="Kumpul Keluarga Biasa"
                badge="MUBAH (BERSYARAT)"
                badgeColor={SM_COLORS.sage}
                absTimeSec={absTimeSec}
                triggerSec={211.6}
                tone="sage"
                style={{ padding: "20px 28px" }}
              />
            </div>
          </div>
        </BeatStage>

        {/* Beat 4C: Cabang 1 — Tasyabbuh card */}
        <BeatStage absTimeSec={absTimeSec} startSec={213.9} endSec={225.15}>
          <TasyjirNode
            kicker="BENTUK PERTAMA • GARIS BATAS AKIDAH"
            title="Menyamai Syiar Agama Lain"
            subtitle="Jika diniatkan mengikuti atau menyerupai hari raya keagamaan non-Muslim"
            badge={absTimeSec >= 220.8 ? "HARAM • TASYABBUH" : undefined}
            badgeColor={SM_COLORS.brick}
            absTimeSec={absTimeSec}
            triggerSec={214.0}
            tone="brick"
          />
          {absTimeSec >= SM_TRIGGERS.s4HadisLabel - 2.9 && (
            <TasyjirNode
              kicker="DALIL UTAMA"
              title="Larangan Tasyabbuh"
              subtitle="Berlaku ketika meniru kekhasan ritual, simbol, atau perayaan keagamaan lain"
              absTimeSec={absTimeSec}
              triggerSec={222.3}
              tone="gold"
            />
          )}
        </BeatStage>

        {/* Beat 4D: Full-stage HR. Abu Dawud */}
        <BeatStage absTimeSec={absTimeSec} startSec={225.0} endSec={237.95}>
          <ArabicVerseBox
            label="HR. ABU DAWUD"
            lines={[
              {
                text: "مَنْ تَشَبَّهَ بِقَوْمٍ فَهُوَ مِنْهُمْ",
                startSec: SM_TRIGGERS.s4HadisStart,
                endSec: SM_TRIGGERS.s4HadisEnd,
              },
            ]}
            fontSize={68}
            translation="Barang siapa menyerupai suatu kaum, maka ia termasuk bagian dari mereka."
            absTimeSec={absTimeSec}
            enterSec={225.15}
            highlightStartSec={SM_TRIGGERS.s4HadisStart}
            highlightEndSec={SM_TRIGGERS.s4HadisEnd}
            showTranslationSec={SM_TRIGGERS.s4HadisTrans}
          />
        </BeatStage>

        {/* Beat 4E: Cabang 2 — Hura-hura checklist */}
        <BeatStage absTimeSec={absTimeSec} startSec={261.5} endSec={286.75}>
          <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 18 }}>
            {HURA_ITEMS.map((item, idx) => {
              if (absTimeSec < item.triggerSec - 0.15) return null;
              const p = spring({
                frame: Math.max(0, (absTimeSec - item.triggerSec) * fps),
                fps,
                config: { damping: 14, stiffness: 165 },
              });
              return (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 22,
                    padding: "24px 32px",
                    borderRadius: 22,
                    backgroundColor: SM_COLORS.brickSoft,
                    border: `3px solid ${SM_COLORS.brick}`,
                    boxShadow: "0 12px 26px rgba(30,29,27,0.09)",
                    opacity: interpolate(p, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                    transform: `translateX(${interpolate(p, [0, 1], [-36, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: "50%",
                      backgroundColor: SM_COLORS.brick,
                      color: "#FDFCF9",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 30,
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    ✕
                  </div>
                  <div
                    style={{
                      fontFamily: "Georgia, Lora, serif",
                      fontSize: 34,
                      fontWeight: 700,
                      color: SM_COLORS.primary,
                      lineHeight: 1.25,
                    }}
                  >
                    {item.text}
                  </div>
                </div>
              );
            })}

            {absTimeSec >= 278.5 && (
              <div
                style={{
                  marginTop: 12,
                  alignSelf: "center",
                  padding: "16px 42px",
                  borderRadius: 999,
                  backgroundColor: SM_COLORS.brick,
                  color: "#FDFCF9",
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 30,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  boxShadow: "0 10px 24px rgba(140, 59, 50, 0.3)",
                }}
              >
                WALAU TANPA NIAT MENIRU: TETAP HARAM
              </div>
            )}
          </div>
        </BeatStage>

        {/* Beat 4F: Cabang 3 — Kumpul keluarga netral (MUBAH + 4 syarat) */}
        <BeatStage absTimeSec={absTimeSec} startSec={295.3} endSec={endSec}>
          <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 20 }}>
            <TasyjirNode
              kicker="BENTUK KETIGA • MEMANFAATKAN HARI LIBUR"
              title="Kumpul Keluarga & Makan Biasa"
              subtitle="Dengan 4 syarat menurut perincian Imam Ibnu Hajar Al-Haitami:"
              badge={absTimeSec >= SM_TRIGGERS.s4Allowed ? "HUKUM ASAL: BOLEH / MUBAH" : undefined}
              badgeColor={SM_COLORS.sage}
              absTimeSec={absTimeSec}
              triggerSec={295.4}
              tone="sage"
              style={{ padding: "24px 30px" }}
            />

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {MUBAH_SYARAT.map((syarat, idx) => {
                const trig = 304.2 + idx * 2.1;
                if (absTimeSec < trig - 0.1) return null;
                const p = spring({
                  frame: Math.max(0, (absTimeSec - trig) * fps),
                  fps,
                  config: { damping: 14, stiffness: 165 },
                });
                return (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 20,
                      padding: "20px 28px",
                      borderRadius: 20,
                      backgroundColor: SM_COLORS.paperCard,
                      border: `2.5px solid ${SM_COLORS.sage}`,
                      opacity: interpolate(p, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                      transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        backgroundColor: SM_COLORS.sage,
                        color: "#FDFCF9",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 26,
                        fontWeight: 800,
                        flexShrink: 0,
                      }}
                    >
                      ✓
                    </div>
                    <div
                      style={{
                        fontFamily: "Plus Jakarta Sans, sans-serif",
                        fontSize: 29,
                        fontWeight: 700,
                        color: SM_COLORS.primary,
                      }}
                    >
                      {syarat}
                    </div>
                  </div>
                );
              })}
            </div>

            {absTimeSec >= SM_TRIGGERS.s4BetterDoa - 0.1 && (
              <div
                style={{
                  marginTop: 6,
                  padding: "20px 30px",
                  borderRadius: 20,
                  backgroundColor: SM_COLORS.goldSoft,
                  border: `3px solid ${SM_COLORS.gold}`,
                  textAlign: "center",
                  fontFamily: "Georgia, Lora, serif",
                  fontSize: 32,
                  fontWeight: 700,
                  fontStyle: "italic",
                  color: SM_COLORS.primary,
                }}
              >
                Lebih mulia bila diisi doa &amp; kebaikan
              </div>
            )}
          </div>
        </BeatStage>
      </SceneShell>

      {/* Kitab cards rendered OUTSIDE SceneShell for full-canvas positioning */}
      {absTimeSec < 247.05 && (
        <KitabReferenceCard
          kitab={SM_KITAB.bajuri}
          absTimeSec={absTimeSec}
          enterSec={SM_TRIGGERS.s4BajuriCard}
          exitSec={246.95}
        />
      )}
      {absTimeSec >= 246.9 && absTimeSec < 261.6 && (
        <KitabReferenceCard
          kitab={SM_KITAB.fatawaKubra}
          absTimeSec={absTimeSec}
          enterSec={SM_TRIGGERS.s4FatawaCard}
          exitSec={261.5}
        />
      )}
      {absTimeSec >= 286.7 && absTimeSec < 295.4 && (
        <KitabReferenceCard
          kitab={SM_KITAB.tuhfah}
          absTimeSec={absTimeSec}
          enterSec={SM_TRIGGERS.s4TuhfahCard}
          exitSec={295.3}
        />
      )}
    </>
  );
};
