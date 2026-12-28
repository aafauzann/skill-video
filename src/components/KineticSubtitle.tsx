import React, { useMemo } from "react";
import { Easing, interpolate, useVideoConfig } from "remotion";
import subtitlesRaw from "../subtitles.json";

export interface WhisperWord {
  word: string;
  start: number;
  end: number;
}

const RAW_WORDS: WhisperWord[] = Array.isArray(subtitlesRaw)
  ? (subtitlesRaw as WhisperWord[])
  : [];

/**
 * Normalisasi 2 token berurutan dari Whisper (termasuk tanda baca di akhir).
 */
function mergeMultiTokenPair(a: string, b: string): string | null {
  const aClean = a.toLowerCase().replace(/[^a-z0-9']/g, "");
  const bClean = b.toLowerCase().replace(/[^a-z0-9']/g, "");
  const trailingPunct = (b.match(/([,.;:!?]+)$/) || ["", ""])[1];

  if (aClean === "mu" && (bClean === "jisat" || bClean === "jizat")) {
    return `mukjizat${trailingPunct}`;
  }
  if (aClean === "bukan" && bClean === "kajika") {
    return `Bukankah jika${trailingPunct}`;
  }
  if (aClean === "science" && bClean === "modern") {
    return `sains modern${trailingPunct}`;
  }
  if (aClean === "alayhi" && bClean === "sallam") {
    return `alaihis salam${trailingPunct}`;
  }
  if (aClean === "sunat" && bClean === "allah") {
    return `sunnatullah${trailingPunct}`;
  }
  if (aClean === "r" && bClean === "l") {
    return `ra.${trailingPunct}`;
  }
  if (aClean === "al" && (bClean === "husn" || bClean === "husun" || bClean === "husul")) {
    return `Al-Hushun${trailingPunct}`;
  }
  if (aClean === "al" && (bClean === "jisir" || bClean === "jisr")) {
    return `Al-Jisr${trailingPunct}`;
  }
  if (aClean === "al" && (bClean === "qazali" || bClean === "ghozali")) {
    return `Al-Ghazali${trailingPunct}`;
  }
  if (aClean === "al" && (bClean === "istimar" || bClean === "istimror")) {
    return `al-istimrar${trailingPunct}`;
  }
  if (aClean === "ta" && bClean === "ala") {
    return `Ta'ala${trailingPunct}`;
  }
  if (aClean === "harakatil" && (bClean === "alistimrar" || bClean === "istimar")) {
    return `harakatil istimrar${trailingPunct}`;
  }
  return null;
}

const SINGLE_WORD_FIXES: Array<[RegExp, string]> = [
  [/^kelembaban([,.;:!?]*)$/i, "kelembaman$1"],
  [/^astronomy([,.;:!?]*)$/i, "astronomi$1"],
  [/^kedaratan([,.;:!?]*)$/i, "ke daratan$1"],
  [/^taqdir([,.;:!?]*)$/i, "takdir$1"],
  [/^ta'ala([,.;:!?]*)$/i, "Ta'ala$1"],
  [/^mucizat([,.;:!?]*)$/i, "mukjizat$1"],
  [/^sallallahu([,.;:!?]*)$/i, "shallallahu$1"],
  [/^alayhi([,.;:!?]*)$/i, "alaihi$1"],
  [/^yus[ah]a([,.;:!?]*)$/i, "Yusya'$1"],
  [/^yusya([,.;:!?]*)$/i, "Yusya'$1"],
  [/^yusa([,.;:!?]*)$/i, "Yusya'$1"],
  [/^husn([,.;:!?]*)$/i, "Hushun$1"],
  [/^husul([,.;:!?]*)$/i, "Hushun$1"],
  [/^husun([,.;:!?]*)$/i, "Hushun$1"],
  [/^jisir([,.;:!?]*)$/i, "Jisr$1"],
  [/^istimar([,.;:!?]*)$/i, "al-istimrar$1"],
  [/^istimror([,.;:!?]*)$/i, "istimrar$1"],
  [/^harokah([,.;:!?]*)$/i, "harakah$1"],
  [/^hidaya([,.;:!?]*)$/i, "hidayah$1"],
  [/^kehanjuran([,.;:!?]*)$/i, "kehancuran$1"],
  [/^rewayat([,.;:!?]*)$/i, "riwayat$1"],
  [/^sahih([,.;:!?]*)$/i, "shahih$1"],
  [/^peridaran([,.;:!?]*)$/i, "peredaran$1"],
  [/^kahendaknya([,.;:!?]*)$/i, "kehendaknya$1"],
  [/^melayankan([,.;:!?]*)$/i, "melainkan$1"],
  [/^akhidah([,.;:!?]*)$/i, "akidah$1"],
  [/^penggecualian([,.;:!?]*)$/i, "pengecualian$1"],
  [/^al[- ]?qazali([,.;:!?]*)$/i, "Al-Ghazali$1"],
  [/^al[- ]?ghozali([,.;:!?]*)$/i, "Al-Ghazali$1"],
  [/^al[- ]?jisir([,.;:!?]*)$/i, "Al-Jisr$1"],
  [/^al[- ]?hus+u?[nl]([,.;:!?]*)$/i, "Al-Hushun$1"],
  [/^al[- ]?istimr?[oa]r([,.;:!?]*)$/i, "al-istimrar$1"],
  [/^sheikh([,.;:!?]*)$/i, "Syaikh$1"],
  [/^hussein([,.;:!?]*)$/i, "Husain$1"],
  [/^baytul([,.;:!?]*)$/i, "Baitul$1"],
  [/^maklis([,.;:!?]*)$/i, "Maqdis$1"],
  [/^tahafud([,.;:!?]*)$/i, "Tahafut$1"],
  [/^valasifah([,.;:!?]*)$/i, "al-Falasifah$1"],
  [/^meir([,.;:!?]*)$/i, "Mi'yar$1"],
  [/^AS\.$/, "as."],
  [/^RA\.$/, "ra."],
  [/^SAW\.$/, "saw."],
  [/^R\.L\.$/i, "ra."],
];

/**
 * Daftar kata kunci untuk hierarki editorial 2 tingkat (baris penekanan 60–70px Terracotta #B85D43).
 */
const KEYWORD_SET = new Set([
  "bumi",
  "berhenti",
  "air",
  "laut",
  "tumpah",
  "runtuh",
  "terpelanting",
  "logika",
  "fisika",
  "mukjizat",
  "matahari",
  "quran",
  "yasin",
  "tunduk",
  "kendali",
  "mutlak",
  "allah",
  "yusya",
  "hadis",
  "shahih",
  "sains",
  "astronomi",
  "porosnya",
  "kelembaman",
  "newton",
  "inersia",
  "bus",
  "mendadak",
  "terdorong",
  "meluap",
  "banjir",
  "akidah",
  "ghazali",
  "takdir",
  "sebab",
  "akibat",
  "pencipta",
  "husain",
  "jisr",
  "hushun",
  "hamidiyyah",
  "istimrar",
  "salbu",
  "harakah",
  "mencabut",
  "serentak",
  "tsunami",
  "kehancuran",
  "indrawi",
  "terbit",
  "terbenam",
  "hikmah",
  "agung",
  "hidayah",
  "generasi",
  "sunnatullah",
  "pengecualian",
  "api",
  "terbakar",
  "minum",
  "segar",
  "bergerak",
  "melaju",
]);

function isKeywordToken(word: string): boolean {
  const norm = word.toLowerCase().replace(/[^a-z]/g, "");
  if (KEYWORD_SET.has(norm)) return true;
  if (word.toLowerCase().includes("al-ghazali")) return true;
  if (word.toLowerCase().includes("al-jisr")) return true;
  if (word.toLowerCase().includes("al-hushun")) return true;
  if (word.toLowerCase().includes("al-istimrar")) return true;
  if (word.toLowerCase().includes("yusya")) return true;
  return false;
}

function cleanSingleWord(raw: string): string {
  let w = raw.trim();
  for (const [re, rep] of SINGLE_WORD_FIXES) {
    if (re.test(w)) {
      w = w.replace(re, rep);
    }
  }
  return w;
}

interface EditorialPhrase {
  words: WhisperWord[];
  start: number;
  end: number;
}

function buildEditorialPhrases(): EditorialPhrase[] {
  const cleaned: WhisperWord[] = [];

  for (let i = 0; i < RAW_WORDS.length; i++) {
    const item = RAW_WORDS[i];
    let tok = item.word.trim();
    if (!tok) continue;

    // 1. Gabung tanda hubung Whisper ("tiba" + "-tiba" -> "tiba-tiba")
    if (tok.startsWith("-") && cleaned.length > 0) {
      cleaned[cleaned.length - 1].word += tok;
      cleaned[cleaned.length - 1].end = item.end;
      continue;
    }

    // 2. Cek pasangan 2 kata berurutan ("Mu"+"Jisat", "Bukan"+"kajika", "science"+"modern", "alayhi"+"sallam")
    if (i + 1 < RAW_WORDS.length) {
      const nextTok = RAW_WORDS[i + 1].word.trim();
      const merged = mergeMultiTokenPair(tok, nextTok);
      if (merged) {
        cleaned.push({ word: merged, start: item.start, end: RAW_WORDS[i + 1].end });
        i += 1;
        continue;
      }
    }

    tok = cleanSingleWord(tok);

    // 3. Dedup kata ganda berturut-turut ("tunduk tunduk" -> "tunduk")
    if (cleaned.length > 0) {
      const prevNorm = cleaned[cleaned.length - 1].word.toLowerCase().replace(/[^a-z0-9]/g, "");
      const currNorm = tok.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (prevNorm && prevNorm === currNorm) {
        cleaned[cleaned.length - 1].end = item.end;
        continue;
      }
    }

    cleaned.push({ word: tok, start: item.start, end: item.end });
  }

  // Kelompokkan menjadi frasa utuh 3–7 kata (putus di tanda baca atau jeda > 0.48s)
  const phrases: EditorialPhrase[] = [];
  let buf: WhisperWord[] = [];

  const flush = () => {
    if (buf.length === 0) return;
    phrases.push({
      words: buf,
      start: buf[0].start,
      end: Math.max(buf[0].start + 0.45, buf[buf.length - 1].end),
    });
    buf = [];
  };

  for (const w of cleaned) {
    if (buf.length > 0) {
      const prev = buf[buf.length - 1];
      const gap = w.start - prev.end;
      const endedSentence = /[.?!]$/.test(prev.word);
      const endedClause = /[,;:]$/.test(prev.word) && buf.length >= 4;
      if (buf.length >= 6 || gap > 0.48 || endedSentence || endedClause) {
        flush();
      }
    }
    buf.push(w);
  }
  flush();

  return phrases;
}

export interface KineticSubtitleProps {
  absTimeSec: number;
  sansFont: string;
  serifFont: string;
  /** Sembunyikan di rentang tertentu (bacaan Arab, divider, daftar metode, closing) */
  hiddenRanges?: Array<[number, number]>;
  /** Mode ringkas (maks 2 baris pendek) untuk Bagan Tasyjir / Papan Tulis */
  compact?: boolean;
}

/**
 * <KineticSubtitle /> — Gaya Editorial Bertingkat Rata-Kiri di Zona Atas (top: 215px–470px).
 * - Tanpa kotak putih & tanpa stabilo kuning di belakang teks.
 * - Baris/kata pengantar: 36px, fontWeight 500, #3A3A3A (Inter).
 * - Kata kunci utama: 56px, fontWeight 800, #B85D43 (Merriweather/Georgia serif).
 * - Muncul progresif per kata dengan opacity + translateY(8px -> 0) halus.
 */
export const KineticSubtitle: React.FC<KineticSubtitleProps> = ({
  absTimeSec,
  sansFont,
  serifFont,
  hiddenRanges = [],
  compact = false,
}) => {
  const { fps } = useVideoConfig();
  const phrases = useMemo(() => buildEditorialPhrases(), []);

  const isHidden = hiddenRanges.some(([s, e]) => absTimeSec >= s && absTimeSec < e);
  if (isHidden) return null;

  const phrase = phrases.find(
    (p) => absTimeSec >= p.start - 0.04 && absTimeSec <= p.end + 0.16
  );
  if (!phrase) return null;

  const absFrame = Math.round(absTimeSec * fps);
  const startF = Math.round(phrase.start * fps);
  const endF = Math.round((phrase.end + 0.16) * fps);

  const fadeOut = interpolate(
    absFrame,
    [Math.max(startF, endF - 5), endF],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Kelompokkan kata ke 2–3 tingkat visual berurutan (maks 3 baris)
  const tiers: Array<{ accent: boolean; words: WhisperWord[] }> = [];
  let accentCount = 0;

  for (const w of phrase.words) {
    const wantAccent = accentCount < 2 && isKeywordToken(w.word);
    if (wantAccent) accentCount += 1;
    const prev = tiers[tiers.length - 1];
    if (prev && prev.accent === wantAccent) {
      if (wantAccent && prev.words.length >= 2) {
        tiers.push({ accent: false, words: [w] });
      } else {
        prev.words.push(w);
      }
    } else {
      tiers.push({ accent: wantAccent, words: [w] });
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 215,
        left: 72,
        right: 72,
        maxHeight: compact ? 200 : 255,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        textAlign: "left",
        gap: compact ? 4 : 6,
        opacity: fadeOut,
        pointerEvents: "none",
        zIndex: 70,
      }}
    >
      {tiers.slice(0, 3).map((tier, tIdx) => (
        <div
          key={tIdx}
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "baseline",
            columnGap: tier.accent ? 13 : 10,
            rowGap: 2,
          }}
        >
          {tier.words.map((w, wIdx) => {
            const wStartF = Math.round(w.start * fps);
            const prog = interpolate(absFrame, [wStartF - 2, wStartF + 7], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });
            const ty = interpolate(prog, [0, 1], [8, 0]);
            return (
              <span
                key={`${wIdx}-${w.word}-${w.start}`}
                style={{
                  display: "inline-block",
                  fontFamily: tier.accent ? serifFont : sansFont,
                  fontSize: tier.accent ? (compact ? 46 : 56) : (compact ? 31 : 36),
                  fontWeight: tier.accent ? 800 : 500,
                  lineHeight: tier.accent ? 1.12 : 1.24,
                  color: tier.accent ? "#B85D43" : "#3A3A3A",
                  letterSpacing: tier.accent ? "-0.02em" : "-0.01em",
                  opacity: prog,
                  transform: `translateY(${ty}px)`,
                }}
              >
                {w.word}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
