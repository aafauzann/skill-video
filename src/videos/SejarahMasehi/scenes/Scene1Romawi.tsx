import React from "react";
import { SM_COLORS, SM_SCENES, SM_TRIGGERS } from "../constants";
import { AnimatedBranch, TasyjirNode } from "../components/TasyjirTree";
import { RomawiJulianSvg } from "../svg/RomawiJulianSvg";
import { BeatStage, SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

/**
 * V3 Scene 1 (29.04..65.28s):
 * Beat 1A (29.04..35.7s): HUGE 860px animated Roman sundial (subtitle ON).
 * Beat 1B (35.7..65.28s): FULL-STAGE giant vertical Tasyjir timeline (subtitle OFF).
 */
export const Scene1Romawi: React.FC<Props> = ({ absTimeSec }) => {
  const { startSec, endSec } = SM_SCENES.scene1;

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="BABAK 1 • ASAL-USUL"
      title="Akar Romawi & Kalender Julian"
      reserveSubtitle={absTimeSec < 35.7}
    >
      <BeatStage absTimeSec={absTimeSec} startSec={startSec} endSec={35.85}>
        <RomawiJulianSvg absTimeSec={absTimeSec} startSec={startSec} size={860} />
      </BeatStage>

      <BeatStage absTimeSec={absTimeSec} startSec={35.7} endSec={endSec}>
        <div style={{ position: "relative", width: 920, height: 1020 }}>
          <svg
            width={920}
            height={1020}
            viewBox="0 0 920 1020"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <AnimatedBranch
              x1={460}
              y1={210}
              x2={460}
              y2={336}
              absTimeSec={absTimeSec}
              triggerSec={SM_TRIGGERS.s1Caesar}
              strokeWidth={6}
            />
            <AnimatedBranch
              x1={460}
              y1={592}
              x2={460}
              y2={710}
              absTimeSec={absTimeSec}
              triggerSec={SM_TRIGGERS.s1Dionysius}
              strokeWidth={6}
            />
          </svg>

          <div style={{ position: "absolute", top: 10, left: 0, right: 0 }}>
            <TasyjirNode
              kicker="AWAL MULA"
              title="Romawi Kuno"
              subtitle="Kalender matahari awal peradaban bangsa Roma"
              absTimeSec={absTimeSec}
              triggerSec={35.75}
              tone="default"
            />
          </div>

          <div style={{ position: "absolute", top: 336, left: 0, right: 0 }}>
            <TasyjirNode
              kicker="45 SEBELUM MASEHI"
              title="Julius Caesar"
              subtitle="Kalender Julian • 365,25 hari setiap tahun"
              badge={absTimeSec >= SM_TRIGGERS.s1NoMasehi ? "BELUM ADA ISTILAH MASEHI" : undefined}
              badgeColor={SM_COLORS.primary}
              absTimeSec={absTimeSec}
              triggerSec={SM_TRIGGERS.s1Caesar}
              tone="gold"
            />
          </div>

          <div style={{ position: "absolute", top: 710, left: 0, right: 0 }}>
            <TasyjirNode
              kicker="532 M • RAHIB & AHLI FALAK"
              title="Dionysius Exiguus"
              subtitle="Menautkan kalender Romawi ke perkiraan lahir Nabi Isa a.s."
              badge={absTimeSec >= SM_TRIGGERS.s1Year1M ? "LAHIR PENOMORAN 1 M" : undefined}
              badgeColor={SM_COLORS.sage}
              absTimeSec={absTimeSec}
              triggerSec={SM_TRIGGERS.s1Dionysius}
              tone="sage"
            />
          </div>
        </div>
      </BeatStage>
    </SceneShell>
  );
};
