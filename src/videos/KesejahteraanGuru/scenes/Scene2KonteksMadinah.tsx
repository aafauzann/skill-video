import React from "react";
import { KG_COLORS, KG_SCENES, KG_TRIGGERS } from "../constants";
import { BeatStage, SceneShell } from "../components/SceneShell";
import { AnimatedBranch, TasyjirNode } from "../components/TasyjirTree";
import { MadinahPerangSvg } from "../svg/Illustrations";

export const Scene2KonteksMadinah: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={KG_SCENES.scene2.startSec}
      endSec={KG_SCENES.scene2.endSec}
      kicker="KONTEKS 2 HIJRIAH"
      title="Celah Literasi Madinah"
      reserveSubtitle={absTimeSec < 74.4}
    >
      {/* Beat 1: Pure illustration (Subtitle ON) */}
      <BeatStage absTimeSec={absTimeSec} startSec={KG_SCENES.scene2.startSec} endSec={KG_TRIGGERS.s2Literasi}>
        <MadinahPerangSvg absTimeSec={absTimeSec} startSec={KG_SCENES.scene2.startSec} />
      </BeatStage>

      {/* Beat 2: Two-node Tasyjir comparison converging on output */}
      <BeatStage absTimeSec={absTimeSec} startSec={KG_TRIGGERS.s2Literasi} endSec={KG_SCENES.scene2.endSec}>
        <div style={{ width: 920, display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
          <div style={{ display: "flex", width: "100%", gap: 28, justifyContent: "space-between" }}>
            <TasyjirNode
              width={446}
              kicker="MAKKAH"
              title="Quraisy"
              subtitle="Banyak yang mahir membaca & menulis"
              tone="gold"
              absTimeSec={absTimeSec}
              triggerSec={KG_TRIGGERS.s2Quraisy}
            />
            <TasyjirNode
              width={446}
              kicker="MADINAH"
              title="Masyarakat Baru"
              subtitle="Tradisi tulis-baca belum merata"
              tone="brick"
              absTimeSec={absTimeSec}
              triggerSec={KG_TRIGGERS.s2MadinahGap}
            />
          </div>

          <svg width={920} height={110} viewBox="0 0 920 110" style={{ overflow: "visible" }}>
            <AnimatedBranch
              x1={223}
              y1={0}
              x2={460}
              y2={106}
              curved
              absTimeSec={absTimeSec}
              triggerSec={KG_TRIGGERS.s2Output - 0.8}
              stroke={KG_COLORS.gold}
            />
            <AnimatedBranch
              x1={697}
              y1={0}
              x2={460}
              y2={106}
              curved
              absTimeSec={absTimeSec}
              triggerSec={KG_TRIGGERS.s2Output - 0.6}
              stroke={KG_COLORS.gold}
            />
          </svg>

          <TasyjirNode
            width={820}
            kicker="KEBIJAKAN PENDIDIKAN"
            title="Kebebasan Diikat Output Jelas"
            subtitle="Tawanan yang pandai menulis dibebaskan setelah mengajar anak-anak Madinah hingga melek huruf."
            badge="TARGET: 10 ANAK MELEK HURUF"
            badgeColor={KG_COLORS.sage}
            tone="sage"
            absTimeSec={absTimeSec}
            triggerSec={KG_TRIGGERS.s2Output - 0.4}
          />
        </div>
      </BeatStage>
    </SceneShell>
  );
};
