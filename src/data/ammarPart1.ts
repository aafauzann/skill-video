export const AMMAR_PART1_FPS = 30;
export const AMMAR_PART1_WIDTH = 1080;
export const AMMAR_PART1_HEIGHT = 1920;
export const AMMAR_PART1_AUDIO_PATH = "audio/amar-1.wav";
/** Fallback duration matching amar-1.wav (80.91s) if calculateMetadata uses defaults */
export const AMMAR_PART1_DEFAULT_DURATION_SEC = 80.91;
export const AMMAR_PART1_DEFAULT_FRAMES = Math.ceil(
  AMMAR_PART1_DEFAULT_DURATION_SEC * AMMAR_PART1_FPS
);

/** Cross-dissolve duration between consecutive scenes (10 frames ≈ 0.33s, within 8–12 frame spec) */
export const AMMAR_PART1_CROSSFADE_FRAMES = 10;

export interface AmmarPart1Scene {
  id: string;
  src: string;
  startSec: number;
  /** Exact audited duration in seconds (for last scene, matches remaining audio) */
  durationSec: number;
  /** null means run until the exact end of the audio */
  endSec: number | null;
  /** Vertical antigravity drift direction & amplitude in px */
  driftYFrom: number;
  driftYTo: number;
  /** Subtle scale breathing range */
  scaleFrom: number;
  scaleTo: number;
  /** Focus point for object-fit: cover */
  objectPosition: string;
  /** Subtle color grading to harmonize with cream paper overlay */
  filter: string;
  /** Particle tint mood per scene */
  particleMood: "dust" | "ember" | "starlight";
}

/**
 * Audited scene timings aligned precisely to silence gaps in public/audio/amar-1.wav (80.91s).
 * Crossfade is 10 frames (±0.167s), so every transition falls completely inside natural pauses.
 */
export const AMMAR_PART1_SCENES: AmmarPart1Scene[] = [
  {
    // "Mencari satu saudara yang hilang dari Yaman... keluarga syuhada pertama dalam sejarah Islam."
    // Pause gap: 7.35–8.55s (min RMS @ 7.60s)
    id: "scene-01",
    src: "scenes/scene-01.png",
    startSec: 0.0,
    durationSec: 7.9,
    endSec: 7.9,
    driftYFrom: 14,
    driftYTo: -16,
    scaleFrom: 1.0,
    scaleTo: 1.06,
    objectPosition: "50% 35%",
    filter: "contrast(1.04) saturate(1.02) brightness(0.96)",
    particleMood: "dust",
  },
  {
    // "Yasir bin Amir pergi ke Makkah bersama dua saudaranya, al-Harits dan Malik, mencari saudara keempat mereka."
    // Pause gap: 16.00–16.75s (min RMS @ 16.60s)
    id: "scene-02",
    src: "scenes/scene-02.png",
    startSec: 7.9,
    durationSec: 8.45,
    endSec: 16.35,
    driftYFrom: -12,
    driftYTo: 16,
    scaleFrom: 1.02,
    scaleTo: 1.07,
    objectPosition: "50% 50%",
    filter: "contrast(1.04) saturate(1.03) brightness(0.96)",
    particleMood: "dust",
  },
  {
    // "Pencarian gagal... tapi Yasir menetap... Abu Hudzaifah... Sumayyah... Lahirlah Ammar yang kemudian dimerdekakan."
    // Pause gap: 33.25–34.35s (min RMS @ 33.40s)
    id: "scene-03",
    src: "scenes/scene-03.png",
    startSec: 16.35,
    durationSec: 17.45,
    endSec: 33.8,
    driftYFrom: 16,
    driftYTo: -14,
    scaleFrom: 1.0,
    scaleTo: 1.07,
    objectPosition: "50% 42%",
    filter: "contrast(1.04) saturate(1.02) brightness(0.95)",
    particleMood: "dust",
  },
  {
    // "Semuanya tenang sampai Abu Hudzaifah wafat. Keluarga Yasir pun tak lagi punya pelindung."
    // Pause gap: 39.90–40.80s (min RMS @ 40.20s)
    id: "scene-04",
    src: "scenes/scene-04.png",
    startSec: 33.8,
    durationSec: 6.55,
    endSec: 40.35,
    driftYFrom: 12,
    driftYTo: -18,
    scaleFrom: 1.01,
    scaleTo: 1.06,
    objectPosition: "50% 55%",
    filter: "contrast(1.06) saturate(0.96) brightness(0.92)",
    particleMood: "ember",
  },
  {
    // "Di masa dakwah rahasia, Ammar bertemu Shuhaib bin Sinan di depan Darul Arqam. Mereka masuk bersama memeluk Islam."
    // Pause gap: 48.55–49.00s (min RMS @ 48.75s)
    id: "scene-05",
    src: "scenes/scene-05.png",
    startSec: 40.35,
    durationSec: 8.4,
    endSec: 48.75,
    driftYFrom: -14,
    driftYTo: 14,
    scaleFrom: 1.0,
    scaleTo: 1.06,
    objectPosition: "50% 45%",
    filter: "contrast(1.05) saturate(1.04) brightness(0.94)",
    particleMood: "dust",
  },
  {
    // "Ammar mengenang: Ra'aitu Rasulallahi ﷺ... lima budak, dua perempuan, dan Abu Bakar."
    // Continues through "Tak lama kemudian, Yasir, Sumayyah, dan saudaranya Abdullah ikut beriman."
    // Pause gap: 72.55–73.40s (min RMS @ 72.80s)
    id: "scene-06",
    src: "scenes/scene-06.png",
    startSec: 48.75,
    durationSec: 24.2,
    endSec: 72.95,
    driftYFrom: 16,
    driftYTo: -18,
    scaleFrom: 1.0,
    scaleTo: 1.07,
    objectPosition: "50% 48%",
    filter: "contrast(1.05) saturate(1.05) brightness(0.93)",
    particleMood: "starlight",
  },
  {
    // "Iman sudah di dada, tapi pelindung tiada. Apa yang dilakukan Abu Jahal? Simpan video ini dan ikuti Part 2."
    id: "scene-07",
    src: "scenes/scene-07.png",
    startSec: 72.95,
    durationSec: 7.96,
    endSec: null,
    driftYFrom: 18,
    driftYTo: -22,
    scaleFrom: 1.0,
    scaleTo: 1.07,
    objectPosition: "50% 50%",
    filter: "contrast(1.08) saturate(1.06) brightness(0.91)",
    particleMood: "ember",
  },
];

