export const SM_CANVAS = {
  id: "SejarahMasehi",
  width: 1080,
  height: 1920,
  fps: 30,
  defaultDurationSec: 378.47,
  defaultTotalFrames: Math.ceil(378.47 * 30),
} as const;

export const SM_AUDIO_FILE = "audio/tahun baru.wav";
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

/** Unified palette aligned with 2d-edukasi.md + editorial kitab highlights */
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
  // Aliases kept compatible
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
  author: string;
  coverSrc: string;
  scanSrc: string;
  scanWidth: number;
  scanHeight: number;
  label: string;
  caption: string; // concise Indonesian takeaway shown inside manuscript card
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
      { left: 0.47, top: 42.11, width: 7.55, height: 15.79, triggerSec: 180.5, durationSec: 0.35 },
      { left: 82.78, top: 60.53, width: 16.27, height: 15.79, triggerSec: 180.85, durationSec: 0.5 },
      { left: 61.79, top: 81.58, width: 37.26, height: 15.79, triggerSec: 181.6, durationSec: 0.9 },
    ],
  },
  fathulBari: {
    id: "fathulBari",
    title: "Fath Al-Bari",
    author: "Ibnu Hajar Al-Asqalani",
    coverSrc: "sejarah-masehi/kitab/sampul_fathul_bari.jpg",
    scanSrc: "sejarah-masehi/kitab/crop_fathul_bari_11_511.png",
    scanWidth: 816,
    scanHeight: 352,
    label: "Juz 11, Hlm. 511–512",
    caption:
      "“Hijrah memisahkan hak dan batil — lalu Umar r.a. menetapkan awal tahun dari Muharram.”",
    highlights: [
      { left: 25.0, top: 47.16, width: 45.34, height: 14.2, triggerSec: 213.6, durationSec: 0.95 },
      { left: 1.47, top: 62.5, width: 41.67, height: 14.2, triggerSec: 216.2, durationSec: 0.8 },
      { left: 58.82, top: 86.36, width: 39.22, height: 13.07, triggerSec: 217.1, durationSec: 0.7 },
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
      "“Penanggalan bulan Persia/Romawi boleh karena jelas; namun menautkan ke hari raya agama lain tidak sah.”",
    highlights: [
      { left: 25.69, top: 1.74, width: 68.35, height: 17.39, triggerSec: 232.1, durationSec: 0.95 },
      { left: 26.15, top: 77.39, width: 67.89, height: 19.13, triggerSec: 233.6, durationSec: 0.95 },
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
      { left: 5.69, top: 1.64, width: 54.03, height: 32.79, triggerSec: 251.4, durationSec: 0.95 },
      { left: 26.6, top: 65.57, width: 59.6, height: 32.79, triggerSec: 252.9, durationSec: 0.95 },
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
      "“Turut serta menyerupai atau merayakan hari raya keagamaan non-Muslim termasuk maksiat (ta'zir).”",
    highlights: [
      { left: 4.89, top: 2.08, width: 44.89, height: 22.92, triggerSec: 282.8, durationSec: 0.9 },
      { left: 6.44, top: 70.83, width: 36.89, height: 22.92, triggerSec: 284.4, durationSec: 1.0 },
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
      "“Seorang hamba yang tekun beribadah di tengah kelalaian manusia dapat menjadi sebab tertolaknya bala.”",
    highlights: [
      { left: 0.94, top: 1.79, width: 22.41, height: 24.11, triggerSec: 350.8, durationSec: 0.5 },
      { left: 73.35, top: 27.68, width: 25.24, height: 23.21, triggerSec: 351.3, durationSec: 0.6 },
      { left: 0.94, top: 51.79, width: 83.96, height: 23.21, triggerSec: 353.0, durationSec: 1.05 },
    ],
  },
} satisfies Record<string, KitabAsset>;

export const SM_KITAB_LIST: KitabAsset[] = [
  SM_KITAB.maraghi,
  SM_KITAB.fathulBari,
  SM_KITAB.majmu,
  SM_KITAB.nihayah,
  SM_KITAB.bajuri,
  SM_KITAB.lathaif,
];

export const SM_EXTRA_COVERS = {
  muslim: "sejarah-masehi/kitab/sampul_muslim.jpg",
} as const;

export const SM_SCENES = {
  scene0: { id: "Scene0Hook", startSec: 0.0, endSec: 20.26 },
  scene1: { id: "Scene1Romawi", startSec: 20.26, endSec: 55.26 },
  scene2: { id: "Scene2Gregorius", startSec: 55.26, endSec: 115.16 },
  scene3: { id: "Scene3Kurma", startSec: 115.16, endSec: 184.06 },
  scene4: { id: "Scene4Hijriah", startSec: 184.06, endSec: 219.96 },
  scene5: { id: "Scene5TasyjirFikih", startSec: 219.96, endSec: 255.32 },
  scene6: { id: "Scene6Tasyabbuh", startSec: 255.32, endSec: 302.18 },
  scene7: { id: "Scene7IbadahLalai", startSec: 302.18, endSec: 362.24 },
  scene8: { id: "Scene8Ending", startSec: 362.24, endSec: 378.47 },
} as const;

/**
 * Windows where bottom subtitle MUST BE HIDDEN because the viewer is already
 * reading a Tasyjir tree, Arabic verse, full-width Kitab card, or checklist!
 * Subtitle shows ONLY during pure animated illustration / narrative moments.
 */
export const SM_NO_SUBTITLE_WINDOWS: Array<{ label: string; startSec: number; endSec: number }> = [
  // Scene 0: Hook title cards visible when questions appear (keep subtitle only during opening sentence 0..8.1s)
  { label: "s0_questions", startSec: 8.1, endSec: 20.26 },
  // Scene 1: Tasyjir timeline (subtitle runs during pure sundial intro 20.26..26.5s)
  { label: "s1_tasyjir", startSec: 26.5, endSec: 55.26 },
  // Scene 2: Drift stats & Oct 1582 leap calendar (subtitle runs during pure orbit intro 55.26..63.6s)
  { label: "s2_stats_leap", startSec: 63.6, endSec: 115.16 },
  // Scene 3: Comparison cards, QS. Maryam:25 Arabic, Maraghi Kitab card (subtitle runs during pure swaying palm 161.2..169.3s)
  { label: "s3_intro_cmp", startSec: 119.5, endSec: 136.2 },
  { label: "s3_maryam_ayah", startSec: 142.4, endSec: 161.2 },
  { label: "s3_season_cmp", startSec: 169.3, endSec: 177.8 },
  { label: "s3_maraghi_kitab", startSec: 177.8, endSec: 184.06 },
  // Scene 4: QS. At-Taubah:36 Arabic, Fath Al-Bari Kitab card & mini-tasyjir (subtitle runs during pure Hilal night sky 197.8..209.4s)
  { label: "s4_attaubah_ayah", startSec: 186.8, endSec: 197.8 },
  { label: "s4_fath_and_tasyjir", startSec: 209.4, endSec: 219.96 },
  // Scene 5: Full Tasyjir Fikih + Al-Majmu' + Nihayat Al-Muhtaj (no subtitle except brief question 220..227.5s)
  { label: "s5_all_tasyjir_kitab", startSec: 227.5, endSec: 255.32 },
  // Scene 6: HR. Abu Dawud Arabic, Bajuri Kitab card & split barrier (subtitle runs during pure animated scale 255.3..267.4s)
  { label: "s6_hadis", startSec: 267.4, endSec: 277.8 },
  { label: "s6_bajuri_kitab", startSec: 279.6, endSec: 289.2 },
  { label: "s6_barrier", startSec: 289.2, endSec: 302.18 },
  // Scene 7: HR. Muslim Arabic, Latha'if Kitab card & 3 benefit nodes (subtitle runs during pure night lantern 302.2..321.2s and Nawawi commentary 334.6..348.5s)
  { label: "s7_hadis", startSec: 321.2, endSec: 334.6 },
  { label: "s7_lathaif_and_nodes", startSec: 348.5, endSec: 362.24 },
  // Scene 8: Checklist & 6 kitab covers
  { label: "s8_ending", startSec: 362.24, endSec: 378.47 },
];

export const SM_SUBTITLE_KEYWORDS = new Set([
  "masehi",
  "romawi",
  "julius",
  "caesar",
  "julian",
  "dionysius",
  "exiguus",
  "januari",
  "isa",
  "kurma",
  "ruthab",
  "palestina",
  "musim",
  "panas",
  "agustus",
  "september",
  "hijriah",
  "qamariyah",
  "ibadah",
  "tasyabbuh",
  "zikir",
  "al-qur'an",
  "muhasabah",
  "salat",
  "malam",
  "peluang",
  "emas",
  "an-nawawi",
  "lalai",
]);

/** Key absolute-second triggers verified against transcript.json */
export const SM_TRIGGERS = {
  s0Title: 8.22,
  s0Jan1: 13.96,
  s0Trace: 17.62,

  s1Romawi: 24.96,
  s1Caesar: 26.88,
  s1JulianDays: 33.42,
  s1NoMasehi: 37.32,
  s1Dionysius: 45.86,
  s1Year1M: 53.42,

  s2ElevenMin: 64.04,
  s2TenDays: 74.18,
  s2Equinox: 77.16,
  s2BackTo11: 80.78,
  s2Easter: 85.26,
  s2Gregorius: 93.76,
  s2Oct4: 100.24,
  s2Jump: 102.46,
  s2Oct15: 103.22,
  s2Leap: 106.5,
  s2Gregorian: 113.54,

  s3NotJan1: 119.74,
  s3Senate: 124.12,
  s3Mismatch: 134.12,
  s3AyahLabel: 142.84,
  s3AyahStart: 145.6,
  s3AyahEnd: 153.4,
  s3Translation: 154.44,
  s3Ruthab: 161.6,
  s3AugSep: 168.0,
  s3NotWinter: 169.66,
  s3MaraghiCard: 178.0,

  s4AyahLabel: 187.16,
  s4AyahStart: 190.2,
  s4AyahEnd: 197.7,
  s4Translation: 198.74,
  s4Qamariyah: 207.78,
  s4UmarCard: 209.64,
  s4Hijrah: 214.74,
  s4TasyjirStart: 215.2,
  s4Muharram: 218.54,

  s5Syafii: 227.98,
  s5MajmuCard: 229.6,
  s5IbadahBranch: 235.8,
  s5IbadahItems: 237.36,
  s5IbadahBadge: 241.42,
  s5MuamalahBranch: 244.4,
  s5MuamalahItems: 246.02,
  s5MuamalahBadge: 249.6,
  s5NihayahCard: 250.2,

  s6Boundary: 256.74,
  s6Tasyabbuh: 260.02,
  s6HadisLabel: 267.64,
  s6HadisStart: 269.1,
  s6HadisEnd: 272.45,
  s6Translation: 273.4,
  s6BajuriCard: 279.8,
  s6Split: 289.4,
  s6Avoid: 300.72,

  s7Opportunity: 308.72,
  s7Acts: 312.76,
  s7HadisLabel: 322.74,
  s7HadisStart: 324.5,
  s7HadisEnd: 328.4,
  s7Translation: 329.44,
  s7Nawawi: 334.8,
  s7LathaifCard: 348.7,
  s7NodesStart: 355.0,
  s7Loved: 355.52,
  s7Sincere: 357.56,
  s7Refusal: 360.4,

  s8Point1: 364.74,
  s8Point2: 368.26,
  s8Point3: 372.14,
  s8Point4: 373.28,
  s8Shelf: 374.0,
} as const;
