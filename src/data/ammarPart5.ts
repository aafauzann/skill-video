export const AMMAR_PART5_FPS = 30;
export const AMMAR_PART5_WIDTH = 1080;
export const AMMAR_PART5_HEIGHT = 1920;
export const AMMAR_PART5_AUDIO_PATH = "audio/amar-5.wav";

/** Exact duration of public/audio/amar-5.wav (verified by ffprobe) */
export const AMMAR_PART5_AUDIO_DURATION_SEC = 105.16;
/** EndCard hold after audio finishes (≈2.04s per SKILL.md) */
export const AMMAR_PART5_END_CARD_TAIL_SEC = 2.04;
export const AMMAR_PART5_TOTAL_DURATION_SEC =
  AMMAR_PART5_AUDIO_DURATION_SEC + AMMAR_PART5_END_CARD_TAIL_SEC;
export const AMMAR_PART5_TOTAL_FRAMES = Math.ceil(
  AMMAR_PART5_TOTAL_DURATION_SEC * AMMAR_PART5_FPS
);

/** Cross-dissolve duration between consecutive scenes (10 frames ≈ 0.33s) */
export const AMMAR_PART5_CROSSFADE_FRAMES = 10;

/**
 * EndCard crossfade starts ~0.33s before final call-to-action ("lanjut ke part enam" @ 103.73s)
 */
export const AMMAR_PART5_END_CARD_START_SEC = 103.4;

export const AMMAR_PART5_CHAPTER_LABEL = "AMMAR BIN YASIR • PART 5";

export type SubtitlePlacement = "top-center" | "top-left" | "top-right" | "bottom";

export interface AmmarPart5Scene {
  id: string;
  src: string;
  startSec: number;
  endSec: number;
  driftYFrom: number;
  driftYTo: number;
  driftXFrom?: number;
  driftXTo?: number;
  scaleFrom: number;
  scaleTo: number;
  objectPosition: string;
  filter: string;
  particleMood: "dust" | "ember" | "starlight";
  /** Gradient darkening zone tuned to where text sits for crisp contrast */
  scrim: "top" | "bottom" | "both";
}

/**
 * All 15 unique illustrations in public/images/ammar/part5/ mapped to
 * the exact speech/silence boundaries of public/audio/amar-5.wav (105.16s).
 */
