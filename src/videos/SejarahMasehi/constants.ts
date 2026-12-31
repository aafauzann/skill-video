export const SM_CANVAS = {
  id: "SejarahMasehi",
  width: 1080,
  height: 1920,
  fps: 30,
  defaultDurationSec: 520.03,
  defaultTotalFrames: Math.ceil(520.03 * 30),
} as const;

export const SM_AUDIO_FILE = "audio/Tahun Baru Masehi.wav";
export const SM_TRANSCRIPT_FILE = "sejarah-masehi/transcript.json";
export const SM_BG_PAPER = "images/bg_kertas_kosong.jpg";
export const SM_WATERMARK = "images/watermark-mn-dark.png";

export const SM_SFX = {
  whoosh: { src: "audio/sfx/whoosh.wav", volume: 0.16 },
  pop: { src: "audio/sfx/pop.wav", volume: 0.2 },
  cling: { src: "audio/sfx/cling.wav", volume: 0.16 },
  centang: { src: "audio/sfx/centang.wav", volume: 0.22 },
  tetot: { src: "audio/sfx/tetot.wav", volume: 0.16 },
} as const;

export const SM_COLORS = {
  paperBase: "#F7F4EE",
  paperCard: "#FDFCF9",
  paperMuted: "#EFEAE0",
  border: "#DDD6C7",
  primary: "#1E1D1B",
  primaryMuted: "#57524A",
  primarySoft: "rgba(30, 29, 27, 0.14)",
  sage: "#2C5E4F",
  sageSoft: "#E3ECE8",
  gold: "#C8A96B",
  goldDeep: "#9C7332",
  goldSoft: "#F5EEE0",
  stabilo: "#FFDC36",
  terracotta: "#A3482C",
  brick: "#8C3B32",
  brickSoft: "#F7ECEA",
  olive: "#2C5E4F",
  oliveSoft: "#E3ECE8",
} as const;

export const SM_SAFE = {
  left: 72,
  right: 72,
  top: 132,
  bottom: 280,
} as const;

export interface HighlightRect {
  left: number; // %
  top: number; // %
  width: number; // %
  height: number; // %
  triggerSec: number; // absolute seconds
  durationSec?: number;
}

export interface KitabAsset {
  id: string;
  title: string;
  arabicTitle?: string;
  author: string;
  coverSrc: string; // path under public/ OR "typo:<hex>" for classic leather-gold plaque
  scanSrc: string;
  scanWidth: number;
  scanHeight: number;
  label: string;
  caption: string;
  highlights: HighlightRect[];
}

