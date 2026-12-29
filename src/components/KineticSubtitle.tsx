import React, { useMemo } from "react";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { useVideoConfig } from "remotion";
import subtitlesRaw from "../subtitles.json";

const { fontFamily: JAKARTA_FONT } = loadJakarta("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

export interface WhisperWord {
  word: string;
  start: number;
  end: number;
}

const RAW_WORDS: WhisperWord[] = Array.isArray(subtitlesRaw)
  ? (subtitlesRaw as WhisperWord[])
  : [];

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

function cleanSingleWord(raw: string): string {
  let w = raw.trim();
  for (const [re, rep] of SINGLE_WORD_FIXES) {
    if (re.test(w)) {
      w = w.replace(re, rep);
    }
  }
  return w;
}

interface HybridPhrase {
  words: WhisperWord[];
  start: number;
  end: number;
  breakAt: number;
}

function buildHybridPhrases(): HybridPhrase[] {
  const cleaned: WhisperWord[] = [];

  for (let i = 0; i < RAW_WORDS.length; i++) {
    const item = RAW_WORDS[i];
    let tok = item.word.trim();
    if (!tok) continue;

    if (tok.startsWith("-") && cleaned.length > 0) {
      cleaned[cleaned.length - 1].word += tok;
      cleaned[cleaned.length - 1].end = item.end;
      continue;
    }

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

  const phrases: HybridPhrase[] = [];
  let buf: WhisperWord[] = [];

  const flush = () => {
    if (buf.length === 0) return;
    // Seimbangkan menjadi maksimal 2 baris
    const mid = Math.ceil(buf.length / 2);
    phrases.push({
      words: buf,
      start: buf[0].start,
      end: Math.max(buf[0].start + 0.45, buf[buf.length - 1].end),
      breakAt: buf.length >= 5 ? mid : buf.length,
    });
    buf = [];
  };

  for (const w of cleaned) {
    if (buf.length > 0) {
      const prev = buf[buf.length - 1];
      const gap = w.start - prev.end;
      const endedSentence = /[.?!]$/.test(prev.word);
      const endedClause = /[,;:]$/.test(prev.word) && buf.length >= 4;
      const charCount = buf.reduce((acc, x) => acc + x.word.length + 1, 0);
      if (buf.length >= 8 || charCount > 66 || gap > 0.48 || endedSentence || endedClause) {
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
  sansFont?: string;
  serifFont?: string;
  hiddenRanges?: Array<[number, number]>;
  compact?: boolean;
}

/**
 * Subtitle Hybrid F4 (Skill remotion-kajian-kitab V2):
 * - Plus Jakarta Sans Bold 700, 40px, top: 1630, left/right: 48
 * - Kata aktif: #A3482C | Kata terdahulu: #211E1B | Kata berikutnya: hidden (menjaga posisi baris)
 */
export const KineticSubtitle: React.FC<KineticSubtitleProps> = ({
  absTimeSec,
  hiddenRanges = [],
}) => {
  const { fps } = useVideoConfig();
  const phrases = useMemo(() => buildHybridPhrases(), []);

  const isHidden = hiddenRanges.some(([s, e]) => absTimeSec >= s && absTimeSec < e);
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