export const AMMAR_PART5_SCENES: AmmarPart5Scene[] = [
  {
    // [0.00 -> 6.35] Hook: "Api siksaan di punggungnya hanya padam oleh lemak tubuhnya sendiri."
    id: "s01-hook-embers",
    src: "images/ammar/part5/10-photo-20261230-061504-nkvw4j.jpg",
    startSec: 0.0,
    endSec: 6.35,
    driftYFrom: 14,
    driftYTo: -16,
    scaleFrom: 1.0,
    scaleTo: 1.07,
    objectPosition: "50% 62%",
    filter: "contrast(1.06) saturate(1.06) brightness(0.95)",
    particleMood: "ember",
    scrim: "top",
  },
  {
    // [6.35 -> 11.05] "Ini tiga rekan seperjuangan Ammar di Makkah."
    id: "s02-trio-companions",
    src: "images/ammar/part5/09-photo-20261230-061504-r1d5qp.jpg",
    startSec: 6.35,
    endSec: 11.05,
    driftYFrom: -10,
    driftYTo: 10,
    scaleFrom: 1.06,
    scaleTo: 1.0,
    objectPosition: "50% 42%",
    filter: "contrast(1.04) saturate(1.02) brightness(0.96)",
    particleMood: "dust",
    scrim: "top",
  },
  {
    // [11.05 -> 14.80] "Pertama, Khabbab bin al-Aratt."
    id: "s03-khabbab-intro",
    src: "images/ammar/part5/08-photo-20261230-061504-j4qgxj.jpg",
    startSec: 11.05,
    endSec: 14.8,
    driftYFrom: 10,
    driftYTo: -14,
    scaleFrom: 1.0,
    scaleTo: 1.06,
    objectPosition: "50% 52%",
    filter: "contrast(1.06) saturate(1.04) brightness(0.94)",
    particleMood: "ember",
    scrim: "top",
  },
  {
    // [14.80 -> 20.20] "Pandai besi ini dibaringkan di bara api dan ditindih batu."
    id: "s04-khabbab-wide",
    src: "images/ammar/part5/13-photo-20261230-061947-6xqxxi.jpg",
    startSec: 14.8,
    endSec: 20.2,
    driftYFrom: -12,
    driftYTo: 12,
    scaleFrom: 1.0,
    scaleTo: 1.06,
    objectPosition: "50% 55%",
    filter: "contrast(1.06) saturate(1.05) brightness(0.93)",
    particleMood: "ember",
    scrim: "top",
  },
  {
    // [20.20 -> 23.15] "Ia pernah mengisahkan kepada Umar:"
    id: "s05-khabbab-umar-wide",
    src: "images/ammar/part5/07-photo-20261230-061504-ddrzll.jpg",
    startSec: 20.2,
    endSec: 23.15,
    driftYFrom: 6,
    driftYTo: -10,
    scaleFrom: 1.0,
    scaleTo: 1.05,
    objectPosition: "50% 45%",
    filter: "contrast(1.03) saturate(1.02) brightness(0.96)",
    particleMood: "dust",
    scrim: "both",
  },
  {
    // [23.15 -> 30.85] Kutipan Arab Khabbab (close-up dengan Umar)
    id: "s06-khabbab-umar-close",
    src: "images/ammar/part5/06-photo-20261230-061504-rmhnbu.jpg",
    startSec: 23.15,
    endSec: 30.85,
    driftYFrom: 4,
    driftYTo: -8,
    scaleFrom: 1.0,
    scaleTo: 1.045,
    objectPosition: "45% 42%",
    filter: "contrast(1.05) saturate(1.0) brightness(0.93)",
    particleMood: "dust",
    scrim: "both",
  },
  {
    // [30.85 -> 36.42] "Artinya: Api dinyalakan, aku diseret di atasnya,"
    id: "s07-khabbab-trans-a",
    src: "images/ammar/part5/08-photo-20261230-061504-j4qgxj.jpg",
    startSec: 30.85,
    endSec: 36.42,
    driftYFrom: -8,
    driftYTo: 14,
    scaleFrom: 1.03,
    scaleTo: 1.07,
    objectPosition: "45% 58%",
    filter: "contrast(1.07) saturate(1.05) brightness(0.92)",
    particleMood: "ember",
    scrim: "top",
  },
  {
    // [36.42 -> 41.25] "dan tak ada yang memadamkannya kecuali lemak punggungku."
    id: "s08-khabbab-trans-b",
    src: "images/ammar/part5/10-photo-20261230-061504-nkvw4j.jpg",
    startSec: 36.42,
    endSec: 41.25,
    driftYFrom: 10,
    driftYTo: -16,
    scaleFrom: 1.06,
    scaleTo: 1.0,
    objectPosition: "50% 60%",
    filter: "contrast(1.05) saturate(1.04) brightness(0.93)",
    particleMood: "ember",
    scrim: "top",
  },
  {
    // [41.25 -> 48.15] "Kedua, Abu Fukayhah. Diseret di pasir panas, lalu dicekik."
    id: "s09-fukayhah-drag",
    src: "images/ammar/part5/05-photo-20261230-061504-ff9bb7.jpg",
    startSec: 41.25,
    endSec: 48.15,
    driftYFrom: 10,
    driftYTo: -12,
    scaleFrom: 1.0,
    scaleTo: 1.06,
    objectPosition: "50% 54%",
    filter: "contrast(1.06) saturate(1.04) brightness(0.94)",
    particleMood: "dust",
    scrim: "top",
  },
  {
    // [48.15 -> 54.05] "Saat kumbang lewat, Umayyah mengejek: 'Bukankah ini Tuhanmu?'"
    id: "s10-fukayhah-beetle",
    src: "images/ammar/part5/04-photo-20261230-061504-v2adnj.jpg",
    startSec: 48.15,
    endSec: 54.05,
    driftYFrom: -8,
    driftYTo: 10,
    scaleFrom: 1.0,
    scaleTo: 1.05,
    objectPosition: "50% 58%",
    filter: "contrast(1.05) saturate(1.05) brightness(0.95)",
    particleMood: "dust",
    scrim: "top",
  },
  {
    // [54.05 -> 59.45] "Ia menjawab: الله ربي وربك ورب هذا"
    id: "s11-fukayhah-tawhid",
    src: "images/ammar/part5/11-photo-20261230-061947-272ycl.jpg",
    startSec: 54.05,
    endSec: 59.45,
    driftYFrom: 8,
    driftYTo: -10,
    scaleFrom: 1.0,
    scaleTo: 1.06,
    objectPosition: "50% 54%",
    filter: "contrast(1.06) saturate(1.05) brightness(0.94)",
    particleMood: "starlight",
    scrim: "top",
  },
  {
    // [59.45 -> 66.20] "Artinya: Allah Tuhanku, Tuhanmu, dan Tuhan hewan ini."
    id: "s12-fukayhah-trans",
    src: "images/ammar/part5/04-photo-20261230-061504-v2adnj.jpg",
    startSec: 59.45,
    endSec: 66.2,
    driftYFrom: 12,
    driftYTo: -8,
    scaleFrom: 1.05,
    scaleTo: 1.0,
    objectPosition: "50% 62%",
    filter: "contrast(1.05) saturate(1.03) brightness(0.95)",
    particleMood: "starlight",
    scrim: "top",
  },
  {
    // [66.20 -> 71.55] "Ketiga, Zinnirah. Disiksa hingga buta,"
    id: "s13-zinnirah-intro",
    src: "images/ammar/part5/03-photo-20261230-061504-7fluku.jpg",
    startSec: 66.2,
    endSec: 71.55,
    driftYFrom: 8,
    driftYTo: -10,
    scaleFrom: 1.0,
    scaleTo: 1.055,
    objectPosition: "50% 42%",
    filter: "contrast(1.04) saturate(0.98) brightness(0.94)",
    particleMood: "dust",
    scrim: "top",
  },
  {
    // [71.55 -> 76.00] "lalu Quraisy mengejek: Lata dan Uzza penyebabnya."
    id: "s14-zinnirah-idols",
    src: "images/ammar/part5/14-photo-20261230-061947-9a4wqj.jpg",
    startSec: 71.55,
    endSec: 76.0,
    driftYFrom: -8,
    driftYTo: 8,
    driftXFrom: 10,
    driftXTo: -8,
    scaleFrom: 1.0,
    scaleTo: 1.05,
    objectPosition: "50% 48%",
    filter: "contrast(1.05) saturate(1.02) brightness(0.94)",
    particleMood: "dust",
    scrim: "top",
  },
  {
    // [76.00 -> 83.40] "Ia membantah: كذبوا وبيت الله ما تضر اللات والعزى وما تنفعان"
    id: "s15-zinnirah-defy",
    src: "images/ammar/part5/03-photo-20261230-061504-7fluku.jpg",
    startSec: 76.0,
    endSec: 83.4,
    driftYFrom: 6,
    driftYTo: -12,
    scaleFrom: 1.02,
    scaleTo: 1.07,
    objectPosition: "48% 40%",
    filter: "contrast(1.06) saturate(1.04) brightness(0.94)",
    particleMood: "starlight",
    scrim: "top",
  },
  {
    // [83.40 -> 92.65] "Artinya: Mereka berdusta, demi Baitullah. Lata dan Uzza tak memberi mudarat ataupun manfaat."
    id: "s16-zinnirah-trans",
    src: "images/ammar/part5/14-photo-20261230-061947-9a4wqj.jpg",
    startSec: 83.4,
    endSec: 92.65,
    driftYFrom: 8,
    driftYTo: -8,
    driftXFrom: -12,
    driftXTo: 10,
    scaleFrom: 1.06,
    scaleTo: 1.0,
    objectPosition: "50% 46%",
    filter: "contrast(1.04) saturate(1.03) brightness(0.95)",
    particleMood: "starlight",
    scrim: "top",
  },
  {
    // [92.65 -> 96.50] "Esoknya, Allah memulihkan penglihatannya."
    id: "s17-zinnirah-sight-restored",
    src: "images/ammar/part5/01-photo-20261230-061504-8g7rtg.jpg",
    startSec: 92.65,
    endSec: 96.5,
    driftYFrom: 12,
    driftYTo: -10,
    scaleFrom: 1.0,
    scaleTo: 1.06,
    objectPosition: "50% 42%",
    filter: "contrast(1.04) saturate(1.06) brightness(0.97)",
    particleMood: "starlight",
    scrim: "top",
  },
  {
    // [96.50 -> 98.20] "Abu Bakar lalu memerdekakan"
    id: "s18-ransom-abubakar",
    src: "images/ammar/part5/02-photo-20261230-061504-6xsiz3.jpg",
    startSec: 96.5,
    endSec: 98.2,
    driftYFrom: 6,
    driftYTo: -6,
    scaleFrom: 1.0,
    scaleTo: 1.04,
    objectPosition: "50% 46%",
    filter: "contrast(1.04) saturate(1.03) brightness(0.96)",
    particleMood: "dust",
    scrim: "top",
  },
  {
    // [98.20 -> 99.85] "Abu Fukayhah"
    id: "s19-free-fukayhah",
    src: "images/ammar/part5/12-photo-20261230-061947-5v72wo.jpg",
    startSec: 98.2,
    endSec: 99.85,
    driftYFrom: -6,
    driftYTo: 6,
    scaleFrom: 1.0,
    scaleTo: 1.04,
    objectPosition: "50% 48%",
    filter: "contrast(1.04) saturate(1.04) brightness(0.96)",
    particleMood: "dust",
    scrim: "top",
  },
  {
    // [99.85 -> 101.45] "dan Zinnirah."
    id: "s20-free-zinnirah",
    src: "images/ammar/part5/15-photo-20261230-061947-rlwfla.jpg",
    startSec: 99.85,
    endSec: 101.45,
    driftYFrom: 6,
    driftYTo: -6,
    scaleFrom: 1.0,
    scaleTo: 1.045,
    objectPosition: "50% 44%",
    filter: "contrast(1.04) saturate(1.05) brightness(0.97)",
    particleMood: "starlight",
    scrim: "top",
  },
  {
    // [101.45 -> 103.85] "Simpan video ini," (crossfades smoothly into EndCard starting at 103.40s)
    id: "s21-closing-trio",
    src: "images/ammar/part5/09-photo-20261230-061504-r1d5qp.jpg",
    startSec: 101.45,
    endSec: 103.85,
    driftYFrom: 6,
    driftYTo: -8,
    scaleFrom: 1.0,
    scaleTo: 1.04,
    objectPosition: "50% 42%",
    filter: "contrast(1.04) saturate(1.03) brightness(0.95)",
    particleMood: "starlight",
    scrim: "top",
  },
];

