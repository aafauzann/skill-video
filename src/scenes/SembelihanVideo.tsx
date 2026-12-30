import React, { useMemo } from "react";
import { loadFont as loadAmiri } from "@remotion/google-fonts/Amiri";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMerriweather } from "@remotion/google-fonts/Merriweather";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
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
import { WatermarkOverlay } from "../components/WatermarkOverlay";
import subtitlesRaw from "../data/sembelihanSubtitles.json";
import {
  SEMBE_ARABIC,
  SEMBE_ASSETS,
  SEMBE_AUDIO_FILE,
  SEMBE_COLORS,
  SEMBE_FPS,
  SEMBE_SCENES,
  SEMBE_SOURCES,
  SEMBE_SUBTITLE_HIDDEN_RANGES,
  SEMBE_TOTAL_FRAMES,
  SEMBE_TRIGGERS,
  SembeSceneConfig,
} from "../data/sembelihanData";

export { SEMBE_FPS, SEMBE_TOTAL_FRAMES };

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

const { fontFamily: JAKARTA_FONT } = loadJakarta("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

const SERIF_FONT = `${MERRIWEATHER_FONT}, Georgia, serif`;
const TRANSITION_FRAMES = 14;

interface WordItem {
  word: string;
  start: number;
  end: number;
}

interface HybridPhrase {
  words: WordItem[];
  start: number;
  end: number;
  breakAt: number;
}

const SUBTITLE_WORDS: WordItem[] = Array.isArray(subtitlesRaw)
  ? (subtitlesRaw as WordItem[])
  : [];

function buildPhrases(): HybridPhrase[] {
  const phrases: HybridPhrase[] = [];
  let buf: WordItem[] = [];

  const flush = () => {
    if (buf.length === 0) return;
    const totalChars = buf.reduce((s, w) => s + w.word.length + 1, 0);
    let breakAt = buf.length;
    if (buf.length >= 5 || totalChars > 34) {
      // Seimbangkan panjang baris agar rapi di layar 1080px
      let bestIdx = Math.ceil(buf.length / 2);
      let bestDiff = Infinity;
      let acc = 0;
      for (let i = 1; i < buf.length; i++) {
        acc += buf[i - 1].word.length + 1;
        const diff = Math.abs(totalChars / 2 - acc);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestIdx = i;
        }
      }
      breakAt = bestIdx;
    }
    phrases.push({
      words: buf,
      start: buf[0].start,
      end: Math.max(buf[0].start + 0.45, buf[buf.length - 1].end),
      breakAt,
    });
    buf = [];
  };

  for (const w of SUBTITLE_WORDS) {
    if (buf.length > 0) {
      const prev = buf[buf.length - 1];
      const gap = w.start - prev.end;
      const endedSentence = /[.?!]$/.test(prev.word);
      const endedClause = /[,;:]$/.test(prev.word) && buf.length >= 4;
      const charCount = buf.reduce((acc, x) => acc + x.word.length + 1, 0);
      if (
        buf.length >= 8 ||
        charCount > 58 ||
        gap > 0.42 ||
        endedSentence ||
        endedClause
      ) {
        flush();
      }
    }
    buf.push(w);
  }
  flush();
  return phrases;
}

/** Subtitle Hybrid F4 (Plus Jakarta Sans Bold 700, 40px, top: 1630) khusus audio sembelihan */
const SembelihanSubtitle: React.FC<{ absTimeSec: number }> = ({ absTimeSec }) => {
  const { fps } = useVideoConfig();
  const phrases = useMemo(() => buildPhrases(), []);

  const isHidden = SEMBE_SUBTITLE_HIDDEN_RANGES.some(
    ([s, e]) => absTimeSec >= s && absTimeSec < e
  );
  if (isHidden) return null;

  const phrase = phrases.find(
    (p) => absTimeSec >= p.start - 0.08 && absTimeSec <= p.end + 0.16
  );
  if (!phrase) return null;

  const absFrame = Math.round(absTimeSec * fps);

  return (
    <div
      style={{
        position: "absolute",
        top: 1630,
        left: 48,
        right: 48,
        transform: "translateY(-50%)",
        whiteSpace: "pre-wrap",
        textAlign: "center",
        fontFamily: JAKARTA_FONT,
        fontWeight: 700,
        fontSize: 40,
        lineHeight: 1.38,
        pointerEvents: "none",
        zIndex: 80,
      }}
    >
      {phrase.words.map((word, i) => {
        const wStartF = Math.round((word.start - 0.06) * fps);
        const wEndF = Math.round(word.end * fps);
        const isHiddenWord = absFrame < wStartF;
        const isActive = absFrame >= wStartF && absFrame <= wEndF;

        return (
          <span
            key={`${i}-${word.word}-${word.start}`}
            style={{
              visibility: isHiddenWord ? "hidden" : "visible",
              color: isActive ? "#A3482C" : "#211E1B",
            }}
          >
            {i === 0 ? "" : i === phrase.breakAt ? "\n" : " "}
            {word.word}
          </span>
        );
      })}
    </div>
  );
};

/** Helper animasi muncul halus berbasis detik absolut */
function getReveal(absTimeSec: number, triggerSec: number, fps: number, offsetY = 18) {
  const relFrame = (absTimeSec - triggerSec) * fps;
  const p = spring({
    frame: relFrame,
    fps,
    config: { damping: 16, stiffness: 130, mass: 0.9 },
  });
  const clamped = Math.max(0, Math.min(1, p));
  return {
    opacity: clamped,
    transform: `translateY(${(1 - clamped) * offsetY}px)`,
    progress: clamped,
  };
}

/** Latar kertas krem kusut ringan & tenang */
const PaperBackdrop: React.FC<{
  art?: string;
  artOpacity?: number;
  sceneOpacity: number;
}> = ({ art = SEMBE_ASSETS.paperBg, artOpacity = 0.88, sceneOpacity }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const drift = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.0, 1.035], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: sceneOpacity,
        backgroundColor: SEMBE_COLORS.paperBg,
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
          opacity: artOpacity,
          transform: `scale(${drift})`,
          transformOrigin: "center center",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(245,239,230,0.42) 0%, rgba(245,239,230,0.28) 45%, rgba(245,239,230,0.52) 100%)",
        }}
      />
    </div>
  );
};

/** Progress bar terracotta + eyebrow label + judul serif */
const EditorialHeader: React.FC<{
  label: string;
  title: string;
  progress: number;
  opacity?: number;
}> = ({ label, title, progress, opacity = 1 }) => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 90,
      pointerEvents: "none",
    }}
  >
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
          backgroundColor: SEMBE_COLORS.accent,
        }}
      />
    </div>

    <div
      style={{
        position: "absolute",
        top: 88,
        left: 52,
        right: 52,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
        opacity,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
        }}
      >
        <span
          style={{
            width: 30,
            height: 2,
            backgroundColor: SEMBE_COLORS.accent,
          }}
        />
        <span
          style={{
            fontFamily: INTER_FONT,
            fontSize: 23,
            fontWeight: 700,
            letterSpacing: "0.09em",
            color: SEMBE_COLORS.secondary,
            textAlign: "center",
          }}
        >
          {label}
        </span>
        <span
          style={{
            width: 30,
            height: 2,
            backgroundColor: SEMBE_COLORS.accent,
          }}
        />
      </div>
      <div
        style={{
          fontFamily: SERIF_FONT,
          fontSize: 50,
          fontWeight: 700,
          lineHeight: 1.2,
          color: SEMBE_COLORS.ink,
          textAlign: "center",
          whiteSpace: "pre-line",
          maxWidth: 940,
        }}
      >
        {title}
      </div>
    </div>
  </div>
);

/** Bingkai kertas ganda editorial */
const EditorialCard: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      position: "relative",
      backgroundColor: SEMBE_COLORS.ivory,
      border: `2px solid ${SEMBE_COLORS.border}`,
      borderRadius: 22,
      boxShadow:
        "0 20px 44px rgba(30, 22, 14, 0.11), 0 4px 12px rgba(30, 22, 14, 0.06)",
      padding: "28px 34px",
      ...style,
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 9,
        borderRadius: 15,
        border: "1.2px solid rgba(184, 93, 67, 0.22)",
        pointerEvents: "none",
      }}
    />
    {children}
  </div>
);