export const SM_KITAB = {
  maraghi: {
    id: "maraghi",
    title: "Tafsir Al-Maraghi",
    author: "Ahmad Musthafa Al-Maraghi",
    coverSrc: "sejarah-masehi/kitab/sampul_maraghi.jpg",
    scanSrc: "sejarah-masehi/kitab/crop_maraghi_16_45.png",
    scanWidth: 848,
    scanHeight: 304,
    label: "Juz 16, Hlm. 45",
    caption:
      "“Riwayat bahwa pohon kurma itu berbuah di musim dingin tidak memiliki dalil yang kuat.”",
    highlights: [
      { left: 0.47, top: 42.11, width: 7.55, height: 15.79, triggerSec: 192.6, durationSec: 0.35 },
      { left: 82.78, top: 60.53, width: 16.27, height: 15.79, triggerSec: 193.0, durationSec: 0.5 },
      { left: 61.79, top: 81.58, width: 37.26, height: 15.79, triggerSec: 193.9, durationSec: 0.9 },
    ],
  },
  bajuri: {
    id: "bajuri",
    title: "Hasyiyah Al-Bajuri",
    author: "Syaikh Ibrahim Al-Bajuri",
    coverSrc: "sejarah-masehi/kitab/sampul_bajuri.jpg",
    scanSrc: "sejarah-masehi/kitab/crop_bajuri_2_234.png",
    scanWidth: 900,
    scanHeight: 192,
    label: "Juz 2, Hlm. 234",
    caption:
      "“Menyamai hari raya keagamaan non-Muslim termasuk kemaksiatan yang diharamkan (ta'zir).”",
    highlights: [
      { left: 4.89, top: 2.08, width: 44.89, height: 22.92, triggerSec: 241.0, durationSec: 0.9 },
      { left: 6.44, top: 70.83, width: 36.89, height: 22.92, triggerSec: 242.6, durationSec: 1.0 },
    ],
  },
  fatawaKubra: {
    id: "fatawaKubra",
    title: "Al-Fatawa Al-Kubra",
    arabicTitle: "الفتاوى الكبرى الفقهية",
    author: "Imam Ibnu Hajar Al-Haitami",
    coverSrc: "sejarah-masehi/kitab/sampul_fatawa_kubra.jpg",
    scanSrc: "sejarah-masehi/kitab/crop_fatawa_239.png",
    scanWidth: 870,
    scanHeight: 240,
    label: "Hlm. 239",
    caption:
      "“Meniatkan syiar hari raya mereka berdosa; bila meniatkan syiar kekufuran merusak akidah.”",
    highlights: [
      { left: 22.99, top: 8.33, width: 75.29, height: 20.83, triggerSec: 251.5, durationSec: 0.95 },
      { left: 1.72, top: 43.75, width: 25.86, height: 18.75, triggerSec: 253.8, durationSec: 0.7 },
      { left: 24.71, top: 60.42, width: 74.71, height: 18.75, triggerSec: 254.6, durationSec: 0.95 },
    ],
  },
  tuhfah: {
    id: "tuhfah",
    title: "Hawasyi Tuhfat Al-Muhtaj",
    arabicTitle: "حواشي تحفة المحتاج",
    author: "Asy-Syarwani • Ibnu Hajar",
    coverSrc: "sejarah-masehi/kitab/sampul_tuhfah.jpg",
    scanSrc: "sejarah-masehi/kitab/crop_tuhfah_167.png",
    scanWidth: 844,
    scanHeight: 224,
    label: "Hlm. 167",
    caption:
      "“Membuang atau menghancurkan harta tanpa manfaat yang dibenarkan syariat hukumnya haram.”",
    highlights: [
      { left: 31.0, top: 19.64, width: 49.5, height: 17.86, triggerSec: 289.5, durationSec: 0.95 },
      { left: 23.7, top: 73.21, width: 27.49, height: 19.64, triggerSec: 291.3, durationSec: 0.85 },
    ],
  },
  majmu: {
    id: "majmu",
    title: "Al-Majmu'",
    author: "Imam An-Nawawi",
    coverSrc: "sejarah-masehi/kitab/sampul_majmu.jpg",
    scanSrc: "sejarah-masehi/kitab/crop_majmu_12_187.png",
    scanWidth: 872,
    scanHeight: 230,
    label: "Juz 12, Hlm. 187",
    caption:
      "“Penanggalan bulan Persia/Romawi sah karena jelas; menautkan ke hari raya agama lain tidak sah.”",
    highlights: [
      { left: 25.69, top: 1.74, width: 68.35, height: 17.39, triggerSec: 334.0, durationSec: 0.9 },
      { left: 26.15, top: 77.39, width: 67.89, height: 19.13, triggerSec: 335.4, durationSec: 0.9 },
    ],
  },
  nihayah: {
    id: "nihayah",
    title: "Nihayat Al-Muhtaj",
    author: "Imam Ar-Ramli",
    coverSrc: "sejarah-masehi/kitab/sampul_nihayah.jpg",
    scanSrc: "sejarah-masehi/kitab/crop_nihayah_4_191.png",
    scanWidth: 844,
    scanHeight: 122,
    label: "Juz 4, Hlm. 191",
    caption:
      "“Bila pihak berakad menetapkan bulan Arab, Persia, atau Romawi, hukumnya sah karena terukur.”",
    highlights: [
      { left: 5.69, top: 1.64, width: 54.03, height: 32.79, triggerSec: 360.2, durationSec: 0.9 },
      { left: 26.6, top: 65.57, width: 59.6, height: 32.79, triggerSec: 361.4, durationSec: 0.9 },
    ],
  },
  muslim: {
    id: "muslim",
    title: "Shahih Muslim",
    author: "Imam Muslim bin Al-Hajjaj",
    coverSrc: "sejarah-masehi/kitab/sampul_muslim.jpg",
    scanSrc: "sejarah-masehi/kitab/crop_muslim_2948.png",
    scanWidth: 844,
    scanHeight: 172,
    label: "Jilid 8, Hlm. 208, No. 2948",
    caption:
      "“Beribadah di masa kekacauan dan kelalaian itu pahalanya seperti berhijrah kepada-Ku.”",
    highlights: [
      { left: 36.02, top: 46.51, width: 63.03, height: 48.84, triggerSec: 398.9, durationSec: 0.95 },
    ],
  },
  syarhMuslim: {
    id: "syarhMuslim",
    title: "Al-Minhaj (Syarh Muslim)",
    arabicTitle: "المنهاج شرح صحيح مسلم",
    author: "Imam An-Nawawi",
    coverSrc: "sejarah-masehi/kitab/sampul_syarh_muslim.jpg",
    scanSrc: "sejarah-masehi/kitab/crop_syarh_muslim_117.png",
    scanWidth: 835,
    scanHeight: 245,
    label: "Bab 26, Hlm. 117",
    caption:
      "“Besarnya pahala karena kebanyakan orang lalai & sibuk, hanya segelintir yang beribadah.”",
    highlights: [
      { left: 1.2, top: 61.22, width: 41.2, height: 20.41, triggerSec: 407.0, durationSec: 0.95 },
      { left: 41.32, top: 79.59, width: 57.49, height: 18.37, triggerSec: 408.8, durationSec: 1.0 },
    ],
  },
  lathaif: {
    id: "lathaif",
    title: "Latha'if Al-Ma'arif",
    author: "Ibnu Rajab Al-Hanbali",
    coverSrc: "sejarah-masehi/kitab/sampul_lathaif.jpg",
    scanSrc: "sejarah-masehi/kitab/crop_lathaif_52.png",
    scanWidth: 848,
    scanHeight: 224,
    label: "Mukhtashar, Hlm. 52",
    caption:
      "“Dicintai Allah, lebih menjaga ikhlas, dan bisa menjadi sebab tertolaknya musibah.”",
    highlights: [
      { left: 0.94, top: 1.79, width: 22.41, height: 24.11, triggerSec: 418.2, durationSec: 0.5 },
      { left: 73.35, top: 27.68, width: 25.24, height: 23.21, triggerSec: 418.8, durationSec: 0.6 },
      { left: 0.94, top: 51.79, width: 83.96, height: 23.21, triggerSec: 423.8, durationSec: 1.1 },
    ],
  },
  ihya: {
    id: "ihya",
    title: "Ihya' 'Ulum Ad-Din",
    author: "Imam Al-Ghazali",
    coverSrc: "sejarah-masehi/kitab/sampul_ihya.jpg",
    scanSrc: "sejarah-masehi/kitab/crop_ihya_dzikir.png",
    scanWidth: 967,
    scanHeight: 110,
    label: "Kitab Adab Al-Kasb",
    caption:
      "“Bagaikan pejuang yang bertahan, orang hidup di antara yang mati, dan pohon hijau di antara pohon kering.”",
    highlights: [
      { left: 51.0, top: 28.0, width: 24.4, height: 30.0, triggerSec: 436.15, durationSec: 2.25 },
      { left: 29.8, top: 28.0, width: 21.2, height: 30.0, triggerSec: 438.9, durationSec: 2.25 },
      { left: 11.4, top: 28.0, width: 18.4, height: 30.0, triggerSec: 441.65, durationSec: 2.0 },
      { left: 0.3, top: 28.0, width: 11.1, height: 30.0, triggerSec: 443.9, durationSec: 1.5 },
      { left: 67.2, top: 60.0, width: 32.5, height: 28.0, triggerSec: 445.65, durationSec: 2.75 },
    ],
  },
} satisfies Record<string, KitabAsset>;

