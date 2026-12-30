import React from "react";
import { loadFont as loadAmiri } from "@remotion/google-fonts/Amiri";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMerriweather } from "@remotion/google-fonts/Merriweather";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { KineticSubtitle } from "../components/KineticSubtitle";
import { KitabCameraHighlight } from "../components/KitabCameraHighlight";
import { WatermarkOverlay } from "../components/WatermarkOverlay";
import {
  AnimatedBuildingsTremorOverlay,
  AnimatedEarthComparisonOverlay,
  AnimatedEarthOcean,
  AnimatedInertiaBus,
  AnimatedOceanLayers,
  AnimatedPendulum,
  AnimatedSolarSystem,
  AnimatedSunriseRaysOverlay,
  AnimatedSundialOverlay,
  AnimatedSyncElementsBadge,
} from "../components/hushun/AnimatedIllustrations";
import {
  HUSHUN_V2_ART,
  HUSHUN_V2_AUDIO_FILE,
  HUSHUN_V2_COLORS,
  HUSHUN_V2_CUT_END_FRAME,
  HUSHUN_V2_FPS,
  HUSHUN_V2_RESUME_START_FRAME,
  HUSHUN_V2_SCENES,
  HUSHUN_V2_TOTAL_FRAMES,
  HushunV2SceneConfig,
} from "../hushunV2Scenes";

export { HUSHUN_V2_FPS, HUSHUN_V2_TOTAL_FRAMES };

const { fontFamily: AMIRI_FONT } = loadAmiri("normal", {
  weights: ["400", "700"],
  subsets: ["arabic", "latin"],
});

const { fontFamily: INTER_FONT } = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const { fontFamily: MERRIWEATHER_FONT } = loadMerriweather("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

const SERIF_FONT = `${MERRIWEATHER_FONT}, Georgia, serif`;
const TRANSITION_FRAMES = 14;
const toFrame = (sec: number, fps: number) => Math.round(sec * fps);

/** Rentang detik di mana subtitle bawah disembunyikan agar tidak menumpuk kartu ayat/hadis/penutup */
const SUBTITLE_HIDDEN_RANGES: Array<[number, number]> = [
  [32.86, 36.6], // Divider 01
  [39.5, 54.1], // QS. Yasin: 38
  [63.64, 66.85], // Divider 02
  [70.1, 88.9], // Hadis Nabi Yusya'
  [135.66, 139.2], // Divider 03
  [166.36, 169.5], // Divider 04
  [261.6, 290.0], // Penutup
];

/** Latar belakang 9:16 editorial seragam (watercolor-ink di atas kertas krem #F5EFE6) */
const EditorialBackdrop: React.FC<{
  art: string;
  veilOpacity?: number;
  artOffsetY?: number;
  artScale?: number;
  sceneOpacity: number;
}> = ({ art, veilOpacity = 0.68, artOffsetY = 0, artScale = 1, sceneOpacity }) => {
  const localFrame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const drift = interpolate(localFrame, [0, Math.max(1, durationInFrames)], [1.0, 1.045], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: sceneOpacity,
        backgroundColor: HUSHUN_V2_COLORS.paperBg,
        overflow: "hidden",
      }}
    >
      <Img
        src={staticFile(art)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `translateY(${artOffsetY}px) scale(${drift * artScale})`,
          transformOrigin: "center center",
        }}
      />
      {veilOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(180deg, rgba(245,239,230,${Math.min(
              0.92,
              veilOpacity + 0.16
            )}) 0%, rgba(245,239,230,${veilOpacity}) 45%, rgba(245,239,230,${Math.min(
              0.94,
              veilOpacity + 0.18
            )}) 100%)`,
          }}
        />
      )}
    </div>
  );
};

/** Header editorial konsisten di semua 17 adegan: progress bar 8px + eyebrow + judul serif */
const EditorialHeader: React.FC<{
  label: string;
  title: string;
  progress: number;
  opacity?: number;
  showTitle?: boolean;
}> = ({ label, title, progress, opacity = 1, showTitle = true }) => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      pointerEvents: "none",
    }}
  >
    {/* Progress bar terracotta 8px di tepi atas */}
    <div
      style={{
        width: "100%",
        height: 8,
        backgroundColor: "rgba(30, 30, 30, 0.08)",
      }}
    >
      <div
        style={{
          width: `${Math.max(0, Math.min(100, progress * 100))}%`,
          height: "100%",
          backgroundColor: HUSHUN_V2_COLORS.accent,
        }}
      />
    </div>

    <div
      style={{
        position: "absolute",
        top: 96,
        left: 52,
        right: 52,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 18,
        opacity,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <span
          style={{
            width: 34,
            height: 2,
            backgroundColor: HUSHUN_V2_COLORS.accent,
          }}
        />
        <span
          style={{
            fontFamily: INTER_FONT,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "0.16em",
            color: HUSHUN_V2_COLORS.secondary,
            textAlign: "center",
          }}
        >
          {label}
        </span>
        <span
          style={{
            width: 34,
            height: 2,
            backgroundColor: HUSHUN_V2_COLORS.accent,
          }}
        />
      </div>

      {showTitle && (
        <div
          style={{
            fontFamily: SERIF_FONT,
            fontSize: 54,
            fontWeight: 700,
            lineHeight: 1.18,
            color: HUSHUN_V2_COLORS.ink,
            textAlign: "center",
            whiteSpace: "pre-line",
            maxWidth: 940,
            textWrap: "balance",
          }}
        >
          {title}
        </div>
      )}
    </div>
  </div>
);

/** Bingkai kertas ganda editorial yang seragam untuk kartu ayat, hadis, papan tulis, & contoh */
const EditorialCard: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      position: "relative",
      backgroundColor: HUSHUN_V2_COLORS.ivory,
      border: `2px solid ${HUSHUN_V2_COLORS.border}`,
      borderRadius: 22,
      boxShadow:
        "0 22px 52px rgba(30, 22, 14, 0.14), 0 6px 16px rgba(30, 22, 14, 0.08)",
      padding: "36px 40px",
      ...style,
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 10,
        borderRadius: 15,
        border: "1.2px solid rgba(184, 93, 67, 0.24)",
        pointerEvents: "none",
      }}
    />
    <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
  </div>
);

/** Blok ayat / hadis Arab + kapsul terjemahan tertunda hingga bacaan Arab selesai */
const ArabicVersePanel: React.FC<{
  arabic: string;
  caption: string;
  translation: string;
  showTranslationAtSec: number;
  absTimeSec: number;
  fontSize?: number;
}> = ({
  arabic,
  caption,
  translation,
  showTranslationAtSec,
  absTimeSec,
  fontSize = 42,
}) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);
  const trStartF = toFrame(showTranslationAtSec, fps);
  const trOp =
    absFrame >= trStartF
      ? interpolate(absFrame, [trStartF, trStartF + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const trLift = interpolate(trOp, [0, 1], [18, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        right: 56,
        top: 660,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 28,
      }}
    >
      <EditorialCard style={{ width: "100%", textAlign: "center", padding: "44px 42px" }}>
        <div
          dir="rtl"
          style={{
            fontFamily: AMIRI_FONT,
            fontSize,
            fontWeight: 700,
            lineHeight: 1.95,
            color: HUSHUN_V2_COLORS.ink,
            textWrap: "balance",
          }}
        >
          {arabic}
        </div>
        <div
          style={{
            marginTop: 22,
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "8px 22px",
            borderRadius: 999,
            backgroundColor: "rgba(184, 93, 67, 0.1)",
            border: "1px solid rgba(184, 93, 67, 0.3)",
            fontFamily: INTER_FONT,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: HUSHUN_V2_COLORS.accent,
          }}
        >
          {caption}
        </div>
      </EditorialCard>

      <div
        style={{
          width: "96%",
          backgroundColor: HUSHUN_V2_COLORS.paperBg,
          border: `1.5px solid ${HUSHUN_V2_COLORS.border}`,
          borderLeft: `6px solid ${HUSHUN_V2_COLORS.accent}`,
          borderRadius: 16,
          padding: "24px 32px",
          fontFamily: SERIF_FONT,
          fontStyle: "italic",
          fontSize: 29,
          lineHeight: 1.48,
          color: HUSHUN_V2_COLORS.ink,
          textAlign: "center",
          opacity: trOp,
          transform: `translateY(${trLift}px)`,
        }}
      >
        “{translation}”
      </div>
    </div>
  );
};

/** Divider bab tipografis bersih dengan angka besar watermark */
const DividerView: React.FC<{
  number: string;
  title: string;
  subtitle?: string;
}> = ({ number, title, subtitle }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f, fps, config: { damping: 24, stiffness: 120 } });
  const lift = interpolate(p, [0, 1], [28, 0]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 76px",
        textAlign: "center",
        transform: `translateY(${lift}px)`,
        opacity: p,
      }}
    >
      <div
        style={{
          fontFamily: SERIF_FONT,
          fontSize: 210,
          fontWeight: 700,
          lineHeight: 0.9,
          color: "rgba(184, 93, 67, 0.22)",
          marginBottom: -14,
        }}
      >
        {number}
      </div>
      <div
        style={{
          width: 110,
          height: 3,
          backgroundColor: HUSHUN_V2_COLORS.accent,
          marginBottom: 28,
        }}
      />
      <div
        style={{
          fontFamily: SERIF_FONT,
          fontSize: 64,
          fontWeight: 700,
          lineHeight: 1.16,
          color: HUSHUN_V2_COLORS.ink,
          textWrap: "balance",
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            marginTop: 22,
            fontFamily: INTER_FONT,
            fontSize: 28,
            fontWeight: 500,
            color: HUSHUN_V2_COLORS.secondary,
            lineHeight: 1.4,
            maxWidth: 780,
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};

/** Metode pembahasan: 4 kartu roadmap vertikal yang rapi */
const MetodeView: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);
  const items = [
    { num: "01", title: "Ayat Al-Qur'an", desc: "QS. Yasin : 38 tentang peredaran matahari", t: 24.32 },
    { num: "02", title: "Riwayat Hadis", desc: "Hadis Nabi Yusya' bin Nun as. (HR. Ahmad)", t: 25.08 },
    { num: "03", title: "Fondasi Akidah", desc: "Kausalitas menurut Imam Al-Ghazali", t: 26.44 },
    { num: "04", title: "Jawaban Syaikh Husain Al-Jisr", desc: "Kitab Al-Hushun al-Hamidiyyah (hlm. 88–90)", t: 28.3 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 64,
        top: 520,
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      {items.map((item) => {
        const startF = toFrame(item.t, fps);
        const p =
          absFrame >= startF
            ? spring({
                frame: absFrame - startF,
                fps,
                config: { damping: 24, stiffness: 140 },
              })
            : 0;
        return (
          <EditorialCard
            key={item.num}
            style={{
              padding: "26px 34px",
              opacity: p,
              transform: `translateY(${interpolate(p, [0, 1], [20, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 16,
                  backgroundColor: HUSHUN_V2_COLORS.accent,
                  color: "#FFFDF8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: SERIF_FONT,
                  fontSize: 30,
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {item.num}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div
                  style={{
                    fontFamily: SERIF_FONT,
                    fontSize: 33,
                    fontWeight: 700,
                    color: HUSHUN_V2_COLORS.ink,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 25,
                    fontWeight: 500,
                    color: HUSHUN_V2_COLORS.secondary,
                  }}
                >
                  {item.desc}
                </div>
              </div>
            </div>
          </EditorialCard>
        );
      })}
    </div>
  );
};

