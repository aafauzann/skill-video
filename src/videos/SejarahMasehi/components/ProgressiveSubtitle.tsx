import React, { useMemo } from "react";
import { interpolate } from "remotion";
import {
  SM_COLORS,
  SM_NO_SUBTITLE_WINDOWS,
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

const MAX_WORDS_PER_PHRASE = 5;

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
 * Clean floating Hybrid F4 progressive subtitle (Plus Jakarta Sans Bold 44px,
 * active word terracotta #A3482C, spoken charcoal #1E1D1B, future words hidden
 * in-flow to prevent jitter). Strictly HIDDEN during any Tasyjir, Arabic verse,
 * Kitab showcase, or checklist beat!
 */
export const ProgressiveSubtitle: React.FC<ProgressiveSubtitleProps> = ({
  words,
  absTimeSec,
}) => {
  const phrases = useMemo(() => buildPhrases(words), [words]);

  const suppressed = SM_NO_SUBTITLE_WINDOWS.some(
    (w) => absTimeSec >= w.startSec - 0.05 && absTimeSec <= w.endSec + 0.05
  );
  if (suppressed) return null;

  const active = phrases.find(
    (p, idx) =>
      absTimeSec >= p.start - 0.08 &&
      absTimeSec <=
        Math.min(
          p.end + 0.4,
          idx + 1 < phrases.length ? phrases[idx + 1].start - 0.02 : p.end + 0.55
        )
  );
  if (!active) return null;

  const fadeOut = interpolate(
    absTimeSec,
    [active.end + 0.14, active.end + 0.4],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 116,
        right: 116,
        bottom: 300,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 45,
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
          fontSize: 44,
          fontWeight: 700,
          lineHeight: 1.38,
          textAlign: "center",
          maxWidth: 940,
          whiteSpace: "pre-wrap",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "4px 12px",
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
                  ? SM_COLORS.terracotta
                  : isKeyword
                    ? SM_COLORS.sage
                    : SM_COLORS.primary,
                visibility: spoken ? "visible" : "hidden",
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
