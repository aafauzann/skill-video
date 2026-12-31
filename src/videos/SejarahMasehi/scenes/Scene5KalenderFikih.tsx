import React from "react";
import { SM_COLORS, SM_KITAB, SM_SCENES, SM_TRIGGERS } from "../constants";
import { KitabReferenceCard } from "../components/KitabReferenceCard";
import { AnimatedBranch, TasyjirNode } from "../components/TasyjirTree";
import { HilalHijriahSvg } from "../svg/HilalHijriahSvg";
import { BeatStage, SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

/**
 * V3 Scene 5 (320.20..370.88s): Hukum Memakai Kalender Masehi (Al-Majmu' & Nihayat Al-Muhtaj).
 * Subtitle ON only 320.20..327.2s (HilalHijriahSvg intro).
 */
export const Scene5KalenderFikih: React.FC<Props> = ({ absTimeSec }) => {
  const { startSec, endSec } = SM_SCENES.scene5;
  const inKitab =
    (absTimeSec >= SM_TRIGGERS.s5MajmuCard && absTimeSec < 337.9) ||
    (absTimeSec >= SM_TRIGGERS.s5NihayahCard && absTimeSec < 363.6);

  return (
    <>
      <SceneShell
        absTimeSec={absTimeSec}
        startSec={startSec}
        endSec={endSec}
        kicker="BABAK 5 • PEMILAHAN KALENDER"
        title={inKitab ? undefined : "Bolehkah Memakai Kalender Masehi?"}
        reserveSubtitle={absTimeSec < 327.2}
      >
        {/* Beat 5A: Animated Hilal transition (subtitle ON 320.2..327.2s) */}
        <BeatStage absTimeSec={absTimeSec} startSec={startSec} endSec={331.55}>
          <HilalHijriahSvg absTimeSec={absTimeSec} startSec={startSec} size={840} />
        </BeatStage>

        {/* Beat 5B: Giant Stacked Tasyjir Fikih (Ibadah vs Duniawi) */}
        <BeatStage absTimeSec={absTimeSec} startSec={337.9} endSec={358.25}>
          <div style={{ position: "relative", width: 920, height: 1020 }}>
            <svg
              width={920}
              height={1020}
              viewBox="0 0 920 1020"
              style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
            >
              <AnimatedBranch
                x1={460}
                y1={206}
                x2={460}
                y2={310}
                absTimeSec={absTimeSec}
                triggerSec={SM_TRIGGERS.s5IbadahBranch}
                strokeWidth={6}
              />
              <AnimatedBranch
                x1={460}
                y1={620}
                x2={460}
                y2={704}
                absTimeSec={absTimeSec}
                triggerSec={SM_TRIGGERS.s5MuamalahBranch}
                strokeWidth={6}
              />
            </svg>

            <div style={{ position: "absolute", top: 6, left: 0, right: 0 }}>
              <TasyjirNode
                kicker="MAZHAB SYAFI'I"
                title="Hukum Kalender Masehi"
                subtitle="Dipilah tegas antara ranah ibadah dan urusan duniawi"
                absTimeSec={absTimeSec}
                triggerSec={SM_TRIGGERS.s5Tasyjir}
                tone="gold"
                style={{ padding: "24px 30px" }}
              />
            </div>

            <div style={{ position: "absolute", top: 310, left: 0, right: 0 }}>
              <TasyjirNode
                kicker="CABANG 01 • PENENTUAN WAKTU IBADAH"
                title="Ranah Ibadah"
                subtitle={
                  absTimeSec >= SM_TRIGGERS.s5IbadahItems
                    ? "Puasa Ramadan • Haji • Haul Zakat • Masa Iddah"
                    : "Seluruh ketentuan waktu ibadah syar'i"
                }
                badge={absTimeSec >= SM_TRIGGERS.s5IbadahBadge ? "WAJIB QAMARIYAH (HIJRIAH)" : undefined}
                badgeColor={SM_COLORS.sage}
                absTimeSec={absTimeSec}
                triggerSec={SM_TRIGGERS.s5IbadahBranch}
                tone="sage"
                style={{ padding: "26px 32px" }}
              />
            </div>

            <div style={{ position: "absolute", top: 704, left: 0, right: 0 }}>
              <TasyjirNode
                kicker="CABANG 02 • URUSAN DUNIAWI"
                title="Ranah Muamalah"
                subtitle={
                  absTimeSec >= SM_TRIGGERS.s5MuamalahItems
                    ? "Administrasi • Jadwal Kerja • Kontrak • Jatuh Tempo"
                    : "Keperluan teknis dan pencatatan harian"
                }
                badge={absTimeSec >= SM_TRIGGERS.s5MuamalahBadge ? "BOLEH & SAH" : undefined}
                badgeColor={SM_COLORS.goldDeep}
                absTimeSec={absTimeSec}
                triggerSec={SM_TRIGGERS.s5MuamalahBranch}
                tone="default"
                style={{ padding: "26px 32px" }}
              />
            </div>
          </div>
        </BeatStage>

        {/* Beat 5C: Bold Takeaway Card */}
        <BeatStage absTimeSec={absTimeSec} startSec={363.6} endSec={endSec}>
          <TasyjirNode
            kicker="KESIMPULAN FIKIH"
            title="Bukan Alat Penanggalannya"
            subtitle="Yang dilarang adalah ikut merayakan ritual agama lain atau kemaksiatannya — bukan memakai kalender Masehi sebagai alat penanggalan."
            badge="JERNIH • TERUKUR"
            badgeColor={SM_COLORS.sage}
            absTimeSec={absTimeSec}
            triggerSec={SM_TRIGGERS.s5Takeaway}
            tone="gold"
            style={{ padding: "44px 40px" }}
          />
        </BeatStage>
      </SceneShell>

      {absTimeSec < 337.95 && (
        <KitabReferenceCard
          kitab={SM_KITAB.majmu}
          absTimeSec={absTimeSec}
          enterSec={SM_TRIGGERS.s5MajmuCard}
          exitSec={337.85}
        />
      )}
      {absTimeSec >= 358.1 && absTimeSec < 363.65 && (
        <KitabReferenceCard
          kitab={SM_KITAB.nihayah}
          absTimeSec={absTimeSec}
          enterSec={SM_TRIGGERS.s5NihayahCard}
          exitSec={363.55}
        />
      )}
    </>
  );
};