/**
 * Hook 6-beat penuh (0.00–20.80s) — dikunci persis ke transkrip Whisper via sync.cjs:
 * - 0.00–3.56s: 01_bumi_ombak_tenang.jpg + pill "BUMI BERHENTI MENDADAK" di 2.52s
 * - 3.56–6.68s: extra_04_lapisan_samudra.jpg + Tasyjir 01 Air Laut di 4.08s
 * - 6.68–9.10s: 08_gedung_kokoh.jpg + Tasyjir 02 Gedung & Bangunan di 7.12s
 * - 9.10–12.62s: 11_manusia_cahaya.jpg + Tasyjir 03 Manusia & Benda di 9.78s
 * - 12.62–17.26s: 03_perbandingan_bumi.jpg + Logika Fisika Kaku (12.62s) vs Kendali Sang Pencipta (15.40s)
 * - 17.26–20.80s: 10_tata_surya.jpg + Kartu Fokus Kajian "Ditahannya Peredaran Matahari" di 17.26s
 */
const HookComparisonView: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);

  // Fase 3: Fokus kajian (17.26–20.80s)
  if (absTimeSec >= 17.26) {
    const focusP = spring({
      frame: Math.max(0, absFrame - toFrame(17.26, fps)),
      fps,
      config: { damping: 24, stiffness: 135 },
    });
    return (
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          top: 430,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: focusP,
          transform: `translateY(${interpolate(focusP, [0, 1], [18, 0])}px)`,
        }}
      >
        <EditorialCard style={{ width: "100%", padding: "26px 36px", textAlign: "center", borderColor: HUSHUN_V2_COLORS.accent }}>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: HUSHUN_V2_COLORS.accent,
              marginBottom: 8,
            }}
          >
            FOKUS KAJIAN
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 34,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.ink,
              lineHeight: 1.32,
            }}
          >
            Kisah ditahannya peredaran matahari
          </div>
        </EditorialCard>
      </div>
    );
  }

  // Fase 2: Perbandingan (12.62–17.26s)
  if (absTimeSec >= 12.62) {
    const leftP = spring({
      frame: Math.max(0, absFrame - toFrame(12.62, fps)),
      fps,
      config: { damping: 24, stiffness: 130 },
    });
    const rightP =
      absFrame >= toFrame(15.4, fps)
        ? spring({
            frame: absFrame - toFrame(15.4, fps),
            fps,
            config: { damping: 24, stiffness: 130 },
          })
        : 0;

    return (
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 735,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <EditorialCard
          style={{
            padding: "20px 30px",
            opacity: leftP,
            transform: `translateY(${interpolate(leftP, [0, 1], [16, 0])}px)`,
            borderColor: "rgba(74, 93, 110, 0.55)",
          }}
        >
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: HUSHUN_V2_COLORS.secondary,
              marginBottom: 6,
            }}
          >
            LOGIKA FISIKA KAKU
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 29,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.ink,
              lineHeight: 1.32,
            }}
          >
            Bumi berhenti → air laut terlempar & gedung runtuh
          </div>
        </EditorialCard>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: rightP,
          }}
        >
          <span
            style={{
              padding: "6px 26px",
              borderRadius: 999,
              backgroundColor: HUSHUN_V2_COLORS.accent,
              color: "#FFFDF8",
              fontFamily: INTER_FONT,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: "0.1em",
            }}
          >
            VS • REALITA MUKJIZAT
          </span>
        </div>

        <EditorialCard
          style={{
            padding: "20px 30px",
            opacity: rightP,
            transform: `translateY(${interpolate(rightP, [0, 1], [16, 0])}px)`,
            borderColor: HUSHUN_V2_COLORS.accent,
          }}
        >
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: HUSHUN_V2_COLORS.accent,
              marginBottom: 6,
            }}
          >
            KENDALI SANG PENCIPTA
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 29,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.ink,
              lineHeight: 1.32,
            }}
          >
            Bumi, lautan & atmosfer tetap tenang tanpa kehancuran
          </div>
        </EditorialCard>
      </div>
    );
  }

  // Fase 1: Tasyjir 3 pertanyaan hook (2.52–12.62s) di area atas agar ilustrasi bawah tetap lega!
  if (absTimeSec < 2.52) return null;

  const rootP = spring({
    frame: Math.max(0, absFrame - toFrame(2.52, fps)),
    fps,
    config: { damping: 24, stiffness: 140 },
  });

  const nodes = [
    { num: "01", label: "AIR LAUT", desc: "Tidak tumpah?", t: 4.08 },
    { num: "02", label: "GEDUNG", desc: "Tidak runtuh?", t: 7.12 },
    { num: "03", label: "MANUSIA", desc: "Tak terpelanting?", t: 9.78 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: 44,
        right: 44,
        top: 346,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 0,
      }}
    >
      {/* Root pill: BUMI BERHENTI MENDADAK */}
      <div
        style={{
          padding: "12px 30px",
          borderRadius: 999,
          backgroundColor: HUSHUN_V2_COLORS.accent,
          color: "#FFFDF8",
          fontFamily: INTER_FONT,
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: "0.14em",
          boxShadow: "0 12px 28px rgba(184, 93, 67, 0.25)",
          opacity: rootP,
          transform: `scale(${interpolate(rootP, [0, 1], [0.92, 1])})`,
        }}
      >
        BUMI BERHENTI MENDADAK
      </div>

      {/* Garis konektor SVG ke 3 kolom */}
      <svg width="992" height="44" viewBox="0 0 992 44" style={{ display: "block", pointerEvents: "none" }}>
        {nodes.map((n, i) => {
          const cx = [160, 496, 832][i];
          const lp = interpolate(absFrame, [toFrame(n.t - 0.2, fps), toFrame(n.t + 0.15, fps)], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          if (lp <= 0.01) return null;
          return (
            <path
              key={n.num}
              d={`M 496 0 L 496 20 L ${cx} 20 L ${cx} 44`}
              fill="none"
              stroke={HUSHUN_V2_COLORS.accent}
              strokeWidth={3.5}
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={100 * (1 - lp)}
            />
          );
        })}
      </svg>

      {/* 3 kartu cabang sejajar — ruang kosong dijaga agar grid tidak lompat */}
      <div
        style={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 16,
        }}
      >
        {nodes.map((n) => {
          const np =
            absFrame >= toFrame(n.t, fps)
              ? spring({
                  frame: absFrame - toFrame(n.t, fps),
                  fps,
                  config: { damping: 22, stiffness: 145 },
                })
              : 0;
          const isCurrent =
            (n.num === "01" && absTimeSec < 6.68) ||
            (n.num === "02" && absTimeSec >= 6.68 && absTimeSec < 9.1) ||
            (n.num === "03" && absTimeSec >= 9.1);
          return (
            <div
              key={n.num}
              style={{
                opacity: np,
                transform: `translateY(${interpolate(np, [0, 1], [14, 0])}px)`,
              }}
            >
              <EditorialCard
                style={{
                  padding: "18px 16px",
                  textAlign: "center",
                  borderRadius: 18,
                  borderColor: isCurrent ? HUSHUN_V2_COLORS.accent : HUSHUN_V2_COLORS.border,
                }}
              >
                <div
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 18,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: HUSHUN_V2_COLORS.accent,
                    marginBottom: 4,
                  }}
                >
                  {n.num} • {n.label}
                </div>
                <div
                  style={{
                    fontFamily: SERIF_FONT,
                    fontSize: 23,
                    fontWeight: 700,
                    color: HUSHUN_V2_COLORS.ink,
                    lineHeight: 1.25,
                  }}
                >
                  {n.desc}
                </div>
              </EditorialCard>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Tasyjir QS. Yasin : 38 (54.56–63.64s) — urutan baca & waktu dikunci persis ke audio */
const QuranTasyjirView: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);
  const rootP = spring({
    frame: Math.max(0, absFrame - toFrame(55.5, fps)),
    fps,
    config: { damping: 24, stiffness: 130 },
  });
  const leftLine = interpolate(absFrame, [toFrame(56.5, fps), toFrame(57.2, fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leftBox =
    absFrame >= toFrame(56.8, fps)
      ? spring({
          frame: absFrame - toFrame(56.8, fps),
          fps,
          config: { damping: 24, stiffness: 140 },
        })
      : 0;
  const rightLine = interpolate(absFrame, [toFrame(58.5, fps), toFrame(59.2, fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightBox =
    absFrame >= toFrame(58.72, fps)
      ? spring({
          frame: absFrame - toFrame(58.72, fps),
          fps,
          config: { damping: 24, stiffness: 140 },
        })
      : 0;
  const mergeLine = interpolate(absFrame, [toFrame(60.8, fps), toFrame(61.5, fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const footP =
    absFrame >= toFrame(61.44, fps)
      ? spring({
          frame: absFrame - toFrame(61.44, fps),
          fps,
          config: { damping: 24, stiffness: 140 },
        })
      : 0;

  return (
    <div style={{ position: "absolute", left: 48, top: 510, width: 984, height: 880 }}>
      <svg
        width={984}
        height={880}
        viewBox="0 0 984 880"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <path
          d="M 492 174 L 492 232 L 240 232 L 240 288"
          fill="none"
          stroke={HUSHUN_V2_COLORS.accent}
          strokeWidth={5}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 * (1 - leftLine)}
        />
        <path
          d="M 492 174 L 492 232 L 744 232 L 744 288"
          fill="none"
          stroke={HUSHUN_V2_COLORS.accent}
          strokeWidth={5}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 * (1 - rightLine)}
        />
        <path
          d="M 240 532 L 240 594 L 492 594 L 492 646"
          fill="none"
          stroke={HUSHUN_V2_COLORS.secondary}
          strokeWidth={4.5}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 * (1 - mergeLine)}
        />
        <path
          d="M 744 532 L 744 594 L 492 594 L 492 646"
          fill="none"
          stroke={HUSHUN_V2_COLORS.secondary}
          strokeWidth={4.5}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 * (1 - mergeLine)}
        />
      </svg>

      <div
        style={{
          position: "absolute",
          left: 140,
          top: 0,
          width: 704,
          opacity: rootP,
          transform: `scale(${interpolate(rootP, [0, 1], [0.92, 1])})`,
        }}
      >
        <EditorialCard style={{ padding: "24px 32px", textAlign: "center" }}>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: HUSHUN_V2_COLORS.accent,
            }}
          >
            SELURUH BENDA LANGIT
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 31,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.ink,
              marginTop: 8,
            }}
          >
            Matahari, Bumi & Bulan
          </div>
        </EditorialCard>
      </div>

      <div
        style={{
          position: "absolute",
          left: 16,
          top: 288,
          width: 448,
          opacity: leftBox,
          transform: `translateY(${interpolate(leftBox, [0, 1], [18, 0])}px)`,
        }}
      >
        <EditorialCard style={{ padding: "28px 26px", minHeight: 244, textAlign: "center" }}>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: HUSHUN_V2_COLORS.secondary,
              marginBottom: 12,
            }}
          >
            TIDAK MANDIRI
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 29,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.ink,
              lineHeight: 1.38,
            }}
          >
            Bergerak bukan karena kehendaknya sendiri
          </div>
        </EditorialCard>
      </div>

      <div
        style={{
          position: "absolute",
          left: 520,
          top: 288,
          width: 448,
          opacity: rightBox,
          transform: `translateY(${interpolate(rightBox, [0, 1], [18, 0])}px)`,
        }}
      >
        <EditorialCard style={{ padding: "28px 26px", minHeight: 244, textAlign: "center" }}>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: HUSHUN_V2_COLORS.accent,
              marginBottom: 12,
            }}
          >
            TUNDUK PENUH
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 29,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.ink,
              lineHeight: 1.38,
            }}
          >
            Di bawah kendali mutlak Allah Ta'ala
          </div>
        </EditorialCard>
      </div>

      <div
        style={{
          position: "absolute",
          left: 72,
          top: 646,
          width: 840,
          opacity: footP,
          transform: `scale(${interpolate(footP, [0, 1], [0.94, 1])})`,
        }}
      >
        <div
          style={{
            backgroundColor: HUSHUN_V2_COLORS.accent,
            borderRadius: 18,
            padding: "22px 34px",
            textAlign: "center",
            color: "#FFFDF8",
            boxShadow: "0 18px 40px rgba(184, 93, 67, 0.25)",
          }}
        >
          <div
            dir="rtl"
            style={{
              fontFamily: AMIRI_FONT,
              fontSize: 38,
              fontWeight: 700,
              lineHeight: 1.35,
            }}
          >
            تَقْدِيرُ الْعَزِيزِ الْعَلِيمِ
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 26,
              fontWeight: 700,
              marginTop: 14,
            }}
          >
            Ketetapan Allah Yang Maha Kuasa lagi Maha Mengetahui
          </div>
        </div>
      </div>
    </div>
  );
};