export interface SubtitleCue {
  id: string;
  startSec: number;
  endSec: number;
  placement: SubtitlePlacement;
  /** Lead-in phrase (Plus Jakarta Sans SemiBold 600, #FDF9F0) */
  lead?: string;
  /** Hero keyword phrase (Plus Jakarta Sans ExtraBold 800, #F7D36C) */
  hero?: string;
  /** Optional smaller hero font size override to keep line crisp inside 900px */
  heroSize?: number;
  /** Optional lead font size override */
  leadSize?: number;
  /** Single-line Arabic quote (Amiri Bold 700, RTL, NO transliteration) */
  arabic?: string;
  /** Font size for Arabic phrase tuned so every line stays strictly single-line */
  arabicSize?: number;
  /** Quiet source citation displayed with Arabic quotes */
  source?: string;
  /** Reveal Arabic words progressively from right to left */
  isArabic?: boolean;
  /** Optional time split where hero appears (defaults to proportional word share) */
  heroStartSec?: number;
}

/**
 * Audited progressive subtitle cues matched directly to silence gaps & speech
 * cadence of public/audio/amar-5.wav (105.16s).
 */
export const AMMAR_PART5_SUBTITLES: SubtitleCue[] = [
  // ── Hook (0.00 -> 6.35) ──
  {
    id: "c01",
    startSec: 0.0,
    endSec: 2.75,
    placement: "top-center",
    lead: "Api siksaan",
    hero: "di punggungnya",
    heroSize: 92,
    heroStartSec: 1.15,
  },
  {
    id: "c02",
    startSec: 2.92,
    endSec: 6.25,
    placement: "top-center",
    lead: "hanya padam oleh",
    hero: "lemak tubuhnya sendiri.",
    heroSize: 78,
    heroStartSec: 4.15,
  },

  // ── Intro Trio (6.50 -> 11.05) ──
  {
    id: "c03",
    startSec: 6.55,
    endSec: 10.95,
    placement: "top-center",
    lead: "Ini tiga rekan seperjuangan",
    hero: "Ammar di Makkah.",
    heroSize: 88,
    heroStartSec: 8.65,
  },

  // ── 1. Khabbab bin al-Aratt (11.35 -> 41.05) ──
  {
    id: "c04",
    startSec: 11.4,
    endSec: 14.75,
    placement: "top-center",
    lead: "Pertama,",
    hero: "Khabbab bin al-Aratt.",
    heroSize: 80,
    heroStartSec: 12.52,
  },
  {
    id: "c05",
    startSec: 15.1,
    endSec: 20.1,
    placement: "top-left",
    lead: "Pandai besi ini dibaringkan",
    hero: "di bara api & batu.",
    heroSize: 82,
    heroStartSec: 17.15,
  },
  {
    id: "c06",
    startSec: 20.55,
    endSec: 23.05,
    placement: "bottom",
    lead: "Ia pernah mengisahkan",
    hero: "kepada Umar:",
    heroSize: 84,
    heroStartSec: 21.75,
  },
  {
    id: "c07-ar1a",
    startSec: 23.45,
    endSec: 27.18,
    placement: "bottom",
    isArabic: true,
    arabic: "لَقَدْ أُوقِدَتْ لِي نَارٌ وَسُحِبْتُ عَلَيْهَا",
    arabicSize: 66,
    source: "Al-Isti‘ab fi Ma‘rifat al-Ashab · Usd al-Ghabah",
  },
  {
    id: "c08-ar1b",
    startSec: 27.22,
    endSec: 30.8,
    placement: "bottom",
    isArabic: true,
    arabic: "فَمَا أَطْفَأَهَا إِلَّا وَدَكُ ظَهْرِي",
    arabicSize: 74,
    source: "Al-Isti‘ab fi Ma‘rifat al-Ashab · Usd al-Ghabah",
  },
  {
    id: "c09",
    startSec: 31.2,
    endSec: 34.4,
    placement: "top-center",
    lead: "Artinya:",
    hero: "Api dinyalakan,",
    heroSize: 88,
    heroStartSec: 32.15,
  },
  {
    id: "c10",
    startSec: 34.58,
    endSec: 36.4,
    placement: "top-center",
    lead: "aku diseret",
    hero: "di atasnya,",
    heroSize: 90,
    heroStartSec: 35.35,
  },
  {
    id: "c11",
    startSec: 36.52,
    endSec: 41.05,
    placement: "top-center",
    lead: "tak ada yang memadamkannya",
    hero: "kecuali lemak punggungku.",
    heroSize: 74,
    heroStartSec: 38.6,
  },

  // ── 2. Abu Fukayhah (41.75 -> 66.15) ──
  {
    id: "c12",
    startSec: 41.78,
    endSec: 44.5,
    placement: "top-left",
    lead: "Kedua,",
    hero: "Abu Fukayhah.",
    heroSize: 90,
    heroStartSec: 42.88,
  },
  {
    id: "c13",
    startSec: 44.78,
    endSec: 48.05,
    placement: "top-left",
    lead: "Diseret di pasir panas,",
    hero: "lalu dicekik.",
    heroSize: 88,
    heroStartSec: 46.8,
  },
  {
    id: "c14",
    startSec: 48.5,
    endSec: 51.65,
    placement: "top-right",
    lead: "Saat kumbang lewat,",
    hero: "Umayyah mengejek:",
    heroSize: 68,
    heroStartSec: 50.1,
  },
  {
    id: "c15",
    startSec: 51.95,
    endSec: 53.95,
    placement: "top-right",
    lead: "“Bukankah ini",
    hero: "Tuhanmu?”",
    heroSize: 92,
    heroStartSec: 52.85,
  },
  {
    id: "c16",
    startSec: 54.52,
    endSec: 55.78,
    placement: "top-center",
    lead: "Ia menjawab:",
    leadSize: 64,
  },
  {
    id: "c17-ar2",
    startSec: 55.85,
    endSec: 59.42,
    placement: "top-center",
    isArabic: true,
    arabic: "اللَّهُ رَبِّي وَرَبُّكَ وَرَبُّ هٰذَا",
    arabicSize: 76,
    source: "Al-Kamil fi al-Tarikh · Ansab al-Asyraf",
  },
  {
    id: "c18",
    startSec: 59.78,
    endSec: 62.65,
    placement: "top-right",
    lead: "Artinya:",
    hero: "Allah Tuhanku,",
    heroSize: 84,
    heroStartSec: 61.05,
  },
  {
    id: "c19",
    startSec: 62.75,
    endSec: 66.15,
    placement: "top-right",
    lead: "Tuhanmu,",
    hero: "dan Tuhan hewan ini.",
    heroSize: 76,
    heroStartSec: 63.95,
  },

  // ── 3. Zinnirah al-Rumiyyah (66.70 -> 96.45) ──
  {
    id: "c20",
    startSec: 66.72,
    endSec: 69.15,
    placement: "top-left",
    lead: "Ketiga,",
    hero: "Zinnirah.",
    heroSize: 96,
    heroStartSec: 67.9,
  },
  {
    id: "c21",
    startSec: 69.25,
    endSec: 71.55,
    placement: "top-left",
    lead: "Disiksa",
    hero: "hingga buta,",
    heroSize: 92,
    heroStartSec: 70.1,
  },
  {
    id: "c22",
    startSec: 71.8,
    endSec: 75.95,
    placement: "top-center",
    lead: "lalu Quraisy mengejek:",
    hero: "Lata & Uzza penyebabnya.",
    heroSize: 74,
    heroStartSec: 73.55,
  },
  {
    id: "c23",
    startSec: 76.35,
    endSec: 77.38,
    placement: "top-center",
    lead: "Ia membantah:",
    leadSize: 64,
  },
  {
    id: "c24-ar3a",
    startSec: 77.42,
    endSec: 79.68,
    placement: "top-center",
    isArabic: true,
    arabic: "كَذَبُوا وَبَيْتِ اللَّهِ",
    arabicSize: 90,
    source: "As-Sirah an-Nabawiyyah (Ibnu Hisyam)",
  },
  {
    id: "c25-ar3b",
    startSec: 79.72,
    endSec: 83.35,
    placement: "top-center",
    isArabic: true,
    arabic: "مَا تَضُرُّ اللَّاتُ وَالْعُزَّى وَمَا تَنْفَعَانِ",
    arabicSize: 64,
    source: "As-Sirah an-Nabawiyyah (Ibnu Hisyam)",
  },
  {
    id: "c26",
    startSec: 83.72,
    endSec: 86.18,
    placement: "top-center",
    lead: "Artinya:",
    hero: "Mereka berdusta,",
    heroSize: 86,
    heroStartSec: 84.7,
  },
  {
    id: "c27",
    startSec: 86.32,
    endSec: 87.72,
    placement: "top-center",
    lead: "demi",
    hero: "Baitullah.",
    heroSize: 96,
    heroStartSec: 86.75,
  },
  {
    id: "c28",
    startSec: 87.78,
    endSec: 92.5,
    placement: "top-center",
    lead: "Lata dan Uzza tak memberi",
    hero: "mudarat ataupun manfaat.",
    heroSize: 74,
    heroStartSec: 89.65,
  },

  // ── Pemulihan & Pembebasan (93.15 -> 103.40) ──
  {
    id: "c29",
    startSec: 93.15,
    endSec: 96.45,
    placement: "top-center",
    lead: "Esoknya, Allah memulihkan",
    hero: "penglihatannya.",
    heroSize: 88,
    heroStartSec: 94.85,
  },
  {
    id: "c30",
    startSec: 96.7,
    endSec: 98.2,
    placement: "top-center",
    lead: "Abu Bakar lalu",
    hero: "memerdekakan",
    heroSize: 86,
    heroStartSec: 97.4,
  },
  {
    id: "c31",
    startSec: 98.2,
    endSec: 101.4,
    placement: "top-center",
    lead: "Abu Fukayhah",
    hero: "dan Zinnirah.",
    heroSize: 90,
    heroStartSec: 99.65,
  },
  {
    id: "c32",
    startSec: 101.45,
    endSec: 103.42,
    placement: "top-center",
    lead: "Simpan",
    hero: "video ini,",
    heroSize: 94,
    heroStartSec: 102.05,
  },
];

export const AMMAR_PART5_REFERENCE_KITABS = [
  {
    title: "Al-Isti‘ab fi Ma‘rifat al-Ashab",
    author: "Ibnu ‘Abd al-Barr",
  },
  {
    title: "Al-Kamil fi al-Tarikh",
    author: "Ibnu al-Athir",
  },
  {
    title: "As-Sirah an-Nabawiyyah",
    author: "Ibnu Hisyam",
  },
  {
    title: "Ath-Thabaqat al-Kubra",
    author: "Ibnu Sa‘ad",
  },
] as const;
