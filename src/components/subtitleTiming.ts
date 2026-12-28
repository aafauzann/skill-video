export interface TimedWord {
  text: string;
  startSec: number;
  endSec: number;
  highlight?: boolean;
}

export interface Caption {
  startSec: number;
  endSec: number;
  segments: { text: string; highlight?: boolean }[];
  words?: TimedWord[];
}

const normalize = (text: string) => text.trim().replace(/\s+/g, " ");

// Only use measured, absolute timestamps. Never guess from spelling.
export function verifiedWords(cue: Caption): TimedWord[] | null {
  const words = cue.words;
  if (!words?.length) return null;
  let previousEnd = cue.startSec;
  for (const word of words) {
    if (!/\p{L}|\p{N}/u.test(word.text) || /\s/.test(word.text) ||
        !Number.isFinite(word.startSec) || !Number.isFinite(word.endSec) ||
        word.startSec < previousEnd || word.endSec <= word.startSec ||
        word.endSec > cue.endSec) return null;
    previousEnd = word.endSec;
  }
  const text = normalize(cue.segments.map((s) => s.text).join(""));
  return words.map((w) => w.text).join(" ") === text ? words : null;
}

export function validateCaptions(cues: Caption[], duration: number) {
  if (!Number.isFinite(duration) || duration <= 0 || !cues.length)
    throw new Error("Durasi atau subtitle kosong");
  let previousEnd = 0;
  for (const cue of cues) {
    if (!Number.isFinite(cue.startSec) || !Number.isFinite(cue.endSec) ||
        cue.startSec < previousEnd || cue.endSec <= cue.startSec ||
        cue.endSec > duration || !cue.segments.some((s) => s.text.trim()) ||
        (cue.words && !verifiedWords(cue))) {
      throw new Error("Periksa subtitle pada detik " + cue.startSec);
    }
    previousEnd = cue.endSec;
  }
}
