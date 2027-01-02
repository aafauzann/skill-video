export const DH_CANVAS = {
  id: "DamHaji",
  width: 1080,
  height: 1920,
  fps: 30,
  defaultDurationSec: 397.32,
  defaultTotalFrames: Math.ceil(397.32 * 30),
} as const;

export const DH_AUDIO_FILE = "audio/Dam Haji.wav";
export const DH_TRANSCRIPT_FILE = "dam-haji/transcript.json";
export const DH_BG_PAPER = "images/bg_kertas_kosong.jpg";

export const DH_WATERMARK_TEXT = "a.afauzann";

export const DH_SFX = {
  whoosh: { src: "audio/sfx/whoosh.wav", volume: 0.15 },
  pop: { src: "audio/sfx/pop.wav", volume: 0.19 },
  cling: { src: "audio/sfx/cling.wav", volume: 0.16 },
  centang: { src: "audio/sfx/centang.wav", volume: 0.21 },
  tetot: { src: "audio/sfx/tetot.wav", volume: 0.15 },
} as const;

export const DH_COLORS = {
  paperBase: "#F7F4EE",
  paperCard: "#FDFCF9",
  paperMuted: "#EFEAE0",
  border: "#DDD6C7",
  primary: "#1E1D1B",
  primaryMuted: "#57524A",
  sage: "#2C5E4F",
  sageSoft: "#E3ECE8",
  gold: "#C8A96B",
  goldDeep: "#9C7332",
  goldSoft: "#F5EEE0",
  stabilo: "#FFDC36",
  terracotta: "#A3482C",
  brick: "#8C3B32",
  brickSoft: "#F7ECEA",
  slate: "#374957",
} as const;

export const DH_SAFE = {
  left: 72,
  right: 72,
  top: 132,
  bottom: 280,
} as const;

export const DH_SCENES = {
  scene0: { startSec: 0, endSec: 64.0 },
  scene1: { startSec: 64.0, endSec: 147.48 },
  scene2: { startSec: 147.48, endSec: 226.56 },
  scene3: { startSec: 226.56, endSec: 294.32 },
  scene4: { startSec: 294.32, endSec: 369.46 },
  scene5: { startSec: 369.46, endSec: 397.32 },
} as const;

export const DH_TRIGGERS = {
  // Scene 0: Hook & Fatwa Dar al-Ifta'
  s0DamHaji: 15.68,
  s0Fatwa: 28.84,
  s0KaidahStart: 35.26,
  s0KaidahEnd: 37.3,
  s0KaidahTrans: 37.56,
  s0BunyanStart: 43.08,
  s0BunyanEnd: 45.2,
  s0BunyanTrans: 45.68,
  s0Question: 51.74,

  // Scene 1: Bagian 1 — Aturan Dasar & Pembedaan Konsep
  s1Quran: 70.08,
  s1MaidahStart: 74.26,
  s1MaidahEnd: 75.85,
  s1MaidahTrans: 76.22,
  s1HajjStart: 81.2,
  s1HajjEnd: 83.24,
  s1HajjTrans: 83.62,
  s1Kasyaf1: 88.58,
  s1Kasyaf1L1Start: 92.44,
  s1Kasyaf1L1End: 95.82,
  s1Kasyaf1L2Start: 95.9,
  s1Kasyaf1L2End: 97.36,
  s1Kasyaf2Start: 100.34,
  s1Kasyaf2L1End: 103.2,
  s1Kasyaf2L2Start: 103.56,
  s1Kasyaf2L2End: 105.76,
  s1Kasyaf2Trans: 106.56,
  s1Kasyaf535: 114.78,
  s1Kasyaf535L1Start: 119.9,
  s1Kasyaf535L1End: 123.1,
  s1Kasyaf535L2Start: 123.28,
  s1Kasyaf535L2End: 125.84,
  s1TigaHal: 126.66,
  s1Poin1: 129.44,
  s1Poin2: 132.34,
  s1Poin3: 136.12,
  s1TempatSama: 145.28,

  // Scene 2: Bagian 2 — Kapan Boleh Pindah & Uji Realita
  s2KasyafUzur: 156.04,
  s2KasyafUzurL1Start: 159.56,
  s2KasyafUzurL1End: 162.8,
  s2KasyafUzurL2Start: 162.9,
  s2KasyafUzurL2End: 165.5,
  s2Mathalib: 166.06,
  s2MathalibL1Start: 172.8,
  s2MathalibL1End: 174.3,
  s2MathalibL2Start: 174.44,
  s2MathalibL2End: 176.8,
  s2MathalibL3Start: 177.08,
  s2MathalibL3End: 178.08,
  s2MathalibL4Start: 178.48,
  s2MathalibL4End: 179.88,
  s2WakilNote: 180.56,
  s2Realita: 184.48,
  s2Modern: 192.92,
  s2Modern1: 194.46,
  s2Modern2: 196.66,
  s2Modern3: 197.84,
  s2Inshaf: 204.68,
  s2InshafL1Start: 209.02,
  s2InshafL1End: 211.88,
  s2InshafL2Start: 212.14,
  s2InshafL2End: 214.0,
  s2InshafNote: 218.4,

  // Scene 3: Bagian 3 — Membongkar Celah Talfiq Madzhab
  s3Intro: 230.5,
  s3Dusuqi: 236.62,
  s3Durar: 245.76,
  s3DurarL1Start: 249.44,
  s3DurarL1End: 251.6,
  s3DurarL2Start: 251.98,
  s3DurarL2End: 253.3,
  s3DurarL3Start: 253.48,
  s3DurarL3End: 255.52,
  s3DurarL4Start: 255.8,
  s3DurarL4End: 257.64,
  s3DurarBadge: 262.62,
  s3Busyral: 265.86,
  s3BusyralL1Start: 270.88,
  s3BusyralL1End: 273.38,
  s3BusyralL2Start: 273.64,
  s3BusyralL2End: 276.24,
  s3Lajnah: 276.6,
  s3LajnahL1Start: 282.8,
  s3LajnahL1End: 285.4,
  s3LajnahL2Start: 285.5,
  s3LajnahL2End: 287.82,
  s3Simpulan: 288.34,

  // Scene 4: Bagian 4 — Menguji Dalil & Meneladani Nabi
  s4Intro: 297.98,
  s4Uji1: 301.64,
  s4Buhuti460: 305.4,
  s4Buhuti460Start: 311.22,
  s4Buhuti460End: 314.2,
  s4Buhuti460Note: 314.9,
  s4Uji2: 321.2,
  s4ZailaiL1Start: 323.06,
  s4ZailaiL1End: 325.58,
  s4ZailaiL2Start: 325.94,
  s4ZailaiL2End: 328.0,
  s4ZailaiKitab: 328.08,
  s4GharibStamp: 334.92,
  s4Mawardi: 342.1,
  s4IjmaStamp: 352.82,
  s4Nabi: 354.02,
  s4AbiYala: 361.36,
  s4Unta100: 365.66,

  // Scene 5: Penutup
  s5Prinsip: 372.0,
  s5Taabbudi: 380.04,
  s5Check1: 387.14,
  s5Check2: 390.9,
  s5Check3: 392.38,
  s5Closing: 395.58,
} as const;

