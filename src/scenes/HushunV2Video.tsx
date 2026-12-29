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
const TRANSITION_FRAMES = 12;

/** Feathered mask + filter kuat langsung pada <img> agar latar JPEG krem hilang 100% saat di-multiply */
const FEATHER_MASK =
  "radial-gradient(ellipse 74% 64% at 50% 50%, black 44%, transparent 94%)";

const ART_BLEND_STYLE: React.CSSProperties = {
  mixBlendMode: "multiply",
  filter: "brightness(1.16) contrast(1.24)",
  maskImage: FEATHER_MASK,
  WebkitMaskImage: FEATHER_MASK,
};

const toFrame = (sec: number, fps: number) => Math.round(sec * fps);

/** Rentang detik di mana subtitle atas disembunyikan agar tidak menumpuk kartu khusus */
const SUBTITLE_HIDDEN_RANGES: Array<[number, number]> = [
  [20.8, 36.6], // Daftar metode + Divider 01
  [39.5, 54.1], // QS. Yasin: 38
  [63.64, 66.85], // Divider 02
  [70.1, 88.9], // Hadis Nabi Yusya'
  [135.66, 139.2], // Divider 03
  [166.36, 169.5], // Divider 04
  [261.6, 290.0], // Penutup
];

function getChapterHeaderLabel(scene: HushunV2SceneConfig): string {
  switch (scene.kind) {
    case "hook":
      return "PEMBUKAAN • MISTERI FISIKA";
    case "metode":
      return "PENDAHULUAN • ALUR PEMBAHASAN";
    case "divider":
      return `BAGIAN ${scene.divider?.number ?? ""}`;
    case "quran":
      return "DALIL AL-QUR'AN • QS. YASIN : 38";
    case "hadith":
      return "RIWAYAT HADIS • NABI YUSYA' BIN NUN as.";
    case "whiteboard-inersia":
      return "FISIKA • HUKUM I NEWTON (INERSIA)";
    case "whiteboard-keraguan":
      return "LOGIKA • SKENARIO KERAGUAN";
    case "ghazali":
      return "FONDASI AKIDAH • IMAM AL-GHAZALI";
    case "kitab-88":
      return "BUKTI KITAB • AL-HUSHUN HLM. 88";
    case "kitab-89":
      return "BUKTI KITAB • AL-HUSHUN HLM. 89";
    case "tasyjir":
      return "BANTAHAN INTI • BAGAN TASYJIR";
    case "kitab-90":
      return "BUKTI KITAB • AL-HUSHUN HLM. 90";
    case "hikmah":
      return "KEMBALI KE HLM. 89 • HIKMAH MUKJIZAT";
    case "closing":
      return "KESIMPULAN AKHIR";
  }
}

/** Progress bar tipis rounded di tepi atas + label bab rata-kiri di top: 155px */
const EditorialHeader: React.FC<{ label: string; progress: number }> = ({
  label,
  progress,
}) => (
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
    {/* Progress bar terracotta (height: 8) di tepi atas */}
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
        top: 104,
        left: 52,
        right: 52,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
      }}
    >
      <span style={{ width: 32, height: 2, backgroundColor: HUSHUN_V2_COLORS.accent }} />
      <span
        style={{
          fontFamily: INTER_FONT,
          fontSize: 25,
          fontWeight: 700,
          letterSpacing: "0.18em",
          color: HUSHUN_V2_COLORS.secondary,
          textAlign: "center",
        }}
      >
        {label}
      </span>
      <span style={{ width: 32, height: 2, backgroundColor: HUSHUN_V2_COLORS.accent }} />
    </div>
  </div>
);

/**
 * MainStage — TANPA opacity, filter, isolation, atau backgroundColor
 * agar mix-blend-mode: multiply pada <img> langsung menyatu dengan kertas krem!
 */
const MainStage: React.FC<{
  top?: number;
  bottom?: number;
  gap?: number;
  justify?: "center" | "flex-start";
  children: React.ReactNode;
}> = ({ top = 500, bottom = 140, gap = 22, justify = "center", children }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 0,
      right: 0,
      bottom,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: justify,
      gap,
      overflow: "hidden",
      pointerEvents: "none",
    }}
  >
    {children}
  </div>
);