/** Kartu Ibarot Arab RTL (Amiri) yang konsisten di seluruh rukun */
const ArabicIbarotCard: React.FC<{
  arabic: string;
  meaning?: string;
  fontSize?: number;
  style?: React.CSSProperties;
}> = ({ arabic, meaning, fontSize = 46, style }) => (
  <EditorialCard
    style={{
      width: "100%",
      textAlign: "center",
      padding: "26px 32px",
      borderColor: SEMBE_COLORS.gold,
      ...style,
    }}
  >
    <div
      style={{
        fontFamily: AMIRI_FONT,
        fontSize,
        fontWeight: 700,
        direction: "rtl",
        unicodeBidi: "isolate",
        lineHeight: 1.9,
        letterSpacing: 0,
        color: SEMBE_COLORS.ink,
      }}
    >
      {arabic}
    </div>
    {meaning && (
      <div
        style={{
          marginTop: 10,
          paddingTop: 12,
          borderTop: "1px solid rgba(184, 93, 67, 0.2)",
          fontFamily: SERIF_FONT,
          fontStyle: "italic",
          fontSize: 25,
          lineHeight: 1.45,
          color: SEMBE_COLORS.inkMuted,
        }}
      >
        “{meaning}”
      </div>
    )}
  </EditorialCard>
);