/** Ringkasan penilaian ulama hadis di akhir Scene 03 (89.42–94.94s) — sync Whisper */
const HadithStatusTasyjirView: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);
  const nodes = [
    { tag: "SUMBER RIWAYAT", title: "HR. Ahmad dari Abu Hurairah ra.", t: 89.42 },
    { tag: "PERISTIWA", title: "Penahanan matahari untuk Nabi Yusya' as.", t: 90.86 },
    { tag: "STATUS HADIS", title: "Dinilai shahih oleh para ulama hadis", t: 93.6 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        top: 560,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 0,
      }}
    >
      {nodes.map((n, i) => {
        const nodeStartF = toFrame(n.t, fps);
        const p =
          absFrame >= nodeStartF
            ? spring({
                frame: absFrame - nodeStartF,
                fps,
                config: { damping: 24, stiffness: 140 },
              })
            : 0;
        return (
          <React.Fragment key={n.tag}>
            <EditorialCard
              style={{
                width: "100%",
                padding: "28px 34px",
                textAlign: "center",
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
                borderColor: i === 2 ? HUSHUN_V2_COLORS.accent : HUSHUN_V2_COLORS.border,
              }}
            >
              <div
                style={{
                  fontFamily: INTER_FONT,
                  fontSize: 21,
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  color: i === 2 ? HUSHUN_V2_COLORS.accent : HUSHUN_V2_COLORS.secondary,
                  marginBottom: 8,
                }}
              >
                {n.tag}
              </div>
              <div
                style={{
                  fontFamily: SERIF_FONT,
                  fontSize: 31,
                  fontWeight: 700,
                  color: HUSHUN_V2_COLORS.ink,
                }}
              >
                {n.title}
              </div>
            </EditorialCard>
            {i < nodes.length - 1 && (
              <div
                style={{
                  width: 4,
                  height: 44,
                  backgroundColor: HUSHUN_V2_COLORS.accent,
                  opacity:
                    absFrame >= toFrame(nodes[i + 1].t, fps)
                      ? spring({
                          frame: absFrame - toFrame(nodes[i + 1].t, fps),
                          fps,
                          config: { damping: 24, stiffness: 140 },
                        })
                      : 0,
                }}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

/**
 * Hukum I Newton & Bus SVG — dikunci persis ke audio (Whisper src/subtitles.json):
 * - 106.74s: Root "Hukum I Newton — Sifat Kelembaman (Inersia)" ("hukum kelembaman atau hukum satu Newton")
 * - 110.30s: Cabang 01 ("Setiap benda yang sedang bergerak...")
 * - 114.38s: Cabang 02 ("kecuali ada gaya luar yang menahannya")
 * - 117.02s: Kartu SVG bus melaju ("seperti saat kita naik bus yang melaju kencang")
 * - 120.52s: Panah REM ("direm mendadak")
 * - 122.90s: Panah inersia "Badan tetap terdorong maju" ("tapi tubuh kita otomatis terdorong ke depan")
 */
const InersiaView: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);
  if (absTimeSec < 106.74) return null;

  const rootP = spring({
    frame: Math.max(0, absFrame - toFrame(106.74, fps)),
    fps,
    config: { damping: 24, stiffness: 130 },
  });
  const leftLine = interpolate(absFrame, [toFrame(109.9, fps), toFrame(110.6, fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leftBox =
    absFrame >= toFrame(110.3, fps)
      ? spring({
          frame: absFrame - toFrame(110.3, fps),
          fps,
          config: { damping: 24, stiffness: 140 },
        })
      : 0;
  const rightLine = interpolate(absFrame, [toFrame(114.0, fps), toFrame(114.7, fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightBox =
    absFrame >= toFrame(114.38, fps)
      ? spring({
          frame: absFrame - toFrame(114.38, fps),
          fps,
          config: { damping: 24, stiffness: 140 },
        })
      : 0;
  const busBox =
    absFrame >= toFrame(117.02, fps)
      ? spring({
          frame: absFrame - toFrame(117.02, fps),
          fps,
          config: { damping: 24, stiffness: 140 },
        })
      : 0;

  return (
    <div style={{ position: "absolute", left: 48, top: 530, width: 984, height: 820 }}>
      <svg
        width={984}
        height={820}
        viewBox="0 0 984 820"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <path
          d="M 492 150 L 492 214 L 240 214 L 240 272"
          fill="none"
          stroke={HUSHUN_V2_COLORS.accent}
          strokeWidth={5}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 * (1 - leftLine)}
        />
        <path
          d="M 492 150 L 492 214 L 744 214 L 744 272"
          fill="none"
          stroke={HUSHUN_V2_COLORS.accent}
          strokeWidth={5}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 * (1 - rightLine)}
        />
      </svg>

      <div style={{ position: "absolute", left: 162, top: 0, width: 660, opacity: rootP }}>
        <EditorialCard style={{ padding: "24px 30px", textAlign: "center" }}>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: HUSHUN_V2_COLORS.accent,
            }}
          >
            HUKUM I NEWTON
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 34,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.ink,
              marginTop: 6,
            }}
          >
            Sifat Kelembaman (Inersia)
          </div>
        </EditorialCard>
      </div>

      <div
        style={{
          position: "absolute",
          left: 16,
          top: 272,
          width: 448,
          opacity: leftBox,
          transform: `translateY(${interpolate(leftBox, [0, 1], [18, 0])}px)`,
        }}
      >
        <EditorialCard style={{ padding: "30px 26px", minHeight: 256, textAlign: "center" }}>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: HUSHUN_V2_COLORS.accent,
              marginBottom: 14,
            }}
          >
            BENDA BERGERAK
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 31,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.ink,
              lineHeight: 1.38,
            }}
          >
            Cenderung mempertahankan geraknya
          </div>
        </EditorialCard>
      </div>

      <div
        style={{
          position: "absolute",
          left: 520,
          top: 272,
          width: 448,
          opacity: rightBox,
          transform: `translateY(${interpolate(rightBox, [0, 1], [18, 0])}px)`,
        }}
      >
        <EditorialCard style={{ padding: "30px 26px", minHeight: 256, textAlign: "center" }}>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: HUSHUN_V2_COLORS.secondary,
              marginBottom: 14,
            }}
          >
            GAYA LUAR
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 31,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.ink,
              lineHeight: 1.38,
            }}
          >
            Diperlukan untuk menahannya
          </div>
        </EditorialCard>
      </div>

      {/* Analogi visual animasi bus melaju → direm mendadak → gaya inersia mempertahankan gerak */}
      <div
        style={{
          position: "absolute",
          left: 24,
          top: 556,
          width: 936,
          opacity: busBox,
          transform: `translateY(${interpolate(busBox, [0, 1], [18, 0])}px)`,
        }}
      >
        <EditorialCard
          style={{
            padding: "18px 24px",
            borderColor:
              absTimeSec >= 120.52 ? HUSHUN_V2_COLORS.accent : HUSHUN_V2_COLORS.border,
          }}
        >
          <AnimatedInertiaBus
            absTimeSec={absTimeSec}
            startSec={117.02}
            brakeSec={120.52}
            lurchSec={122.9}
          />
        </EditorialCard>
      </div>
    </div>
  );
};