/** Kartu Arab rata-tengah + terjemahan di bawah kartu */
const ArabicVerseBlock: React.FC<{
  arabic: string;
  caption: string;
  translation: string;
  showTranslationAtSec: number;
  absTimeSec: number;
  fontSize?: number;
  opacity?: number;
}> = ({
  arabic,
  caption,
  translation,
  showTranslationAtSec,
  absTimeSec,
  fontSize = 40,
  opacity = 1,
}) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);
  const trStartF = toFrame(showTranslationAtSec, fps);
  const trOp =
    absFrame >= trStartF
      ? interpolate(absFrame, [trStartF, trStartF + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <div
      style={{
        width: "90%",
        maxWidth: 960,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        opacity,
      }}
    >
      <div
        style={{
          width: "100%",
          backgroundColor: HUSHUN_V2_COLORS.ivory,
          border: `1.8px solid ${HUSHUN_V2_COLORS.border}`,
          borderRadius: 18,
          padding: "24px 32px",
          boxShadow: "0 12px 32px rgba(30, 30, 30, 0.08)",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            fontFamily: AMIRI_FONT,
            fontSize,
            fontWeight: 700,
            lineHeight: 1.85,
            color: HUSHUN_V2_COLORS.ink,
            direction: "rtl",
            unicodeBidi: "isolate",
            textWrap: "balance" as React.CSSProperties["textWrap"],
          }}
        >
          {arabic}
        </div>
        <div
          style={{
            fontFamily: INTER_FONT,
            fontSize: 20,
            fontWeight: 700,
            color: HUSHUN_V2_COLORS.accent,
            letterSpacing: "0.06em",
          }}
        >
          {caption}
        </div>
      </div>

      {trOp > 0.01 && (
        <div
          style={{
            fontFamily: SERIF_FONT,
            fontSize: 27,
            fontStyle: "italic",
            lineHeight: 1.46,
            color: "#3A3A3A",
            textAlign: "center",
            maxWidth: 880,
            opacity: trOp,
            transform: `translateY(${interpolate(trOp, [0, 1], [8, 0])}px)`,
          }}
        >
          {translation}
        </div>
      )}
    </div>
  );
};