/**
 * Subtitle strictly HIDDEN whenever kitab text cards, tasyjir, comparison cards,
 * stamps, or closing gallery are displayed. Active ONLY on pure illustration/hook beats.
 */
export const DH_NO_SUBTITLE_WINDOWS: Array<{ startSec: number; endSec: number }> = [
  { startSec: 28.8, endSec: 64.0 },
  { startSec: 70.0, endSec: 147.48 },
  { startSec: 155.8, endSec: 226.56 },
  { startSec: 236.5, endSec: 294.32 },
  { startSec: 301.5, endSec: 369.46 },
  { startSec: 372.0, endSec: 398.0 },
];

export const DH_SUBTITLE_KEYWORDS = new Set([
  "daging",
  "dam",
  "haji",
  "haram",
  "fatwa",
  "syariat",
  "uzur",
  "wakil",
  "talfiq",
  "dalil",
  "ijmak",
  "taabudi",
  "nabi",
  "idul",
  "adha",
]);

export interface DHKitabMeta {
  id: string;
  arabicTitle: string;
  latinTitle: string;
  author: string;
  color: string;
}

export const DH_KITAB_GALLERY: DHKitabMeta[] = [
  {
    id: "kasyaf",
    arabicTitle: "كشاف القناع",
    latinTitle: "Kasyaf al-Qina'",
    author: "Al-Buhuti (w. 1051 H)",
    color: "#1F4438",
  },
  {
    id: "mathalib",
    arabicTitle: "مطالب أولي النهى",
    latinTitle: "Mathalib Uli an-Nuha",
    author: "Ar-Ruhaibani (w. 1243 H)",
    color: "#2C4257",
  },
  {
    id: "inshaf",
    arabicTitle: "الإنصاف",
    latinTitle: "Al-Inshaf",
    author: "Al-Mardawi (w. 885 H)",
    color: "#4B352A",
  },
  {
    id: "dusuqi",
    arabicTitle: "حاشية الدسوقي",
    latinTitle: "Hasyiyah ad-Dusuqi",
    author: "Ad-Dusuqi (w. 1230 H)",
    color: "#5C2F2B",
  },
  {
    id: "durar",
    arabicTitle: "الدرر البهية",
    latinTitle: "Ad-Durar al-Bahiyyah",
    author: "Syaikh Usamah",
    color: "#3A3E59",
  },
  {
    id: "busyral",
    arabicTitle: "بشرى الكريم",
    latinTitle: "Busyral Karim",
    author: "Syaikh Sa'id Ba'asyin",
    color: "#254E46",
  },
  {
    id: "lajnah",
    arabicTitle: "فتاوى اللجنة الدائمة",
    latinTitle: "Fatawa al-Lajnah",
    author: "Al-Lajnah ad-Da'imah",
    color: "#3D4F3C",
  },
  {
    id: "zailai",
    arabicTitle: "تخريج الكشاف",
    latinTitle: "Takhrij al-Kasysyaf",
    author: "Imam az-Zaila'i (w. 762 H)",
    color: "#613630",
  },
  {
    id: "hawi",
    arabicTitle: "الحاوي الكبير",
    latinTitle: "Al-Hawi al-Kabir",
    author: "Imam al-Mawardi (w. 450 H)",
    color: "#2E3B4E",
  },
  {
    id: "abiyala",
    arabicTitle: "مسند أبي يعلى",
    latinTitle: "Musnad Abi Ya'la",
    author: "Abu Ya'la al-Maushili",
    color: "#4D422C",
  },
];
