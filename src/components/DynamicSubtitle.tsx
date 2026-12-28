import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import subtitlesRaw from "../subtitles.json";

export interface SubtitleWord {
  word: string;
  start: number;
  end: number;
}

const SUBTITLE_WORDS: SubtitleWord[] = Array.isArray(subtitlesRaw)
  ? (subtitlesRaw as SubtitleWord[])
  : [];

/**
 * Koreksi ejaan otomatis untuk transkrip Whisper yang sering menulis ejaan dengar
 * pada istilah Arab, nama ulama, gelar, dan kosakata baku Indonesia.
 */
const TERM_CORRECTIONS: Array<[RegExp, string]> = [
  [/\bal[- ]?hus+u?n\s+al[- ]?hamidiy+ah\b/gi, "Al-Hushun al-Hamidiyyah"],
  [/\bal[- ]?hus+n\b/gi, "Al-Hushun al-Hamidiyyah"],
  [/\bal[- ]?jisir\b/gi, "Al-Jisr"],
  [/\bsheikh\s+huss?e?in\b/gi, "Syaikh Husain"],
  [/\byusa\b/gi, "Yusya'"],
  [/\byusya\b(?!')/gi, "Yusya'"],
  [/\bkelembaban\b/gi, "kelembaman"],
  [/\btaqdir\b/gi, "takdir"],
  [/\bmucizat\b/gi, "mukjizat"],
  [/\bmu\s+jisat\b/gi, "mukjizat"],
  [/\bharokah\s+al[- ]?istimror\b/gi, "harakah al-istimrar"],
  [/\bsalbu\s+harokah\s+al[- ]?istimror\b/gi, "salbu harakatil istimrar"],
  [/\bsunat\s+allah\b/gi, "sunnatullah"],
  [/\bAS\./g, "as."],
  [/\bRA\./g, "ra."],
  [/\bR\.L\./g, "ra."],
  [/\bSAW\./g, "saw."],
];

export const correctArabicTerms = (input: string): string => {
  let out = input;
  for (const [pattern, replacement] of TERM_CORRECTIONS) {
    out = out.replace(pattern, replacement);
  }
  return out;
};

export type DynamicSubtitleMode = "kinetic" | "typewriter";

export interface DynamicWord {
  text: string;
  accent?: boolean;
  breakAfter?: boolean;
  /** Timestamp absolut (detik) dari Whisper bila ingin kunci tepat per kata */
  startSec?: number;
}

export interface DynamicCue {
  mode: DynamicSubtitleMode;
  startSec: number;
  endSec: number;
  /** Mode kinetik: kelompok kata singkat muncul bertahap */
  words?: DynamicWord[];
  /** Mode typewriter: teks lengkap (Latin/Indonesia) — tampil progresif kata demi kata mengikuti src/subtitles.json */
  text?: string;
  /** Opsional baris Arab RTL di dalam kotak typewriter */
  arabic?: string;
  /** Opsional label arti singkat di atas terjemahan panjang (mis. istilah kitab) */
  termLabel?: string;
  /** Opsional keterangan sumber miring di bawah kutipan */
  caption?: string;
  /** Posisi vertikal (bottom = safe zone 245px dari tepi bawah 1920px) */
  position?: "bottom" | "top-left" | "upper" | "center";
  /** Ukuran font khusus Arab agar tidak terjadi orphan word */
  arabicFontSize?: number;
}

export interface DynamicSubtitleProps {
  cues: DynamicCue[];
  absTimeSec: number;
  sansFont: string;
  serifFont: string;
  amiriFont: string;
}

const COLORS = {
  ink: "#1E1E1E",
  accent: "#B85D43",
  secondary: "#4A5D6E",
  ivoryBox: "rgba(255, 252, 245, 0.94)",
  boxBorder: "#D6CCC2",
} as const;

const toFrame = (sec: number, fps: number) => Math.round(sec * fps);

/**
 * Menghitung jumlah kata yang sudah terucap secara progresif berdasarkan
 * timestamp kata nyata di `src/subtitles.json` pada rentang [startSec, endSec].
 */
function getProgressiveWordCount(
  targetWords: string[],
  startSec: number,
  endSec: number,
  absTimeSec: number
): number {
  if (targetWords.length === 0) return 0;
  if (absTimeSec <= startSec) return 0;
  if (absTimeSec >= endSec) return targetWords.length;

  const cueWhisperWords = SUBTITLE_WORDS.filter(
    (w) => w.start >= startSec - 0.15 && w.start <= endSec + 0.15
  );

  let ratio: number;
  if (cueWhisperWords.length >= 2) {
    const spoken = cueWhisperWords.filter((w) => w.start <= absTimeSec).length;
    const firstStart = cueWhisperWords[0].start;
    const lastEnd = Math.max(firstStart + 0.3, cueWhisperWords[cueWhisperWords.length - 1].end);
    const timeRatio = Math.max(0, Math.min(1, (absTimeSec - firstStart) / (lastEnd - firstStart)));
    const countRatio = spoken / cueWhisperWords.length;
    // Padukan rasio kata Whisper dengan kemajuan waktu halus agar tidak tersendat
    ratio = Math.max(countRatio, timeRatio * 0.96);
  } else {
    const dur = Math.max(0.4, endSec - startSec);
    ratio = Math.max(0, Math.min(1, (absTimeSec - startSec) / dur));
  }

  return Math.min(
    targetWords.length,
    Math.max(1, Math.ceil(ratio * targetWords.length))
  );
}

/**
 * Komponen <DynamicSubtitle /> dengan 2 mode bergantian sesuai narasi:
 * 1. "kinetic": penekanan kata besar dengan spring scale-in & aksen terracotta.
 * 2. "typewriter": kotak putih gading rapi yang mengetik progresif kata demi kata
 *    mengikuti timestamp nyata `src/subtitles.json` + kursor garis tipis.
 */
export const DynamicSubtitle: React.FC<DynamicSubtitleProps> = ({
  cues,
  absTimeSec,
  sansFont,
  serifFont,
  amiriFont,
}) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);

  const cue = cues.find((c) => {
    const sF = toFrame(c.startSec, fps);
    const eF = toFrame(c.endSec, fps);
    return absFrame >= sF && absFrame < eF;
  });
  if (!cue) return null;

  const cueStartF = toFrame(cue.startSec, fps);
  const cueEndF = toFrame(cue.endSec, fps);
  const fadeOutFrames = Math.max(4, toFrame(0.2, fps));

  const fadeOut = interpolate(
    absFrame,
    [Math.max(cueStartF, cueEndF - fadeOutFrames), cueEndF],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    }
  );

  // Mode Kinetik (Penekanan Kata)
  if (cue.mode === "kinetic" && cue.words && cue.words.length > 0) {
    const spanSec = Math.max(0.5, cue.endSec - cue.startSec);
    // Selesaikan seluruh kata dalam ~68% awal rentang cue agar tuntas sebelum pindah kalimat
    const revealSpanSec = Math.min(spanSec * 0.68, cue.words.length * 0.42);
    const step = revealSpanSec / cue.words.length;

    const isTopLeft = cue.position === "top-left";
    const isCenter = cue.position === "center";
    const isUpper = cue.position === "upper";

    return (
      <div
        style={{
          position: "absolute",
          left: isTopLeft ? 72 : 76,
          right: isTopLeft ? 150 : 76,
          top: isTopLeft ? 195 : isUpper ? 310 : isCenter ? 690 : undefined,
          bottom: isTopLeft || isUpper || isCenter ? undefined : 250,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: isTopLeft ? "flex-start" : "center",
          alignItems: "baseline",
          columnGap: 18,
          rowGap: 10,
          textAlign: isTopLeft ? "left" : "center",
          opacity: fadeOut,
          pointerEvents: "none",
        }}
      >
        {cue.words.map((w, i) => {
          const wStartSec = w.startSec ?? cue.startSec + i * step;
          const wStartF = toFrame(wStartSec, fps);
          const localF = Math.max(0, absFrame - wStartF);
          const visible = absFrame >= wStartF;
          const s = visible
            ? spring({
                frame: localF,
                fps,
                config: { damping: 20, stiffness: 150, mass: 0.65 },
                durationInFrames: toFrame(0.45, fps),
              })
            : 0;
          const scale = interpolate(s, [0, 1], [0.85, 1]);
          const y = interpolate(s, [0, 1], [12, 0]);

          return (
            <React.Fragment key={`${i}-${w.text}`}>
              <span
                style={{
                  display: "inline-block",
                  fontFamily: w.accent ? serifFont : sansFont,
                  fontSize: isTopLeft
                    ? w.accent
                      ? 72
                      : 58
                    : w.accent
                      ? 56
                      : 46,
                  fontWeight: 800,
                  lineHeight: 1.18,
                  color: w.accent ? COLORS.accent : COLORS.ink,
                  letterSpacing: "-0.02em",
                  opacity: s,
                  transform: `translateY(${y}px) scale(${scale})`,
                  transformOrigin: isTopLeft ? "left bottom" : "center bottom",
                }}
              >
                {correctArabicTerms(w.text)}
              </span>
              {w.breakAfter && (
                <div style={{ flexBasis: "100%", height: 0 }} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  }

  // Mode Kotak Typewriter — progresif kata demi kata mengikuti src/subtitles.json
  const cleanText = correctArabicTerms(cue.text ?? "");
  const targetWords = cleanText.split(/\s+/).filter(Boolean);
  const wordCount = getProgressiveWordCount(
    targetWords,
    cue.startSec,
    cue.endSec,
    absTimeSec
  );
  const shownText = targetWords.slice(0, wordCount).join(" ");
  const isTyping = wordCount < targetWords.length;
  const cursorBlink =
    isTyping || Math.floor((absFrame - cueStartF) / Math.max(1, toFrame(0.32, fps))) % 2 === 0;

  const boxInFrames = Math.max(4, toFrame(0.22, fps));
  const boxIn = interpolate(absFrame, [cueStartF, cueStartF + boxInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const boxY = interpolate(boxIn, [0, 1], [10, 0]);
  const isUpper = cue.position === "upper";

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: isUpper ? 310 : undefined,
        bottom: isUpper ? undefined : 245,
        display: "flex",
        justifyContent: "center",
        opacity: Math.min(boxIn, fadeOut),
        transform: `translateY(${boxY}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 960,
          backgroundColor: COLORS.ivoryBox,
          border: `1.8px solid ${COLORS.boxBorder}`,
          borderRadius: 18,
          padding: "26px 34px",
          boxShadow: "0 12px 32px rgba(30, 30, 30, 0.08)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          textAlign: "center",
        }}
      >
        {cue.arabic && (
          <div
            style={{
              width: "100%",
              maxWidth: 880,
              fontFamily: amiriFont,
              fontSize: cue.arabicFontSize ?? (cue.arabic.length > 72 ? 38 : 46),
              fontWeight: 700,
              lineHeight: 1.78,
              color: COLORS.ink,
              direction: "rtl",
              unicodeBidi: "isolate",
              textWrap: "balance" as React.CSSProperties["textWrap"],
            }}
          >
            {cue.arabic}
          </div>
        )}

        {cue.termLabel && (
          <div
            style={{
              fontFamily: INTER_FONT_FALLBACK(sansFont),
              fontSize: 24,
              fontWeight: 700,
              color: COLORS.accent,
              letterSpacing: "0.02em",
              padding: "6px 18px",
              borderRadius: 999,
              backgroundColor: "rgba(184, 93, 67, 0.10)",
              border: "1px solid rgba(184, 93, 67, 0.3)",
            }}
          >
            {correctArabicTerms(cue.termLabel)}
          </div>
        )}

        {targetWords.length > 0 && (
          <p
            style={{
              margin: 0,
              fontFamily: cue.arabic ? serifFont : sansFont,
              fontSize: cue.arabic ? 27 : 31,
              fontStyle: cue.arabic ? "italic" : "normal",
              fontWeight: cue.arabic ? 400 : 500,
              lineHeight: 1.48,
              color: COLORS.ink,
              minHeight: cue.arabic ? 44 : 48,
            }}
          >
            {shownText}
            <span
              style={{
                display: "inline-block",
                width: 2.5,
                height: "0.95em",
                marginLeft: 4,
                verticalAlign: "-0.12em",
                backgroundColor: COLORS.accent,
                opacity: cursorBlink ? 0.9 : 0,
              }}
            />
          </p>
        )}

        {cue.caption && (
          <div
            style={{
              fontFamily: sansFont,
              fontSize: 21,
              fontWeight: 600,
              letterSpacing: "0.05em",
              color: COLORS.secondary,
            }}
          >
            {correctArabicTerms(cue.caption)}
          </div>
        )}
      </div>
    </div>
  );
};

function INTER_FONT_FALLBACK(sansFont: string) {
  return sansFont;
}