/** Lencana centang ✓ (halal), silang ✗ (haram), atau peringatan ! (makruh) */
const StatusBadge: React.FC<{ kind: "halal" | "haram" | "makruh"; size?: number }> = ({
  kind,
  size = 34,
}) => {
  const color =
    kind === "halal"
      ? SEMBE_COLORS.halal
      : kind === "haram"
      ? SEMBE_COLORS.haram
      : SEMBE_COLORS.makruh;
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" style={{ flexShrink: 0 }}>
      <circle cx="18" cy="18" r="16" fill={color} />
      {kind === "halal" && (
        <path
          d="M11 18.5 L15.8 23.2 L25 13.5"
          fill="none"
          stroke="#FFFDF8"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {kind === "haram" && (
        <path
          d="M12.5 12.5 L23.5 23.5 M23.5 12.5 L12.5 23.5"
          fill="none"
          stroke="#FFFDF8"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      )}
      {kind === "makruh" && (
        <>
          <line
            x1="18"
            y1="10.5"
            x2="18"
            y2="20"
            stroke="#FFFDF8"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="18" cy="25.2" r="2" fill="#FFFDF8" />
        </>
      )}
    </svg>
  );
};

/* ============================================================================
 *  ADEGAN 01: HOOK (0.00 → 13.50s)
 * ========================================================================== */
const HookScene: React.FC<{ absTimeSec: number; fps: number }> = ({
  absTimeSec,
  fps,
}) => {
  const intro = getReveal(absTimeSec, 0.05, fps, 14);
  const mazhab = getReveal(absTimeSec, SEMBE_TRIGGERS.hookMazhab, fps, 18);
  const rukunPreview = getReveal(absTimeSec, SEMBE_TRIGGERS.hookRukun, fps, 20);

  return (
    <div
      style={{
        position: "absolute",
        top: 345,
        left: 56,
        right: 56,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 28,
      }}
    >
      {/* Diagram kontras pembuka */}
      <EditorialCard
        style={{
          width: "100%",
          opacity: intro.opacity,
          transform: intro.transform,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "36px 36px 32px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            width: "100%",
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: SEMBE_COLORS.paperBg,
              border: `1.5px solid ${SEMBE_COLORS.border}`,
              borderRadius: 16,
              padding: "22px 18px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: INTER_FONT,
                fontSize: 22,
                fontWeight: 600,
                color: SEMBE_COLORS.secondary,
                marginBottom: 6,
              }}
            >
              TINDAKAN
            </div>
            <div
              style={{
                fontFamily: SERIF_FONT,
                fontSize: 30,
                fontWeight: 700,
                color: SEMBE_COLORS.ink,
              }}
            >
              Dipotong Lehernya
            </div>
          </div>

          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 54,
              fontWeight: 700,
              color: SEMBE_COLORS.haram,
            }}
          >
            ≠
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: SEMBE_COLORS.halalBg,
              border: `1.5px solid ${SEMBE_COLORS.halal}`,
              borderRadius: 16,
              padding: "22px 18px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: INTER_FONT,
                fontSize: 22,
                fontWeight: 600,
                color: SEMBE_COLORS.halal,
                marginBottom: 6,
              }}
            >
              STATUS
            </div>
            <div
              style={{
                fontFamily: SERIF_FONT,
                fontSize: 30,
                fontWeight: 700,
                color: SEMBE_COLORS.halal,
              }}
            >
              Otomatis Halal
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 26,
            display: "flex",
            alignItems: "center",
            gap: 14,
            opacity: mazhab.opacity,
            transform: mazhab.transform,
          }}
        >
          <span
            style={{
              backgroundColor: SEMBE_COLORS.accent,
              color: "#FFFDF8",
              fontFamily: INTER_FONT,
              fontSize: 23,
              fontWeight: 700,
              padding: "8px 20px",
              borderRadius: 999,
            }}
          >
            Mazhab Syafi'i
          </span>
          <span
            style={{
              fontFamily: INTER_FONT,
              fontSize: 24,
              fontWeight: 600,
              color: SEMBE_COLORS.inkMuted,
            }}
          >
            Batas tegas sembelihan sah vs bangkai
          </span>
        </div>
      </EditorialCard>

      {/* Preview 4 Rukun */}
      <div
        style={{
          width: "100%",
          opacity: rukunPreview.opacity,
          transform: rukunPreview.transform,
        }}
      >
        <div
          style={{
            fontFamily: INTER_FONT,
            fontSize: 23,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: SEMBE_COLORS.secondary,
            textAlign: "center",
            marginBottom: 18,
          }}
        >
          4 RUKUN WAJIB TERPENUHI
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 18,
          }}
        >
          {[
            { num: "01", label: "Dua Saluran Leher", sub: "Al-Hulqum & Al-Mari'" },
            { num: "02", label: "Penyembelih Sah", sub: "Muslim / Ahlul Kitab" },
            { num: "03", label: "Hewan Halal", sub: "Masih hidup stabil" },
            { num: "04", label: "Alat Tajam", sub: "Selain gigi, kuku, tulang" },
          ].map((item) => (
            <EditorialCard
              key={item.num}
              style={{
                padding: "22px 24px",
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  fontFamily: SERIF_FONT,
                  fontSize: 34,
                  fontWeight: 700,
                  color: SEMBE_COLORS.accent,
                  minWidth: 50,
                }}
              >
                {item.num}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 25,
                    fontWeight: 700,
                    color: SEMBE_COLORS.ink,
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 21,
                    color: SEMBE_COLORS.inkMuted,
                    marginTop: 2,
                  }}
                >
                  {item.sub}
                </div>
              </div>
            </EditorialCard>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 *  ADEGAN 02: RUKUN 1 — DUA SALURAN LEHER (13.50 → 38.00s)
 * ========================================================================== */
const Rukun1Scene: React.FC<{
  absTimeSec: number;
  fps: number;
  sceneOpacity: number;
}> = ({ absTimeSec, fps, sceneOpacity }) => {
  const ar = getReveal(absTimeSec, SEMBE_TRIGGERS.r1Ar, fps, 14);
  const sengaja = getReveal(absTimeSec, SEMBE_TRIGGERS.r1Sengaja, fps, 14);
  const haram = getReveal(absTimeSec, SEMBE_TRIGGERS.r1Haram, fps, 14);
  const tengkuk = getReveal(absTimeSec, SEMBE_TRIGGERS.r1Tengkuk, fps, 16);

  // Fungsi crossfade halus antar 5 ilustrasi anatomi (0..1)
  const stageOpacity = (start: number, end: number, isFirst = false, isLast = false) => {
    const fade = 0.35;
    const enter = isFirst
      ? 1
      : interpolate(absTimeSec, [start - 0.1, start + fade], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
    const exit = isLast
      ? 1
      : interpolate(absTimeSec, [end - fade, end + 0.05], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.in(Easing.cubic),
        });
    return Math.max(0, Math.min(1, enter * exit));
  };

  const opBase = stageOpacity(13.5, SEMBE_TRIGGERS.r1Arti, true, false);
  const opCross = stageOpacity(SEMBE_TRIGGERS.r1Arti, SEMBE_TRIGGERS.r1Sengaja);
  const opSah = stageOpacity(SEMBE_TRIGGERS.r1Sengaja, SEMBE_TRIGGERS.r1Haram);
  const opHaram = stageOpacity(SEMBE_TRIGGERS.r1Haram, SEMBE_TRIGGERS.r1Tengkuk);
  const opTengkuk = stageOpacity(SEMBE_TRIGGERS.r1Tengkuk, 38.5, false, true);

  const imgStyle = (localOp: number): React.CSSProperties => ({
    position: "absolute",
    top: 496,
    left: "50%",
    width: 590,
    height: 590,
    objectFit: "contain",
    mixBlendMode: "multiply",
    opacity: localOp * sceneOpacity,
    transform: `translateX(-50%) scale(${0.97 + localOp * 0.03})`,
    pointerEvents: "none",
  });

  // Tentukan keterangan aktif di bawah ilustrasi
  const activeStage =
    absTimeSec >= SEMBE_TRIGGERS.r1Tengkuk
      ? {
          kind: "makruh" as const,
          label: "DARI ARAH TENGKUK",
          desc: "Berdosa karena menyiksa — tetap halal bila kedua saluran cepat terputus saat masih hidup stabil",
          color: SEMBE_COLORS.makruh,
          bg: SEMBE_COLORS.makruhBg,
        }
      : absTimeSec >= SEMBE_TRIGGERS.r1Haram
      ? {
          kind: "haram" as const,
          label: "TIDAK SAH • HARAM",
          desc: "Terpotong tanpa sengaja atau masih tersisa sedikit saja saluran yang belum putus",
          color: SEMBE_COLORS.haram,
          bg: SEMBE_COLORS.haramBg,
        }
      : absTimeSec >= SEMBE_TRIGGERS.r1Sengaja
      ? {
          kind: "halal" as const,
          label: "SAH & HALAL",
          desc: "Dipotong sengaja dari depan saat hidup stabil (hayat mustaqirrah) — bukan kejang sekarat",
          color: SEMBE_COLORS.halal,
          bg: SEMBE_COLORS.halalBg,
        }
      : absTimeSec >= SEMBE_TRIGGERS.r1Arti
      ? {
          kind: "halal" as const,
          label: "PENAMPANG LINTANG LEHER",
          desc: "Al-Hulqum (napas) & Al-Mari' (makanan) wajib terputus sempurna",
          color: SEMBE_COLORS.secondary,
          bg: SEMBE_COLORS.ivory,
        }
      : {
          kind: "halal" as const,
          label: "ANATOMI LEHER HEWAN",
          desc: "Dua saluran utama di bagian depan leher yang wajib diputus",
          color: SEMBE_COLORS.secondary,
          bg: SEMBE_COLORS.ivory,
        };

  return (
    <>
      {/* Kartu Ibarot Arab (di atas ilustrasi) */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: 56,
          right: 56,
          opacity: ar.opacity * sceneOpacity,
          transform: ar.transform,
        }}
      >
        <ArabicIbarotCard
          arabic={SEMBE_ARABIC.rukun1}
          meaning="Memotong seluruh saluran napas dan saluran makanan."
          fontSize={48}
          style={{ padding: "18px 28px" }}
        />
      </div>

      {/* 5 Ilustrasi Line-Art Murni — langsung di bawah AbsoluteFill agar mixBlendMode multiply bersih tanpa kotak putih */}
      <Img src={staticFile(SEMBE_ASSETS.anatomiBase)} style={imgStyle(opBase)} />
      <Img src={staticFile(SEMBE_ASSETS.penampangLeher)} style={imgStyle(opCross)} />
      <Img src={staticFile(SEMBE_ASSETS.anatomiSah)} style={imgStyle(opSah)} />
      <Img src={staticFile(SEMBE_ASSETS.anatomiHaram)} style={imgStyle(opHaram)} />
      <Img src={staticFile(SEMBE_ASSETS.anatomiTengkuk)} style={imgStyle(opTengkuk)} />

      {/* Label penunjuk SVG khusus saat penampang lintang tampil */}
      {opCross > 0.02 && (
        <svg
          viewBox="0 0 1080 590"
          style={{
            position: "absolute",
            top: 496,
            left: 0,
            width: 1080,
            height: 590,
            opacity: opCross * sceneOpacity,
            pointerEvents: "none",
          }}
        >
          {/* Al-Hulqum (lingkaran atas) */}
          <line x1="600" y1="180" x2="735" y2="148" stroke={SEMBE_COLORS.secondary} strokeWidth="2.5" />
          <circle cx="600" cy="180" r="5" fill={SEMBE_COLORS.secondary} />
          <text x="748" y="146" fontFamily={INTER_FONT} fontSize="24" fontWeight="700" fill={SEMBE_COLORS.secondary}>
            Al-Hulqum
          </text>
          <text x="748" y="172" fontFamily={INTER_FONT} fontSize="19" fill={SEMBE_COLORS.inkMuted}>
            Saluran Napas
          </text>

          {/* Al-Mari' (oval tengah) */}
          <line x1="590" y1="258" x2="735" y2="258" stroke={SEMBE_COLORS.accent} strokeWidth="2.5" />
          <circle cx="590" cy="258" r="5" fill={SEMBE_COLORS.accent} />
          <text x="748" y="254" fontFamily={INTER_FONT} fontSize="24" fontWeight="700" fill={SEMBE_COLORS.accent}>
            Al-Mari'
          </text>
          <text x="748" y="280" fontFamily={INTER_FONT} fontSize="19" fill={SEMBE_COLORS.inkMuted}>
            Saluran Makanan
          </text>

          {/* Al-Wadajain (dua oval emas) */}
          <line x1="468" y1="226" x2="345" y2="196" stroke={SEMBE_COLORS.makruh} strokeWidth="2.5" />
          <circle cx="468" cy="226" r="5" fill={SEMBE_COLORS.makruh} />
          <text x="332" y="192" textAnchor="end" fontFamily={INTER_FONT} fontSize="23" fontWeight="700" fill={SEMBE_COLORS.makruh}>
            Al-Wadajain
          </text>
          <text x="332" y="218" textAnchor="end" fontFamily={INTER_FONT} fontSize="18" fill={SEMBE_COLORS.inkMuted}>
            Dua Urat Leher
          </text>

          {/* Tulang Leher (tengkuk) */}
          <line x1="628" y1="392" x2="735" y2="410" stroke={SEMBE_COLORS.inkMuted} strokeWidth="2.2" />
          <circle cx="628" cy="392" r="4.5" fill={SEMBE_COLORS.inkMuted} />
          <text x="748" y="408" fontFamily={INTER_FONT} fontSize="21" fontWeight="700" fill={SEMBE_COLORS.inkMuted}>
            Tulang Leher
          </text>
          <text x="748" y="432" fontFamily={INTER_FONT} fontSize="18" fill={SEMBE_COLORS.inkMuted}>
            Sisi Tengkuk
          </text>
        </svg>
      )}

      {/* Keterangan status aktif tepat di bawah ilustrasi */}
      <div
        style={{
          position: "absolute",
          top: 1094,
          left: 56,
          right: 56,
          backgroundColor: activeStage.bg,
          border: `2px solid ${activeStage.color}`,
          borderRadius: 18,
          padding: "20px 26px",
          display: "flex",
          alignItems: "center",
          gap: 18,
          boxShadow: "0 12px 28px rgba(30, 22, 14, 0.08)",
          opacity: sceneOpacity,
        }}
      >
        {absTimeSec >= SEMBE_TRIGGERS.r1Sengaja && (
          <StatusBadge kind={activeStage.kind} size={38} />
        )}
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: activeStage.color,
            }}
          >
            {activeStage.label}
          </div>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 22,
              color: SEMBE_COLORS.ink,
              marginTop: 4,
              lineHeight: 1.38,
            }}
          >
            {activeStage.desc}
          </div>
        </div>
      </div>

      {/* Ringkasan 3 poin (muncul bertahap & tetap jadi referensi bawah) */}
      <div
        style={{
          position: "absolute",
          top: 1252,
          left: 56,
          right: 56,
          display: "flex",
          gap: 14,
          opacity: sceneOpacity,
        }}
      >
        {[
          {
            label: "✓ Depan & Utuh",
            sub: "Hidup stabil",
            color: SEMBE_COLORS.halal,
            bg: SEMBE_COLORS.halalBg,
            op: sengaja.opacity,
            active: absTimeSec >= SEMBE_TRIGGERS.r1Sengaja && absTimeSec < SEMBE_TRIGGERS.r1Haram,
          },
          {
            label: "✗ Tersisa Sedikit",
            sub: "Hukumnya haram",
            color: SEMBE_COLORS.haram,
            bg: SEMBE_COLORS.haramBg,
            op: haram.opacity,
            active: absTimeSec >= SEMBE_TRIGGERS.r1Haram && absTimeSec < SEMBE_TRIGGERS.r1Tengkuk,
          },
          {
            label: "! Arah Tengkuk",
            sub: "Berdosa, tetap halal*",
            color: SEMBE_COLORS.makruh,
            bg: SEMBE_COLORS.makruhBg,
            op: tengkuk.opacity,
            active: absTimeSec >= SEMBE_TRIGGERS.r1Tengkuk,
          },
        ].map((pill) => (
          <div
            key={pill.label}
            style={{
              flex: 1,
              backgroundColor: pill.bg,
              border: `${pill.active ? 2.5 : 1.5}px solid ${pill.color}`,
              borderRadius: 14,
              padding: "14px 14px",
              textAlign: "center",
              opacity: 0.25 + pill.op * 0.75,
            }}
          >
            <div
              style={{
                fontFamily: INTER_FONT,
                fontSize: 20,
                fontWeight: 800,
                color: pill.color,
              }}
            >
              {pill.label}
            </div>
            <div
              style={{
                fontFamily: INTER_FONT,
                fontSize: 17,
                color: SEMBE_COLORS.inkMuted,
                marginTop: 2,
              }}
            >
              {pill.sub}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

/* ============================================================================
 *  ADEGAN 03: RUKUN 2 — PENYEMBELIH (38.00 → 66.80s)
 * ========================================================================== */
const Rukun2Scene: React.FC<{ absTimeSec: number; fps: number }> = ({
  absTimeSec,
  fps,
}) => {
  const ar = getReveal(absTimeSec, SEMBE_TRIGGERS.r2Ar, fps, 16);
  const halal = getReveal(absTimeSec, SEMBE_TRIGGERS.r2Halal, fps, 16);
  const haram = getReveal(absTimeSec, SEMBE_TRIGGERS.r2Haram, fps, 16);
  const mumayyiz = getReveal(absTimeSec, SEMBE_TRIGGERS.r2Mumayyiz, fps, 14);
  const makruh = getReveal(absTimeSec, SEMBE_TRIGGERS.r2Makruh, fps, 18);

  return (
    <div
      style={{
        position: "absolute",
        top: 335,
        left: 56,
        right: 56,
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      <div style={{ opacity: ar.opacity, transform: ar.transform }}>
        <ArabicIbarotCard
          arabic={SEMBE_ARABIC.rukun2}
          meaning="Penyembelih wajib termasuk golongan yang halal dinikahi umat Islam."
          fontSize={50}
        />
      </div>

      {/* Kartu HALAL */}
      <div
        style={{
          backgroundColor: SEMBE_COLORS.halalBg,
          border: `2px solid ${SEMBE_COLORS.halal}`,
          borderRadius: 20,
          padding: "22px 28px",
          opacity: halal.opacity,
          transform: halal.transform,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
          <StatusBadge kind="halal" />
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 25,
              fontWeight: 800,
              color: SEMBE_COLORS.halal,
              letterSpacing: "0.04em",
            }}
          >
            HALAL &amp; SAH
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <span style={pillStyle(SEMBE_COLORS.halal)}>Muslim</span>
          <span style={pillStyle(SEMBE_COLORS.halal)}>
            Ahlul Kitab (memenuhi syarat)
          </span>
          <span
            style={{
              ...pillStyle(SEMBE_COLORS.halal),
              opacity: mumayyiz.opacity,
              transform: mumayyiz.transform,
            }}
          >
            Perempuan Muslimah
          </span>
          <span
            style={{
              ...pillStyle(SEMBE_COLORS.halal),
              opacity: mumayyiz.opacity,
              transform: mumayyiz.transform,
            }}
          >
            Anak Mumayyiz
          </span>
        </div>
      </div>

      {/* Kartu HARAM */}
      <div
        style={{
          backgroundColor: SEMBE_COLORS.haramBg,
          border: `2px solid ${SEMBE_COLORS.haram}`,
          borderRadius: 20,
          padding: "22px 28px",
          opacity: haram.opacity,
          transform: haram.transform,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
          <StatusBadge kind="haram" />
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 25,
              fontWeight: 800,
              color: SEMBE_COLORS.haram,
              letterSpacing: "0.04em",
            }}
          >
            HARAM &amp; TIDAK SAH
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <span style={pillStyle(SEMBE_COLORS.haram)}>Majusi</span>
          <span style={pillStyle(SEMBE_COLORS.haram)}>Penyembah Berhala</span>
          <span style={pillStyle(SEMBE_COLORS.haram)}>Orang Murtad</span>
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: INTER_FONT,
            fontSize: 21,
            color: SEMBE_COLORS.ink,
          }}
        >
          Termasuk bila <strong>bersekutu memegang pisau</strong> bersama muslim.
        </div>
      </div>

      {/* Kartu MAKRUH NAMUN HALAL */}
      <div
        style={{
          backgroundColor: SEMBE_COLORS.makruhBg,
          border: `2px solid ${SEMBE_COLORS.makruh}`,
          borderRadius: 20,
          padding: "22px 28px",
          opacity: makruh.opacity,
          transform: makruh.transform,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
          <StatusBadge kind="makruh" />
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 25,
              fontWeight: 800,
              color: SEMBE_COLORS.makruh,
              letterSpacing: "0.04em",
            }}
          >
            TETAP HALAL • NAMUN MAKRUH
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <span style={pillStyle(SEMBE_COLORS.makruh)}>Anak Belum Mumayyiz</span>
          <span style={pillStyle(SEMBE_COLORS.makruh)}>Orang Gila</span>
          <span style={pillStyle(SEMBE_COLORS.makruh)}>Pemabuk</span>
          <span style={pillStyle(SEMBE_COLORS.makruh)}>Tunanetra</span>
        </div>
      </div>
    </div>
  );
};

function pillStyle(color: string): React.CSSProperties {
  return {
    fontFamily: INTER_FONT,
    fontSize: 22,
    fontWeight: 600,
    color,
    backgroundColor: "#FFFDF8",
    border: `1.5px solid ${color}`,
    borderRadius: 999,
    padding: "8px 18px",
  };
}

/* ============================================================================
 *  ADEGAN 04: RUKUN 3 — HEWAN HALAL & HIDUP STABIL (66.80 → 83.75s)
 * ========================================================================== */
const Rukun3Scene: React.FC<{ absTimeSec: number; fps: number }> = ({
  absTimeSec,
  fps,
}) => {
  const ar = getReveal(absTimeSec, SEMBE_TRIGGERS.r3Ar, fps, 16);
  const arti = getReveal(absTimeSec, SEMBE_TRIGGERS.r3Arti, fps, 14);
  const batch1 = getReveal(absTimeSec, SEMBE_TRIGGERS.r3Babi, fps, 16);
  const batch2 = getReveal(absTimeSec, SEMBE_TRIGGERS.r3Buas, fps, 16);

  const haramList = [
    { name: "Babi", show: batch1 },
    { name: "Anjing", show: batch1 },
    { name: "Keledai Jinak", show: batch1 },
    { name: "Bighal", show: batch1 },
    { name: "Hewan Buas Bertaring", show: batch2 },
    { name: "Burung Bercakar Pemangsa", show: batch2 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 340,
        left: 56,
        right: 56,
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      <div style={{ opacity: ar.opacity, transform: ar.transform }}>
        <ArabicIbarotCard
          arabic={SEMBE_ARABIC.rukun3}
          meaning="Hewan tersebut halal dimakan dan masih hidup stabil."
          fontSize={48}
        />
      </div>

      {/* Dua syarat inti */}
      <div
        style={{
          display: "flex",
          gap: 18,
          opacity: arti.opacity,
          transform: arti.transform,
        }}
      >
        <EditorialCard
          style={{
            flex: 1,
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            gap: 14,
            borderColor: SEMBE_COLORS.halal,
          }}
        >
          <StatusBadge kind="halal" />
          <div style={{ fontFamily: INTER_FONT, fontSize: 24, fontWeight: 700, color: SEMBE_COLORS.halal }}>
            Halal Dimakan
          </div>
        </EditorialCard>
        <EditorialCard
          style={{
            flex: 1,
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            gap: 14,
            borderColor: SEMBE_COLORS.halal,
          }}
        >
          <StatusBadge kind="halal" />
          <div style={{ fontFamily: INTER_FONT, fontSize: 24, fontWeight: 700, color: SEMBE_COLORS.halal }}>
            Hayat Mustaqirrah
          </div>
        </EditorialCard>
      </div>

      {/* Grid hewan tetap haram & najis meski disembelih */}
      <div
        style={{
          backgroundColor: SEMBE_COLORS.haramBg,
          border: `2px solid ${SEMBE_COLORS.haram}`,
          borderRadius: 22,
          padding: "26px 28px",
          opacity: batch1.opacity,
          transform: batch1.transform,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            marginBottom: 20,
          }}
        >
          <StatusBadge kind="haram" />
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 24,
              fontWeight: 800,
              color: SEMBE_COLORS.haram,
            }}
          >
            TETAP HARAM &amp; NAJIS MESKI DISEMBELIH
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {haramList.map((item) => (
            <div
              key={item.name}
              style={{
                backgroundColor: "#FFFDF8",
                border: `1.5px solid rgba(139, 45, 38, 0.35)`,
                borderRadius: 14,
                padding: "18px 20px",
                display: "flex",
                alignItems: "center",
                gap: 14,
                opacity: item.show.opacity,
                transform: item.show.transform,
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: SEMBE_COLORS.haram,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: SERIF_FONT,
                  fontSize: 24,
                  fontWeight: 700,
                  color: SEMBE_COLORS.ink,
                }}
              >
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 *  ADEGAN 05: RUKUN 4 — ALAT TAJAM (83.75 → 104.80s)
 * ========================================================================== */
const ToolIcon: React.FC<{ kind: "besi" | "bambu" | "kaca" | "batu" | "gigi" | "kuku" | "tulang" | "tumpul" }> = ({
  kind,
}) => {
  const isOk = kind === "besi" || kind === "bambu" || kind === "kaca" || kind === "batu";
  const stroke = isOk ? SEMBE_COLORS.halal : SEMBE_COLORS.haram;
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" style={{ flexShrink: 0 }}>
      {kind === "besi" && (
        <path
          d="M8 29 L26 9 C30 10 32 14 29 19 L14 31 Z M8 29 L6 34 L12 32"
          fill="#EBF2ED"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}
      {kind === "bambu" && (
        <path
          d="M11 32 L25 8 L29 10 L18 33 Z M16 22 L23 24"
          fill="#EBF2ED"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}
      {kind === "kaca" && (
        <polygon
          points="20,6 31,26 15,32 10,20"
          fill="#EBF2ED"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}
      {kind === "batu" && (
        <polygon
          points="19,7 30,19 26,32 11,30 9,18"
          fill="#EBF2ED"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}
      {kind === "gigi" && (
        <path
          d="M13 11 C13 8 27 8 27 11 C27 19 24 31 22 31 C20 31 20 22 20 22 C20 22 20 31 18 31 C16 31 13 19 13 11 Z"
          fill="#F8ECEA"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}
      {kind === "kuku" && (
        <path
          d="M13 28 L13 16 C13 9 27 9 27 16 L27 28 Z M13 21 Q20 18 27 21"
          fill="#F8ECEA"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}
      {kind === "tulang" && (
        <path
          d="M13 13 C9 13 9 8 13 8 C15 8 16 10 17 11 L23 11 C24 10 25 8 27 8 C31 8 31 13 27 13 L27 27 C31 27 31 32 27 32 C25 32 24 30 23 29 L17 29 C16 30 15 32 13 32 C9 32 9 27 13 27 Z"
          fill="#F8ECEA"
          stroke={stroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
          transform="rotate(-30 20 20)"
        />
      )}
      {kind === "tumpul" && (
        <path
          d="M9 28 L29 14 C31 16 31 20 29 22 L12 31 Z"
          fill="#F8ECEA"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
};

const Rukun4Scene: React.FC<{ absTimeSec: number; fps: number }> = ({
  absTimeSec,
  fps,
}) => {
  const ar = getReveal(absTimeSec, SEMBE_TRIGGERS.r4Ar, fps, 16);
  const halal = getReveal(absTimeSec, SEMBE_TRIGGERS.r4Halal, fps, 18);
  const haram = getReveal(absTimeSec, SEMBE_TRIGGERS.r4Haram, fps, 18);
  const tumpul = getReveal(absTimeSec, SEMBE_TRIGGERS.r4Tumpul, fps, 14);

  return (
    <div
      style={{
        position: "absolute",
        top: 340,
        left: 56,
        right: 56,
        display: "flex",
        flexDirection: "column",
        gap: 22,
      }}
    >
      <div style={{ opacity: ar.opacity, transform: ar.transform }}>
        <ArabicIbarotCard
          arabic={SEMBE_ARABIC.rukun4}
          meaning="Alat penyembelih wajib tajam dan melukai, selain tulang."
          fontSize={48}
        />
      </div>

      {/* Dua kolom: HALAL DIPAKAI vs HARAM */}
      <div style={{ display: "flex", gap: 20, width: "100%" }}>
        {/* HALAL */}
        <div
          style={{
            flex: 1,
            backgroundColor: SEMBE_COLORS.halalBg,
            border: `2px solid ${SEMBE_COLORS.halal}`,
            borderRadius: 20,
            padding: "24px 22px",
            opacity: halal.opacity,
            transform: halal.transform,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
            <StatusBadge kind="halal" />
            <div style={{ fontFamily: INTER_FONT, fontSize: 23, fontWeight: 800, color: SEMBE_COLORS.halal }}>
              HALAL DIPAKAI
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { icon: "besi" as const, label: "Besi" },
              { icon: "bambu" as const, label: "Bambu Tajam" },
              { icon: "kaca" as const, label: "Kaca Tajam" },
              { icon: "batu" as const, label: "Batu Tajam" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  backgroundColor: "#FFFDF8",
                  borderRadius: 14,
                  padding: "14px 16px",
                  border: "1px solid rgba(38, 89, 60, 0.25)",
                }}
              >
                <ToolIcon kind={item.icon} />
                <span style={{ fontFamily: SERIF_FONT, fontSize: 24, fontWeight: 700, color: SEMBE_COLORS.ink }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* HARAM */}
        <div
          style={{
            flex: 1,
            backgroundColor: SEMBE_COLORS.haramBg,
            border: `2px solid ${SEMBE_COLORS.haram}`,
            borderRadius: 20,
            padding: "24px 22px",
            opacity: haram.opacity,
            transform: haram.transform,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
            <StatusBadge kind="haram" />
            <div style={{ fontFamily: INTER_FONT, fontSize: 23, fontWeight: 800, color: SEMBE_COLORS.haram }}>
              HARAM DIPAKAI
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { icon: "gigi" as const, label: "Gigi" },
              { icon: "kuku" as const, label: "Kuku" },
              { icon: "tulang" as const, label: "Tulang" },
              { icon: "tumpul" as const, label: "Benda Tumpul" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  backgroundColor: "#FFFDF8",
                  borderRadius: 14,
                  padding: "14px 16px",
                  border: "1px solid rgba(139, 45, 38, 0.25)",
                }}
              >
                <ToolIcon kind={item.icon} />
                <span style={{ fontFamily: SERIF_FONT, fontSize: 24, fontWeight: 700, color: SEMBE_COLORS.ink }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Catatan pisau tumpul */}
      <div
        style={{
          backgroundColor: SEMBE_COLORS.haramBg,
          borderLeft: `6px solid ${SEMBE_COLORS.haram}`,
          borderRadius: 14,
          padding: "18px 24px",
          fontFamily: INTER_FONT,
          fontSize: 22,
          color: SEMBE_COLORS.ink,
          lineHeight: 1.4,
          opacity: tumpul.opacity,
          transform: tumpul.transform,
        }}
      >
        Termasuk <strong>pisau tumpul</strong> — karena mematikan hewan lewat{" "}
        <strong>tekanan</strong>, bukan sayatan tajam.
      </div>
    </div>
  );
};

/* ============================================================================
 *  ADEGAN 06: JEMBATAN 3 HAL PENTING (104.80 → 108.45s)
 * ========================================================================== */
const BridgeScene: React.FC<{
  absTimeSec: number;
  fps: number;
  sceneOpacity: number;
}> = ({ absTimeSec, fps, sceneOpacity }) => {
  const card = getReveal(absTimeSec, SEMBE_TRIGGERS.bridge3 - 1.2, fps, 20);
  return (
    <>
      <Img
        src={staticFile(SEMBE_ASSETS.kitabLineArt)}
        style={{
          position: "absolute",
          top: 375,
          left: "50%",
          width: 440,
          height: "auto",
          mixBlendMode: "multiply",
          opacity: card.opacity * 0.9 * sceneOpacity,
          transform: `translateX(-50%) translateY(${(1 - card.progress) * 14}px)`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 840,
          left: 72,
          right: 72,
          opacity: sceneOpacity,
        }}
      >
        <EditorialCard
          style={{
            width: "100%",
            opacity: card.opacity,
            transform: card.transform,
            display: "flex",
            flexDirection: "column",
            gap: 18,
            padding: "30px 36px",
          }}
        >
        {[
          { num: "05", text: "Sembelihan untuk Selain Allah" },
          { num: "06", text: "Adab yang Makruh Saat Menyembelih" },
          { num: "07", text: "Membaca Bismillah (Perbandingan Mazhab)" },
        ].map((item) => (
          <div
            key={item.num}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 22,
              paddingBottom: item.num === "07" ? 0 : 14,
              borderBottom:
                item.num === "07" ? "none" : "1px solid rgba(184, 93, 67, 0.2)",
            }}
          >
            <div
              style={{
                fontFamily: SERIF_FONT,
                fontSize: 36,
                fontWeight: 700,
                color: SEMBE_COLORS.accent,
                minWidth: 56,
              }}
            >
              {item.num}
            </div>
            <div
              style={{
                fontFamily: SERIF_FONT,
                fontSize: 28,
                fontWeight: 700,
                color: SEMBE_COLORS.ink,
              }}
            >
              {item.text}
            </div>
          </div>
        ))}
      </EditorialCard>
      </div>
    </>
  );
};

/* ============================================================================
 *  ADEGAN 07: POIN 5 — SELAIN ALLAH (108.45 → 127.35s)
 * ========================================================================== */
const Poin5Scene: React.FC<{ absTimeSec: number; fps: number }> = ({
  absTimeSec,
  fps,
}) => {
  const ar = getReveal(absTimeSec, SEMBE_TRIGGERS.p5Ar, fps, 16);
  const sesajen = getReveal(absTimeSec, SEMBE_TRIGGERS.p5Sesajen, fps, 18);
  const tamu = getReveal(absTimeSec, SEMBE_TRIGGERS.p5Tamu, fps, 18);

  return (
    <div
      style={{
        position: "absolute",
        top: 345,
        left: 56,
        right: 56,
        display: "flex",
        flexDirection: "column",
        gap: 26,
      }}
    >
      <div style={{ opacity: ar.opacity, transform: ar.transform }}>
        <ArabicIbarotCard
          arabic={SEMBE_ARABIC.poin5}
          meaning="Tidak halal sembelihan untuk selain Allah."
          fontSize={46}
        />
      </div>

      {/* Haram / Kufur */}
      <div
        style={{
          backgroundColor: SEMBE_COLORS.haramBg,
          border: `2px solid ${SEMBE_COLORS.haram}`,
          borderRadius: 22,
          padding: "28px 30px",
          display: "flex",
          gap: 20,
          alignItems: "flex-start",
          opacity: sesajen.opacity,
          transform: sesajen.transform,
        }}
      >
        <StatusBadge kind="haram" size={40} />
        <div>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 23,
              fontWeight: 800,
              color: SEMBE_COLORS.haram,
              letterSpacing: "0.04em",
            }}
          >
            HARAM • BAHKAN BISA KUFUR
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 30,
              fontWeight: 700,
              color: SEMBE_COLORS.ink,
              marginTop: 8,
            }}
          >
            Sesajen untuk jin atau ibadah kepada makhluk
          </div>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 22,
              color: SEMBE_COLORS.inkMuted,
              marginTop: 8,
            }}
          >
            Menyembelih dengan niat mengagungkan selain Allah.
          </div>
        </div>
      </div>

      {/* Boleh & Halal */}
      <div
        style={{
          backgroundColor: SEMBE_COLORS.halalBg,
          border: `2px solid ${SEMBE_COLORS.halal}`,
          borderRadius: 22,
          padding: "28px 30px",
          display: "flex",
          gap: 20,
          alignItems: "flex-start",
          opacity: tamu.opacity,
          transform: tamu.transform,
        }}
      >
        <StatusBadge kind="halal" size={40} />
        <div>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 23,
              fontWeight: 800,
              color: SEMBE_COLORS.halal,
              letterSpacing: "0.04em",
            }}
          >
            BOLEH &amp; HALAL
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 30,
              fontWeight: 700,
              color: SEMBE_COLORS.ink,
              marginTop: 8,
            }}
          >
            Menjamu tamu besar sebagai ungkapan sukacita
          </div>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 22,
              color: SEMBE_COLORS.inkMuted,
              marginTop: 8,
            }}
          >
            Tujuannya memuliakan tamu, bukan beribadah kepada makhluk.
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 *  ADEGAN 08: POIN 6 — ADAB MAKRUH (127.35 → 145.10s)
 * ========================================================================== */
const Poin6Scene: React.FC<{ absTimeSec: number; fps: number }> = ({
  absTimeSec,
  fps,
}) => {
  const ar = getReveal(absTimeSec, SEMBE_TRIGGERS.p6Ar, fps, 16);
  const c1 = getReveal(absTimeSec, SEMBE_TRIGGERS.p6Asah, fps, 18);
  const c2 = getReveal(absTimeSec, SEMBE_TRIGGERS.p6Depan, fps, 18);
  const c3 = getReveal(absTimeSec, SEMBE_TRIGGERS.p6Kepala, fps, 18);

  const items = [
    {
      num: "01",
      title: "Mengasah pisau di hadapan hewan",
      sub: "Membuat hewan merasa takut sebelum disembelih",
      rev: c1,
    },
    {
      num: "02",
      title: "Menyembelih di depan hewan lain",
      sub: "Sembelihan satu hewan disaksikan hewan lainnya",
      rev: c2,
    },
    {
      num: "03",
      title: "Memutus kepala / memindahkan terlalu cepat",
      sub: "Dilakukan sebelum nyawa hewan keluar sempurna",
      rev: c3,
    },
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 335,
        left: 56,
        right: 56,
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      <div style={{ opacity: ar.opacity, transform: ar.transform }}>
        <ArabicIbarotCard
          arabic={SEMBE_ARABIC.poin6}
          meaning="Makruh mengasah pisau di hadapannya dan menyembelih satu hewan di depan hewan lain."
          fontSize={38}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {items.map((it) => (
          <div
            key={it.num}
            style={{
              backgroundColor: SEMBE_COLORS.makruhBg,
              border: `2px solid ${SEMBE_COLORS.makruh}`,
              borderRadius: 18,
              padding: "22px 26px",
              display: "flex",
              alignItems: "center",
              gap: 20,
              opacity: it.rev.opacity,
              transform: it.rev.transform,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                backgroundColor: SEMBE_COLORS.makruh,
                color: "#FFFDF8",
                fontFamily: SERIF_FONT,
                fontSize: 26,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {it.num}
            </div>
            <div>
              <div
                style={{
                  fontFamily: SERIF_FONT,
                  fontSize: 27,
                  fontWeight: 700,
                  color: SEMBE_COLORS.ink,
                }}
              >
                {it.title}
              </div>
              <div
                style={{
                  fontFamily: INTER_FONT,
                  fontSize: 21,
                  color: SEMBE_COLORS.inkMuted,
                  marginTop: 4,
                }}
              >
                {it.sub}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
 *  ADEGAN 09: POIN 7 — BISMILLAH & 4 MAZHAB (145.10 → 164.10s)
 * ========================================================================== */
const Poin7Scene: React.FC<{ absTimeSec: number; fps: number }> = ({
  absTimeSec,
  fps,
}) => {
  const ar = getReveal(absTimeSec, SEMBE_TRIGGERS.p7Ar, fps, 16);
  const syafii = getReveal(absTimeSec, SEMBE_TRIGGERS.p7Syafii, fps, 18);
  const tiga = getReveal(absTimeSec, SEMBE_TRIGGERS.p7TigaMazhab, fps, 18);
  const hati = getReveal(absTimeSec, SEMBE_TRIGGERS.p7HatiHati, fps, 14);

  return (
    <div
      style={{
        position: "absolute",
        top: 340,
        left: 56,
        right: 56,
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      <div style={{ opacity: ar.opacity, transform: ar.transform }}>
        <ArabicIbarotCard
          arabic={SEMBE_ARABIC.poin7}
          meaning="Mengucapkan bismillah saat menyembelih."
          fontSize={58}
        />
      </div>

      {/* Perbandingan Mazhab */}
      <div style={{ display: "flex", gap: 20, width: "100%" }}>
        <EditorialCard
          style={{
            flex: 1,
            padding: "28px 26px",
            borderColor: SEMBE_COLORS.halal,
            backgroundColor: SEMBE_COLORS.halalBg,
            opacity: syafii.opacity,
            transform: syafii.transform,
          }}
        >
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: SEMBE_COLORS.halal,
              marginBottom: 8,
            }}
          >
            MAZHAB SYAFI'I
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 34,
              fontWeight: 700,
              color: SEMBE_COLORS.ink,
              marginBottom: 14,
            }}
          >
            Sunnah
          </div>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 22,
              lineHeight: 1.45,
              color: SEMBE_COLORS.ink,
            }}
          >
            Sengaja meninggalkannya <strong>makruh</strong>, namun sembelihan{" "}
            <strong>tetap halal</strong>.
          </div>
        </EditorialCard>

        <EditorialCard
          style={{
            flex: 1,
            padding: "28px 26px",
            borderColor: SEMBE_COLORS.haram,
            backgroundColor: SEMBE_COLORS.haramBg,
            opacity: tiga.opacity,
            transform: tiga.transform,
          }}
        >
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: SEMBE_COLORS.haram,
              marginBottom: 8,
            }}
          >
            HANAFI • MALIKI • HANBALI
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 34,
              fontWeight: 700,
              color: SEMBE_COLORS.ink,
              marginBottom: 14,
            }}
          >
            Haram (Sengaja)
          </div>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 22,
              lineHeight: 1.45,
              color: SEMBE_COLORS.ink,
            }}
          >
            Termasuk pendapat <strong>masyhur Hanbali</strong>: haram bila
            sengaja ditinggalkan.
          </div>
        </EditorialCard>
      </div>

      {/* Anjuran kehati-hatian */}
      <EditorialCard
        style={{
          width: "100%",
          padding: "24px 30px",
          borderColor: SEMBE_COLORS.gold,
          backgroundColor: SEMBE_COLORS.ivorySolid,
          textAlign: "center",
          opacity: hati.opacity,
          transform: hati.transform,
        }}
      >
        <div
          style={{
            fontFamily: SERIF_FONT,
            fontSize: 27,
            fontWeight: 700,
            color: SEMBE_COLORS.accent,
          }}
        >
          Sebaiknya selalu diucapkan demi kehati-hatian
        </div>
        <div
          style={{
            fontFamily: INTER_FONT,
            fontSize: 21,
            color: SEMBE_COLORS.inkMuted,
            marginTop: 6,
          }}
        >
          Keluar dari khilaf para ulama mazhab (khuruj minal khilaf).
        </div>
      </EditorialCard>
    </div>
  );
};

/* ============================================================================
 *  ADEGAN 10: PENGECUALIAN & PENUTUP (164.10 → 178.90s)
 * ========================================================================== */
const PengecualianScene: React.FC<{ absTimeSec: number; fps: number }> = ({
  absTimeSec,
  fps,
}) => {
  const ikan = getReveal(absTimeSec, SEMBE_TRIGGERS.exIkan, fps, 18);
  const curian = getReveal(absTimeSec, SEMBE_TRIGGERS.exCurian, fps, 18);
  const penutup = getReveal(absTimeSec, SEMBE_TRIGGERS.penutup, fps, 20);

  return (
    <div
      style={{
        position: "absolute",
        top: 350,
        left: 56,
        right: 56,
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      {/* Ikan & Belalang */}
      <EditorialCard
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          padding: "28px 30px",
          borderColor: SEMBE_COLORS.halal,
          backgroundColor: SEMBE_COLORS.halalBg,
          opacity: ikan.opacity,
          transform: ikan.transform,
        }}
      >
        {/* Ikon Ikan minimalis */}
        <svg width="78" height="58" viewBox="0 0 78 58" style={{ flexShrink: 0 }}>
          <path
            d="M14 29 C24 11, 50 11, 62 29 C50 47, 24 47, 14 29 Z"
            fill="#FFFDF8"
            stroke={SEMBE_COLORS.halal}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <polygon
            points="14,29 2,17 2,41"
            fill="#FFFDF8"
            stroke={SEMBE_COLORS.halal}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="51" cy="25" r="3" fill={SEMBE_COLORS.halal} />
        </svg>
        <div>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 21,
              fontWeight: 800,
              color: SEMBE_COLORS.halal,
              letterSpacing: "0.06em",
            }}
          >
            PENGECUALIAN 01
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 32,
              fontWeight: 700,
              color: SEMBE_COLORS.ink,
              marginTop: 4,
            }}
          >
            Ikan &amp; Belalang
          </div>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 23,
              color: SEMBE_COLORS.ink,
              marginTop: 4,
            }}
          >
            Halal dimakan <strong>tanpa disembelih</strong>.
          </div>
        </div>
      </EditorialCard>

      {/* Hewan Curian */}
      <EditorialCard
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          padding: "28px 30px",
          borderColor: SEMBE_COLORS.makruh,
          backgroundColor: SEMBE_COLORS.makruhBg,
          opacity: curian.opacity,
          transform: curian.transform,
        }}
      >
        <StatusBadge kind="makruh" size={50} />
        <div>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 21,
              fontWeight: 800,
              color: SEMBE_COLORS.makruh,
              letterSpacing: "0.06em",
            }}
          >
            PENGECUALIAN 02
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 32,
              fontWeight: 700,
              color: SEMBE_COLORS.ink,
              marginTop: 4,
            }}
          >
            Hewan Curian
          </div>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 23,
              lineHeight: 1.4,
              color: SEMBE_COLORS.ink,
              marginTop: 4,
            }}
          >
            Disembelih sah: <strong>tetap halal bagi pemiliknya</strong>, meski
            pencuriannya berdosa.
          </div>
        </div>
      </EditorialCard>

      {/* Banner Penutup */}
      <EditorialCard
        style={{
          marginTop: 12,
          padding: "36px 38px",
          textAlign: "center",
          borderColor: SEMBE_COLORS.gold,
          backgroundColor: SEMBE_COLORS.ivorySolid,
          opacity: penutup.opacity,
          transform: penutup.transform,
        }}
      >
        <div
          style={{
            fontFamily: SERIF_FONT,
            fontSize: 34,
            fontWeight: 700,
            lineHeight: 1.38,
            color: SEMBE_COLORS.ink,
          }}
        >
          “Jaga rukun dan adabnya, agar daging yang kita makan benar-benar{" "}
          <span style={{ color: SEMBE_COLORS.halal }}>halal dan berkah</span>.”
        </div>
      </EditorialCard>
    </div>
  );
};

