import React from "react";
import { KG_COLORS, KG_SCENES, KG_TRIGGERS } from "../constants";
import { BeatStage, SceneShell } from "../components/SceneShell";
import { AnimatedBranch, TasyjirNode } from "../components/TasyjirTree";

export const Scene5TigaKebocoran: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={KG_SCENES.scene5.startSec}
      endSec={KG_SCENES.scene5.endSec}
      kicker="DAMPAK ILMIAH"
      title="Tiga Kebocoran Berantai"
      reserveSubtitle={absTimeSec < 210.8}
    >
      {/* Beat 1: Opening rhetorical question (Subtitle ON) */}
      <BeatStage absTimeSec={absTimeSec} startSec={KG_SCENES.scene5.startSec} endSec={KG_TRIGGERS.s5BadarCompare}>
        <div
          style={{
            width: 880,
            padding: "58px 46px",
            borderRadius: 30,
            backgroundColor: KG_COLORS.goldSoft,
            border: `3px solid ${KG_COLORS.gold}`,
            textAlign: "center",
            boxSizing: "border-box",
          }}
        >
          <div style={{ fontFamily: "Georgia, serif", fontSize: 112, fontWeight: 700, color: KG_COLORS.terracotta, lineHeight: 0.9, marginBottom: 16 }}>
            ?
          </div>
          <div style={{ fontFamily: "Georgia, Lora, serif", fontSize: 40, fontWeight: 700, color: KG_COLORS.primary, lineHeight: 1.32 }}>
            Apa akibat ilmiahnya bagi generasi?
          </div>
        </div>
      </BeatStage>

      {/* Beat 2: Contrast with Badar focus */}
      <BeatStage absTimeSec={absTimeSec} startSec={KG_TRIGGERS.s5BadarCompare} endSec={KG_TRIGGERS.s5TigaBocor}>
        <TasyjirNode
          width={920}
          kicker="BADAR • TAHUN 2 HIJRIAH"
          title="Mengunci Fokus Pendidikan"
          subtitle="Tawanan yang mengajar terikat target jelas: 10 anak harus menguasai tulisan."
          badge="LITERASI BUKAN KERJA SAMPINGAN"
          badgeColor={KG_COLORS.sage}
          tone="sage"
          absTimeSec={absTimeSec}
          triggerSec={KG_TRIGGERS.s5BadarCompare}
        />
        <div
          style={{
            width: 920,
            display: "flex",
            gap: 20,
            justifyContent: "space-between",
          }}
        >
          {["Pencatatan", "Administrasi", "Daya Serap Ilmu"].map((item, idx) => (
            <div
              key={item}
              style={{
                flex: 1,
                padding: "24px 16px",
                borderRadius: 20,
                backgroundColor: KG_COLORS.paperCard,
                border: `2.5px solid ${KG_COLORS.gold}`,
                textAlign: "center",
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 25,
                fontWeight: 800,
                color: KG_COLORS.sage,
                opacity: absTimeSec >= KG_TRIGGERS.s5BadarCompare + 12 + idx * 0.6 ? 1 : 0.35,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </BeatStage>

      {/* Beat 3: 3 Cascading Leaks vertical tasyjir */}
      <BeatStage absTimeSec={absTimeSec} startSec={KG_TRIGGERS.s5TigaBocor} endSec={KG_SCENES.scene5.endSec}>
        <div style={{ width: 920, display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
          <TasyjirNode
            kicker="KEBOCORAN 01"
            title="Waktu & Kedalaman"
            subtitle="Energi terbagi ke kerja sampingan; pendalaman konsep menyusut jadi sekadar gugurkan kewajiban."
            tone="brick"
            absTimeSec={absTimeSec}
            triggerSec={KG_TRIGGERS.s5Bocor1}
          />
          <svg width={920} height={46} viewBox="0 0 920 46">
            <AnimatedBranch x1={460} y1={0} x2={460} y2={46} absTimeSec={absTimeSec} triggerSec={KG_TRIGGERS.s5Bocor2 - 0.5} stroke={KG_COLORS.brick} strokeWidth={6} />
          </svg>
          <TasyjirNode
            kicker="KEBOCORAN 02"
            title="Seleksi & Regenerasi"
            subtitle="Talenta terbaik keluar ke sektor lain yang lebih menjamin hidup, melemahkan riset kelas."
            tone="gold"
            absTimeSec={absTimeSec}
            triggerSec={KG_TRIGGERS.s5Bocor2}
          />
          <svg width={920} height={46} viewBox="0 0 920 46">
            <AnimatedBranch x1={460} y1={0} x2={460} y2={46} absTimeSec={absTimeSec} triggerSec={KG_TRIGGERS.s5Bocor3 - 0.5} stroke={KG_COLORS.brick} strokeWidth={6} />
          </svg>
          <TasyjirNode
            kicker="KEBOCORAN 03"
            title="Standar Berpikir"
            subtitle="Kelas terjebak administratif & hafalan pendek — bukan bertanya, menulis, dan menguji gagasan."
            tone="brick"
            absTimeSec={absTimeSec}
            triggerSec={KG_TRIGGERS.s5Bocor3}
          />
        </div>
      </BeatStage>
    </SceneShell>
  );
};