/** All 10 authentic kitab covers shown in the closing 5×2 gallery */
export const SM_KITAB_GALLERY: KitabAsset[] = [
  SM_KITAB.maraghi,
  SM_KITAB.bajuri,
  SM_KITAB.fatawaKubra,
  SM_KITAB.tuhfah,
  SM_KITAB.majmu,
  SM_KITAB.nihayah,
  SM_KITAB.muslim,
  SM_KITAB.syarhMuslim,
  SM_KITAB.lathaif,
  SM_KITAB.ihya,
];

export const SM_SCENES = {
  scene0: { id: "Scene0Hook", startSec: 0.0, endSec: 29.04 },
  scene1: { id: "Scene1Romawi", startSec: 29.04, endSec: 65.28 },
  scene2: { id: "Scene2Gregorius", startSec: 65.28, endSec: 126.14 },
  scene3: { id: "Scene3Kurma", startSec: 126.14, endSec: 197.42 },
  scene4: { id: "Scene4HukumPerayaan", startSec: 197.42, endSec: 320.2 },
  scene5: { id: "Scene5KalenderFikih", startSec: 320.2, endSec: 370.88 },
  scene6: { id: "Scene6IbadahLalai", startSec: 370.88, endSec: 468.62 },
  scene7: { id: "Scene7AmalanPraktis", startSec: 468.62, endSec: 503.88 },
  scene8: { id: "Scene8Ending", startSec: 503.88, endSec: 520.03 },
} as const;

/**
 * Subtitle strictly HIDDEN whenever Tasyjir, Arabic verse, Kitab showcase,
 * October 1582 grid, or checklist cards are visible.
 * Subtitle appears ONLY during pure animated illustration / hook / narrative moments.
 */