/** Skenario Keraguan: 3 langkah berurutan di atas potongan lapisan samudra (sync Whisper) */
const KeraguanView: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);
  const steps = [
    { num: "1", text: "Rotasi bumi mendadak dihentikan", t: 129.16, accent: false },
    { num: "2", text: "Air laut meluap hebat ke daratan", t: 131.82, accent: false },
    { num: "3", text: "Tuduhan: menenggelamkan manusia!", t: 133.16, accent: true },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 64,
        top: 930,
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      {steps.map((s) => {
        const p =
          absFrame >= toFrame(s.t, fps)
            ? spring({
                frame: absFrame - toFrame(s.t, fps),
                fps,
                config: { damping: 24, stiffness: 140 },
              })
            : 0;
        return (
          <EditorialCard
            key={s.num}
            style={{
              padding: "20px 30px",
              opacity: p,
              transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
              borderColor: s.accent ? HUSHUN_V2_COLORS.accent : HUSHUN_V2_COLORS.border,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <span
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 999,
                  backgroundColor: s.accent
                    ? HUSHUN_V2_COLORS.accent
                    : HUSHUN_V2_COLORS.secondary,
                  color: "#FFFDF8",
                  fontFamily: INTER_FONT,
                  fontSize: 24,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {s.num}
              </span>
              <span
                style={{
                  fontFamily: SERIF_FONT,
                  fontSize: 30,
                  fontWeight: 700,
                  color: s.accent ? HUSHUN_V2_COLORS.accent : HUSHUN_V2_COLORS.ink,
                }}
              >
                {s.text}
              </span>
            </div>
          </EditorialCard>
        );
      })}
    </div>
  );
};

/** Imam Al-Ghazali Fase B: 3 pasangan contoh ≠ tidak wajib + mini tasyjir kausalitas (sync Whisper) */
const GhazaliExamplesView: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);
  const rows = [
    { left: "Api", right: "Terbakar", t: 152.28 },
    { left: "Minum", right: "Segar", t: 153.58 },
    { left: "Bergerak", right: "Terus Melaju", t: 154.72 },
  ];
  const diagramP =
    absFrame >= toFrame(156.64, fps)
      ? spring({
          frame: absFrame - toFrame(156.64, fps),
          fps,
          config: { damping: 24, stiffness: 130 },
        })
      : 0;
  const branchLine = interpolate(absFrame, [toFrame(158.5, fps), toFrame(159.4, fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const branchBoxes =
    absFrame >= toFrame(158.8, fps)
      ? spring({
          frame: absFrame - toFrame(158.8, fps),
          fps,
          config: { damping: 24, stiffness: 140 },
        })
      : 0;
  const bottomNote = interpolate(absFrame, [toFrame(161.76, fps), toFrame(162.4, fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 64,
        top: 492,
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      <div
        style={{
          fontFamily: INTER_FONT,
          fontSize: 23,
          fontWeight: 700,
          letterSpacing: "0.08em",
          color: HUSHUN_V2_COLORS.secondary,
          textAlign: "center",
        }}
      >
        KETERKAITAN SEBAB & AKIBAT BERSIFAT KEBIASAAN
      </div>

      {rows.map((row) => {
        const startF = toFrame(row.t, fps);
        const p =
          absFrame >= startF
            ? spring({
                frame: absFrame - startF,
                fps,
                config: { damping: 22, stiffness: 140 },
              })
            : 0;
        return (
          <EditorialCard
            key={row.left}
            style={{
              padding: "22px 32px",
              opacity: p,
              transform: `scale(${interpolate(p, [0, 1], [0.94, 1])})`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              <span
                style={{
                  fontFamily: SERIF_FONT,
                  fontSize: 36,
                  fontWeight: 700,
                  color: HUSHUN_V2_COLORS.ink,
                  minWidth: 190,
                  textAlign: "center",
                }}
              >
                {row.left}
              </span>
              <span
                style={{
                  padding: "9px 22px",
                  borderRadius: 999,
                  backgroundColor: HUSHUN_V2_COLORS.accent,
                  color: "#FFFDF8",
                  fontFamily: INTER_FONT,
                  fontSize: 25,
                  fontWeight: 800,
                  whiteSpace: "nowrap",
                }}
              >
                ≠ tidak wajib
              </span>
              <span
                style={{
                  fontFamily: SERIF_FONT,
                  fontSize: 36,
                  fontWeight: 700,
                  color: HUSHUN_V2_COLORS.ink,
                  minWidth: 220,
                  textAlign: "center",
                }}
              >
                {row.right}
              </span>
            </div>
          </EditorialCard>
        );
      })}

      {/* Mini Bagan Tasyjir Kausalitas Imam Al-Ghazali */}
      <EditorialCard
        style={{
          marginTop: 6,
          padding: "22px 26px",
          opacity: diagramP,
          transform: `translateY(${interpolate(diagramP, [0, 1], [20, 0])}px)`,
        }}
      >
        <svg width="100%" height="218" viewBox="0 0 860 218">
          {/* Akar: Kehendak Allah */}
          <rect x="235" y="4" width="390" height="90" rx="16" fill="#B85D43" />
          <text x="430" y="46" textAnchor="middle" fontFamily={AMIRI_FONT} fontSize="32" fontWeight="700" fill="#FFFDF8">إِرَادَةُ اللهِ وَتَقْدِيرُهُ</text>
          <text x="430" y="79" textAnchor="middle" fontFamily={INTER_FONT} fontSize="19" fontWeight="700" fill="#F5EFE6">Takdir & Kehendak Allah Ta'ala</text>

          {/* Dua garis turun terpisah */}
          <path d="M 340 94 L 190 144" fill="none" stroke="#B85D43" strokeWidth="4" strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - branchLine)} />
          <path d="M 520 94 L 670 144" fill="none" stroke="#B85D43" strokeWidth="4" strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - branchLine)} />

          {/* Kotak Sebab & Akibat */}
          <g style={{ opacity: branchBoxes }}>
            <rect x="55" y="144" width="270" height="62" rx="12" fill="#F5EFE6" stroke="#4A5D6E" strokeWidth="2.5" />
            <text x="190" y="184" textAnchor="middle" fontFamily={SERIF_FONT} fontSize="26" fontWeight="700" fill="#1E1E1E">Sebab (kebiasaan)</text>

            <rect x="535" y="144" width="270" height="62" rx="12" fill="#F5EFE6" stroke="#4A5D6E" strokeWidth="2.5" />
            <text x="670" y="184" textAnchor="middle" fontFamily={SERIF_FONT} fontSize="26" fontWeight="700" fill="#1E1E1E">Akibat (kejadian)</text>

            {/* Tanda ≠ di antara keduanya */}
            <line x1="342" y1="175" x2="518" y2="175" stroke="#B85D43" strokeWidth="2.5" strokeDasharray="8 7" />
            <circle cx="430" cy="175" r="21" fill="#FFFDF8" stroke="#B85D43" strokeWidth="2.5" />
            <text x="430" y="184" textAnchor="middle" fontFamily={INTER_FONT} fontSize="26" fontWeight="800" fill="#B85D43">≠</text>
          </g>
        </svg>

        <div
          style={{
            marginTop: 12,
            textAlign: "center",
            fontFamily: INTER_FONT,
            fontSize: 22,
            fontWeight: 600,
            color: HUSHUN_V2_COLORS.secondary,
            opacity: bottomNote,
          }}
        >
          Hukum alam tidak punya kuasa sendiri yang mengikat Sang Pencipta
        </div>
      </EditorialCard>
    </div>
  );
};

/** Tasyjir 3 Cabang Hikmah Agung (252.0–261.6s) — dikunci persis ke audio */
const HikmahTasyjirView: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);
  const startF = toFrame(252.0, fps);
  const rootP = spring({
    frame: Math.max(0, absFrame - startF),
    fps,
    config: { damping: 24, stiffness: 130 },
  });
  const lineP = interpolate(absFrame, [toFrame(252.34, fps), toFrame(252.9, fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cards = [
    { num: "01", title: "Hidayah", desc: "Ribuan manusia kembali kepada iman", t: 252.82 },
    { num: "02", title: "Tsabat", desc: "Meneguhkan hati orang yang beriman", t: 255.94 },
    { num: "03", title: "Ibrah", desc: "Bukti kebesaran Allah lintas generasi", t: 257.56 },
  ];

  return (
    <div style={{ position: "absolute", left: 48, top: 495, width: 984, height: 920 }}>
      <svg
        width={984}
        height={240}
        viewBox="0 0 984 240"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <path
          d="M 492 152 L 492 228"
          fill="none"
          stroke={HUSHUN_V2_COLORS.accent}
          strokeWidth={5}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 * (1 - lineP)}
        />
      </svg>

      <div
        style={{
          position: "absolute",
          left: 140,
          top: 0,
          width: 704,
          opacity: rootP,
          transform: `scale(${interpolate(rootP, [0, 1], [0.92, 1])})`,
        }}
      >
        <EditorialCard style={{ padding: "24px 32px", textAlign: "center" }}>
          <div
            dir="rtl"
            style={{
              fontFamily: AMIRI_FONT,
              fontSize: 42,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.accent,
            }}
          >
            الْحِكْمَةُ الْبَالِغَةُ
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 28,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.ink,
              marginTop: 4,
            }}
          >
            Hikmah Agung di Balik Mukjizat
          </div>
        </EditorialCard>
      </div>

      <div
        style={{
          position: "absolute",
          left: 24,
          right: 24,
          top: 228,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {cards.map((c) => {
          const cardStartF = toFrame(c.t, fps);
          const p =
            absFrame >= cardStartF
              ? spring({
                  frame: absFrame - cardStartF,
                  fps,
                  config: { damping: 24, stiffness: 140 },
                })
              : 0;
          return (
            <EditorialCard
              key={c.num}
              style={{
                padding: "28px 36px",
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [20, 0])}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 16,
                    backgroundColor: HUSHUN_V2_COLORS.accent,
                    color: "#FFFDF8",
                    fontFamily: SERIF_FONT,
                    fontSize: 30,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {c.num}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div
                    style={{
                      fontFamily: SERIF_FONT,
                      fontSize: 34,
                      fontWeight: 700,
                      color: HUSHUN_V2_COLORS.ink,
                    }}
                  >
                    {c.title}
                  </div>
                  <div
                    style={{
                      fontFamily: INTER_FONT,
                      fontSize: 26,
                      fontWeight: 500,
                      color: HUSHUN_V2_COLORS.secondary,
                    }}
                  >
                    {c.desc}
                  </div>
                </div>
              </div>
            </EditorialCard>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Bagan Tasyjir terkunci presisi pada absTimeSec (Whisper src/subtitles.json):
 * - 206.34s: Kotak Akar (Qudratullah) — "Celah logika para pengkritik..."
 * - 209.70s: Garis kiri + 210.00s CABANG 01 — "...hanya bekerja pada bumi"
 * - 213.62s: Garis kanan + 214.00s CABANG 02 — "...tanpa kendali. Padahal dalam mukjizat..."
 * - 216.28s: Garis gabung bawah — "...seluruh elemen itu dihentikan secara serentak"
 * - 219.44s: Kotak KESIMPULAN — "Tidak ada gelombang tsunami raksasa..."
 */
const TasyjirView: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);

  const rootP = spring({
    frame: Math.max(0, absFrame - toFrame(206.34, fps)),
    fps,
    config: { damping: 24, stiffness: 130 },
  });
  const leftLine = interpolate(absFrame, [toFrame(209.7, fps), toFrame(210.4, fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leftBox =
    absFrame >= toFrame(210.0, fps)
      ? spring({
          frame: absFrame - toFrame(210.0, fps),
          fps,
          config: { damping: 24, stiffness: 140 },
        })
      : 0;
  const rightLine = interpolate(absFrame, [toFrame(213.62, fps), toFrame(214.4, fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightBox =
    absFrame >= toFrame(214.0, fps)
      ? spring({
          frame: absFrame - toFrame(214.0, fps),
          fps,
          config: { damping: 24, stiffness: 140 },
        })
      : 0;
  const mergeLine = interpolate(absFrame, [toFrame(216.28, fps), toFrame(218.0, fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const finalBox =
    absFrame >= toFrame(219.44, fps)
      ? spring({
          frame: absFrame - toFrame(219.44, fps),
          fps,
          config: { damping: 22, stiffness: 150 },
        })
      : 0;

  return (
    <div style={{ position: "absolute", left: 48, top: 470, width: 984, height: 930 }}>
      {/* Garis konektor SVG presisi */}
      <svg
        width={984}
        height={930}
        viewBox="0 0 984 930"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {/* Cabang Kiri */}
        <path
          d="M 492 178 L 492 238 L 236 238 L 236 300"
          fill="none"
          stroke={HUSHUN_V2_COLORS.accent}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 * (1 - leftLine)}
        />
        {/* Cabang Kanan */}
        <path
          d="M 492 178 L 492 238 L 748 238 L 748 300"
          fill="none"
          stroke={HUSHUN_V2_COLORS.accent}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 * (1 - rightLine)}
        />
        {/* Garis Penggabung Bawah */}
        <path
          d="M 236 566 L 236 632 L 492 632 L 492 688"
          fill="none"
          stroke={HUSHUN_V2_COLORS.secondary}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 * (1 - mergeLine)}
        />
        <path
          d="M 748 566 L 748 632 L 492 632 L 492 688"
          fill="none"
          stroke={HUSHUN_V2_COLORS.secondary}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 * (1 - mergeLine)}
        />
      </svg>

      {/* Kotak Akar Atas */}
      <div
        style={{
          position: "absolute",
          left: 162,
          top: 0,
          width: 660,
          opacity: rootP,
          transform: `scale(${interpolate(rootP, [0, 1], [0.92, 1])})`,
        }}
      >
        <EditorialCard style={{ padding: "26px 32px", textAlign: "center" }}>
          <div
            dir="rtl"
            style={{
              fontFamily: AMIRI_FONT,
              fontSize: 44,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.accent,
              lineHeight: 1.35,
            }}
          >
            قُدْرَةُ اللهِ تَعَالَى
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 29,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.ink,
              marginTop: 6,
            }}
          >
            Qudratullah (Kekuasaan Allah)
          </div>
        </EditorialCard>
      </div>

      {/* CABANG 01 */}
      <div
        style={{
          position: "absolute",
          left: 12,
          top: 300,
          width: 448,
          opacity: leftBox,
          transform: `translateY(${interpolate(leftBox, [0, 1], [20, 0])}px)`,
        }}
      >
        <EditorialCard style={{ padding: "28px 28px", minHeight: 266, textAlign: "center" }}>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: HUSHUN_V2_COLORS.accent,
              marginBottom: 14,
            }}
          >
            CABANG 01
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 32,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.ink,
              lineHeight: 1.35,
            }}
          >
            Menghentikan Rotasi Bumi
          </div>
        </EditorialCard>
      </div>

      {/* CABANG 02 */}
      <div
        style={{
          position: "absolute",
          left: 524,
          top: 300,
          width: 448,
          opacity: rightBox,
          transform: `translateY(${interpolate(rightBox, [0, 1], [20, 0])}px)`,
        }}
      >
        <EditorialCard style={{ padding: "28px 26px", minHeight: 266, textAlign: "center" }}>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: HUSHUN_V2_COLORS.accent,
              marginBottom: 14,
            }}
          >
            CABANG 02
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 28,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.ink,
              lineHeight: 1.38,
            }}
          >
            Mencabut Kelembaman Air Laut, Udara & Seluruh Benda di Bumi
          </div>
        </EditorialCard>
      </div>

      {/* KESIMPULAN */}
      <div
        style={{
          position: "absolute",
          left: 52,
          top: 688,
          width: 880,
          opacity: finalBox > 0.01 ? 1 : 0,
          transform: `scale(${interpolate(finalBox, [0, 1], [0.92, 1])})`,
        }}
      >
        <div
          style={{
            backgroundColor: HUSHUN_V2_COLORS.accent,
            borderRadius: 20,
            padding: "28px 36px",
            boxShadow: "0 20px 44px rgba(184, 93, 67, 0.28)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: "0.16em",
              color: "rgba(255, 253, 248, 0.85)",
              marginBottom: 8,
            }}
          >
            KESIMPULAN
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 31,
              fontWeight: 700,
              color: "#FFFDF8",
              lineHeight: 1.36,
            }}
          >
            Berhenti Serentak — Tenang Tanpa Tsunami & Tanpa Kehancuran
          </div>
        </div>
      </div>
    </div>
  );
};

