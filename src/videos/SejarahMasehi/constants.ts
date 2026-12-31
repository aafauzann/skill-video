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
  whoosh: { src: "audio/sfx/whoosh.wav", volume: 0.15 },
  pop: { src: "audio/sfx/pop.wav", volume: 0.2 },
  cling: { src: "audio/sfx/cling.wav", volume: 0.15 },
  centang: { src: "audio/sfx/centang.wav", volume: 0.2 },
  tetot: { src: "audio/sfx/tetot.wav", volume: 0.15 },
} as const;

export const SM_COLORS = {
  paperBase: "#F6F1E7",
  paperCard: "#FCF9F2",
  primary: "#1E2A24",
  primaryMuted: "rgba(30, 42, 36, 0.72)",
  primarySoft: "rgba(30, 42, 36, 0.12)",
  gold: "#B38B4D",
  goldSoft: "rgba(179, 139, 77, 0.16)",
  goldHighlight: "rgba(179, 139, 77, 0.28)",
  olive: "#3A5A40",
  oliveSoft: "rgba(58, 90, 64, 0.12)",
  brick: "#8C3B32",
  brickSoft: "rgba(140, 59, 50, 0.12)",
} as const;

export const SM_SAFE = {
  left: 60,
  right: 60,
  top: 108,
  bottom: 210,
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
    label: "Tafsir Al-Maraghi, Juz 16, Hlm. 45",
    highlights: [
      { left: 0.47, top: 42.11, width: 7.55, height: 15.79, triggerSec: 179.9, durationSec: 0.35 },
      { left: 82.78, top: 60.53, width: 16.27, height: 15.79, triggerSec: 180.25, durationSec: 0.5 },
      { left: 61.79, top: 81.58, width: 37.26, height: 15.79, triggerSec: 181.26, durationSec: 0.9 },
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
    label: "Fath Al-Bari, Juz 11, Hlm. 511–512",
    highlights: [
      { left: 25.0, top: 47.16, width: 45.34, height: 14.2, triggerSec: 213.76, durationSec: 1.0 },
      { left: 1.47, top: 62.5, width: 41.67, height: 14.2, triggerSec: 217.92, durationSec: 0.8 },
      { left: 58.82, top: 86.36, width: 39.22, height: 13.07, triggerSec: 218.72, durationSec: 0.7 },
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
    label: "Al-Majmu', Juz 12, Hlm. 187",
    highlights: [
      { left: 25.69, top: 1.74, width: 68.35, height: 17.39, triggerSec: 232.38, durationSec: 1.0 },
      { left: 26.15, top: 77.39, width: 67.89, height: 19.13, triggerSec: 235.8, durationSec: 1.0 },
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
    label: "Nihayat Al-Muhtaj, Juz 4, Hlm. 191",
    highlights: [
      { left: 5.69, top: 1.64, width: 54.03, height: 32.79, triggerSec: 245.86, durationSec: 1.0 },
      { left: 26.6, top: 65.57, width: 59.6, height: 32.79, triggerSec: 249.96, durationSec: 1.0 },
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
    label: "Hasyiyah Al-Bajuri, Juz 2, Hlm. 234",
    highlights: [
      { left: 4.89, top: 2.08, width: 44.89, height: 22.92, triggerSec: 282.3, durationSec: 0.9 },
      { left: 6.44, top: 70.83, width: 36.89, height: 22.92, triggerSec: 284.08, durationSec: 1.0 },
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
    label: "Mukhtashar Latha'if Al-Ma'arif, Hlm. 52",
    highlights: [
      { left: 0.94, top: 1.79, width: 22.41, height: 24.11, triggerSec: 350.52, durationSec: 0.5 },
      { left: 73.35, top: 27.68, width: 25.24, height: 23.21, triggerSec: 351.04, durationSec: 0.6 },
      { left: 0.94, top: 51.79, width: 83.96, height: 23.21, triggerSec: 358.92, durationSec: 1.1 },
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

/**
 * Verified silence-delimited Arabic recitation windows (hide bottom subtitle).
 */
export const SM_ARABIC_WINDOWS: Array<{
  id: string;
  label: string;
  startSec: number;
  endSec: number;
}> = [
  { id: "maryam25", label: "QS. Maryam: 25", startSec: 145.6, endSec: 153.4 },
  { id: "attaubah36", label: "QS. At-Taubah: 36", startSec: 190.2, endSec: 197.7 },
  { id: "abudawud", label: "HR. Abu Dawud", startSec: 269.1, endSec: 272.45 },
  { id: "muslim", label: "HR. Muslim", startSec: 324.5, endSec: 328.4 },
];

export interface SceneTiming {
  id: string;
  startSec: number;
  endSec: number;
}

export const SM_SCENES: Record<
  | "scene0"
  | "scene1"
  | "scene2"
  | "scene3"
  | "scene4"
  | "scene5"
  | "scene6"
  | "scene7"
  | "scene8",
  SceneTiming
> = {
  scene0: { id: "Scene0Hook", startSec: 0.0, endSec: 20.26 },
  scene1: { id: "Scene1Romawi", startSec: 20.26, endSec: 55.26 },
  scene2: { id: "Scene2Gregorius", startSec: 55.26, endSec: 115.16 },
  scene3: { id: "Scene3Kurma", startSec: 115.16, endSec: 184.06 },
  scene4: { id: "Scene4Hijriah", startSec: 184.06, endSec: 219.96 },
  scene5: { id: "Scene5TasyjirFikih", startSec: 219.96, endSec: 255.32 },
  scene6: { id: "Scene6Tasyabbuh", startSec: 255.32, endSec: 302.18 },
  scene7: { id: "Scene7IbadahLalai", startSec: 302.18, endSec: 362.24 },
  scene8: { id: "Scene8Ending", startSec: 362.24, endSec: 378.47 },
};

export const SM_SUBTITLE_KEYWORDS = new Set([
  "masehi",
  "romawi",
  "julius",
  "caesar",
  "julian",
  "dionysius",
  "exiguus",
  "11",
  "menit",
  "10",
  "hari",
  "gregorius",
  "gregorian",
  "1582",
  "kabisat",
  "oktober",
  "januari",
  "isa",
  "maryam",
  "kurma",
  "ruthab",
  "agustus",
  "september",
  "al-maraghi",
  "hijriah",
  "qamariyah",
  "umar",
  "khaththab",
  "muharram",
  "hijrah",
  "syafi'i",
  "an-nawawi",
  "ar-ramli",
  "ibadah",
  "muamalah",
  "wajib",
  "boleh",
  "sah",
  "tasyabbuh",
  "al-bajuri",
  "haram",
  "muslim",
  "latha'if",
  "al-ma'arif",
  "hanbali",
  "ikhlas",
  "keikhlasan",
  "musibah",
  "zikir",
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
  s3MaraghiCard: 178.04,

  s4AyahLabel: 187.16,
  s4AyahStart: 190.2,
  s4AyahEnd: 197.7,
  s4Translation: 198.74,
  s4Qamariyah: 207.78,
  s4UmarCard: 209.64,
  s4Hijrah: 214.74,
  s4Muharram: 218.54,

  s5Syafii: 227.98,
  s5MajmuCard: 229.8,
  s5IbadahBranch: 233.9,
  s5IbadahItems: 237.36,
  s5IbadahBadge: 241.42,
  s5MuamalahBranch: 244.7,
  s5NihayahCard: 245.5,
  s5MuamalahItems: 246.02,
  s5MuamalahBadge: 251.64,

  s6Boundary: 256.74,
  s6Tasyabbuh: 260.02,
  s6HadisLabel: 267.64,
  s6HadisStart: 269.1,
  s6HadisEnd: 272.45,
  s6Translation: 273.4,
  s6BajuriCard: 280.76,
  s6Split: 290.32,
  s6Avoid: 300.72,

  s7Opportunity: 308.72,
  s7Acts: 312.76,
  s7HadisLabel: 322.74,
  s7HadisStart: 324.5,
  s7HadisEnd: 328.4,
  s7Translation: 329.44,
  s7Nawawi: 334.8,
  s7LathaifCard: 348.82,
  s7Loved: 355.52,
  s7Sincere: 357.56,
  s7Refusal: 360.4,

  s8Point1: 364.74,
  s8Point2: 368.26,
  s8Point3: 372.14,
  s8Point4: 373.28,
} as const;
