import React from "react";
import { SM_COLORS, SM_KITAB, SM_SCENES, SM_TRIGGERS } from "../constants";
import { KitabReferenceCard } from "../components/KitabReferenceCard";
import { AnimatedBranch, TasyjirNode } from "../components/TasyjirTree";
import { BeatStage, SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

/**
 * Beat 5A (219.96..229.6s): Big opening question card (subtitle ON 220..227.5s).
 * Beat 5B (229.6..235.8s): Full-width Al-Majmu' KitabShowcase V2 (subtitle OFF).
 * Beat 5C (235.8..250.2s): HUGE FULL-STAGE Tasyjir Fikih tree! (subtitle OFF).
 * Beat 5D (250.2..255.32s): Full-width Nihayat Al-Muhtaj KitabShowcase V2 (subtitle OFF).
 */
export const Scene5TasyjirFikih: React.FC<Props> = ({ absTimeSec }) => {
  const { startSec, endSec } = SM_SCENES.scene5;
  const inKitab = (absTimeSec >= 229.6 && absTimeSec < 235.8) || absTimeSec >= 250.2;

  return (
    <>
      <SceneShell
        absTimeSec={absTimeSec}
        startSec={startSec}
        endSec={endSec}
        kicker="BABAK 5 • FIKIH MAZHAB SYAFI'I"
        title={inKitab ? undefined : "Ibadah vs Muamalah"}
        reserveSubtitle={absTimeSec < 227.5}
      >
        {/* Beat 5A: Hook question */}
        <BeatStage absTimeSec={absTimeSec} startSec={startSec} endSec={229.7}>
          <TasyjirNode
            kicker="PERTANYAAN UTAMA"
            title="Bolehkah Pakai Kalender Masehi?"
            subtitle="Fikih Islam itu sangat jelas, tegas, dan realistis"
            badge={absTimeSec >= SM_TRIGGERS.s5Syafii ? "PANDANGAN MAZHAB SYAFI'I" : undefined}
            badgeColor={SM_COLORS.sage}
            absTimeSec={absTimeSec}
            triggerSec={startSec + 0.3}
            tone="gold"
          />
        </BeatStage>

        {/* Beat 5C: HUGE Full-Stage Tasyjir Fikih */}
        <BeatStage absTimeSec={absTimeSec} startSec={235.8} endSec={250.3}>
          <div style={{ position: "relative", width: 920, height: 1020 }}>
            <svg
              width={920}
              height={1020}
              viewBox="0 0 920 1020"
              style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
            >
              <AnimatedBranch x1={460} y1={210} x2={460} y2={300} absTimeSec={absTimeSec} triggerSec={SM_TRIGGERS.s5IbadahBranch} strokeWidth={6} />
              <AnimatedBranch x1={460} y1={600} x2={460} y2={680} absTimeSec={absTimeSec} triggerSec={SM_TRIGGERS.s5MuamalahBranch} strokeWidth={6} />
            </svg>

            <div style={{ position: "absolute", top: 10, left: 0, right: 0 }}>
              <TasyjirNode
                kicker="MAZHAB SYAFI'I"
                title="Hukum Kalender Masehi"
                subtitle="Pemilahan tegas antara ibadah & urusan duniawi"
                absTimeSec={absTimeSec}
                triggerSec={235.8}
                tone="gold"
              />
            </div>

            <div style={{ position: "absolute", top: 300, left: 0, right: 0 }}>
              <TasyjirNode
                kicker="CABANG 01 • SYARIAT"
                title="Ranah Ibadah"
                subtitle={
                  absTimeSec >= SM_TRIGGERS.s5IbadahItems
                    ? "Puasa Ramadan • Haji • Haul Zakat • Masa Iddah"
                    : "Ketetapan waktu ibadah kepada Allah"
                }
                badge={absTimeSec >= SM_TRIGGERS.s5IbadahBadge ? "WAJIB HIJRIAH" : undefined}
                badgeColor={SM_COLORS.sage}
                absTimeSec={absTimeSec}
                triggerSec={SM_TRIGGERS.s5IbadahBranch}
                tone="sage"
              />
            </div>

            <div style={{ position: "absolute", top: 680, left: 0, right: 0 }}>
              <TasyjirNode
                kicker="CABANG 02 • DUNIAWI"
                title="Ranah Muamalah"
                subtitle={
                  absTimeSec >= SM_TRIGGERS.s5MuamalahItems
                    ? "Administrasi • Kontrak Kerja • Jatuh Tempo Bisnis"
                    : "Urusan sipil & transaksi harian"
                }
                badge={absTimeSec >= SM_TRIGGERS.s5MuamalahBadge ? "BOLEH & SAH" : undefined}
                badgeColor={SM_COLORS.sage}
                absTimeSec={absTimeSec}
                triggerSec={SM_TRIGGERS.s5MuamalahBranch}
                tone="sage"
              />
            </div>
          </div>
        </BeatStage>
      </SceneShell>

      {/* Beat 5B: Full-width Al-Majmu' KitabShowcase V2 on full canvas */}
      {absTimeSec < 235.9 && (
        <KitabReferenceCard
          kitab={SM_KITAB.majmu}
          absTimeSec={absTimeSec}
          enterSec={SM_TRIGGERS.s5MajmuCard}
          exitSec={235.8}
        />
      )}

      {/* Beat 5D: Full-width Nihayat Al-Muhtaj KitabShowcase V2 on full canvas */}
      <KitabReferenceCard
        kitab={SM_KITAB.nihayah}
        absTimeSec={absTimeSec}
        enterSec={SM_TRIGGERS.s5NihayahCard}
        exitSec={endSec - 0.1}
      />
    </>
  );
};
