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
        buf.length >= 7 ||
        charCount > 50 ||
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

/** Subtitle Hybrid F4 (Plus Jakarta Sans Bold 700, 48px, top: 1640) khusus audio sembelihan */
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
        top: 1640,
        left: 44,
        right: 44,
        transform: "translateY(-50%)",
        whiteSpace: "pre-wrap",
        textAlign: "center",
        fontFamily: JAKARTA_FONT,
        fontWeight: 700,
        fontSize: 48,
        lineHeight: 1.34,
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

/** Helper crossfade halus antar ilustrasi dalam satu adegan */
function getStageOpacity(
  absTimeSec: number,
  start: number,
  end: number,
  isFirst = false,
  isLast = false
): number {
  const fade = 0.35;
  const enter = isFirst
    ? 1
    : interpolate(absTimeSec, [start - 0.08, start + fade], [0, 1], {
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
        top: 68,
        left: 44,
        right: 44,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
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
            width: 34,
            height: 2.5,
            backgroundColor: SEMBE_COLORS.accent,
          }}
        />
        <span
          style={{
            fontFamily: INTER_FONT,
            fontSize: 27,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: SEMBE_COLORS.secondary,
            textAlign: "center",
          }}
        >
          {label}
        </span>
        <span
          style={{
            width: 34,
            height: 2.5,
            backgroundColor: SEMBE_COLORS.accent,
          }}
        />
      </div>
      <div
        style={{
          fontFamily: SERIF_FONT,
          fontSize: 56,
          fontWeight: 700,
          lineHeight: 1.18,
          color: SEMBE_COLORS.ink,
          textAlign: "center",
          whiteSpace: "pre-line",
          maxWidth: 960,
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
}> = ({ arabic, meaning, fontSize = 54, style }) => (
  <EditorialCard
    style={{
      width: "100%",
      textAlign: "center",
      padding: "22px 30px",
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
        lineHeight: 1.85,
        letterSpacing: 0,
        color: SEMBE_COLORS.ink,
      }}
    >
      {arabic}
    </div>
    {meaning && (
      <div
        style={{
          marginTop: 8,
          paddingTop: 10,
          borderTop: "1px solid rgba(184, 93, 67, 0.22)",
          fontFamily: SERIF_FONT,
          fontStyle: "italic",
          fontSize: 29,
          lineHeight: 1.4,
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

  const opBase = getStageOpacity(absTimeSec, 13.5, SEMBE_TRIGGERS.r1Arti, true, false);
  const opCross = getStageOpacity(absTimeSec, SEMBE_TRIGGERS.r1Arti, SEMBE_TRIGGERS.r1Sengaja);
  const opSah = getStageOpacity(absTimeSec, SEMBE_TRIGGERS.r1Sengaja, SEMBE_TRIGGERS.r1Haram);
  const opHaram = getStageOpacity(absTimeSec, SEMBE_TRIGGERS.r1Haram, SEMBE_TRIGGERS.r1Tengkuk);
  const opTengkuk = getStageOpacity(absTimeSec, SEMBE_TRIGGERS.r1Tengkuk, 38.5, false, true);

  const opSideView = Math.max(opBase, opSah, opHaram, opTengkuk);
  const imgTop = 468;
  const imgSize = 640;

  const imgStyle = (localOp: number): React.CSSProperties => ({
    position: "absolute",
    top: imgTop,
    left: "50%",
    width: imgSize,
    height: imgSize,
    objectFit: "contain",
    mixBlendMode: "multiply",
    opacity: localOp * sceneOpacity,
    transform: `translateX(-50%) scale(${0.98 + localOp * 0.02})`,
    pointerEvents: "none",
  });

  const activeStage =
    absTimeSec >= SEMBE_TRIGGERS.r1Tengkuk
      ? {
          kind: "makruh" as const,
          label: "DARI ARAH TENGKUK",
          desc: "Berdosa karena menyiksa — tetap halal bila kedua saluran cepat terputus saat masih hidup stabil.",
          color: SEMBE_COLORS.makruh,
          bg: SEMBE_COLORS.makruhBg,
        }
      : absTimeSec >= SEMBE_TRIGGERS.r1Haram
      ? {
          kind: "haram" as const,
          label: "TIDAK SAH • HARAM",
          desc: "Terpotong tanpa sengaja atau Al-Mari' masih tersisa sedikit belum putus.",
          color: SEMBE_COLORS.haram,
          bg: SEMBE_COLORS.haramBg,
        }
      : absTimeSec >= SEMBE_TRIGGERS.r1Sengaja
      ? {
          kind: "halal" as const,
          label: "SAH & HALAL",
          desc: "Dipotong sengaja dari depan saat hidup stabil (hayat mustaqirrah) — bukan kejang sekarat.",
          color: SEMBE_COLORS.halal,
          bg: SEMBE_COLORS.halalBg,
        }
      : absTimeSec >= SEMBE_TRIGGERS.r1Arti
      ? {
          kind: "halal" as const,
          label: "PENAMPANG LINTANG LEHER",
          desc: "Al-Hulqum (napas) & Al-Mari' (makanan) wajib terputus seluruhnya.",
          color: SEMBE_COLORS.secondary,
          bg: SEMBE_COLORS.ivory,
        }
      : {
          kind: "halal" as const,
          label: "ANATOMI LEHER HEWAN",
          desc: "Perhatikan letak Al-Hulqum (napas) dan Al-Mari' (makanan) di sisi depan.",
          color: SEMBE_COLORS.secondary,
          bg: SEMBE_COLORS.ivory,
        };

  return (
    <>
      {/* Kartu Ibarot Arab */}
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 44,
          right: 44,
          opacity: ar.opacity * sceneOpacity,
          transform: ar.transform,
        }}
      >
        <ArabicIbarotCard
          arabic={SEMBE_ARABIC.rukun1}
          meaning="Memotong seluruh saluran napas dan saluran makanan."
          fontSize={56}
          style={{ padding: "14px 26px" }}
        />
      </div>

      {/* 5 Ilustrasi Line-Art Murni langsung di bawah AbsoluteFill */}
      <Img src={staticFile(SEMBE_ASSETS.anatomiBase)} style={imgStyle(opBase)} />
      <Img src={staticFile(SEMBE_ASSETS.penampangLeher)} style={imgStyle(opCross)} />
      <Img src={staticFile(SEMBE_ASSETS.anatomiSah)} style={imgStyle(opSah)} />
      <Img src={staticFile(SEMBE_ASSETS.anatomiHaram)} style={imgStyle(opHaram)} />
      <Img src={staticFile(SEMBE_ASSETS.anatomiTengkuk)} style={imgStyle(opTengkuk)} />

      {/* Penunjuk SVG pada seluruh 4 gambar anatomi samping (base / sah / haram / tengkuk) */}
      {opSideView > 0.02 && (
        <svg
          viewBox="0 0 1080 640"
          style={{
            position: "absolute",
            top: imgTop,
            left: 0,
            width: 1080,
            height: imgSize,
            opacity: opSideView * sceneOpacity,
            pointerEvents: "none",
          }}
        >
          {/* Al-Hulqum (batang beruas / trakea) -> titik (52.5%, 67%) => (556, 429) */}
          <line x1="556" y1="429" x2="310" y2="508" stroke={SEMBE_COLORS.secondary} strokeWidth="3.2" />
          <circle cx="556" cy="429" r="7" fill={SEMBE_COLORS.secondary} stroke="#FFFDF8" strokeWidth="2.5" />
          <rect x="44" y="472" width="268" height="78" rx="14" fill="rgba(255,253,248,0.95)" stroke={SEMBE_COLORS.secondary} strokeWidth="2.5" />
          <text x="178" y="505" textAnchor="middle" fontFamily={INTER_FONT} fontSize="26" fontWeight="800" fill={SEMBE_COLORS.secondary}>
            Al-Hulqum
          </text>
          <text x="178" y="534" textAnchor="middle" fontFamily={INTER_FONT} fontSize="20" fontWeight="600" fill={SEMBE_COLORS.inkMuted}>
            Saluran Napas
          </text>

          {/* Al-Mari' (saluran makanan di belakang trakea) -> titik (59%, 70.5%) => (598, 451) */}
          <line
            x1={opHaram > 0.4 ? 578 : 598}
            y1={opHaram > 0.4 ? 384 : 451}
            x2="764"
            y2={opHaram > 0.4 ? 488 : 508}
            stroke={opHaram > 0.4 ? SEMBE_COLORS.haram : SEMBE_COLORS.accent}
            strokeWidth="3.2"
          />
          <circle
            cx={opHaram > 0.4 ? 578 : 598}
            cy={opHaram > 0.4 ? 384 : 451}
            r="7"
            fill={opHaram > 0.4 ? SEMBE_COLORS.haram : SEMBE_COLORS.accent}
            stroke="#FFFDF8"
            strokeWidth="2.5"
          />
          <rect
            x="760"
            y="472"
            width="278"
            height="78"
            rx="14"
            fill={opHaram > 0.4 ? SEMBE_COLORS.haramBg : "rgba(255,253,248,0.95)"}
            stroke={opHaram > 0.4 ? SEMBE_COLORS.haram : SEMBE_COLORS.accent}
            strokeWidth="2.5"
          />
          <text
            x="899"
            y="505"
            textAnchor="middle"
            fontFamily={INTER_FONT}
            fontSize="26"
            fontWeight="800"
            fill={opHaram > 0.4 ? SEMBE_COLORS.haram : SEMBE_COLORS.accent}
          >
            {opHaram > 0.4 ? "Al-Mari' Utuh ✗" : "Al-Mari'"}
          </text>
          <text
            x="899"
            y="534"
            textAnchor="middle"
            fontFamily={INTER_FONT}
            fontSize="20"
            fontWeight="600"
            fill={opHaram > 0.4 ? SEMBE_COLORS.haram : SEMBE_COLORS.inkMuted}
          >
            {opHaram > 0.4 ? "Belum Terputus!" : "Saluran Makanan"}
          </text>

          {/* Indikator khusus saat pisau dari arah tengkuk */}
          {opTengkuk > 0.05 && (
            <g opacity={opTengkuk}>
              <line x1="652" y1="322" x2="774" y2="288" stroke={SEMBE_COLORS.makruh} strokeWidth="3.2" />
              <circle cx="652" cy="322" r="7" fill={SEMBE_COLORS.makruh} stroke="#FFFDF8" strokeWidth="2.5" />
              <rect x="768" y="246" width="268" height="74" rx="14" fill={SEMBE_COLORS.makruhBg} stroke={SEMBE_COLORS.makruh} strokeWidth="2.5" />
              <text x="902" y="279" textAnchor="middle" fontFamily={INTER_FONT} fontSize="24" fontWeight="800" fill={SEMBE_COLORS.makruh}>
                Sisi Tengkuk !
              </text>
              <text x="902" y="307" textAnchor="middle" fontFamily={INTER_FONT} fontSize="19" fontWeight="600" fill={SEMBE_COLORS.inkMuted}>
                Berdosa (Menyiksa)
              </text>
            </g>
          )}
        </svg>
      )}

      {/* Penunjuk SVG khusus pada penampang lintang leher */}
      {opCross > 0.02 && (
        <svg
          viewBox="0 0 1080 640"
          style={{
            position: "absolute",
            top: imgTop,
            left: 0,
            width: 1080,
            height: imgSize,
            opacity: opCross * sceneOpacity,
            pointerEvents: "none",
          }}
        >
          {/* Al-Hulqum (lingkaran atas) => (594, 186) */}
          <line x1="594" y1="186" x2="758" y2="146" stroke={SEMBE_COLORS.secondary} strokeWidth="3.2" />
          <circle cx="594" cy="186" r="7" fill={SEMBE_COLORS.secondary} stroke="#FFFDF8" strokeWidth="2.5" />
          <rect x="756" y="106" width="276" height="76" rx="14" fill="rgba(255,253,248,0.95)" stroke={SEMBE_COLORS.secondary} strokeWidth="2.5" />
          <text x="894" y="140" textAnchor="middle" fontFamily={INTER_FONT} fontSize="26" fontWeight="800" fill={SEMBE_COLORS.secondary}>
            Al-Hulqum
          </text>
          <text x="894" y="168" textAnchor="middle" fontFamily={INTER_FONT} fontSize="20" fontWeight="600" fill={SEMBE_COLORS.inkMuted}>
            Saluran Napas
          </text>

          {/* Al-Mari' (oval tengah) => (582, 282) */}
          <line x1="582" y1="282" x2="758" y2="282" stroke={SEMBE_COLORS.accent} strokeWidth="3.2" />
          <circle cx="582" cy="282" r="7" fill={SEMBE_COLORS.accent} stroke="#FFFDF8" strokeWidth="2.5" />
          <rect x="756" y="244" width="276" height="76" rx="14" fill="rgba(255,253,248,0.95)" stroke={SEMBE_COLORS.accent} strokeWidth="2.5" />
          <text x="894" y="278" textAnchor="middle" fontFamily={INTER_FONT} fontSize="26" fontWeight="800" fill={SEMBE_COLORS.accent}>
            Al-Mari'
          </text>
          <text x="894" y="306" textAnchor="middle" fontFamily={INTER_FONT} fontSize="20" fontWeight="600" fill={SEMBE_COLORS.inkMuted}>
            Saluran Makanan
          </text>

          {/* Al-Wadajain (oval emas kiri) => (466, 243) */}
          <line x1="466" y1="243" x2="322" y2="210" stroke={SEMBE_COLORS.makruh} strokeWidth="3.2" />
          <circle cx="466" cy="243" r="7" fill={SEMBE_COLORS.makruh} stroke="#FFFDF8" strokeWidth="2.5" />
          <rect x="44" y="172" width="276" height="76" rx="14" fill="rgba(255,253,248,0.95)" stroke={SEMBE_COLORS.makruh} strokeWidth="2.5" />
          <text x="182" y="206" textAnchor="middle" fontFamily={INTER_FONT} fontSize="25" fontWeight="800" fill={SEMBE_COLORS.makruh}>
            Al-Wadajain
          </text>
          <text x="182" y="234" textAnchor="middle" fontFamily={INTER_FONT} fontSize="20" fontWeight="600" fill={SEMBE_COLORS.inkMuted}>
            Dua Urat Leher
          </text>

          {/* Tulang Leher (tengkuk) => (639, 416) */}
          <line x1="639" y1="416" x2="758" y2="438" stroke={SEMBE_COLORS.inkMuted} strokeWidth="2.8" />
          <circle cx="639" cy="416" r="6" fill={SEMBE_COLORS.inkMuted} stroke="#FFFDF8" strokeWidth="2" />
          <rect x="756" y="400" width="276" height="76" rx="14" fill="rgba(255,253,248,0.95)" stroke={SEMBE_COLORS.border} strokeWidth="2.5" />
          <text x="894" y="434" textAnchor="middle" fontFamily={INTER_FONT} fontSize="24" fontWeight="800" fill={SEMBE_COLORS.inkMuted}>
            Tulang Leher
          </text>
          <text x="894" y="462" textAnchor="middle" fontFamily={INTER_FONT} fontSize="20" fontWeight="600" fill={SEMBE_COLORS.inkMuted}>
            Sisi Tengkuk
          </text>
        </svg>
      )}

      {/* Keterangan status aktif (lebih besar & jelas) */}
      <div
        style={{
          position: "absolute",
          top: 1122,
          left: 44,
          right: 44,
          backgroundColor: activeStage.bg,
          border: `2.5px solid ${activeStage.color}`,
          borderRadius: 20,
          padding: "22px 28px",
          display: "flex",
          alignItems: "center",
          gap: 20,
          boxShadow: "0 12px 28px rgba(30, 22, 14, 0.08)",
          opacity: sceneOpacity,
        }}
      >
        {absTimeSec >= SEMBE_TRIGGERS.r1Sengaja && (
          <StatusBadge kind={activeStage.kind} size={44} />
        )}
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: "0.05em",
              color: activeStage.color,
            }}
          >
            {activeStage.label}
          </div>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 26,
              color: SEMBE_COLORS.ink,
              marginTop: 5,
              lineHeight: 1.35,
            }}
          >
            {activeStage.desc}
          </div>
        </div>
      </div>

      {/* Ringkasan 3 poin lebih besar */}
      <div
        style={{
          position: "absolute",
          top: 1316,
          left: 44,
          right: 44,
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
              border: `${pill.active ? 3 : 1.5}px solid ${pill.color}`,
              borderRadius: 16,
              padding: "16px 12px",
              textAlign: "center",
              opacity: 0.25 + pill.op * 0.75,
            }}
          >
            <div
              style={{
                fontFamily: INTER_FONT,
                fontSize: 24,
                fontWeight: 800,
                color: pill.color,
              }}
            >
              {pill.label}
            </div>
            <div
              style={{
                fontFamily: INTER_FONT,
                fontSize: 20,
                fontWeight: 500,
                color: SEMBE_COLORS.inkMuted,
                marginTop: 4,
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
const Rukun2Scene: React.FC<{
  absTimeSec: number;
  fps: number;
  sceneOpacity: number;
}> = ({ absTimeSec, fps, sceneOpacity }) => {
  const ar = getReveal(absTimeSec, SEMBE_TRIGGERS.r2Ar, fps, 14);
  const halal = getReveal(absTimeSec, SEMBE_TRIGGERS.r2Halal, fps, 12);
  const haram = getReveal(absTimeSec, SEMBE_TRIGGERS.r2Haram, fps, 12);
  const mumayyiz = getReveal(absTimeSec, SEMBE_TRIGGERS.r2Mumayyiz, fps, 10);
  const makruh = getReveal(absTimeSec, SEMBE_TRIGGERS.r2Makruh, fps, 12);

  const knifeOp = interpolate(
    absTimeSec,
    [38.0, 38.6, SEMBE_TRIGGERS.r2Haram - 0.3, SEMBE_TRIGGERS.r2Haram + 0.3],
    [0.82, 0.9, 0.9, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const imgTop = 468;
  const imgSize = 530;

  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 44,
          right: 44,
          opacity: ar.opacity * sceneOpacity,
          transform: ar.transform,
        }}
      >
        <ArabicIbarotCard
          arabic={SEMBE_ARABIC.rukun2}
          meaning="Penyembelih wajib termasuk golongan yang halal dinikahi umat Islam."
          fontSize={52}
          style={{ padding: "14px 24px" }}
        />
      </div>

      {/* Ilustrasi 1 tangan (Muslim sendiri ✓) vs 2 tangan (Muslim + Majusi ✗) */}
      <Img
        src={staticFile(SEMBE_ASSETS.bersekutuPisau)}
        style={{
          position: "absolute",
          top: imgTop,
          left: "50%",
          width: imgSize,
          height: imgSize,
          objectFit: "contain",
          mixBlendMode: "multiply",
          opacity: knifeOp * sceneOpacity,
          transform: "translateX(-50%)",
          pointerEvents: "none",
        }}
      />

      {/* Label SVG super jelas: mana Tangan Muslim & mana Tangan Majusi */}
      <svg
        viewBox="0 0 1080 530"
        style={{
          position: "absolute",
          top: imgTop,
          left: 0,
          width: 1080,
          height: imgSize,
          opacity: knifeOp * sceneOpacity,
          pointerEvents: "none",
        }}
      >
        {/* Atas: 1 Tangan Muslim sendiri (Sah ✓) */}
        <rect
          x="190"
          y="22"
          width="480"
          height="58"
          rx="29"
          fill={SEMBE_COLORS.halalBg}
          stroke={SEMBE_COLORS.halal}
          strokeWidth="2.5"
        />
        <text
          x="430"
          y="59"
          textAnchor="middle"
          fontFamily={INTER_FONT}
          fontSize="24"
          fontWeight="800"
          fill={SEMBE_COLORS.halal}
        >
          ✓ Tangan Muslim Sendiri (Sah)
        </text>

        {/* Bawah - Tangan 1 (Atas/Kanan): Muslim */}
        <line
          x1="656"
          y1="336"
          x2="758"
          y2="306"
          stroke={SEMBE_COLORS.halal}
          strokeWidth="3.2"
        />
        <circle
          cx="656"
          cy="336"
          r="7"
          fill={SEMBE_COLORS.halal}
          stroke="#FFFDF8"
          strokeWidth="2.5"
        />
        <rect
          x="756"
          y="274"
          width="282"
          height="62"
          rx="14"
          fill={SEMBE_COLORS.halalBg}
          stroke={SEMBE_COLORS.halal}
          strokeWidth="2.5"
        />
        <text
          x="897"
          y="314"
          textAnchor="middle"
          fontFamily={INTER_FONT}
          fontSize="23"
          fontWeight="800"
          fill={SEMBE_COLORS.halal}
        >
          1. Tangan Muslim
        </text>

        {/* Bawah - Tangan 2 (Bawah/Kiri): Majusi */}
        <line
          x1="504"
          y1="432"
          x2="608"
          y2="452"
          stroke={SEMBE_COLORS.haram}
          strokeWidth="3.2"
        />
        <circle
          cx="504"
          cy="432"
          r="7"
          fill={SEMBE_COLORS.haram}
          stroke="#FFFDF8"
          strokeWidth="2.5"
        />
        <rect
          x="606"
          y="414"
          width="432"
          height="78"
          rx="14"
          fill={SEMBE_COLORS.haramBg}
          stroke={SEMBE_COLORS.haram}
          strokeWidth="2.5"
        />
        <text
          x="822"
          y="448"
          textAnchor="middle"
          fontFamily={INTER_FONT}
          fontSize="24"
          fontWeight="800"
          fill={SEMBE_COLORS.haram}
        >
          2. Tangan Majusi / Murtad
        </text>
        <text
          x="822"
          y="477"
          textAnchor="middle"
          fontFamily={INTER_FONT}
          fontSize="19"
          fontWeight="600"
          fill={SEMBE_COLORS.ink}
        >
          Bersekutu memegang pisau → Haram ✗
        </text>

        {/* Label samping kiri bawah untuk penegasan */}
        <rect
          x="44"
          y="420"
          width="250"
          height="62"
          rx="14"
          fill={SEMBE_COLORS.haramBg}
          stroke={SEMBE_COLORS.haram}
          strokeWidth="2.5"
        />
        <text
          x="169"
          y="459"
          textAnchor="middle"
          fontFamily={INTER_FONT}
          fontSize="22"
          fontWeight="800"
          fill={SEMBE_COLORS.haram}
        >
          ✗ TIDAK SAH
        </text>
      </svg>

      {/* Tiga kartu ringkas HALAL / HARAM / MAKRUH (teks jauh lebih besar) */}
      <div
        style={{
          position: "absolute",
          top: 1012,
          left: 44,
          right: 44,
          display: "flex",
          flexDirection: "column",
          gap: 14,
          opacity: sceneOpacity,
        }}
      >
        <div
          style={{
            backgroundColor: SEMBE_COLORS.halalBg,
            border: `2.5px solid ${SEMBE_COLORS.halal}`,
            borderRadius: 18,
            padding: "16px 24px",
            opacity: halal.opacity,
            transform: halal.transform,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
            <StatusBadge kind="halal" size={34} />
            <div style={{ fontFamily: INTER_FONT, fontSize: 25, fontWeight: 800, color: SEMBE_COLORS.halal }}>
              HALAL &amp; SAH
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <span style={pillStyle(SEMBE_COLORS.halal)}>Muslim</span>
            <span style={pillStyle(SEMBE_COLORS.halal)}>Ahlul Kitab (bersyarat)</span>
            <span style={{ ...pillStyle(SEMBE_COLORS.halal), opacity: mumayyiz.opacity }}>
              Perempuan Muslimah
            </span>
            <span style={{ ...pillStyle(SEMBE_COLORS.halal), opacity: mumayyiz.opacity }}>
              Anak Mumayyiz
            </span>
          </div>
        </div>

        <div
          style={{
            backgroundColor: SEMBE_COLORS.haramBg,
            border: `2.5px solid ${SEMBE_COLORS.haram}`,
            borderRadius: 18,
            padding: "16px 24px",
            opacity: haram.opacity,
            transform: haram.transform,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
            <StatusBadge kind="haram" size={34} />
            <div style={{ fontFamily: INTER_FONT, fontSize: 24, fontWeight: 800, color: SEMBE_COLORS.haram }}>
              HARAM • TERMASUK BERSEKUTU DGN MUSLIM
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <span style={pillStyle(SEMBE_COLORS.haram)}>Majusi</span>
            <span style={pillStyle(SEMBE_COLORS.haram)}>Penyembah Berhala</span>
            <span style={pillStyle(SEMBE_COLORS.haram)}>Orang Murtad</span>
          </div>
        </div>

        <div
          style={{
            backgroundColor: SEMBE_COLORS.makruhBg,
            border: `2.5px solid ${SEMBE_COLORS.makruh}`,
            borderRadius: 18,
            padding: "16px 24px",
            opacity: makruh.opacity,
            transform: makruh.transform,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
            <StatusBadge kind="makruh" size={34} />
            <div style={{ fontFamily: INTER_FONT, fontSize: 25, fontWeight: 800, color: SEMBE_COLORS.makruh }}>
              TETAP HALAL • NAMUN MAKRUH
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <span style={pillStyle(SEMBE_COLORS.makruh)}>Belum Mumayyiz</span>
            <span style={pillStyle(SEMBE_COLORS.makruh)}>Orang Gila</span>
            <span style={pillStyle(SEMBE_COLORS.makruh)}>Pemabuk</span>
            <span style={pillStyle(SEMBE_COLORS.makruh)}>Tunanetra</span>
          </div>
        </div>
      </div>
    </>
  );
};

function pillStyle(color: string): React.CSSProperties {
  return {
    fontFamily: INTER_FONT,
    fontSize: 24,
    fontWeight: 700,
    color,
    backgroundColor: "#FFFDF8",
    border: `1.8px solid ${color}`,
    borderRadius: 999,
    padding: "6px 18px",
  };
}

/* ============================================================================
 *  ADEGAN 04: RUKUN 3 — HEWAN HALAL & HIDUP STABIL (66.80 → 83.75s)
 * ========================================================================== */
const Rukun3Scene: React.FC<{
  absTimeSec: number;
  fps: number;
  sceneOpacity: number;
}> = ({ absTimeSec, fps, sceneOpacity }) => {
  const ar = getReveal(absTimeSec, SEMBE_TRIGGERS.r3Ar, fps, 14);
  const opHalal = getStageOpacity(absTimeSec, 66.8, SEMBE_TRIGGERS.r3Babi, true, false);
  const opHaram = getStageOpacity(absTimeSec, SEMBE_TRIGGERS.r3Babi, 84.5, false, true);
  const isHaramPhase = absTimeSec >= SEMBE_TRIGGERS.r3Babi;

  const imgStyle = (localOp: number): React.CSSProperties => ({
    position: "absolute",
    top: 496,
    left: "50%",
    width: 600,
    height: 600,
    objectFit: "contain",
    mixBlendMode: "multiply",
    opacity: localOp * sceneOpacity,
    transform: `translateX(-50%) scale(${0.97 + localOp * 0.03})`,
    pointerEvents: "none",
  });

  return (
    <>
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
          arabic={SEMBE_ARABIC.rukun3}
          meaning="Hewan tersebut halal dimakan dan masih hidup stabil."
          fontSize={54}
          style={{ padding: "18px 28px" }}
        />
      </div>

      {/* Crossfade 2 ilustrasi hewan: halal (domba/ayam/sapi) vs haram (babi/serigala/elang) */}
      <Img src={staticFile(SEMBE_ASSETS.hewanHalal)} style={imgStyle(opHalal)} />
      <Img src={staticFile(SEMBE_ASSETS.hewanHaram)} style={imgStyle(opHaram)} />

      {/* Kartu status aktif */}
      <div
        style={{
          position: "absolute",
          top: 1106,
          left: 44,
          right: 44,
          backgroundColor: isHaramPhase ? SEMBE_COLORS.haramBg : SEMBE_COLORS.halalBg,
          border: `2px solid ${isHaramPhase ? SEMBE_COLORS.haram : SEMBE_COLORS.halal}`,
          borderRadius: 20,
          padding: "22px 28px",
          boxShadow: "0 12px 28px rgba(30, 22, 14, 0.08)",
          opacity: sceneOpacity,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 10 }}>
          <StatusBadge kind={isHaramPhase ? "haram" : "halal"} size={34} />
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 27,
              fontWeight: 800,
              color: isHaramPhase ? SEMBE_COLORS.haram : SEMBE_COLORS.halal,
            }}
          >
            {isHaramPhase
              ? "TETAP HARAM & NAJIS MESKI DISEMBELIH"
              : "HEWAN HALAL & MASIH HIDUP STABIL"}
          </div>
        </div>
        <div
          style={{
            fontFamily: SERIF_FONT,
            fontSize: 29,
            lineHeight: 1.4,
            color: SEMBE_COLORS.ink,
          }}
        >
          {isHaramPhase
            ? "Babi • Anjing • Keledai Jinak • Bighal • Hewan buas bertaring • Burung bercakar pemangsa"
            : "Wajib halal secara zat (seperti domba, sapi, ayam) dan masih memiliki hayat mustaqirrah (hidup stabil)."}
        </div>
      </div>
    </>
  );
};

/* ============================================================================
 *  ADEGAN 05: RUKUN 4 — ALAT TAJAM (83.75 → 104.80s)
 * ========================================================================== */
const Rukun4Scene: React.FC<{
  absTimeSec: number;
  fps: number;
  sceneOpacity: number;
}> = ({ absTimeSec, fps, sceneOpacity }) => {
  const ar = getReveal(absTimeSec, SEMBE_TRIGGERS.r4Ar, fps, 14);
  const tumpul = getReveal(absTimeSec, SEMBE_TRIGGERS.r4Tumpul, fps, 12);
  const opHalal = getStageOpacity(absTimeSec, 83.75, SEMBE_TRIGGERS.r4Haram, true, false);
  const opHaram = getStageOpacity(absTimeSec, SEMBE_TRIGGERS.r4Haram, 105.5, false, true);
  const isHaramPhase = absTimeSec >= SEMBE_TRIGGERS.r4Haram;

  const imgStyle = (localOp: number): React.CSSProperties => ({
    position: "absolute",
    top: 496,
    left: "50%",
    width: 600,
    height: 600,
    objectFit: "contain",
    mixBlendMode: "multiply",
    opacity: localOp * sceneOpacity,
    transform: `translateX(-50%) scale(${0.97 + localOp * 0.03})`,
    pointerEvents: "none",
  });

  return (
    <>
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
          arabic={SEMBE_ARABIC.rukun4}
          meaning="Alat penyembelih wajib tajam dan melukai, selain tulang."
          fontSize={54}
          style={{ padding: "18px 28px" }}
        />
      </div>

      {/* Crossfade 2 ilustrasi alat: tajam halal vs tulang/gigi/kuku/tumpul haram */}
      <Img src={staticFile(SEMBE_ASSETS.alatHalal)} style={imgStyle(opHalal)} />
      <Img src={staticFile(SEMBE_ASSETS.alatHaram)} style={imgStyle(opHaram)} />

      {/* Kartu status aktif */}
      <div
        style={{
          position: "absolute",
          top: 1106,
          left: 44,
          right: 44,
          backgroundColor: isHaramPhase ? SEMBE_COLORS.haramBg : SEMBE_COLORS.halalBg,
          border: `2px solid ${isHaramPhase ? SEMBE_COLORS.haram : SEMBE_COLORS.halal}`,
          borderRadius: 20,
          padding: "22px 28px",
          boxShadow: "0 12px 28px rgba(30, 22, 14, 0.08)",
          opacity: sceneOpacity,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 10 }}>
          <StatusBadge kind={isHaramPhase ? "haram" : "halal"} size={34} />
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 27,
              fontWeight: 800,
              color: isHaramPhase ? SEMBE_COLORS.haram : SEMBE_COLORS.halal,
            }}
          >
            {isHaramPhase ? "HARAM DIPAKAI MENYEMBELIH" : "HALAL DIPAKAI MENYEMBELIH"}
          </div>
        </div>
        <div
          style={{
            fontFamily: SERIF_FONT,
            fontSize: 29,
            lineHeight: 1.4,
            color: SEMBE_COLORS.ink,
          }}
        >
          {isHaramPhase
            ? "Gigi • Kuku • Tulang • Benda tumpul yang mematikan karena tekanan"
            : "Besi tajam • Bambu tajam • Kaca tajam • Batu tajam"}
        </div>
        {isHaramPhase && (
          <div
            style={{
              marginTop: 10,
              paddingTop: 10,
              borderTop: "1px solid rgba(139, 45, 38, 0.22)",
              fontFamily: INTER_FONT,
              fontSize: 21,
              fontWeight: 600,
              color: SEMBE_COLORS.haram,
              opacity: tumpul.opacity,
            }}
          >
            Termasuk pisau tumpul — karena mematikan lewat tekanan, bukan sayatan tajam.
          </div>
        )}
      </div>
    </>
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
const Poin5Scene: React.FC<{
  absTimeSec: number;
  fps: number;
  sceneOpacity: number;
}> = ({ absTimeSec, fps, sceneOpacity }) => {
  const ar = getReveal(absTimeSec, SEMBE_TRIGGERS.p5Ar, fps, 14);
  const opSesajen = getStageOpacity(absTimeSec, 108.45, SEMBE_TRIGGERS.p5Tamu, true, false);
  const opTamu = getStageOpacity(absTimeSec, SEMBE_TRIGGERS.p5Tamu, 128.0, false, true);
  const isTamu = absTimeSec >= SEMBE_TRIGGERS.p5Tamu;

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

  return (
    <>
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
          arabic={SEMBE_ARABIC.poin5}
          meaning="Tidak halal sembelihan untuk selain Allah."
          fontSize={52}
          style={{ padding: "18px 28px" }}
        />
      </div>

      {/* Crossfade sesajen/berhala ✗ ↔ jamuan tamu besar ✓ */}
      <Img src={staticFile(SEMBE_ASSETS.sesajenBerhala)} style={imgStyle(opSesajen)} />
      <Img src={staticFile(SEMBE_ASSETS.jamuanTamu)} style={imgStyle(opTamu)} />

      {/* Kartu status aktif */}
      <div
        style={{
          position: "absolute",
          top: 1102,
          left: 44,
          right: 44,
          backgroundColor: isTamu ? SEMBE_COLORS.halalBg : SEMBE_COLORS.haramBg,
          border: `2px solid ${isTamu ? SEMBE_COLORS.halal : SEMBE_COLORS.haram}`,
          borderRadius: 20,
          padding: "24px 28px",
          display: "flex",
          gap: 18,
          alignItems: "center",
          boxShadow: "0 12px 28px rgba(30, 22, 14, 0.08)",
          opacity: sceneOpacity,
        }}
      >
        <StatusBadge kind={isTamu ? "halal" : "haram"} size={40} />
        <div>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 22,
              fontWeight: 800,
              color: isTamu ? SEMBE_COLORS.halal : SEMBE_COLORS.haram,
              letterSpacing: "0.04em",
            }}
          >
            {isTamu ? "BOLEH & HALAL" : "HARAM • BAHKAN BISA KUFUR"}
          </div>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: 31,
              fontWeight: 700,
              color: SEMBE_COLORS.ink,
              marginTop: 6,
            }}
          >
            {isTamu
              ? "Menjamu tamu besar sebagai ungkapan sukacita"
              : "Sesajen untuk jin atau ibadah kepada makhluk"}
          </div>
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: 21,
              color: SEMBE_COLORS.inkMuted,
              marginTop: 6,
            }}
          >
            {isTamu
              ? "Tujuannya memuliakan tamu, bukan beribadah kepada makhluk."
              : "Menyembelih dengan niat mengagungkan selain Allah."}
          </div>
        </div>
      </div>
    </>
  );
};

/* ============================================================================
 *  ADEGAN 08: POIN 6 — ADAB MAKRUH (127.35 → 145.10s)
 * ========================================================================== */
const Poin6Scene: React.FC<{
  absTimeSec: number;
  fps: number;
  sceneOpacity: number;
}> = ({ absTimeSec, fps, sceneOpacity }) => {
  const ar = getReveal(absTimeSec, SEMBE_TRIGGERS.p6Ar, fps, 14);
  const c1 = getReveal(absTimeSec, SEMBE_TRIGGERS.p6Asah, fps, 12);
  const c2 = getReveal(absTimeSec, SEMBE_TRIGGERS.p6Depan, fps, 12);
  const c3 = getReveal(absTimeSec, SEMBE_TRIGGERS.p6Kepala, fps, 12);

  const opAsah = getStageOpacity(absTimeSec, 127.35, SEMBE_TRIGGERS.p6Depan, true, false);
  const opDepan = getStageOpacity(absTimeSec, SEMBE_TRIGGERS.p6Depan, 145.8, false, true);

  const imgStyle = (localOp: number): React.CSSProperties => ({
    position: "absolute",
    top: 506,
    left: "50%",
    width: 540,
    height: 540,
    objectFit: "contain",
    mixBlendMode: "multiply",
    opacity: localOp * sceneOpacity,
    transform: `translateX(-50%) scale(${0.97 + localOp * 0.03})`,
    pointerEvents: "none",
  });

  const items = [
    {
      num: "01",
      title: "Mengasah pisau di hadapan hewan",
      rev: c1,
      active: absTimeSec >= SEMBE_TRIGGERS.p6Asah && absTimeSec < SEMBE_TRIGGERS.p6Depan,
    },
    {
      num: "02",
      title: "Menyembelih satu hewan di depan hewan lain",
      rev: c2,
      active: absTimeSec >= SEMBE_TRIGGERS.p6Depan && absTimeSec < SEMBE_TRIGGERS.p6Kepala,
    },
    {
      num: "03",
      title: "Memutus kepala / memindahkan sebelum nyawa keluar",
      rev: c3,
      active: absTimeSec >= SEMBE_TRIGGERS.p6Kepala,
    },
  ];

  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 318,
          left: 56,
          right: 56,
          opacity: ar.opacity * sceneOpacity,
          transform: ar.transform,
        }}
      >
        <ArabicIbarotCard
          arabic={SEMBE_ARABIC.poin6}
          meaning="Makruh mengasah pisau di hadapannya & menyembelih di depan hewan lain."
          fontSize={42}
          style={{ padding: "16px 26px" }}
        />
      </div>

      {/* Crossfade 2 ilustrasi adab makruh */}
      <Img src={staticFile(SEMBE_ASSETS.asahPisau)} style={imgStyle(opAsah)} />
      <Img src={staticFile(SEMBE_ASSETS.depanHewanLain)} style={imgStyle(opDepan)} />

      {/* 3 Kartu ringkas adab makruh */}
      <div
        style={{
          position: "absolute",
          top: 1054,
          left: 44,
          right: 44,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          opacity: sceneOpacity,
        }}
      >
        {items.map((it) => (
          <div
            key={it.num}
            style={{
              backgroundColor: SEMBE_COLORS.makruhBg,
              border: `${it.active ? 2.5 : 1.5}px solid ${SEMBE_COLORS.makruh}`,
              borderRadius: 16,
              padding: "16px 22px",
              display: "flex",
              alignItems: "center",
              gap: 18,
              opacity: 0.3 + it.rev.opacity * 0.7,
              transform: it.rev.transform,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                backgroundColor: SEMBE_COLORS.makruh,
                color: "#FFFDF8",
                fontFamily: SERIF_FONT,
                fontSize: 22,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {it.num}
            </div>
            <div
              style={{
                fontFamily: SERIF_FONT,
                fontSize: 28,
                fontWeight: 700,
                color: SEMBE_COLORS.ink,
              }}
            >
              {it.title}
            </div>
          </div>
        ))}
      </div>
    </>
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
          fontSize={64}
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
const PengecualianScene: React.FC<{
  absTimeSec: number;
  fps: number;
  sceneOpacity: number;
}> = ({ absTimeSec, fps, sceneOpacity }) => {
  const ikan = getReveal(absTimeSec, SEMBE_TRIGGERS.exIkan, fps, 14);
  const curian = getReveal(absTimeSec, SEMBE_TRIGGERS.exCurian, fps, 14);
  const penutup = getReveal(absTimeSec, SEMBE_TRIGGERS.penutup, fps, 16);

  return (
    <>
      {/* Ilustrasi Ikan & Belalang ✓ langsung di bawah AbsoluteFill */}
      <Img
        src={staticFile(SEMBE_ASSETS.ikanBelalang)}
        style={{
          position: "absolute",
          top: 320,
          left: "50%",
          width: 540,
          height: 540,
          objectFit: "contain",
          mixBlendMode: "multiply",
          opacity: (0.4 + ikan.opacity * 0.6) * sceneOpacity,
          transform: "translateX(-50%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 874,
          left: 44,
          right: 44,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          opacity: sceneOpacity,
        }}
      >
        {/* Ikan & Belalang */}
        <EditorialCard
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "20px 26px",
            borderColor: SEMBE_COLORS.halal,
            backgroundColor: SEMBE_COLORS.halalBg,
            opacity: ikan.opacity,
            transform: ikan.transform,
          }}
        >
          <StatusBadge kind="halal" size={38} />
          <div>
            <div
              style={{
                fontFamily: INTER_FONT,
                fontSize: 19,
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
                fontSize: 31,
                fontWeight: 700,
                color: SEMBE_COLORS.ink,
                marginTop: 2,
              }}
            >
              Ikan &amp; Belalang — Halal tanpa disembelih
            </div>
          </div>
        </EditorialCard>

        {/* Hewan Curian */}
        <EditorialCard
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "20px 26px",
            borderColor: SEMBE_COLORS.makruh,
            backgroundColor: SEMBE_COLORS.makruhBg,
            opacity: curian.opacity,
            transform: curian.transform,
          }}
        >
          <StatusBadge kind="makruh" size={38} />
          <div>
            <div
              style={{
                fontFamily: INTER_FONT,
                fontSize: 19,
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
                fontSize: 29,
                fontWeight: 700,
                color: SEMBE_COLORS.ink,
                marginTop: 2,
                lineHeight: 1.35,
              }}
            >
              Hewan Curian —{" "}
              <span style={{ fontWeight: 400 }}>
                sembelihan sah halal bagi pemiliknya, meski pencuriannya berdosa
              </span>
            </div>
          </div>
        </EditorialCard>

        {/* Banner Penutup */}
        <EditorialCard
          style={{
            padding: "26px 32px",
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
              fontSize: 33,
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
    </>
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
                    fontSize: 34,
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
                      fontSize: 30,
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
                      fontSize: 26,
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
        <Rukun1Scene absTimeSec={absTimeSec} fps={fps} sceneOpacity={sceneOpacity} />
      )}
      {scene.kind === "rukun2" && (
        <Rukun2Scene absTimeSec={absTimeSec} fps={fps} sceneOpacity={sceneOpacity} />
      )}
      {scene.kind === "rukun3" && (
        <Rukun3Scene absTimeSec={absTimeSec} fps={fps} sceneOpacity={sceneOpacity} />
      )}
      {scene.kind === "rukun4" && (
        <Rukun4Scene absTimeSec={absTimeSec} fps={fps} sceneOpacity={sceneOpacity} />
      )}
      {scene.kind === "bridge" && (
        <BridgeScene absTimeSec={absTimeSec} fps={fps} sceneOpacity={sceneOpacity} />
      )}
      {scene.kind === "poin5" && (
        <Poin5Scene absTimeSec={absTimeSec} fps={fps} sceneOpacity={sceneOpacity} />
      )}
      {scene.kind === "poin6" && (
        <Poin6Scene absTimeSec={absTimeSec} fps={fps} sceneOpacity={sceneOpacity} />
      )}
      {scene.kind === "pengecualian" && (
        <PengecualianScene
          absTimeSec={absTimeSec}
          fps={fps}
          sceneOpacity={sceneOpacity}
        />
      )}

      {(scene.kind === "hook" ||
        scene.kind === "poin7" ||
        scene.kind === "sumber") && (
        <div style={{ position: "absolute", inset: 0, opacity: sceneOpacity }}>
          {scene.kind === "hook" && <HookScene absTimeSec={absTimeSec} fps={fps} />}
          {scene.kind === "poin7" && <Poin7Scene absTimeSec={absTimeSec} fps={fps} />}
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