/** Papan Tulis 1: Sumbu Rotasi besar (88%) -> Hukum I Newton (top: 460px) + Penumpang Bus besar (72%) */
const WhiteboardInersiaStage: React.FC<{
  absTimeSec: number;
  sceneOpacity: number;
}> = ({ absTimeSec, sceneOpacity }) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);
  const inertiaStartF = toFrame(106.74, fps);

  if (absFrame < inertiaStartF) {
    return (
      <Img
        src={staticFile("images/hushun/07_sumbu_rotasi.jpg")}
        style={{
          width: "88%",
          maxHeight: 1080,
          objectFit: "contain",
          opacity: sceneOpacity,
          transform: `scale(${interpolate(absFrame, [toFrame(94.94, fps), inertiaStartF], [1.0, 1.04], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
          ...ART_BLEND_STYLE,
        }}
      />
    );
  }

  const s1 = spring({ frame: Math.max(0, absFrame - inertiaStartF), fps, config: { damping: 24, stiffness: 92 } });
  const sArrow1 = absFrame >= toFrame(110.48, fps) ? spring({ frame: absFrame - toFrame(110.48, fps), fps, config: { damping: 24, stiffness: 90 } }) : 0;
  const sArrow2 = absFrame >= toFrame(112.4, fps) ? spring({ frame: absFrame - toFrame(112.4, fps), fps, config: { damping: 24, stiffness: 90 } }) : 0;
  const busProg = absFrame >= toFrame(116.8, fps) ? spring({ frame: absFrame - toFrame(116.8, fps), fps, config: { damping: 26, stiffness: 82 } }) : 0;

  const boxStyle: React.CSSProperties = {
    width: "88%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: HUSHUN_V2_COLORS.ivory,
    border: `1.8px solid ${HUSHUN_V2_COLORS.border}`,
    borderLeft: `5px solid ${HUSHUN_V2_COLORS.accent}`,
    borderRadius: 16,
    padding: "16px 28px",
    boxShadow: "0 8px 20px rgba(30,30,30,0.06)",
  };

  return (
    <>
      <div style={{ textAlign: "center", opacity: s1 * sceneOpacity }}>
        <div style={{ fontFamily: SERIF_FONT, fontSize: 50, fontWeight: 700, color: HUSHUN_V2_COLORS.ink }}>
          KELEMBAMAN
        </div>
        <div style={{ fontFamily: INTER_FONT, fontSize: 24, fontWeight: 600, color: HUSHUN_V2_COLORS.accent }}>
          Hukum I Newton (Inersia)
        </div>
      </div>

      <div style={{ ...boxStyle, opacity: sArrow1 * sceneOpacity }}>
        <span style={{ fontFamily: INTER_FONT, fontSize: 29, fontWeight: 700, color: HUSHUN_V2_COLORS.ink }}>Benda Diam</span>
        <span style={{ fontFamily: INTER_FONT, fontSize: 30, fontWeight: 800, color: HUSHUN_V2_COLORS.accent }}>──▶</span>
        <span style={{ fontFamily: INTER_FONT, fontSize: 29, fontWeight: 700, color: HUSHUN_V2_COLORS.secondary }}>Tetap Diam</span>
      </div>

      <div style={{ ...boxStyle, opacity: sArrow2 * sceneOpacity }}>
        <span style={{ fontFamily: INTER_FONT, fontSize: 29, fontWeight: 700, color: HUSHUN_V2_COLORS.ink }}>Benda Bergerak</span>
        <span style={{ fontFamily: INTER_FONT, fontSize: 30, fontWeight: 800, color: HUSHUN_V2_COLORS.accent }}>──▶</span>
        <span style={{ fontFamily: INTER_FONT, fontSize: 29, fontWeight: 700, color: HUSHUN_V2_COLORS.secondary }}>Terus Bergerak</span>
      </div>

      {/* Opacity & blend langsung di <img> tanpa wrapper ber-opacity */}
      <Img
        src={staticFile("images/hushun/02_penumpang_bus.jpg")}
        style={{
          width: "74%",
          maxHeight: 680,
          objectFit: "contain",
          opacity: busProg * sceneOpacity,
          transform: `translateY(${interpolate(busProg, [0, 1], [16, 0])}px)`,
          ...ART_BLEND_STYLE,
        }}
      />
    </>
  );
};

/** Papan Tulis 2: 3 Kartu ringkas (top: 450px) + Perbandingan Bumi besar (68%) */
const WhiteboardKeraguanStage: React.FC<{
  absTimeSec: number;
  sceneOpacity: number;
}> = ({ absTimeSec, sceneOpacity }) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);
  const s1 = spring({ frame: Math.max(0, absFrame - toFrame(125.8, fps)), fps, config: { damping: 24, stiffness: 88 } });
  const s2 = absFrame >= toFrame(128.8, fps) ? spring({ frame: absFrame - toFrame(128.8, fps), fps, config: { damping: 24, stiffness: 88 } }) : 0;
  const s3 = absFrame >= toFrame(131.6, fps) ? spring({ frame: absFrame - toFrame(131.6, fps), fps, config: { damping: 24, stiffness: 88 } }) : 0;

  const node = (text: string, sub: string, prog: number, accent = false) => (
    <div
      style={{
        width: "86%",
        backgroundColor: accent ? "rgba(184, 93, 67, 0.14)" : HUSHUN_V2_COLORS.ivory,
        border: `2px solid ${accent ? HUSHUN_V2_COLORS.accent : HUSHUN_V2_COLORS.border}`,
        borderRadius: 14,
        padding: "12px 24px",
        textAlign: "center",
        opacity: prog * sceneOpacity,
      }}
    >
      <div style={{ fontFamily: SERIF_FONT, fontSize: 30, fontWeight: 700, color: accent ? HUSHUN_V2_COLORS.accent : HUSHUN_V2_COLORS.ink }}>
        {text}
      </div>
      <div style={{ fontFamily: INTER_FONT, fontSize: 20, color: HUSHUN_V2_COLORS.secondary }}>
        {sub}
      </div>
    </div>
  );

  return (
    <>
      {node("1. Bumi Berhenti", "Rotasi dihentikan mendadak", s1)}
      <div style={{ fontFamily: INTER_FONT, fontSize: 22, fontWeight: 800, color: HUSHUN_V2_COLORS.accent, opacity: s2 * sceneOpacity, lineHeight: 0.7 }}>↓</div>
      {node("2. Air Laut Masih Melaju", "Akibat gaya kelembaman (inersia)", s2)}
      <div style={{ fontFamily: INTER_FONT, fontSize: 22, fontWeight: 800, color: HUSHUN_V2_COLORS.accent, opacity: s3 * sceneOpacity, lineHeight: 0.7 }}>↓</div>
      {node("3. Tuduhan: Banjir Besar!", "Menyapu daratan & menenggelamkan manusia", s3, true)}

      {/* Opacity & blend langsung di <img> tanpa wrapper ber-opacity */}
      <Img
        src={staticFile("images/hushun/03_perbandingan_bumi.jpg")}
        style={{
          width: "68%",
          maxHeight: 680,
          objectFit: "contain",
          marginTop: 8,
          opacity: sceneOpacity,
          transform: `scale(${interpolate(absFrame, [toFrame(125.68, fps), toFrame(135.66, fps)], [1.0, 1.04], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
          ...ART_BLEND_STYLE,
        }}
      />
    </>
  );
};

/** Bagan Tasyjir Presisi (timing dipertahankan 100%) */
const TasyjirStage: React.FC<{ absTimeSec: number; sceneOpacity: number }> = ({
  absTimeSec,
  sceneOpacity,
}) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);

  const rootP = spring({ frame: Math.max(0, absFrame - toFrame(206.4, fps)), fps, config: { damping: 24, stiffness: 90 } });
  const branchL = absFrame >= toFrame(209.7, fps) ? spring({ frame: absFrame - toFrame(209.7, fps), fps, config: { damping: 24, stiffness: 92 } }) : 0;
  const branchR = absFrame >= toFrame(213.0, fps) ? spring({ frame: absFrame - toFrame(213.0, fps), fps, config: { damping: 24, stiffness: 92 } }) : 0;
  const bottomLines = absFrame >= toFrame(216.2, fps) ? spring({ frame: absFrame - toFrame(216.2, fps), fps, config: { damping: 24, stiffness: 92 } }) : 0;
  const conclP = absFrame >= toFrame(219.44, fps) ? spring({ frame: absFrame - toFrame(219.44, fps), fps, config: { damping: 16, stiffness: 130 } }) : 0;

  return (
    <div style={{ position: "relative", width: 968, height: 960, opacity: sceneOpacity }}>
      <svg width={968} height={960} viewBox="0 0 968 960" fill="none" style={{ position: "absolute", inset: 0 }}>
        <path d="M484 210 V275" stroke={HUSHUN_V2_COLORS.ink} strokeWidth={4} strokeLinecap="round" strokeDasharray={80} strokeDashoffset={80 * (1 - Math.max(branchL, branchR))} />
        <path d="M484 275 H232 V345" stroke={HUSHUN_V2_COLORS.ink} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={340} strokeDashoffset={340 * (1 - branchL)} />
        <path d="M484 275 H736 V345" stroke={HUSHUN_V2_COLORS.ink} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={340} strokeDashoffset={340 * (1 - branchR)} />
        <path d="M232 610 V680 H484 V740" stroke={HUSHUN_V2_COLORS.ink} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={400} strokeDashoffset={400 * (1 - bottomLines)} />
        <path d="M736 610 V680 H484" stroke={HUSHUN_V2_COLORS.ink} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={340} strokeDashoffset={340 * (1 - bottomLines)} />
      </svg>

      <div style={{ position: "absolute", top: 30, left: 164, width: 640, height: 180, backgroundColor: HUSHUN_V2_COLORS.ivory, border: `2.5px solid ${HUSHUN_V2_COLORS.border}`, borderRadius: 22, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", boxShadow: "0 10px 24px rgba(30,30,30,0.06)", opacity: rootP }}>
        <div style={{ fontFamily: INTER_FONT, fontSize: 38, fontWeight: 800, color: HUSHUN_V2_COLORS.accent, letterSpacing: "0.04em" }}>QUDRATULLAH</div>
        <div style={{ marginTop: 6, fontFamily: INTER_FONT, fontSize: 28, fontWeight: 600, color: HUSHUN_V2_COLORS.ink }}>Kekuasaan Allah Ta&apos;ala</div>
      </div>

      <div style={{ position: "absolute", top: 345, left: 16, width: 432, height: 265, backgroundColor: HUSHUN_V2_COLORS.ivory, border: `2px solid ${HUSHUN_V2_COLORS.border}`, borderRadius: 22, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 24, boxShadow: "0 10px 24px rgba(30,30,30,0.06)", opacity: branchL }}>
        <div style={{ fontFamily: INTER_FONT, fontSize: 21, fontWeight: 800, color: HUSHUN_V2_COLORS.accent, letterSpacing: "0.12em" }}>CABANG 01</div>
        <div style={{ marginTop: 12, fontFamily: INTER_FONT, fontSize: 30, fontWeight: 700, color: HUSHUN_V2_COLORS.ink, lineHeight: 1.3 }}>Menghentikan Rotasi Bumi</div>
      </div>

      <div style={{ position: "absolute", top: 345, right: 16, width: 432, height: 265, backgroundColor: HUSHUN_V2_COLORS.ivory, border: `2px solid ${HUSHUN_V2_COLORS.border}`, borderRadius: 22, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 20, boxShadow: "0 10px 24px rgba(30,30,30,0.06)", opacity: branchR }}>
        <div style={{ fontFamily: INTER_FONT, fontSize: 21, fontWeight: 800, color: HUSHUN_V2_COLORS.accent, letterSpacing: "0.12em" }}>CABANG 02</div>
        <div style={{ marginTop: 10, fontFamily: INTER_FONT, fontSize: 26, fontWeight: 700, color: HUSHUN_V2_COLORS.ink, lineHeight: 1.32 }}>Mencabut Kelembaman Air Laut, Udara &amp; Seluruh Benda di Bumi</div>
      </div>

      <div style={{ position: "absolute", top: 740, left: 24, right: 24, backgroundColor: HUSHUN_V2_COLORS.ivory, border: `3px solid ${HUSHUN_V2_COLORS.accent}`, borderRadius: 22, padding: "28px 34px", textAlign: "center", boxShadow: "0 12px 28px rgba(184, 93, 67, 0.14)", opacity: conclP >= 0.01 ? 1 : 0, transform: `scale(${interpolate(conclP, [0, 1], [0.90, 1])})` }}>
        <div style={{ fontFamily: INTER_FONT, fontSize: 21, fontWeight: 800, color: HUSHUN_V2_COLORS.accent, letterSpacing: "0.16em" }}>KESIMPULAN</div>
        <div style={{ marginTop: 10, fontFamily: INTER_FONT, fontSize: 31, fontWeight: 700, color: HUSHUN_V2_COLORS.ink, lineHeight: 1.3 }}>Berhenti Serentak — Tenang Tanpa Tsunami &amp; Tanpa Kehancuran</div>
      </div>
    </div>
  );
};

const METODE_ITEMS = [
  { num: "01", title: "Ayat Al-Qur'an", sub: "Surah Yasin, ayat 38", appearAt: 24.1 },
  { num: "02", title: "Riwayat Hadis", sub: "HR. Ahmad • Nabi Yusya' bin Nun as.", appearAt: 25.05 },
  { num: "03", title: "Pandangan Imam Al-Ghazali", sub: "Tahafut al-Falasifah (hlm. 239)", appearAt: 26.4 },
  { num: "04", title: "Jawaban Syaikh Husain Al-Jisr", sub: "Kitab Al-Hushun al-Hamidiyyah", appearAt: 28.0 },
] as const;

const GHAZALI_EXAMPLES = [
  { left: "Api", right: "Terbakar", startSec: 152.28 },
  { left: "Minum", right: "Segar", startSec: 153.6 },
  { left: "Bergerak", right: "Terus Melaju", startSec: 154.9 },
] as const;

const HushunV2SceneView: React.FC<{ scene: HushunV2SceneConfig }> = ({
  scene,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const absFrame = scene.startFrame + localFrame;
  const absTimeSec = absFrame / fps;
  const dur = Math.max(1, scene.durationInFrames);

  const fadeIn = interpolate(localFrame, [0, TRANSITION_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });
  const fadeOut = interpolate(localFrame, [dur - TRANSITION_FRAMES, dur], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });
  const sceneOpacity = Math.min(fadeIn, fadeOut);

  return (
    <AbsoluteFill>
      {/* 1. Hook Pembuka — ilustrasi tunggal BESAR (90%), di atas Hybrid F4 (top: 1630) */}
      {scene.kind === "hook" && (
        <MainStage top={230} bottom={360}>
          <Img
            src={staticFile(
              absTimeSec >= 6.4 && absTimeSec < 12.2
                ? "images/hushun/08_gedung_kokoh.jpg"
                : "images/hushun/01_bumi_ombak_tenang.jpg"
            )}
            style={{
              width: "90%",
              maxHeight: 1080,
              objectFit: "contain",
              opacity: sceneOpacity,
              transform: `scale(${interpolate(localFrame, [0, dur], [1.0, 1.05])})`,
              ...ART_BLEND_STYLE,
            }}
          />
        </MainStage>
      )}

      {/* 1b. Alur Pembahasan */}
      {scene.kind === "metode" && (
        <div
          style={{
            position: "absolute",
            top: 250,
            left: 72,
            right: 72,
            display: "flex",
            flexDirection: "column",
            gap: 28,
            opacity: sceneOpacity,
          }}
        >
          <h2 style={{ margin: 0, fontFamily: SERIF_FONT, fontSize: 56, fontWeight: 700, color: HUSHUN_V2_COLORS.ink }}>
            Alur Pembahasan
          </h2>
          {METODE_ITEMS.map((item) => {
            const p = absFrame >= toFrame(item.appearAt, fps) ? spring({ frame: absFrame - toFrame(item.appearAt, fps), fps, config: { damping: 24, stiffness: 88 } }) : 0;
            return (
              <div
                key={item.num}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 26,
                  backgroundColor: HUSHUN_V2_COLORS.ivory,
                  border: `1.5px solid ${HUSHUN_V2_COLORS.border}`,
                  borderLeft: `5px solid ${HUSHUN_V2_COLORS.accent}`,
                  borderRadius: 16,
                  padding: "28px 32px",
                  boxShadow: "0 8px 24px rgba(30,30,30,0.06)",
                  opacity: p,
                }}
              >
                <div style={{ width: 64, height: 64, minWidth: 64, borderRadius: 999, border: `2px solid ${HUSHUN_V2_COLORS.accent}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: INTER_FONT, fontSize: 28, fontWeight: 800, color: HUSHUN_V2_COLORS.accent }}>
                  {item.num}
                </div>
                <div>
                  <div style={{ fontFamily: SERIF_FONT, fontSize: 36, fontWeight: 700, color: HUSHUN_V2_COLORS.ink }}>{item.title}</div>
                  <div style={{ fontFamily: INTER_FONT, fontSize: 24, fontWeight: 500, color: HUSHUN_V2_COLORS.secondary }}>{item.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Divider */}
      {scene.kind === "divider" && scene.divider && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 96px",
            textAlign: "center",
            gap: 22,
            opacity: sceneOpacity,
          }}
        >
          <div style={{ fontFamily: INTER_FONT, fontSize: 26, fontWeight: 800, letterSpacing: "0.24em", color: HUSHUN_V2_COLORS.accent }}>
            BAGIAN {scene.divider.number}
          </div>
          <div style={{ width: 140, height: 3, backgroundColor: HUSHUN_V2_COLORS.accent }} />
          <h2 style={{ margin: 0, fontFamily: SERIF_FONT, fontSize: 64, fontWeight: 700, color: HUSHUN_V2_COLORS.ink, lineHeight: 1.22 }}>
            {scene.divider.title}
          </h2>
          {scene.divider.subtitle && (
            <p style={{ margin: 0, fontFamily: INTER_FONT, fontSize: 28, fontStyle: "italic", color: HUSHUN_V2_COLORS.secondary, maxWidth: 780 }}>
              {scene.divider.subtitle}
            </p>
          )}
        </div>
      )}

      {/* 2. QS. Yasin: 38 — di atas Hybrid F4 */}
      {scene.kind === "quran" && (
        <MainStage top={230} bottom={360} gap={28} justify={absTimeSec < 54.2 ? "flex-start" : "center"}>
          {absTimeSec < 54.2 ? (
            <>
              <ArabicVerseBlock
                arabic={scene.arabicCard!.arabic}
                caption={scene.arabicCard!.caption}
                translation="“Dan matahari berjalan di tempat peredarannya. Demikianlah ketetapan Allah Yang Maha Perkasa lagi Maha Mengetahui.”"
                showTranslationAtSec={46.9}
                absTimeSec={absTimeSec}
                fontSize={44}
                opacity={sceneOpacity}
              />
              <Img
                src={staticFile("images/hushun/05_quran_rehal.jpg")}
                style={{
                  width: "68%",
                  maxHeight: 620,
                  objectFit: "contain",
                  opacity: sceneOpacity,
                  ...ART_BLEND_STYLE,
                }}
              />
            </>
          ) : (
            <Img
              src={staticFile("images/hushun/04_orbit_siang_malam.jpg")}
              style={{
                width: "88%",
                maxHeight: 1080,
                objectFit: "contain",
                opacity: sceneOpacity,
                transform: `scale(${interpolate(absFrame, [toFrame(54.2, fps), toFrame(63.64, fps)], [1.0, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
                ...ART_BLEND_STYLE,
              }}
            />
          )}
        </MainStage>
      )}

      {/* 3. Hadis Nabi Yusya' — 06_baitul_maqdis tetap BESAR (86%) */}
      {scene.kind === "hadith" && (
        <MainStage top={230} bottom={360} gap={24}>
          {scene.arabicCard && absTimeSec >= scene.arabicCard.startSec && (
            <ArabicVerseBlock
              arabic={scene.arabicCard.arabic}
              caption={scene.arabicCard.caption}
              translation="“Sesungguhnya matahari tidak pernah ditahan perjalanannya untuk seorang manusia pun, kecuali untuk Nabi Yusya' bin Nun alaihis salam, pada malam-malam ketika ia berjalan menaklukkan Baitul Maqdis.”"
              showTranslationAtSec={77.82}
              absTimeSec={absTimeSec}
              fontSize={38}
              opacity={sceneOpacity}
            />
          )}
          <Img
            src={staticFile("images/hushun/06_baitul_maqdis.jpg")}
            style={{
              width: "86%",
              maxHeight: 820,
              objectFit: "contain",
              opacity: sceneOpacity,
              ...ART_BLEND_STYLE,
            }}
          />
        </MainStage>
      )}

      {/* 4. Papan Tulis 1 */}
      {scene.kind === "whiteboard-inersia" && (
        <MainStage top={230} bottom={360} gap={14} justify={absTimeSec < 106.74 ? "center" : "flex-start"}>
          <WhiteboardInersiaStage absTimeSec={absTimeSec} sceneOpacity={sceneOpacity} />
        </MainStage>
      )}

      {/* 5. Papan Tulis 2 */}
      {scene.kind === "whiteboard-keraguan" && (
        <MainStage top={230} bottom={360} gap={8} justify="flex-start">
          <WhiteboardKeraguanStage absTimeSec={absTimeSec} sceneOpacity={sceneOpacity} />
        </MainStage>
      )}

      {/* 6. Imam Al-Ghazali: Tahafut Hlm. 239 (Profil Besar V2 + sampul meluncur) -> 09_kitab_pena */}
      {scene.kind === "ghazali" && absTimeSec < 151.9 && (
        <KitabCameraHighlight
          image="images/kitab_tahafut_239.png"
          highlights={scene.highlights ?? []}
          absTimeSec={absTimeSec}
          coverImage="images/cover_tahafut.jpg"
          headerTitle="Tahafut al-Falasifah (Mas'alah 17, Hlm. 239)"
          footerBadge="Imam Al-Ghazali: Keterkaitan sebab & akibat bukan keharusan akal, melainkan takdir Allah."
          maxImageHeight={470}
          opacity={sceneOpacity}
        />
      )}
      {scene.kind === "ghazali" && absTimeSec >= 151.9 && (
        <MainStage top={220} bottom={360} gap={20}>
          <Img
            src={staticFile("images/hushun/09_kitab_pena.jpg")}
            style={{
              width: "56%",
              maxHeight: 520,
              objectFit: "contain",
              opacity: sceneOpacity,
              ...ART_BLEND_STYLE,
            }}
          />
          {GHAZALI_EXAMPLES.map((ex) => {
            const p = absFrame >= toFrame(ex.startSec, fps) ? spring({ frame: absFrame - toFrame(ex.startSec, fps), fps, config: { damping: 22, stiffness: 105 } }) : 0;
            return (
              <div
                key={ex.left}
                style={{
                  width: "88%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  backgroundColor: HUSHUN_V2_COLORS.ivory,
                  border: `1.6px solid ${HUSHUN_V2_COLORS.border}`,
                  borderRadius: 18,
                  padding: "18px 30px",
                  boxShadow: "0 8px 22px rgba(30,30,30,0.06)",
                  opacity: p * sceneOpacity,
                }}
              >
                <span style={{ fontFamily: SERIF_FONT, fontSize: 33, fontWeight: 700, color: HUSHUN_V2_COLORS.ink, width: "28%" }}>{ex.left}</span>
                <span style={{ fontFamily: INTER_FONT, fontSize: 23, fontWeight: 800, color: "#FFFFFF", backgroundColor: HUSHUN_V2_COLORS.accent, padding: "7px 20px", borderRadius: 999 }}>≠ tidak wajib</span>
                <span style={{ fontFamily: INTER_FONT, fontSize: 31, fontWeight: 700, color: HUSHUN_V2_COLORS.secondary, width: "30%", textAlign: "right" }}>{ex.right}</span>
              </div>
            );
          })}
        </MainStage>
      )}

      {/* 7. Al-Hushun Hlm. 88 (Profil Besar V2 + sampul meluncur) */}
      {scene.kind === "kitab-88" && (
        <KitabCameraHighlight
          image="images/kitab_hlm_88.png"
          highlights={scene.highlights ?? []}
          absTimeSec={absTimeSec}
          coverImage="images/cover_husun.jpg"
          headerTitle="Al-Hushun al-Hamidiyyah • Hlm. 88"
          footerBadge="Syaikh Husain Al-Jisr • Kuasa Allah menggerakkan dan menghentikan matahari maupun bumi."
          maxImageHeight={470}
          opacity={sceneOpacity}
        />
      )}

      {/* 8. Al-Hushun Hlm. 89 #1 (Profil Besar V2 + sampul meluncur) */}
      {scene.kind === "kitab-89" && (
        <KitabCameraHighlight
          image="images/kitab_hlm_89.png"
          highlights={scene.highlights ?? []}
          absTimeSec={absTimeSec}
          coverImage="images/cover_husun.jpg"
          headerTitle="Al-Hushun al-Hamidiyyah • Hlm. 89"
          footerBadge="سَلْبُ حَرَكَةِ الِاسْتِمْرَارِ — Mencabut gerak berkelanjutan dari air laut & seluruh benda."
          maxImageHeight={470}
          opacity={sceneOpacity}
        />
      )}

      {/* 9. Bagan Tasyjir */}
      {scene.kind === "tasyjir" && (
        <MainStage top={280} bottom={360}>
          <TasyjirStage absTimeSec={absTimeSec} sceneOpacity={sceneOpacity} />
        </MainStage>
      )}

      {/* 10. Al-Hushun Hlm. 90 (Profil Besar V2 + sampul meluncur) */}
      {scene.kind === "kitab-90" && (
        <KitabCameraHighlight
          image="images/kitab_hlm_90.png"
          highlights={scene.highlights ?? []}
          absTimeSec={absTimeSec}
          coverImage="images/cover_husun.jpg"
          headerTitle="Al-Hushun al-Hamidiyyah • Hlm. 90"
          footerBadge="Bahasa pengamatan indrawi — seperti astronom menyebut “matahari terbit dan terbenam”."
          maxImageHeight={470}
          opacity={sceneOpacity}
        />
      )}

      {/* 11. Kembali ke Hlm. 89 #2 (Profil Besar V2) -> 11_manusia_cahaya.jpg */}
      {scene.kind === "hikmah" && absTimeSec < 252.5 && (
        <KitabCameraHighlight
          image="images/kitab_hlm_89.png"
          highlights={scene.highlights ?? []}
          absTimeSec={absTimeSec}
          coverImage="images/cover_husun.jpg"
          headerTitle="Al-Hushun al-Hamidiyyah • Hlm. 89"
          footerBadge="Hikmah agung yang melahirkan hidayah & dikenang lintas generasi."
          maxImageHeight={470}
          opacity={sceneOpacity}
        />
      )}
      {scene.kind === "hikmah" && absTimeSec >= 252.5 && (
        <MainStage top={280} bottom={360}>
          <Img
            src={staticFile("images/hushun/11_manusia_cahaya.jpg")}
            style={{
              width: "88%",
              maxHeight: 1080,
              objectFit: "contain",
              opacity: sceneOpacity,
              transform: `scale(${interpolate(absFrame, [toFrame(252.5, fps), toFrame(261.6, fps)], [1.0, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
              ...ART_BLEND_STYLE,
            }}
          />
        </MainStage>
      )}

      {/* 12. Penutup Akhir — Rujukan Utama • Tamat dengan sampul 268×386 */}
      {scene.kind === "closing" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 86px 140px 86px",
            textAlign: "center",
            gap: 28,
            opacity: sceneOpacity,
          }}
        >
          <div style={{ fontFamily: INTER_FONT, fontSize: 22, fontWeight: 700, letterSpacing: "0.2em", color: HUSHUN_V2_COLORS.accent }}>
            RUJUKAN UTAMA • TAMAT
          </div>
          <Img
            src={staticFile("images/cover_husun.jpg")}
            style={{
              width: 268,
              height: 386,
              objectFit: "cover",
              borderRadius: 14,
              border: "3px solid #D4B475",
              boxShadow: "0 22px 48px rgba(30, 22, 14, 0.25)",
            }}
          />
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 40,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.ink,
              lineHeight: 1.38,
              opacity: interpolate(localFrame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            Hukum kelembaman berlaku sebagai{" "}
            <span style={{ color: HUSHUN_V2_COLORS.accent }}>sunnatullah</span>{" "}
            dalam kondisi normal
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 40,
              fontWeight: 700,
              color: HUSHUN_V2_COLORS.ink,
              lineHeight: 1.38,
              opacity: interpolate(localFrame, [toFrame(4.2, fps), toFrame(5.0, fps)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            <span style={{ color: HUSHUN_V2_COLORS.accent }}>Mukjizat</span>{" "}
            adalah pengecualian di bawah kendali Sang Pencipta.
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const HushunV2Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const absTimeSec = frame / fps;
  const globalProgress = frame / Math.max(1, durationInFrames);

  const activeScene =
    HUSHUN_V2_SCENES.find(
      (s) => frame >= s.startFrame && frame < s.startFrame + s.durationInFrames
    ) ?? HUSHUN_V2_SCENES[HUSHUN_V2_SCENES.length - 1];

  const isCompactSubtitle =
    activeScene.kind === "tasyjir" ||
    activeScene.kind === "whiteboard-inersia" ||
    activeScene.kind === "whiteboard-keraguan";

  return (
    <AbsoluteFill style={{ backgroundColor: "#F5EFE6" }}>
      <Img
        src={staticFile("images/bg_kertas_kosong.jpg")}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />

      {/* Audio & potongan dipertahankan 100% */}
      <Sequence from={0} durationInFrames={HUSHUN_V2_CUT_END_FRAME}>
        <Audio src={staticFile(HUSHUN_V2_AUDIO_FILE)} endAt={HUSHUN_V2_CUT_END_FRAME} />
      </Sequence>
      <Sequence from={HUSHUN_V2_CUT_END_FRAME}>
        <Audio src={staticFile(HUSHUN_V2_AUDIO_FILE)} startFrom={HUSHUN_V2_RESUME_START_FRAME} />
      </Sequence>

      <EditorialHeader
        label={getChapterHeaderLabel(activeScene)}
        progress={globalProgress}
      />

      {HUSHUN_V2_SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          name={scene.label}
          from={scene.startFrame}
          durationInFrames={scene.durationInFrames}
        >
          <HushunV2SceneView scene={scene} />
        </Sequence>
      ))}

      <KineticSubtitle
        absTimeSec={absTimeSec}
        sansFont={INTER_FONT}
        serifFont={SERIF_FONT}
        hiddenRanges={SUBTITLE_HIDDEN_RANGES}
        compact={isCompactSubtitle}
      />

      <div style={{ position: "absolute", inset: 0, zIndex: 999, pointerEvents: "none" }}>
        <WatermarkOverlay tone="light-bg" opacity={0.35} />
      </div>
    </AbsoluteFill>
  );
};
