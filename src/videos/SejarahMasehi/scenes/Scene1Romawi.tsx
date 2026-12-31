import React from "react";
import { interpolate } from "remotion";
import { SM_COLORS, SM_SCENES, SM_TRIGGERS } from "../constants";
import { AnimatedBranch, TasyjirNode } from "../components/TasyjirTree";
import { RomawiJulianSvg } from "../svg/RomawiJulianSvg";
import { SceneShell } from "./SceneShell";

interface Props {
  absTimeSec: number;
}

export const Scene1Romawi: React.FC<Props> = ({ absTimeSec }) => {
  const { startSec, endSec } = SM_SCENES.scene1;

  const badgeNoteOpacity = interpolate(
    absTimeSec,
    [SM_TRIGGERS.s1NoMasehi, SM_TRIGGERS.s1NoMasehi + 0.5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="BABAK 1 • ASAL-USUL"
      title="Akar Romawi & Kalender Julian"
    >
      <RomawiJulianSvg absTimeSec={absTimeSec} startSec={startSec} size={500} />

      {/* Mini-Tasyjir Vertical Timeline */}
      <div
        style={{
          position: "relative",
          width: 860,
          height: 540,
          marginTop: 6,
        }}
      >
        <svg
          width={860}
          height={540}
          viewBox="0 0 860 540"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <AnimatedBranch
            x1={430}
            y1={108}
            x2={430}
            y2={182}
            absTimeSec={absTimeSec}
            triggerSec={SM_TRIGGERS.s1Caesar}
          />
          <AnimatedBranch
            x1={430}
            y1={304}
            x2={430}
            y2={378}
            absTimeSec={absTimeSec}
            triggerSec={SM_TRIGGERS.s1Dionysius}
          />
        </svg>

        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: 680,
          }}
        >
          <TasyjirNode
            title="Romawi Kuno"
            subtitle="Kalender matahari awal peradaban Roma"
            absTimeSec={absTimeSec}
            triggerSec={startSec + 0.4}
            tone="default"
          />
        </div>

        <div
          style={{
            position: "absolute",
            top: 182,
            left: "50%",
            transform: "translateX(-50%)",
            width: 740,
          }}
        >
          <TasyjirNode
            title="Julius Caesar (45 SM)"
            subtitle="Kalender Julian • 365,25 hari / tahun"
            badge={
              badgeNoteOpacity > 0.2 ? "BELUM ADA ISTILAH MASEHI" : undefined
            }
            badgeColor={SM_COLORS.primary}
            absTimeSec={absTimeSec}
            triggerSec={SM_TRIGGERS.s1Caesar}
            tone="gold"
          />
        </div>

        <div
          style={{
            position: "absolute",
            top: 378,
            left: "50%",
            transform: "translateX(-50%)",
            width: 780,
          }}
        >
          <TasyjirNode
            title="Dionysius Exiguus (532 M)"
            subtitle="Menautkan ke perkiraan lahir Nabi Isa a.s. → Tahun 1 M"
            badge={
              absTimeSec >= SM_TRIGGERS.s1Year1M ? "LAHIR PENOMORAN 1 M" : undefined
            }
            badgeColor={SM_COLORS.gold}
            absTimeSec={absTimeSec}
            triggerSec={SM_TRIGGERS.s1Dionysius}
            tone="olive"
          />
        </div>
      </div>
    </SceneShell>
  );
};