export const AMMAR_PART1_CHAPTER_LABEL = "PART 1 • KELUARGA SYUHADA";

export const AMMAR_PART1_TITLE_OVERLAY = {
  startSec: 0.0,
  fadeOutStartSec: 2.1,
  endSec: 2.75,
  title: "Ammar bin Yasir",
  subtitle: "Part 1 • Keluarga Syuhada Pertama",
} as const;

export const AMMAR_PART1_HADITH_SCENE_06 = {
  // Exact Arabic recitation: 50.75–58.80s, translation: 58.90–67.00s
  // Pause gaps: 50.25–50.90s (before) and 66.75–67.55s (after)
  startSec: 50.55,
  fadeOutStartSec: 66.65,
  endSec: 67.25,
  arabic:
    "رَأَيْتُ رَسُولَ اللَّهِ ﷺ وَمَا مَعَهُ إِلَّا خَمْسَةُ أَعْبُدٍ وَامْرَأَتَانِ وَأَبُو بَكْرٍ",
  translation:
    "“Aku melihat Rasulullah ﷺ, dan tidak ada bersamanya kecuali lima budak, dua perempuan, dan Abu Bakar.”",
  sourceLabel: "HR. Al-Bukhari",
} as const;

export const AMMAR_PART1_SCENE_07_SOURCE = {
  /** Appears cleanly throughout Scene 07 before & alongside the Part 2 CTA */
  startSec: 73.15,
  label:
    "Sumber: HR. Al-Bukhari · As-Sirah an-Nabawiyyah (Ibnu Hisyam) · Ath-Thabaqat al-Kubra (Ibnu Sa'ad)",
} as const;

export const AMMAR_PART1_CLIFFHANGER_BADGE = {
  startSec: 76.25,
  label: "BERSAMBUNG KE PART 2",
} as const;

export interface ProgressiveCue {
  id: string;
  startSec: number;
  endSec: number;
  lead?: string;
  hero?: string;
  follow?: string;
  isQuote?: boolean;
}

/**
 * Progressive subtitle phrases synced to public/audio/amar-1.wav (80.91s),
 * following the narrative rhythm of Bilal bin Rabah Part 3:
 * strong hook, crisp chronology, pause emphasis on the hadith quote, cliffhanger Part 2.
 */
