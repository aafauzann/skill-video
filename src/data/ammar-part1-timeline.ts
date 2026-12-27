/**
 * Timeline presisi untuk video edukasi vertikal
 * "Kisah Ammar bin Yasir — Part 1: Keluarga Syuhada"
 * Disinkronkan langsung dengan transkripsi word-level Whisper pada:
 * public/audio/ammar-part1-narasi.wav (80.91 detik, 19 segmen kalimat).
 *
 * Gaya subtitle organik & editorial (5 varian ritme, posisi bebas di area kosong):
 * plain, inline-accent, hero-below, hero-above, hero-only.
 *
 * Total durasi video termasuk end-card rujukan (3.85 detik): 84.76 detik (2543 frame @ 30 FPS).
 */

export const AMMAR1_FPS = 30;
export const AMMAR1_AUDIO_SEC = 80.91;
export const AMMAR1_END_CARD_START_SEC = 80.91;
export const AMMAR1_END_SEC = 84.76;
export const AMMAR1_TOTAL_FRAMES = Math.round(AMMAR1_END_SEC * AMMAR1_FPS); // 2543

export const AMMAR1_CHAPTER_LABEL = "PART 1 • KELUARGA SYUHADA";
export const AMMAR1_FOOTER =
  "Sumber: Shahih al-Bukhari & kitab-kitab sirah mu'tabar";

export const AMMAR1_TITLE_OVERLAY = {
  start: 0.0,
  fadeOutStart: 1.55,
  end: 2.05,
  title: "Kisah Ammar",
  subtitle: "Part 1 • Keluarga Syuhada",
} as const;

export const AMMAR1_HADITH_OVERLAY = {
  // Whisper: "Ra'aitu Rasulallahi ... wa Abu Bakr" = 50.90 -> 58.56
  start: 50.75,
  fadeOutStart: 58.35,
  end: 58.8,
  arabic:
    "رَأَيْتُ رَسُولَ اللَّهِ ﷺ وَمَا مَعَهُ إِلَّا خَمْسَةُ أَعْبُدٍ وَامْرَأَتَانِ وَأَبُو بَكْرٍ",
  translation:
    '"Ra\'aitu Rasulallahi ﷺ wa ma ma\'ahu illa khamsatu a\'budin wamra\'atani wa Abu Bakr"',
  top: 230,
} as const;

export type Ammar1SceneId =
  | "yaman-ke-makkah"
  | "yasir-menetap-makkah"
  | "persekutuan-sumayyah"
  | "ammar-keluarga-tanpa-pelindung"
  | "pertemuan-darul-arqam"
  | "dakwah-rahasia-hadits"
  | "keluarga-yasir-beriman"
  | "bayangan-abu-jahal";

export interface Ammar1Scene {
  id: Ammar1SceneId;
  start: number;
  end: number;
  src: string;
  motion: "zoom-in" | "zoom-out" | "pan-right" | "pan-left";
  filter?: string;
  objectPosition?: string;
  transformOrigin?: string;
  baseScale?: number;
}

