export const AMMAR_PART1_FPS = 30;
export const AMMAR_PART1_WIDTH = 1080;
export const AMMAR_PART1_HEIGHT = 1920;
export const AMMAR_PART1_AUDIO_PATH = "audio/amar-1.wav";
/** Fallback duration matching new amar-1.wav (142.45s) if calculateMetadata uses defaults */
export const AMMAR_PART1_DEFAULT_DURATION_SEC = 142.45;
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
 * Audited scene timings synced directly with faster-whisper word-level transcription
 * and PCM silence gaps of public/audio/amar-1.wav (142.4500s / 4274 frames @ 30 fps).
 * Crossfade is 10 frames (±0.167s), so every transition falls completely inside natural pauses.
 */
export const AMMAR_PART1_SCENES: AmmarPart1Scene[] = [
  {
    // [0.00 -> 21.80] "Sebelum ada Perang Badar... darah syuhada pertama dalam Islam... keluarga kecil..."
    // Pause gap: 21.90–22.80s
    id: "scene-01",
    src: "scenes/scene-01.png",
    startSec: 0.0,
    durationSec: 22.35,
    endSec: 22.35,
    driftYFrom: 16,
    driftYTo: -18,
    scaleFrom: 1.0,
    scaleTo: 1.07,
    objectPosition: "50% 35%",
    filter: "contrast(1.04) saturate(1.02) brightness(0.96)",
    particleMood: "dust",
  },
  {
    // [22.78 -> 35.28] "Awalnya, seorang pria dari Yaman bernama Yasir bin Amir berangkat ke Makkah bersama dua saudaranya..."
    // Pause gap: 35.25–36.00s
    id: "scene-02",
    src: "scenes/scene-02.png",
    startSec: 22.35,
    durationSec: 13.3,
    endSec: 35.65,
    driftYFrom: -14,
    driftYTo: 16,
    scaleFrom: 1.01,
    scaleTo: 1.07,
    objectPosition: "50% 50%",
    filter: "contrast(1.04) saturate(1.03) brightness(0.96)",
    particleMood: "dust",
  },
  {
    // [36.00 -> 58.30] "Pencarian itu gagal... Yasir memutuskan menetap... Abu Hudzaifah... Sumayyah... lahir Ammar..."
    // Pause gap: 58.30–58.85s
    id: "scene-03",
    src: "scenes/scene-03.png",
    startSec: 35.65,
    durationSec: 22.9,
    endSec: 58.55,
    driftYFrom: 16,
    driftYTo: -16,
    scaleFrom: 1.0,
    scaleTo: 1.07,
    objectPosition: "50% 42%",
    filter: "contrast(1.04) saturate(1.02) brightness(0.95)",
    particleMood: "dust",
  },
  {
    // [58.84 -> 70.80] "Untuk sementara waktu, hidup mereka tenang. Namun segalanya berubah ketika Abu Hudzaifah wafat..."
    // Pause gap: 71.05–71.60s
    id: "scene-04",
    src: "scenes/scene-04.png",
    startSec: 58.55,
    durationSec: 12.7,
    endSec: 71.25,
    driftYFrom: 12,
    driftYTo: -18,
    scaleFrom: 1.0,
    scaleTo: 1.06,
    objectPosition: "50% 55%",
    filter: "contrast(1.06) saturate(0.96) brightness(0.92)",
    particleMood: "ember",
  },
  {
    // [71.58 -> 80.78] "Di masa dakwah rahasia, Ammar bertemu Shuhaib bin Sinan di depan Darul Arqam..."
    // Pause gap: 80.85–81.60s
    id: "scene-05",
    src: "scenes/scene-05.png",
    startSec: 71.25,
    durationSec: 9.95,
    endSec: 81.2,
    driftYFrom: -14,
    driftYTo: 14,
    scaleFrom: 1.0,
    scaleTo: 1.06,
    objectPosition: "50% 45%",
    filter: "contrast(1.05) saturate(1.04) brightness(0.94)",
    particleMood: "dust",
  },
  {
    // [81.58 -> 106.10] "Ammar sendiri kelak mengenang... Ra'aitu Rasulallahi ﷺ... lima budak, dua perempuan, dan Abu Bakar."
    // Pause gap: 106.30–106.95s
    id: "scene-06",
    src: "scenes/scene-06.png",
    startSec: 81.2,
    durationSec: 25.35,
    endSec: 106.55,
    driftYFrom: 16,
    driftYTo: -18,
    scaleFrom: 1.0,
    scaleTo: 1.07,
    objectPosition: "50% 48%",
    filter: "contrast(1.05) saturate(1.05) brightness(0.93)",
    particleMood: "starlight",
  },
  {
    // [106.90 -> 142.45] "Tak lama setelah itu, Yasir, Sumayyah, dan saudara Ammar, Abdullah, ikut beriman... murka Abu Jahal... Part 2."
    id: "scene-07",
    src: "scenes/scene-07.png",
    startSec: 106.55,
    durationSec: 35.9,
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
  fadeOutStartSec: 2.3,
  endSec: 2.95,
  title: "Ammar bin Yasir",
  subtitle: "Part 1 • Keluarga Syuhada Pertama",
} as const;

export const AMMAR_PART1_HADITH_SCENE_06 = {
  // Exact Arabic recitation: 86.92–97.18s, translation: 98.16–106.10s
  // Pause gaps: 86.25–86.90s (before) and 106.30–106.95s (after)
  startSec: 86.55,
  fadeOutStartSec: 106.05,
  endSec: 106.55,
  arabic:
    "رَأَيْتُ رَسُولَ اللَّهِ ﷺ وَمَا مَعَهُ إِلَّا خَمْسَةُ أَعْبُدٍ وَامْرَأَتَانِ وَأَبُو بَكْرٍ",
  translation:
    "“Aku melihat Rasulullah ﷺ, dan tidak ada bersamanya kecuali lima budak, dua perempuan, dan Abu Bakar.”",
  sourceLabel: "HR. Al-Bukhari",
} as const;

export const AMMAR_PART1_SCENE_07_SOURCE = {
  /** Appears in the closing section of Scene 07 before & alongside the Part 2 CTA */
  startSec: 125.75,
  label:
    "Sumber: HR. Al-Bukhari · As-Sirah an-Nabawiyyah (Ibnu Hisyam) · Ath-Thabaqat al-Kubra (Ibnu Sa'ad)",
} as const;

export const AMMAR_PART1_CLIFFHANGER_BADGE = {
  startSec: 137.55,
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
 * Progressive subtitle phrases synced directly to faster-whisper timestamps
 * of public/audio/amar-1.wav (142.45s).
 */
export const AMMAR_PART1_SUBTITLES: ProgressiveCue[] = [
  // ── Scene 01 (0.00 -> 22.35): Hook ──
  {
    id: "c01",
    startSec: 0.05,
    endSec: 2.75,
    lead: "Sebelum ada",
    hero: "Perang Badar,",
  },
  {
    id: "c02",
    startSec: 2.9,
    endSec: 6.3,
    lead: "sebelum ada satu pun pedang",
    hero: "yang dihunus,",
  },
  {
    id: "c03",
    startSec: 6.75,
    endSec: 10.1,
    hero: "darah syuhada pertama",
    follow: "dalam Islam,",
  },
  {
    id: "c04",
    startSec: 10.15,
    endSec: 14.0,
    lead: "sudah lebih dulu tumpah",
    follow: "di atas pasir panas Makkah.",
  },
  {
    id: "c05",
    startSec: 14.65,
    endSec: 18.4,
    lead: "Dan semuanya berawal dari",
    hero: "satu keluarga kecil",
  },
  {
    id: "c06",
    startSec: 18.45,
    endSec: 22.0,
    lead: "yang bahkan tak pernah berniat",
    follow: "mencari pertempuran.",
  },

  // ── Scene 02 (22.35 -> 35.65): Perjalanan dari Yaman ──
  {
    id: "c07",
    startSec: 22.75,
    endSec: 26.8,
    lead: "Awalnya, seorang pria dari Yaman",
    hero: "Yasir bin Amir",
  },
  {
    id: "c08",
    startSec: 26.85,
    endSec: 30.1,
    lead: "berangkat ke Makkah",
    follow: "bersama dua saudaranya,",
  },
  {
    id: "c09",
    startSec: 30.45,
    endSec: 35.35,
    hero: "al-Harits dan Malik,",
    follow: "mencari saudara keempat yang hilang.",
  },

  // ── Scene 03 (35.65 -> 58.55): Menetap, Abu Hudzaifah, Sumayyah, Ammar ──
  {
    id: "c10",
    startSec: 35.95,
    endSec: 37.55,
    hero: "Pencarian itu gagal.",
  },
  {
    id: "c11",
    startSec: 37.9,
    endSec: 42.6,
    lead: "Kedua saudaranya memilih pulang,",
    hero: "Yasir memutuskan menetap.",
  },
  {
    id: "c12",
    startSec: 43.0,
    endSec: 46.45,
    lead: "Ia lalu bersekutu dengan",
    follow: "pemuka Bani Makhzum,",
  },
  {
    id: "c13",
    startSec: 46.5,
    endSec: 48.65,
    hero: "Abu Hudzaifah",
    follow: "bin al-Mughirah,",
  },
  {
    id: "c14",
    startSec: 48.75,
    endSec: 53.35,
    lead: "dan dinikahkan dengan budaknya,",
    hero: "Sumayyah binti Khabbath.",
  },
  {
    id: "c15",
    startSec: 53.85,
    endSec: 58.4,
    lead: "Dari pernikahan itulah",
    hero: "lahir Ammar",
    follow: "yang kemudian dimerdekakan.",
  },

  // ── Scene 04 (58.55 -> 71.25): Abu Hudzaifah Wafat ──
  {
    id: "c16",
    startSec: 58.8,
    endSec: 61.6,
    lead: "Untuk sementara waktu,",
    follow: "hidup mereka tenang.",
  },
  {
    id: "c17",
    startSec: 61.95,
    endSec: 66.0,
    lead: "Namun segalanya berubah ketika",
    hero: "Abu Hudzaifah wafat.",
  },
  {
    id: "c18",
    startSec: 66.4,
    endSec: 71.0,
    lead: "Sejak hari itu, keluarga Yasir",
    hero: "tak lagi punya pelindung",
    follow: "di Makkah.",
  },

  // ── Scene 05 (71.25 -> 81.20): Darul Arqam ──
  {
    id: "c19",
    startSec: 71.55,
    endSec: 77.45,
    lead: "Di masa dakwah rahasia,",
    hero: "Ammar bertemu Shuhaib",
    follow: "di depan Darul Arqam.",
  },
  {
    id: "c20",
    startSec: 78.0,
    endSec: 80.95,
    lead: "Keduanya masuk bersama",
    hero: "lalu memeluk Islam.",
  },

  // ── Scene 06 (81.20 -> 106.55): Kenangan & Hadis ──
  {
    id: "c21",
    startSec: 81.55,
    endSec: 86.35,
    lead: "Ammar sendiri kelak mengenang",
    follow: "betapa sepinya awal perjuangan itu:",
    isQuote: true,
  },
  {
    id: "c22",
    startSec: 86.85,
    endSec: 91.0,
    hero: "“Ra’aitu Rasulallahi ﷺ",
    isQuote: true,
  },
  {
    id: "c23",
    startSec: 91.1,
    endSec: 97.35,
    follow:
      "wa ma ma’ahu illa khamsatu a’budin wamra’atani wa Abu Bakr.”",
    isQuote: true,
  },
  {
    id: "c24",
    startSec: 98.1,
    endSec: 103.55,
    lead: "“Aku melihat Rasulullah ﷺ",
    hero: "hanya ditemani lima budak,",
    isQuote: true,
  },
  {
    id: "c25",
    startSec: 103.65,
    endSec: 106.25,
    hero: "dua perempuan, dan Abu Bakar.”",
    isQuote: true,
  },

  // ── Scene 07 (106.55 -> 142.45): Keluarga Beriman, Murka Abu Jahal, Cliffhanger Part 2 ──
  {
    id: "c26",
    startSec: 106.9,
    endSec: 113.8,
    lead: "Tak lama setelah itu,",
    hero: "Yasir, Sumayyah, dan Abdullah",
    follow: "ikut beriman.",
  },
  {
    id: "c27",
    startSec: 114.3,
    endSec: 117.45,
    lead: "Iman sudah tertanam kuat",
    follow: "di dada mereka,",
  },
  {
    id: "c28",
    startSec: 117.95,
    endSec: 121.6,
    lead: "sementara satu-satunya pelindung",
    hero: "telah tiada.",
  },
  {
    id: "c29",
    startSec: 122.05,
    endSec: 125.55,
    lead: "Kini tak ada lagi yang menghalangi",
    hero: "murka Abu Jahal.",
  },
  {
    id: "c30",
    startSec: 126.15,
    endSec: 130.9,
    lead: "Dari sinilah kisah",
    hero: "keluarga syuhada pertama",
    follow: "dalam Islam dimulai.",
  },
  {
    id: "c31",
    startSec: 131.05,
    endSec: 137.4,
    lead: "Dan seorang ibu menjadi",
    hero: "syahidah pertama",
    follow: "mempertahankan tauhidnya.",
  },
  {
    id: "c32",
    startSec: 137.95,
    endSec: 142.45,
    lead: "Simpan video ini,",
    hero: "saksikan di Part 2.",
  },
];