export const SM_NO_SUBTITLE_WINDOWS: Array<{ label: string; startSec: number; endSec: number }> = [
  { label: "s0_questions", startSec: 11.7, endSec: 29.04 },
  { label: "s1_tasyjir", startSec: 35.7, endSec: 65.28 },
  { label: "s2_drift_and_grid", startSec: 73.0, endSec: 126.14 },
  { label: "s3_senate_cards", startSec: 126.14, endSec: 148.4 },
  { label: "s3_maryam_arabic", startSec: 155.0, endSec: 173.9 },
  { label: "s3_season_cards", startSec: 182.3, endSec: 190.4 },
  { label: "s3_maraghi_kitab", startSec: 190.4, endSec: 197.42 },
  { label: "s4_all_cards_kitabs", startSec: 205.5, endSec: 320.2 },
  { label: "s5_all_tasyjir_kitabs", startSec: 327.2, endSec: 370.88 },
  { label: "s6_muslim_hadis", startSec: 382.6, endSec: 396.6 },
  { label: "s6_kitabs_chain", startSec: 396.6, endSec: 426.6 },
  { label: "s6_ihya_hadis_kitab", startSec: 433.8, endSec: 468.62 },
  { label: "s7_amalan_cards", startSec: 468.62, endSec: 503.88 },
  { label: "s8_ending", startSec: 503.88, endSec: 520.03 },
];

export const SM_SUBTITLE_KEYWORDS = new Set([
  "masehi",
  "romawi",
  "julius",
  "caesar",
  "julian",
  "kembang",
  "api",
  "terompet",
  "konvoi",
  "bakar-bakar",
  "indonesia",
  "kurma",
  "ruthab",
  "palestina",
  "agustus",
  "september",
  "hukum",
  "tasyabbuh",
  "kalender",
  "peluang",
  "emas",
  "ibadah",
  "lalai",
  "zikir",
  "al-ghazali",
]);

/** Key absolute-second triggers verified against new Tahun Baru Masehi.wav transcript.json */
export const SM_TRIGGERS = {
  s0Q1: 13.94,
  s0Q2: 16.98,
  s0Q3: 20.36,
  s0Q4: 22.9,
  s0Trace: 25.8,

  s1Romawi: 34.86,
  s1Caesar: 38.66,
  s1NoMasehi: 47.26,
  s1Dionysius: 56.02,
  s1Year1M: 63.64,

  s2ElevenMin: 74.42,
  s2TenDays: 83.62,
  s2Equinox: 86.44,
  s2BackTo11: 90.28,
  s2Easter: 94.62,
  s2Gregorius: 103.84,
  s2Oct4: 110.98,
  s2Jump: 112.98,
  s2Oct15: 114.46,
  s2Leap: 117.1,
  s2Gregorian: 124.56,

  s3NotJan1: 132.16,
  s3Senate: 137.28,
  s3Mismatch: 146.64,
  s3AyahLabel: 155.4,
  s3AyahStart: 158.8,
  s3AyahEnd: 164.75,
  s3Translation: 166.5,
  s3Ruthab: 175.4,
  s3AugSep: 180.84,
  s3MaraghiCard: 190.6,

  s4Overview: 205.72,
  s4Branch1: 213.94,
  s4HadisLabel: 226.74,
  s4HadisStart: 228.6,
  s4HadisEnd: 231.6,
  s4HadisTrans: 233.44,
  s4BajuriCard: 238.0,
  s4FatawaCard: 247.0,
  s4Branch2: 261.62,
  s4Fireworks: 265.92,
  s4Convoy: 268.54,
  s4Subuh: 271.1,
  s4Drunk: 273.32,
  s4Tabdzir: 282.18,
  s4TuhfahCard: 286.8,
  s4Branch3: 295.4,
  s4Allowed: 312.66,
  s4BetterDoa: 316.3,

  s5MajmuCard: 331.5,
  s5Tasyjir: 337.9,
  s5IbadahBranch: 341.78,
  s5IbadahItems: 343.8,
  s5IbadahBadge: 349.34,
  s5MuamalahBranch: 352.5,
  s5MuamalahItems: 353.96,
  s5MuamalahBadge: 355.6,
  s5NihayahCard: 358.2,
  s5Takeaway: 363.6,

  s6HadisLabel: 384.04,
  s6HadisStart: 386.2,
  s6HadisEnd: 389.6,
  s6HadisTrans: 391.2,
  s6MuslimCard: 396.7,
  s6SyarhMuslimCard: 402.4,
  s6LathaifCard: 414.3,
  s6GhazaliIntro: 426.82,
  s6IhyaAyahStart: 436.15,
  s6IhyaAyahEnd: 448.4,
  s6IhyaCard: 433.8,

  s7Step1: 474.42,
  s7Step2: 478.08,
  s7Step3: 483.0,
  s7Step4: 492.54,

  s8Point1: 506.98,
  s8Point2: 510.16,
  s8Point3: 514.8,
  s8Shelf: 514.8,
} as const;