export const AMMAR1_SCENES: Ammar1Scene[] = [
  {
    id: "yaman-ke-makkah",
    start: 0.0,
    end: 8.0,
    src: "images/ammar/part1/01-yaman-ke-makkah.png",
    motion: "zoom-in",
    objectPosition: "50% 50%",
    transformOrigin: "50% 75%",
    baseScale: 1.0,
    filter: "contrast(1.03) saturate(1.05) brightness(0.96)",
  },
  {
    id: "yasir-menetap-makkah",
    start: 8.0,
    end: 20.75,
    src: "images/ammar/part1/02-yasir-menetap-makkah.png",
    motion: "pan-right",
    objectPosition: "50% 50%",
    transformOrigin: "50% 75%",
    baseScale: 1.02,
    filter: "contrast(1.03) saturate(1.04) brightness(0.96)",
  },
  {
    id: "persekutuan-sumayyah",
    start: 20.75,
    end: 30.2,
    src: "images/ammar/part1/03-persekutuan-sumayyah.png",
    motion: "zoom-in",
    objectPosition: "50% 50%",
    transformOrigin: "50% 80%",
    baseScale: 1.0,
    filter: "contrast(1.03) saturate(1.04) brightness(0.96)",
  },
  {
    id: "ammar-keluarga-tanpa-pelindung",
    start: 30.2,
    end: 40.3,
    src: "images/ammar/part1/04-ammar-keluarga-tanpa-pelindung.png",
    motion: "zoom-out",
    objectPosition: "50% 50%",
    transformOrigin: "50% 80%",
    baseScale: 1.0,
    filter: "contrast(1.04) saturate(1.03) brightness(0.94)",
  },
  {
    id: "pertemuan-darul-arqam",
    start: 40.3,
    end: 48.75,
    src: "images/ammar/part1/05-pertemuan-darul-arqam.png",
    motion: "zoom-in",
    objectPosition: "50% 50%",
    transformOrigin: "50% 80%",
    baseScale: 1.0,
    filter: "contrast(1.04) saturate(1.05) brightness(0.94)",
  },
  {
    id: "dakwah-rahasia-hadits",
    start: 48.75,
    end: 67.15,
    src: "images/ammar/part1/06-dakwah-rahasia-hadits.png",
    motion: "zoom-in",
    objectPosition: "50% 50%",
    transformOrigin: "50% 70%",
    baseScale: 1.0,
    filter: "contrast(1.04) saturate(1.05) brightness(0.92)",
  },
  {
    id: "keluarga-yasir-beriman",
    start: 67.15,
    end: 73.0,
    src: "images/ammar/part1/07-keluarga-yasir-beriman.png",
    motion: "zoom-out",
    objectPosition: "50% 50%",
    transformOrigin: "50% 80%",
    baseScale: 1.0,
    filter: "contrast(1.03) saturate(1.06) brightness(0.96)",
  },
  {
    id: "bayangan-abu-jahal",
    start: 73.0,
    end: 80.91,
    src: "images/ammar/part1/08-bayangan-abu-jahal.png",
    motion: "zoom-in",
    objectPosition: "50% 50%",
    transformOrigin: "50% 80%",
    baseScale: 1.0,
    filter: "contrast(1.05) saturate(1.04) brightness(0.92)",
  },
];

export type Ammar1SubtitleVariant =
  | "plain"
  | "inline-accent"
  | "hero-below"
  | "hero-above"
  | "hero-only";

export type Ammar1SubtitlePosition =
  | "top-center"
  | "top-left"
  | "top-right"
  | "mid-left"
  | "mid-right"
  | "bottom-center"
  | "bottom-left"
  | "bottom-right";

export interface Ammar1SubtitleCue {
  id: string;
  start: number;
  end: number;
  variant: Ammar1SubtitleVariant;
  position: Ammar1SubtitlePosition;
  lines: string[];
  accentColor?: string;
}