/* ============================================================================
 *  ADEGAN 11: SUMBER RUJUKAN KITAB — PALING AKHIR (178.90 → 184.32s)
 * ========================================================================== */
const SumberRujukanScene: React.FC<{ sceneStartSec: number; absTimeSec: number; fps: number }> = ({
  sceneStartSec,
  absTimeSec,
  fps,
}) => {
  const card = getReveal(absTimeSec, sceneStartSec + 0.05, fps, 16);

  return (
    <div
      style={{
        position: "absolute",
        top: 320,
        left: 52,
        right: 52,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 20,
      }}
    >
      <EditorialCard
        style={{
          width: "100%",
          padding: "36px 38px 34px",
          borderColor: SEMBE_COLORS.gold,
          backgroundColor: "rgba(255, 253, 248, 0.96)",
          opacity: card.opacity,
          transform: card.transform,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {SEMBE_SOURCES.map((src, idx) => {
            const itemRev = getReveal(
              absTimeSec,
              sceneStartSec + 0.14 + idx * 0.11,
              fps,
              12
            );
            return (
              <div
                key={src.number}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 20,
                  paddingBottom: idx === SEMBE_SOURCES.length - 1 ? 0 : 18,
                  borderBottom:
                    idx === SEMBE_SOURCES.length - 1
                      ? "none"
                      : "1px solid rgba(184, 93, 67, 0.18)",
                  opacity: itemRev.opacity,
                  transform: itemRev.transform,
                }}
              >
                <div
                  style={{
                    fontFamily: SERIF_FONT,
                    fontSize: 30,
                    fontWeight: 700,
                    color: SEMBE_COLORS.accent,
                    minWidth: 44,
                    lineHeight: 1.25,
                  }}
                >
                  {src.number}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: SERIF_FONT,
                      fontSize: 27,
                      fontWeight: 700,
                      fontStyle: "italic",
                      lineHeight: 1.32,
                      color: SEMBE_COLORS.ink,
                    }}
                  >
                    {src.title}
                    {src.note && (
                      <span
                        style={{
                          fontWeight: 400,
                          fontStyle: "normal",
                          fontSize: 23,
                          color: SEMBE_COLORS.inkMuted,
                        }}
                      >
                        {" "}
                        {src.note}
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: INTER_FONT,
                      fontSize: 23,
                      fontWeight: 600,
                      color: SEMBE_COLORS.secondary,
                      marginTop: 5,
                    }}
                  >
                    {src.author}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </EditorialCard>

      <div
        style={{
          fontFamily: INTER_FONT,
          fontSize: 21,
          letterSpacing: "0.08em",
          color: SEMBE_COLORS.inkMuted,
          opacity: card.opacity,
          marginTop: 8,
        }}
      >
        WALLAHU A'LAM BISH-SHAWAB
      </div>
    </div>
  );
};

/* ============================================================================
 *  WRAPPER SETIAP ADEGAN
 * ========================================================================== */
const SceneWrapper: React.FC<{
  scene: SembeSceneConfig;
  totalFrames: number;
  isFirst: boolean;
  isLast: boolean;
}> = ({ scene, totalFrames, isFirst, isLast }) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const absFrame = scene.startFrame + localFrame;
  const absTimeSec = absFrame / fps;
  const progress = Math.max(0, Math.min(1, absFrame / Math.max(1, totalFrames)));

  const fadeIn = isFirst
    ? 1
    : interpolate(localFrame, [0, TRANSITION_FRAMES], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });

  const fadeOut = isLast
    ? 1
    : interpolate(
        localFrame,
        [scene.durationInFrames - TRANSITION_FRAMES, scene.durationInFrames],
        [1, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.in(Easing.cubic),
        }
      );

  const sceneOpacity = Math.min(fadeIn, fadeOut);
  const bgArt =
    scene.kind === "sumber"
      ? SEMBE_ASSETS.kitabPenaBg
      : scene.kind === "hook"
      ? SEMBE_ASSETS.rehalBg
      : SEMBE_ASSETS.paperBg;
  const artOpacity =
    scene.kind === "sumber" ? 0.55 : scene.kind === "hook" ? 0.22 : 0.92;

  return (
    <AbsoluteFill>
      <PaperBackdrop art={bgArt} artOpacity={artOpacity} sceneOpacity={sceneOpacity} />

      <EditorialHeader
        label={scene.label}
        title={scene.title}
        progress={progress}
        opacity={sceneOpacity}
      />

      {scene.kind === "rukun1" && (
        <Rukun1Scene
          absTimeSec={absTimeSec}
          fps={fps}
          sceneOpacity={sceneOpacity}
        />
      )}
      {scene.kind === "bridge" && (
        <BridgeScene
          absTimeSec={absTimeSec}
          fps={fps}
          sceneOpacity={sceneOpacity}
        />
      )}

      {scene.kind !== "rukun1" && scene.kind !== "bridge" && (
        <div style={{ position: "absolute", inset: 0, opacity: sceneOpacity }}>
          {scene.kind === "hook" && <HookScene absTimeSec={absTimeSec} fps={fps} />}
          {scene.kind === "rukun2" && <Rukun2Scene absTimeSec={absTimeSec} fps={fps} />}
          {scene.kind === "rukun3" && <Rukun3Scene absTimeSec={absTimeSec} fps={fps} />}
          {scene.kind === "rukun4" && <Rukun4Scene absTimeSec={absTimeSec} fps={fps} />}
          {scene.kind === "poin5" && <Poin5Scene absTimeSec={absTimeSec} fps={fps} />}
          {scene.kind === "poin6" && <Poin6Scene absTimeSec={absTimeSec} fps={fps} />}
          {scene.kind === "poin7" && <Poin7Scene absTimeSec={absTimeSec} fps={fps} />}
          {scene.kind === "pengecualian" && (
            <PengecualianScene absTimeSec={absTimeSec} fps={fps} />
          )}
          {scene.kind === "sumber" && (
            <SumberRujukanScene
              sceneStartSec={scene.startSec}
              absTimeSec={absTimeSec}
              fps={fps}
            />
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ============================================================================
 *  KOMPOSISI UTAMA: FikihSembelihan
 * ========================================================================== */
export const SembelihanVideo: React.FC<Record<string, unknown>> = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const absTimeSec = frame / fps;

  return (
    <AbsoluteFill style={{ backgroundColor: SEMBE_COLORS.paperBg }}>
      {/* Audio asli utuh tanpa modifikasi */}
      <Audio src={staticFile(SEMBE_AUDIO_FILE)} />

      {/* 11 Adegan berurutan rapat */}
      {SEMBE_SCENES.map((scene, idx) => (
        <Sequence
          key={scene.id}
          name={scene.id}
          from={scene.startFrame}
          durationInFrames={
            idx === SEMBE_SCENES.length - 1
              ? Math.max(scene.durationInFrames, durationInFrames - scene.startFrame)
              : scene.durationInFrames
          }
        >
          <SceneWrapper
            scene={scene}
            totalFrames={durationInFrames}
            isFirst={idx === 0}
            isLast={idx === SEMBE_SCENES.length - 1}
          />
        </Sequence>
      ))}

      {/* Subtitle Hybrid F4 (di komposisi induk, terpisah dari fade antar adegan) */}
      <SembelihanSubtitle absTimeSec={absTimeSec} />

      {/* Watermark wajib di layer paling atas */}
      <WatermarkOverlay tone="light-bg" opacity={0.25} />
    </AbsoluteFill>
  );
};
