import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { DH_COLORS, DH_KITAB_GALLERY, DH_SCENES, DH_TRIGGERS } from "../constants";
import { BeatStage, SceneShell } from "../components/SceneShell";
import { TasyjirNode } from "../components/TasyjirTree";

export const Scene5Penutup: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { startSec, endSec } = DH_SCENES.scene5;
  const { fps } = useVideoConfig();

  return (
    <SceneShell
      absTimeSec={absTimeSec}
      startSec={startSec}
      endSec={endSec}
      kicker="PENUTUP"
      title="Peduli itu Mulia, Ibadah Ikut Wahyu"
      noFadeOut
      reserveSubtitle={false}
    >
      {/* Beat 1: Reflektif — Prinsip Ta'abbudi */}
      <BeatStage absTimeSec={absTimeSec} startSec={369.46} endSec={387.0}>
        <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 22 }}>
          <TasyjirNode
            kicker="UKURAN FIKIH"
            title="Bukan sekadar siapa yang paling membutuhkan secara emosional"
            subtitle="Melainkan: apakah ada 'adam al-qudrah (ketidakmampuan) yang sah menurut fikih?"
            tone="gold"
            absTimeSec={absTimeSec}
            triggerSec={DH_TRIGGERS.s5Prinsip}
          />
          <TasyjirNode
            kicker="SIFAT IBADAH"
            title="Haji & Dam bersifat Ta'abbudi"
            subtitle="Tunduk pada tuntunan wahyu, bukan sekadar hitung-hitungan manfaat."
            badge="TA'ABBUDI"
            badgeColor={DH_COLORS.sage}
            tone="sage"
            absTimeSec={absTimeSec}
            triggerSec={DH_TRIGGERS.s5Taabbudi}
          />
        </div>
      </BeatStage>

      {/* Beat 2: Ringkasan + Galeri Kitab Rujukan + Wallahu A'lam */}
      <BeatStage absTimeSec={absTimeSec} startSec={387.0} endSec={endSec}>
        <div style={{ width: 936, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          {/* Key quote banner */}
          <div
            style={{
              width: "100%",
              padding: "20px 28px",
              borderRadius: 20,
              backgroundColor: DH_COLORS.sageSoft,
              border: `2.5px solid ${DH_COLORS.sage}`,
              textAlign: "center",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontFamily: "Georgia, Lora, serif",
                fontSize: 30,
                fontWeight: 700,
                color: DH_COLORS.primary,
                lineHeight: 1.35,
              }}
            >
              “Niat memberi manfaat tetap harus berjalan di atas rel tuntunan syariat.”
            </div>
          </div>

          {/* 5x2 Compact Kitab Rujukan Gallery */}
          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 12,
            }}
          >
            {DH_KITAB_GALLERY.map((k, idx) => {
              const p = spring({
                frame: Math.max(0, (absTimeSec - (387.4 + idx * 0.14)) * fps),
                fps,
                config: { damping: 16, stiffness: 160 },
              });
              return (
                <div
                  key={k.id}
                  style={{
                    height: 158,
                    borderRadius: 10,
                    background: `linear-gradient(155deg, ${k.color} 0%, #141918 100%)`,
                    border: `2px solid ${DH_COLORS.gold}`,
                    padding: "10px 6px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    textAlign: "center",
                    boxSizing: "border-box",
                    opacity: interpolate(p, [0, 0.7], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                    transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
                    boxShadow: "0 8px 18px rgba(20, 25, 24, 0.2)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "Amiri, serif",
                      fontSize: 20,
                      fontWeight: 700,
                      color: "#F7E6BE",
                      direction: "rtl",
                      unicodeBidi: "isolate",
                      lineHeight: 1.25,
                    }}
                  >
                    {k.arabicTitle}
                  </div>
                  <div style={{ width: 32, height: 1, backgroundColor: DH_COLORS.gold, opacity: 0.8 }} />
                  <div
                    style={{
                      fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: "#FDFCF9",
                      lineHeight: 1.2,
                    }}
                  >
                    {k.latinTitle}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Wallahu A'lam closing badge */}
          <div
            style={{
              marginTop: 6,
              padding: "12px 34px",
              borderRadius: 999,
              backgroundColor: DH_COLORS.goldSoft,
              border: `2px solid ${DH_COLORS.gold}`,
              fontFamily: "Amiri, Georgia, serif",
              fontSize: 34,
              fontWeight: 700,
              color: DH_COLORS.sage,
              opacity: interpolate(absTimeSec, [DH_TRIGGERS.s5Closing - 0.5, DH_TRIGGERS.s5Closing + 0.3], [0.25, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            وَاللهُ أَعْلَمُ بِالصَّوَابِ
          </div>
        </div>
      </BeatStage>
    </SceneShell>
  );
};