export const AMMAR_PART1_SUBTITLES: ProgressiveCue[] = [
  // Hook
  {
    id: "c01",
    startSec: 0.05,
    endSec: 3.1,
    lead: "Mencari satu saudara",
    hero: "yang hilang dari Yaman,",
  },
  {
    id: "c02",
    startSec: 3.2,
    endSec: 7.75,
    lead: "justru melahirkan",
    hero: "keluarga syuhada pertama",
    follow: "dalam sejarah Islam.",
  },

  // Chronology: Yasir & brothers
  {
    id: "c03",
    startSec: 8.15,
    endSec: 12.2,
    hero: "Yasir bin Amir",
    follow: "pergi ke Makkah bersama dua saudaranya,",
  },
  {
    id: "c04",
    startSec: 12.35,
    endSec: 16.3,
    lead: "al-Harits dan Malik,",
    follow: "mencari saudara keempat mereka.",
  },
  {
    id: "c05",
    startSec: 16.55,
    endSec: 19.0,
    lead: "Pencarian gagal,",
    follow: "keduanya pulang ke Yaman,",
  },
  {
    id: "c06",
    startSec: 19.08,
    endSec: 20.65,
    hero: "tapi Yasir menetap.",
  },

  // Alliance & Sumayyah
  {
    id: "c07",
    startSec: 20.9,
    endSec: 23.6,
    lead: "Ia bersekutu dengan",
    follow: "pemuka Bani Makhzum,",
  },
  {
    id: "c08",
    startSec: 23.68,
    endSec: 25.85,
    hero: "Abu Hudzaifah",
    follow: "bin al-Mughirah.",
  },
  {
    id: "c09",
    startSec: 25.95,
    endSec: 28.0,
    lead: "Lalu dinikahkan dengan",
    follow: "budak perempuannya,",
  },
  {
    id: "c10",
    startSec: 28.05,
    endSec: 30.1,
    hero: "Sumayyah",
    follow: "binti Khabbath.",
  },

  // Birth of Ammar & loss of protector
  {
    id: "c11",
    startSec: 30.3,
    endSec: 33.6,
    lead: "Lahirlah",
    hero: "Ammar bin Yasir",
    follow: "yang kemudian dimerdekakan.",
  },
  {
    id: "c12",
    startSec: 34.0,
    endSec: 37.25,
    lead: "Semuanya tenang",
    follow: "sampai Abu Hudzaifah wafat.",
  },
  {
    id: "c13",
    startSec: 37.45,
    endSec: 40.15,
    lead: "Keluarga Yasir pun",
    hero: "tak lagi punya pelindung.",
  },

  // Darul Arqam
  {
    id: "c14",
    startSec: 40.5,
    endSec: 42.55,
    lead: "Di masa dakwah rahasia,",
  },
  {
    id: "c15",
    startSec: 42.62,
    endSec: 46.0,
    lead: "Ammar bertemu Shuhaib bin Sinan",
    hero: "di depan Darul Arqam.",
  },
  {
    id: "c16",
    startSec: 46.08,
    endSec: 48.65,
    lead: "Mereka masuk bersama",
    hero: "memeluk Islam.",
  },

  // Narration & Hadith quote pause emphasis
  {
    id: "c17",
    startSec: 48.75,
    endSec: 50.6,
    hero: "Ammar mengenang:",
    isQuote: true,
  },
  {
    id: "c18",
    startSec: 50.75,
    endSec: 58.8,
    hero: "“Ra’aitu Rasulallahi ﷺ",
    follow: "wa ma ma’ahu illa khamsatu a’budin wamra’atani wa Abu Bakr.”",
    isQuote: true,
  },
  {
    id: "c19",
    startSec: 58.9,
    endSec: 63.0,
    lead: "Artinya: “Aku melihat Rasulullah ﷺ",
    follow: "di awal dakwah...",
    isQuote: true,
  },
  {
    id: "c20",
    startSec: 63.05,
    endSec: 67.0,
    hero: "lima budak, dua perempuan,",
    follow: "dan Abu Bakar.”",
    isQuote: true,
  },

  // Family embraces Islam
  {
    id: "c21",
    startSec: 67.3,
    endSec: 68.55,
    lead: "Tak lama kemudian,",
  },
  {
    id: "c22",
    startSec: 68.6,
    endSec: 72.9,
    hero: "Yasir, Sumayyah,",
    follow: "dan saudaranya Abdullah ikut beriman.",
  },

  // Cliffhanger to Part 2
  {
    id: "c23",
    startSec: 73.15,
    endSec: 76.15,
    lead: "Iman sudah di dada,",
    hero: "tapi pelindung tiada.",
  },
  {
    id: "c24",
    startSec: 76.3,
    endSec: 78.4,
    lead: "Apa yang dilakukan",
    hero: "Abu Jahal?",
  },
  {
    id: "c25",
    startSec: 78.48,
    endSec: 80.91,
    lead: "Simpan video ini",
    hero: "dan ikuti Part 2.",
  },
];