/** Kartu penutup V2: Rujukan Utama • Tamat dengan sampul emas 268×386 */
const ClosingView: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f, fps, config: { damping: 24, stiffness: 120 } });
  const text1P = interpolate(f, [4, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  // Kalimat kedua mulai pada audio 270.18s = 266.13s video (~4.53s = 136 frame sejak 261.6s)
  const part2Start = Math.round(4.53 * fps);
  const text2P = interpolate(f, [part2Start, part2Start + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 64,
        top: 500,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 34,
      }}
    >
      <div
        style={{
          width: 268,
          height: 386,
          borderRadius: 14,
          border: `3px solid ${HUSHUN_V2_COLORS.gold}`,
          overflow: "hidden",
          boxShadow:
            "0 26px 56px rgba(30, 22, 14, 0.28), 0 8px 20px rgba(30, 22, 14, 0.16)",
          opacity: p,
          transform: `scale(${interpolate(p, [0, 1], [0.9, 1])})`,
        }}
      >
        <Img
          src={staticFile("images/cover_husun.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>

      <EditorialCard
        style={{
          width: "100%",
          padding: "36px 42px",
          opacity: text1P,
          transform: `translateY(${interpolate(text1P, [0, 1], [18, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: SERIF_FONT,
            fontSize: 36,
            fontWeight: 700,
            lineHeight: 1.48,
            color: HUSHUN_V2_COLORS.ink,
          }}
        >
          Hukum kelembaman berlaku sebagai{" "}
          <span style={{ color: HUSHUN_V2_COLORS.accent }}>sunnatullah</span> dalam kondisi
          normal
          <span style={{ opacity: text2P }}>
            {" "}— Mukjizat adalah pengecualian di bawah kendali{" "}
            <span style={{ color: HUSHUN_V2_COLORS.accent }}>Sang Pencipta</span>.
          </span>
        </div>
        <div
          style={{
            marginTop: 24,
            fontFamily: INTER_FONT,
            fontSize: 24,
            fontWeight: 600,
            color: HUSHUN_V2_COLORS.secondary,
          }}
        >
          Syaikh Husain Al-Jisr • Kitab Al-Hushun al-Hamidiyyah (hlm. 88–90)
        </div>
      </EditorialCard>
    </div>
  );
};

const SceneRenderer: React.FC<{ scene: HushunV2SceneConfig }> = ({ scene }) => {
  const localFrame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const absTimeSec = scene.startSec + localFrame / fps;

  const enterOp = interpolate(localFrame, [0, TRANSITION_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOp = interpolate(
    localFrame,
    [Math.max(0, durationInFrames - TRANSITION_FRAMES), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const sceneOpacity = Math.min(enterOp, exitOp);

  const isKitab =
    scene.kind === "kitab-88" ||
    scene.kind === "kitab-89" ||
    scene.kind === "kitab-90" ||
    scene.kind === "hikmah";

  const showQuranTasyjir = scene.kind === "quran" && absTimeSec >= 54.56;
  const showHadithTasyjir = scene.kind === "hadith" && absTimeSec >= 89.42;
  const showGhazaliExamples = scene.kind === "ghazali" && absTimeSec >= 152.28;
  const showHikmahSky = scene.kind === "hikmah" && absTimeSec >= 252.0;

  // Pilih ilustrasi hook sesuai alur bicara 6 beat (0.00 -> 20.80s)
  let resolvedArt = scene.bgArt;
  let veilOpacity = 0.68;
  let artOffsetY = 0;
  let artScale = 1.0;

  if (scene.kind === "hook") {
    if (absTimeSec < 3.56) {
      resolvedArt = HUSHUN_V2_ART.earthOcean;
      veilOpacity = 0.94;
      artOffsetY = 50;
      artScale = 1.04;
    } else if (absTimeSec < 6.68) {
      resolvedArt = HUSHUN_V2_ART.oceanLayers;
      veilOpacity = 0.94;
      artOffsetY = 170;
      artScale = 1.05;
    } else if (absTimeSec < 9.1) {
      resolvedArt = HUSHUN_V2_ART.buildings;
      veilOpacity = 0.14;
      artOffsetY = 170;
      artScale = 1.04;
    } else if (absTimeSec < 12.62) {
      resolvedArt = HUSHUN_V2_ART.peopleLight;
      veilOpacity = 0.16;
      artOffsetY = 120;
      artScale = 1.04;
    } else if (absTimeSec < 17.26) {
      resolvedArt = HUSHUN_V2_ART.twoEarths;
      veilOpacity = 0.14;
      artOffsetY = 95;
      artScale = 1.0;
    } else {
      resolvedArt = HUSHUN_V2_ART.solarSystem;
      veilOpacity = 0.94;
      artOffsetY = 90;
      artScale = 1.0;
    }
  } else if (scene.kind === "quran") {
    veilOpacity = showQuranTasyjir ? 0.82 : 0.78;
    artOffsetY = 140;
  } else if (scene.kind === "hadith") {
    veilOpacity = showHadithTasyjir ? 0.72 : 0.52;
    artOffsetY = 160;
  } else if (scene.kind === "whiteboard-inersia") {
    if (absTimeSec < 102.48) resolvedArt = HUSHUN_V2_ART.solarSystem;
    veilOpacity = 0.84;
    artOffsetY = absTimeSec < 102.48 ? 40 : -60;
    artScale = 1.05;
  } else if (scene.kind === "whiteboard-keraguan") {
    veilOpacity = 0.84;
    artOffsetY = absTimeSec < 129.16 ? 20 : -120;
  } else if (scene.kind === "divider") {
    veilOpacity = 0.78;
  } else if (scene.kind === "hikmah" && showHikmahSky) {
    veilOpacity = 0.68;
    artOffsetY = 100;
  } else if (scene.kind === "closing") {
    veilOpacity = 0.8;
  } else if (isKitab || scene.kind === "ghazali") {
    veilOpacity = 0.82;
  }

  return (
    <AbsoluteFill>
      <EditorialBackdrop
        art={resolvedArt}
        veilOpacity={veilOpacity}
        artOffsetY={artOffsetY}
        artScale={artScale}
        sceneOpacity={sceneOpacity}
      />

      {/* Lapisan ilustrasi animasi 2D editorial selaras gaya watercolor-ink */}
      <div style={{ position: "absolute", inset: 0, opacity: sceneOpacity, pointerEvents: "none" }}>
        {scene.kind === "hook" && absTimeSec < 3.56 && (
          <AnimatedEarthOcean absTimeSec={absTimeSec} haltAtSec={2.52} top={490} size={680} />
        )}
        {scene.kind === "hook" && absTimeSec >= 3.56 && absTimeSec < 6.68 && (
          <AnimatedOceanLayers absTimeSec={absTimeSec} mode="calm" top={690} />
        )}
        {scene.kind === "hook" && absTimeSec >= 6.68 && absTimeSec < 9.1 && (
          <AnimatedBuildingsTremorOverlay absTimeSec={absTimeSec} />
        )}
        {scene.kind === "hook" && absTimeSec >= 9.1 && absTimeSec < 12.62 && (
          <AnimatedSunriseRaysOverlay absTimeSec={absTimeSec} />
        )}
        {scene.kind === "hook" && absTimeSec >= 12.62 && absTimeSec < 17.26 && (
          <AnimatedEarthComparisonOverlay absTimeSec={absTimeSec} />
        )}
        {scene.kind === "hook" && absTimeSec >= 17.26 && (
          <AnimatedSolarSystem
            absTimeSec={absTimeSec}
            mode="pause-sun"
            pauseAtSec={18.62}
            top={680}
            size={760}
          />
        )}
        {scene.kind === "metode" && (
          <AnimatedSolarSystem absTimeSec={absTimeSec} mode="orbit" top={520} size={900} opacity={0.22} />
        )}
        {scene.kind === "divider" && scene.id === "02a-divider-quran" && (
          <AnimatedSolarSystem absTimeSec={absTimeSec} mode="orbit" top={490} size={920} opacity={0.32} />
        )}
        {scene.kind === "quran" && (
          <AnimatedSolarSystem
            absTimeSec={absTimeSec}
            mode="orbit"
            top={490}
            size={920}
            opacity={showQuranTasyjir ? 0.24 : 0.34}
          />
        )}
        {(scene.id === "03a-divider-hadith" || (scene.kind === "hadith" && !showHadithTasyjir)) && (
          <AnimatedSundialOverlay
            absTimeSec={absTimeSec}
            stopAtSec={70.1}
            cx={540}
            cy={scene.kind === "divider" ? 796 : 956}
          />
        )}
        {scene.kind === "whiteboard-inersia" && absTimeSec < 102.48 && (
          <AnimatedSolarSystem absTimeSec={absTimeSec} mode="earth-spin" top={470} size={860} />
        )}
        {scene.kind === "whiteboard-inersia" && absTimeSec >= 102.48 && absTimeSec < 106.74 && (
          <AnimatedPendulum absTimeSec={absTimeSec} top={450} />
        )}
        {scene.kind === "whiteboard-keraguan" && (
          <AnimatedOceanLayers
            absTimeSec={absTimeSec}
            mode="tsunami"
            joltAtSec={129.16}
            tsunamiAtSec={131.82}
            top={348}
          />
        )}
        {scene.kind === "kitab-88" && (
          <AnimatedSolarSystem absTimeSec={absTimeSec} mode="orbit" top={520} size={900} opacity={0.18} />
        )}
        {scene.kind === "tasyjir" && (
          <AnimatedSyncElementsBadge absTimeSec={absTimeSec} stopAtSec={216.28} />
        )}
        {scene.kind === "closing" && (
          <AnimatedSolarSystem absTimeSec={absTimeSec} mode="orbit" top={460} size={940} opacity={0.28} />
        )}
      </div>

      {/* Konten utama adegan */}
      <div style={{ position: "absolute", inset: 0, opacity: sceneOpacity }}>
        {scene.kind === "hook" && <HookComparisonView absTimeSec={absTimeSec} />}

        {scene.kind === "metode" && <MetodeView absTimeSec={absTimeSec} />}

        {scene.kind === "divider" && scene.divider && (
          <DividerView
            number={scene.divider.number}
            title={scene.divider.title}
            subtitle={scene.divider.subtitle}
          />
        )}

        {scene.kind === "quran" && !showQuranTasyjir && scene.arabicCard && (
          <ArabicVersePanel
            arabic={scene.arabicCard.arabic}
            caption={scene.arabicCard.caption}
            translation="Dan matahari berjalan di tempat peredarannya. Demikianlah ketetapan Allah Yang Maha Perkasa lagi Maha Mengetahui."
            showTranslationAtSec={46.85}
            absTimeSec={absTimeSec}
            fontSize={scene.arabicCard.fontSize}
          />
        )}

        {showQuranTasyjir && <QuranTasyjirView absTimeSec={absTimeSec} />}

        {scene.kind === "hadith" && !showHadithTasyjir && scene.arabicCard && (
          <ArabicVersePanel
            arabic={scene.arabicCard.arabic}
            caption={scene.arabicCard.caption}
            translation="Sesungguhnya matahari tidak pernah ditahan perjalanannya untuk seorang manusia pun, kecuali untuk Nabi Yusya' bin Nun as., pada malam-malam ketika ia berjalan menaklukkan Baitul Maqdis."
            showTranslationAtSec={77.8}
            absTimeSec={absTimeSec}
            fontSize={scene.arabicCard.fontSize}
          />
        )}

        {showHadithTasyjir && <HadithStatusTasyjirView absTimeSec={absTimeSec} />}

        {scene.kind === "whiteboard-inersia" && <InersiaView absTimeSec={absTimeSec} />}

        {scene.kind === "whiteboard-keraguan" && <KeraguanView absTimeSec={absTimeSec} />}

        {scene.kind === "ghazali" && !showGhazaliExamples && scene.ibarotImage && (
          <KitabCameraHighlight
            image={scene.ibarotImage}
            aspectRatio={scene.ibarotAspect ?? 1.5}
            highlights={scene.highlights ?? []}
            absTimeSec={absTimeSec}
            coverImage="images/cover_tahafut.jpg"
            headerTitle={"Tahafut al-Falasifah\nMas'alah 17 • Hlm. 239"}
            footerBadge="“Keterkaitan antara sebab dan akibat bukanlah sebuah keharusan mutlak, melainkan atas takdir Allah.”"
          />
        )}

        {scene.kind === "ghazali" && showGhazaliExamples && (
          <GhazaliExamplesView absTimeSec={absTimeSec} />
        )}

        {scene.kind === "kitab-88" && scene.ibarotImage && (
          <KitabCameraHighlight
            image={scene.ibarotImage}
            aspectRatio={scene.ibarotAspect ?? 2.45}
            highlights={scene.highlights ?? []}
            absTimeSec={absTimeSec}
            coverImage="images/cover_husun.jpg"
            headerTitle={"Al-Hushun al-Hamidiyyah\nHalaman 88"}
            footerBadge="“Baik matahari yang berjalan maupun bumi yang berputar, Zat yang mampu menggerakkan keduanya kuasa menghentikannya.”"
          />
        )}

        {scene.kind === "kitab-89" && scene.ibarotImage && (
          <KitabCameraHighlight
            image={scene.ibarotImage}
            aspectRatio={scene.ibarotAspect ?? 4.65}
            highlights={scene.highlights ?? []}
            absTimeSec={absTimeSec}
            coverImage="images/cover_husun.jpg"
            headerTitle={"Al-Hushun al-Hamidiyyah\nHalaman 89"}
            footerBadge="سَلْبُ حَرَكَةِ الِاسْتِمْرَارِ — “Allah kuasa mencabut gerak berkelanjutan dari air laut sehingga tidak meluap ke daratan.”"
          />
        )}

        {scene.kind === "tasyjir" && <TasyjirView absTimeSec={absTimeSec} />}

        {scene.kind === "kitab-90" && scene.ibarotImage && (
          <KitabCameraHighlight
            image={scene.ibarotImage}
            aspectRatio={scene.ibarotAspect ?? 3.41}
            highlights={scene.highlights ?? []}
            absTimeSec={absTimeSec}
            coverImage="images/cover_husun.jpg"
            headerTitle={"Al-Hushun al-Hamidiyyah\nHalaman 90"}
            footerBadge="“Para ahli astronomi pun tetap berkata ‘matahari terbit dan terbenam’ mengikuti bahasa pengamatan manusia.”"
          />
        )}

        {scene.kind === "hikmah" && !showHikmahSky && scene.ibarotImage && (
          <KitabCameraHighlight
            image={scene.ibarotImage}
            aspectRatio={scene.ibarotAspect ?? 2.45}
            highlights={scene.highlights ?? []}
            absTimeSec={absTimeSec}
            coverImage="images/cover_husun.jpg"
            headerTitle={"Al-Hushun al-Hamidiyyah\nKembali ke Halaman 89"}
            footerBadge="“Mukjizat hadir demi hikmah agung yang dikenang dan diceritakan dari generasi ke generasi.”"
          />
        )}

        {showHikmahSky && <HikmahTasyjirView absTimeSec={absTimeSec} />}

        {scene.kind === "closing" && <ClosingView />}
      </div>
    </AbsoluteFill>
  );
};

export const HushunV2Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const absTimeSec = frame / fps;
  const progress = Math.min(1, frame / Math.max(1, HUSHUN_V2_TOTAL_FRAMES - 1));

  const activeScene =
    HUSHUN_V2_SCENES.find((s) => absTimeSec >= s.startSec && absTimeSec < s.endSec) ??
    HUSHUN_V2_SCENES[HUSHUN_V2_SCENES.length - 1];

  const hideSubtitle = SUBTITLE_HIDDEN_RANGES.some(
    ([start, end]) => absTimeSec >= start && absTimeSec <= end
  );

  return (
    <AbsoluteFill style={{ backgroundColor: HUSHUN_V2_COLORS.paperBg }}>
      {/* Audio asli dipertahankan 100% dengan potongan yang sudah disepakati */}
      <Sequence durationInFrames={HUSHUN_V2_CUT_END_FRAME}>
        <Audio src={staticFile(HUSHUN_V2_AUDIO_FILE)} endAt={HUSHUN_V2_CUT_END_FRAME} />
      </Sequence>
      <Sequence from={HUSHUN_V2_CUT_END_FRAME}>
        <Audio
          src={staticFile(HUSHUN_V2_AUDIO_FILE)}
          startFrom={HUSHUN_V2_RESUME_START_FRAME}
        />
      </Sequence>

      {/* Seluruh 17 adegan seragam */}
      {HUSHUN_V2_SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationInFrames}
        >
          <SceneRenderer scene={scene} />
        </Sequence>
      ))}

      {/* Header editorial konsisten di semua adegan */}
      <EditorialHeader
        label={activeScene.label}
        title={activeScene.title}
        progress={progress}
        showTitle={activeScene.kind !== "divider"}
      />

      {/* Subtitle Hybrid F4 (Plus Jakarta Sans Bold 40px, top: 1630) */}
      {!hideSubtitle && <KineticSubtitle absTimeSec={absTimeSec} />}

      {/* Watermark MN global di layer paling atas */}
      <WatermarkOverlay tone="light-bg" opacity={0.35} />
    </AbsoluteFill>
  );
};
