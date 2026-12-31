import React, { useMemo } from "react";
import { interpolate } from "remotion";
import {
  SM_ARABIC_WINDOWS,
  SM_COLORS,
  SM_SUBTITLE_KEYWORDS,
} from "../constants";

export interface TranscriptWord {
  word: string;
  start: number;
  end: number;
}

interface PhraseChunk {
  words: TranscriptWord[];
  start: number;
  end: number;
}

const MAX_WORDS_PER_PHRASE = 4;

function normalizeToken(w: string): string {
  return w.toLowerCase().replace(/[^a-z0-9'-]/g, "");
}

function buildPhrases(words: TranscriptWord[]): PhraseChunk[] {
  const chunks: PhraseChunk[] = [];
  let buf: TranscriptWord[] = [];

  const flush = () => {
    if (!buf.length) return;
    chunks.push({
      words: buf,
      start: buf[0].start,
      end: buf[buf.length - 1].end,
    });
    buf = [];
  };

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const prev = buf[buf.length - 1];
    if (prev && w.start - prev.end > 0.65) {
      flush();
    }
    buf.push(w);
    const endsSentence = /[.?!,;:]$/.test(w.word);
    if (buf.length >= MAX_WORDS_PER_PHRASE || (endsSentence && buf.length >= 2)) {
      flush();
    }
  }
  flush();
  return chunks;
}

interface ProgressiveSubtitleProps {
  words: TranscriptWord[];
  absTimeSec: number;
}

/**
 * Low-positioned short-phrase progressive subtitle (3–5 words per phrase).
 * Automatically hides during verified Arabic recitation windows.
 */
export const ProgressiveSubtitle: React.FC<ProgressiveSubtitleProps> = ({
  words,
  absTimeSec,
}) => {
  const phrases = useMemo(() => buildPhrases(words), [words]);

  const inArabicWindow = SM_ARABIC_WINDOWS.some(
    (w) => absTimeSec >= w.startSec - 0.1 && absTimeSec <= w.endSec + 0.15
  );
  if (inArabicWindow) return null;

  const active = phrases.find(
    (p, idx) =>
      absTimeSec >= p.start - 0.08 &&
      absTimeSec <=
        Math.min(
          p.end + 0.45,
          idx + 1 < phrases.length ? phrases[idx + 1].start - 0.02 : p.end + 0.6
        )
  );
  if (!active) return null;

  const fadeOut = interpolate(
    absTimeSec,
    [active.end + 0.15, active.end + 0.45],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        bottom: 215,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 40,
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          padding: "12px 26px",
          borderRadius: 14,
          backgroundColor: "rgba(252, 249, 242, 0.88)",
          border: `1px solid rgba(179, 139, 77, 0.35)`,
          boxShadow: "0 8px 22px rgba(30, 42, 36, 0.08)",
          textAlign: "center",
          fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
          fontSize: 38,
          fontWeight: 600,
          lineHeight: 1.32,
          color: SM_COLORS.primary,
          maxWidth: 920,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "0 10px",
        }}
      >
        {active.words.map((w, idx) => {
          const spoken = absTimeSec >= w.start - 0.06;
          const isCurrent =
            absTimeSec >= w.start - 0.06 &&
            absTimeSec <= (active.words[idx + 1]?.start ?? w.end + 0.15);
          const isKeyword = SM_SUBTITLE_KEYWORDS.has(normalizeToken(w.word));

          return (
            <span
              key={`${w.start}-${idx}`}
              style={{
                color: isCurrent
                  ? SM_COLORS.gold
                  : isKeyword && spoken
                    ? SM_COLORS.gold
                    : SM_COLORS.primary,
                fontWeight: isCurrent || isKeyword ? 800 : 600,
                opacity: spoken ? 1 : 0.38,
                transform: isCurrent ? "scale(1.03)" : "scale(1)",
                display: "inline-block",
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