export const AMMAR1_SUBTITLE_CUES: Ammar1SubtitleCue[] = [
  // ── Scene 1: 01-yaman-ke-makkah.png (0.00 -> 8.00) ──
  // Whisper: 0.00-2.76 Mencari satu saudara yang hilang dari Yaman,
  //          3.28-7.36 justru melahirkan keluarga syuhada pertama dalam sejarah Islam.
  {
    id: "s1-01",
    start: 0.05,
    end: 3.05,
    variant: "plain",
    position: "bottom-center",
    lines: ["Mencari satu saudara", "yang hilang dari Yaman"],
  },
  {
    id: "s1-02",
    start: 3.25,
    end: 7.75,
    variant: "hero-below",
    position: "top-center",
    lines: ["justru melahirkan", "keluarga syuhada pertama", "dalam sejarah Islam."],
  },

  // ── Scene 2: 02-yasir-menetap-makkah.png (8.00 -> 20.75) ──
  // Whisper: 8.34-12.08 Yasir bin Amir pergi ke Makkah bersama dua saudaranya,
  //          12.46-13.88 al-Harits dan Malik,
  //          14.12-15.78 mencari saudara keempat mereka.
  //          16.70-18.82 Pencarian gagal, keduanya pulang,
  //          19.16-20.42 tapi Yasir menetap.
  {
    id: "s2-01",
    start: 8.25,
    end: 12.2,
    variant: "inline-accent",
    position: "top-left",
    lines: ["*Yasir bin Amir*", "pergi ke Makkah bersama", "dua saudaranya,"],
  },
  {
    id: "s2-02",
    start: 12.35,
    end: 16.25,
    variant: "plain",
    position: "top-right",
    lines: ["al-Harits dan Malik,", "mencari saudara keempat mereka."],
  },
  {
    id: "s2-03",
    start: 16.6,
    end: 18.95,
    variant: "inline-accent",
    position: "top-left",
    lines: ["Pencarian *gagal*,", "keduanya pulang,"],
  },
  {
    id: "s2-04",
    start: 19.1,
    end: 20.6,
    variant: "hero-only",
    position: "top-center",
    lines: ["tapi Yasir menetap."],
  },

  // ── Scene 3: 03-persekutuan-sumayyah.png (20.75 -> 30.20) ──
  // Whisper: 21.04-23.42 Ia bersekutu dengan pemuka Bani Makhzum,
  //          23.76-25.76 Abu Hudzaifah bin al-Mughirah.
  //          25.76-28.06 Lalu dinikahkan dengan budak perempuannya,
  //          28.06-29.94 Sumayyah binti Khabbath.
  {
    id: "s3-01",
    start: 20.95,
    end: 23.6,
    variant: "plain",
    position: "top-left",
    lines: ["Ia bersekutu dengan", "pemuka Bani Makhzum,"],
  },
  {
    id: "s3-02",
    start: 23.7,
    end: 25.85,
    variant: "hero-below",
    position: "top-right",
    lines: ["Abu Hudzaifah", "bin al-Mughirah"],
  },
  {
    id: "s3-03",
    start: 25.95,
    end: 28.0,
    variant: "plain",
    position: "top-left",
    lines: ["Lalu dinikahkan dengan", "budak perempuannya,"],
  },
  {
    id: "s3-04",
    start: 28.05,
    end: 30.05,
    variant: "hero-below",
    position: "top-center",
    lines: ["Sumayyah", "binti Khabbath"],
  },

  // ── Scene 4: 04-ammar-keluarga-tanpa-pelindung.png (30.20 -> 40.30) ──
  // Whisper: 30.40-33.22 Lahirlah Ammar yang kemudian dimerdekakan.
  //          34.12-36.98 Semuanya tenang sampai Abu Hudzaifah wafat.
  //          37.58-39.86 Keluarga Yasir pun tak lagi punya pelindung.
  {
    id: "s4-01",
    start: 30.35,
    end: 33.6,
    variant: "inline-accent",
    position: "top-center",
    lines: ["Lahirlah *Ammar*", "yang kemudian dimerdekakan."],
  },
  {
    id: "s4-02",
    start: 34.05,
    end: 37.25,
    variant: "plain",
    position: "top-left",
    lines: ["Semuanya tenang", "sampai Abu Hudzaifah wafat."],
  },
  {
    id: "s4-03",
    start: 37.5,
    end: 40.1,
    variant: "hero-below",
    position: "top-right",
    lines: ["Keluarga Yasir", "tak punya pelindung"],
  },

  // ── Scene 5: 05-pertemuan-darul-arqam.png (40.30 -> 48.75) ──
  // Whisper: 40.68-42.20 Di masa dakwah rahasia,
  //          42.74-45.80 Ammar bertemu Shuhaib bin Sinan di depan Darul Arqam.
  //          46.18-48.52 Mereka masuk bersama dan memeluk Islam.
  {
    id: "s5-01",
    start: 40.55,
    end: 42.55,
    variant: "plain",
    position: "top-left",
    lines: ["Di masa", "dakwah rahasia,"],
  },
  {
    id: "s5-02",
    start: 42.65,
    end: 46.0,
    variant: "inline-accent",
    position: "top-center",
    lines: ["Ammar bertemu *Shuhaib bin Sinan*", "di depan *Darul Arqam*"],
  },
  {
    id: "s5-03",
    start: 46.1,
    end: 48.65,
    variant: "hero-below",
    position: "top-right",
    lines: ["Mereka masuk bersama", "memeluk Islam"],
  },

  // ── Scene 6: 06-dakwah-rahasia-hadits.png (48.75 -> 67.15) ──
  // Whisper: 48.52-50.24 Ammar mengenang,
  //          50.90-58.56 Arabic Hadith Overlay
  //          58.88-63.02 Artinya: Aku melihat Rasulullah ﷺ
  //          63.02-66.76 hanya ditemani lima budak, dua perempuan, dan Abu Bakar.
  {
    id: "s6-01",
    start: 48.8,
    end: 50.55,
    variant: "plain",
    position: "top-center",
    lines: ["Ammar mengenang:"],
  },
  // 50.75 -> 58.80: AMMAR1_HADITH_OVERLAY di langit gelap atas
  {
    id: "s6-02",
    start: 58.9,
    end: 63.0,
    variant: "inline-accent",
    position: "top-center",
    lines: ['"Aku melihat *Rasulullah ﷺ*', "di awal dakwah"],
  },
  {
    id: "s6-03",
    start: 63.05,
    end: 67.0,
    variant: "inline-accent",
    position: "top-left",
    lines: ["hanya ditemani *lima budak*,", "*dua perempuan*,", 'dan *Abu Bakar*."'],
  },

  // ── Scene 7: 07-keluarga-yasir-beriman.png (67.15 -> 73.00) ──
  // Whisper: 67.50-68.34 Tak lama kemudian,
  //          68.70-72.50 Yasir, Sumayyah, dan saudaranya Abdullah ikut beriman.
  {
    id: "s7-01",
    start: 67.35,
    end: 68.55,
    variant: "plain",
    position: "top-left",
    lines: ["Tak lama kemudian,"],
  },
  {
    id: "s7-02",
    start: 68.6,
    end: 72.85,
    variant: "inline-accent",
    position: "top-center",
    lines: ["*Yasir, Sumayyah*, dan", "saudaranya *Abdullah*", "ikut beriman."],
  },

  // ── Scene 8: 08-bayangan-abu-jahal.png (73.00 -> 80.91) ──
  // Whisper: 73.30-75.96 Iman sudah di dada, tapi pelindung tiada.
  //          76.46-78.26 Apa yang dilakukan Abu Jahal?
  //          78.54-80.72 Simpan video ini dan ikuti Part 2.
  {
    id: "s8-01",
    start: 73.2,
    end: 76.2,
    variant: "inline-accent",
    position: "top-center",
    lines: ["Iman sudah di dada,", "tapi *pelindung tiada.*"],
  },
  {
    id: "s8-02",
    start: 76.35,
    end: 78.4,
    variant: "hero-below",
    position: "top-center",
    lines: ["Apa yang dilakukan", "Abu Jahal?"],
  },
  {
    id: "s8-03",
    start: 78.5,
    end: 80.85,
    variant: "plain",
    position: "bottom-center",
    lines: ["Simpan video ini", "dan ikuti Part 2."],
  },
];

export interface Ammar1ReferenceKitab {
  title: string;
  author?: string;
}

export const AMMAR1_REFERENCE_KITABS: Ammar1ReferenceKitab[] = [
  {
    title: "Shahih al-Bukhari",
    author: "Imam al-Bukhari (riwayat Ammar bin Yasir)",
  },
  {
    title: "Kitab-kitab Sirah Nabawiyah mu'tabar",
  },
];
