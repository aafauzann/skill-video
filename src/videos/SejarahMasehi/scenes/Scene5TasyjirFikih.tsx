import React from "react";
import { SM_COLORS, SM_KITAB, SM_SCENES, SM_TRIGGERS } from "../constants";
import { KitabReferenceCard } from "../components/KitabReferenceCard";
import { AnimatedBranch, TasyjirNode } from "../components/TasyjirTree";
import { SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

export const Scene5TasyjirFikih: React.FC<Props> = ({ absTimeSec }) => {
  const { startSec, endSec } = SM_SCENES.scene5;

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="BABAK 5 • PEMILAHAN FIKIH MAZHAB SYAFI'I"
      title="Ibadah vs Muamalah"
    >
      {/* Full Programmatic SVG Tasyjir Tree */}
      <div
        style={{
          position: "relative",
          width: 940,
          height: 460,
        }}
      >
        <svg
          width={940}
          height={460}
          viewBox="0 0 940 460"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Root -> Left branch (Ibadah) */}
          <AnimatedBranch
            x1={470}
            y1={116}
            x2={225}
            y2={212}
            absTimeSec={absTimeSec}
            triggerSec={SM_TRIGGERS.s5IbadahBranch}
            curved
            strokeWidth={3.5}
          />
          {/* Root -> Right branch (Muamalah) */}
          <AnimatedBranch
            x1={470}
            y1={116}
            x2={715}
            y2={212}
            absTimeSec={absTimeSec}
            triggerSec={SM_TRIGGERS.s5MuamalahBranch}
            curved
            strokeWidth={3.5}
          />
        </svg>

        {/* Parent node */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: 600,
          }}
        >
          <TasyjirNode
            title="Hukum Kalender Masehi"
            subtitle="Mazhab Syafi'i • Imam An-Nawawi & Imam Ar-Ramli"
            absTimeSec={absTimeSec}
            triggerSec={startSec + 0.35}
            tone="gold"
          />
        </div>

        {/* Left child: Ibadah */}
        <div
          style={{
            position: "absolute",
            top: 212,
            left: 10,
            width: 430,
          }}
        >
          <TasyjirNode
            title="Ranah Ibadah"
            subtitle={
              absTimeSec >= SM_TRIGGERS.s5IbadahItems
                ? "Puasa • Haji • Zakat • Iddah"
                : "Ketetapan waktu ibadah syar'i"
            }
            badge={
              absTimeSec >= SM_TRIGGERS.s5IbadahBadge
                ? "WAJIB HIJRIAH"
                : undefined
            }
            badgeColor={SM_COLORS.olive}
            absTimeSec={absTimeSec}
            triggerSec={SM_TRIGGERS.s5IbadahBranch}
            tone="olive"
          />
        </div>

        {/* Right child: Muamalah */}
        <div
          style={{
            position: "absolute",
            top: 212,
            right: 10,
            width: 430,
          }}
        >
          <TasyjirNode
            title="Ranah Muamalah"
            subtitle={
              absTimeSec >= SM_TRIGGERS.s5MuamalahItems
                ? "Administrasi • Kerja • Bisnis"
                : "Urusan duniawi & catatan sipil"
            }
            badge={
              absTimeSec >= SM_TRIGGERS.s5MuamalahBadge
                ? "BOLEH & SAH"
                : undefined
            }
            badgeColor={SM_COLORS.olive}
            absTimeSec={absTimeSec}
            triggerSec={SM_TRIGGERS.s5MuamalahBranch}
            tone="olive"
          />
        </div>
      </div>

      {/* Alternating Kitab Cards below the Tasyjir tree */}
      <div style={{ width: 960, minHeight: 270, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {absTimeSec < SM_TRIGGERS.s5NihayahCard - 0.1 ? (
          <KitabReferenceCard
            kitab={SM_KITAB.majmu}
            absTimeSec={absTimeSec}
            enterSec={SM_TRIGGERS.s5MajmuCard}
            exitSec={SM_TRIGGERS.s5NihayahCard - 0.1}
            compact
          />
        ) : (
          <KitabReferenceCard
            kitab={SM_KITAB.nihayah}
            absTimeSec={absTimeSec}
            enterSec={SM_TRIGGERS.s5NihayahCard}
            exitSec={endSec - 0.1}
            compact
          />
        )}
      </div>
    </SceneShell>
  );
};
