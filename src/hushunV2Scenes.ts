export const HUSHUN_V2_FPS = 30;
export const HUSHUN_V2_AUDIO_FILE = "audio/hushun-v2-narasi.wav";

/**
 * Durasi asli audio narasi (277,380 detik).
 * File audio yang ada TIDAK diubah.
 */
export const HUSHUN_V2_DURATION_SEC = 277.38;

/**
 * Pemotongan kalimat yang sudah ada pada <Audio /> (dipertahankan apa adanya).
 */
export const HUSHUN_V2_CUT_END_SEC = 261.6;
export const HUSHUN_V2_RESUME_START_SEC = 265.65;
export const HUSHUN_V2_CUT_END_FRAME = Math.round(HUSHUN_V2_CUT_END_SEC * HUSHUN_V2_FPS);
export const HUSHUN_V2_RESUME_START_FRAME = Math.round(HUSHUN_V2_RESUME_START_SEC * HUSHUN_V2_FPS);
export const HUSHUN_V2_CUT_FRAMES =
  HUSHUN_V2_RESUME_START_FRAME - HUSHUN_V2_CUT_END_FRAME;

export const HUSHUN_V2_EFFECTIVE_DURATION_SEC =
  HUSHUN_V2_DURATION_SEC - HUSHUN_V2_CUT_FRAMES / HUSHUN_V2_FPS;
export const HUSHUN_V2_TOTAL_FRAMES =
  Math.ceil(HUSHUN_V2_DURATION_SEC * HUSHUN_V2_FPS) - HUSHUN_V2_CUT_FRAMES;

export const HUSHUN_V2_COLORS = {
  paperBg: "#F5EFE6",
  ink: "#1E1E1E",
  accent: "#B85D43", // Muted Terracotta
  secondary: "#4A5D6E", // Slate Blue-Gray
  gold: "#D4B475", // Classical gold frame border
  highlighter: "#FFDC36", // Single-layer multiply stabilo
  ivory: "rgba(255, 253, 248, 0.94)",
  border: "#D6CCC2",
} as const;

/**
 * Enam ilustrasi 9:16 editorial seragam (kertas krem kusut #F5EFE6, tinta arang #1E1E1E,
 * aksen terracotta #B85D43 & biru abu #4A5D6E) — menggantikan seluruh gambar kecil lama.
 */
export const HUSHUN_V2_ART = {
  earthOcean: "images/hushun/01_bumi_ombak_tenang.jpg",
  twoEarths: "images/hushun/03_perbandingan_bumi.jpg",
  buildings: "images/hushun/08_gedung_kokoh.jpg",
  peopleLight: "images/hushun/11_manusia_cahaya.jpg",
  solarSystem: "images/hushun/10_tata_surya.jpg",
  skyDome: "images/hushun/extra_01_langit_kubah.jpg",
  sundial: "images/hushun/extra_02_jam_matahari.jpg",
  pendulum: "images/hushun/extra_03_pendulum_inersia.jpg",
  oceanLayers: "images/hushun/extra_04_lapisan_samudra.jpg",
} as const;

export type HushunV2SceneKind =
  | "hook"
  | "metode"
  | "divider"
  | "quran"
  | "hadith"
  | "whiteboard-inersia"
  | "whiteboard-keraguan"
  | "ghazali"
  | "kitab-88"
  | "kitab-89"
  | "tasyjir"
  | "kitab-90"
  | "hikmah"
  | "closing";

export interface HighlightRect {
  /** Persen dari kiri scan ibarot hasil crop scan.cjs */
  leftPct: number;
  /** Persen dari atas scan ibarot hasil crop scan.cjs */
  topPct: number;
  /** Lebar stabilo (%) */
  widthPct: number;
  /** Tinggi stabilo (%) */
  heightPct: number;
  /** Detik mulai sapuan stabilo RTL (absolut) */
  startSec: number;
  /** Detik selesai sapuan stabilo RTL (absolut) */
  endSec: number;
}

export interface DividerInfo {
  number: string;
  title: string;
  subtitle?: string;
}

export interface ArabicCardInfo {
  arabic: string;
  caption: string;
  startSec: number;
  endSec: number;
  fontSize?: number;
}

export interface HushunV2SceneConfig {
  id: string;
  kind: HushunV2SceneKind;
  label: string;
  title: string;
  bgArt: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  durationInFrames: number;
  /** Path gambar ibarot hasil crop scan.cjs (lebar 968px) */
  ibarotImage?: string;
  /** Rasio lebar/tinggi asli ibarot agar highlight 100% presisi */
  ibarotAspect?: number;
  highlights?: HighlightRect[];
  divider?: DividerInfo;
  arabicCard?: ArabicCardInfo;
}

const f = (sec: number) => Math.round(sec * HUSHUN_V2_FPS);

const makeV2Scene = (
  base: Omit<HushunV2SceneConfig, "startFrame" | "durationInFrames">
): HushunV2SceneConfig => {
  const startFrame = f(base.startSec);
  const endFrame = f(base.endSec);
  return {
    ...base,
    startFrame,
    durationInFrames: Math.max(20, endFrame - startFrame),
  };
};

/**
 * 17 adegan disinkronkan dengan audio asli (src/subtitles.json).
 * Seluruh 5 kutipan kitab menggunakan hasil crop penuh 968px dari scan.cjs:
 * - kitab-tahafut-239-ibarot.png (Tahafut al-Falasifah Mas'alah 17, hlm. 239, baris 2–11)
 * - kitab-hlm88-ibarot.png (Al-Hushun al-Hamidiyyah hlm. 88, baris 14–19)
 * - kitab-hlm89-bantahan-ibarot.png (Al-Hushun al-Hamidiyyah hlm. 89, baris 5–7)
 * - kitab-hlm90-ibarot.png (Al-Hushun al-Hamidiyyah hlm. 90, baris 13–16)
 * - kitab-hlm89-hikmah-ibarot.png (Al-Hushun al-Hamidiyyah hlm. 89, baris 12–17)
 */
export const HUSHUN_V2_SCENES: HushunV2SceneConfig[] = [
  makeV2Scene({
    id: "01-hook",
    kind: "hook",
    label: "PEMBUKAAN • MISTERI FISIKA",
    title: "Kalau Bumi Berhenti,\nKenapa Laut Tak Tumpah?",
    bgArt: HUSHUN_V2_ART.earthOcean,
    startSec: 0,
    endSec: 20.8,
  }),

  makeV2Scene({
    id: "01b-metode",
    kind: "metode",
    label: "PENDAHULUAN • ALUR PEMBAHASAN",
    title: "Empat Pijakan\nMenjawab Pertanyaan Ini",
    bgArt: HUSHUN_V2_ART.skyDome,
    startSec: 20.8,
    endSec: 32.86,
  }),

  makeV2Scene({
    id: "02a-divider-quran",
    kind: "divider",
    label: "BAGIAN 01",
    title: "Ayat Al-Qur'an",
    bgArt: HUSHUN_V2_ART.solarSystem,
    startSec: 32.86,
    endSec: 36.6,
    divider: {
      number: "01",
      title: "Ayat Al-Qur'an",
      subtitle: "Pijakan paling dasar — QS. Yasin : 38",
    },
  }),

  // QS. Yasin: 38 — kartu Arab & terjemahan ditahan hingga bacaan Arab selesai (~46.85s)
  makeV2Scene({
    id: "02-quran",
    kind: "quran",
    label: "DALIL AL-QUR'AN • QS. YASIN : 38",
    title: "Matahari Berjalan\ndi Tempat Peredarannya",
    bgArt: HUSHUN_V2_ART.solarSystem,
    startSec: 36.6,
    endSec: 63.64,
    arabicCard: {
      arabic:
        "وَالشَّمْسُ تَجْرِي لِمُسْتَقَرٍّ لَّهَا ۚ ذَٰلِكَ تَقْدِيرُ الْعَزِيزِ الْعَلِيمِ",
      caption: "QS. Yasin : 38",
      startSec: 39.5,
      endSec: 54.0,
      fontSize: 44,
    },
  }),

  makeV2Scene({
    id: "03a-divider-hadith",
    kind: "divider",
    label: "BAGIAN 02",
    title: "Riwayat Hadis",
    bgArt: HUSHUN_V2_ART.sundial,
    startSec: 63.64,
    endSec: 66.85,
    divider: {
      number: "02",
      title: "Riwayat Hadis",
      subtitle: "HR. Ahmad dari sahabat Abu Hurairah ra.",
    },
  }),

  // Hadis Nabi Yusya' — terjemahan ditahan hingga ~77.8s
  makeV2Scene({
    id: "03-hadith",
    kind: "hadith",
    label: "RIWAYAT HADIS • NABI YUSYA' as.",
    title: "Matahari Ditahan\nuntuk Nabi Yusya' as.",
    bgArt: HUSHUN_V2_ART.sundial,
    startSec: 66.85,
    endSec: 94.94,
    arabicCard: {
      arabic:
        "إِنَّ الشَّمْسَ لَمْ تُحْبَسْ لِبَشَرٍ إِلَّا لِيُوشَعَ لَيَالِيَ سَارَ إِلَى بَيْتِ الْمَقْدِسِ",
      caption: "HR. Ahmad • Dari Abu Hurairah ra.",
      startSec: 70.1,
      endSec: 88.8,
      fontSize: 38,
    },
  }),

  makeV2Scene({
    id: "04-whiteboard-inersia",
    kind: "whiteboard-inersia",
    label: "FISIKA • HUKUM I NEWTON (INERSIA)",
    title: "Rotasi Bumi &\nHukum Kelembaman",
    bgArt: HUSHUN_V2_ART.pendulum,
    startSec: 94.94,
    endSec: 125.68,
  }),

  makeV2Scene({
    id: "05-whiteboard-keraguan",
    kind: "whiteboard-keraguan",
    label: "LOGIKA • SKENARIO KERAGUAN",
    title: "Asumsi Banjir Besar\nSaat Bumi Berhenti",
    bgArt: HUSHUN_V2_ART.oceanLayers,
    startSec: 125.68,
    endSec: 135.66,
  }),

  makeV2Scene({
    id: "06a-divider-ghazali",
    kind: "divider",
    label: "BAGIAN 03",
    title: "Imam Al-Ghazali",
    bgArt: HUSHUN_V2_ART.skyDome,
    startSec: 135.66,
    endSec: 139.2,
    divider: {
      number: "03",
      title: "Pandangan Imam Al-Ghazali",
      subtitle: "Tahafut al-Falasifah (hlm. 239) & Mi'yar al-'Ilm (hlm. 181)",
    },
  }),

  // Imam Al-Ghazali: Fase A (scan ibarot 968px Tahafut hlm. 239) -> Fase B (3 contoh ≠ tidak wajib)
  makeV2Scene({
    id: "06-ghazali",
    kind: "ghazali",
    label: "FONDASI AKIDAH • IMAM AL-GHAZALI",
    title: "Sebab & Akibat\nTidak Wajib Bersamaan",
    bgArt: HUSHUN_V2_ART.pendulum,
    startSec: 139.2,
    endSec: 166.36,
    ibarotImage: "images/hushun-v2/kitab-tahafut-239-ibarot.png",
    ibarotAspect: 364 / 244,
    highlights: [
      { leftPct: 0.82, topPct: 2.05, widthPct: 91.76, heightPct: 8.61, startSec: 146.54, endSec: 149.2 },
      { leftPct: 89.01, topPct: 12.70, widthPct: 10.16, heightPct: 6.56, startSec: 149.2, endSec: 150.1 },
      { leftPct: 1.65, topPct: 82.79, widthPct: 91.76, heightPct: 9.02, startSec: 150.1, endSec: 151.3 },
      { leftPct: 66.21, topPct: 92.21, widthPct: 32.97, heightPct: 7.79, startSec: 151.3, endSec: 152.0 },
    ],
  }),

  makeV2Scene({
    id: "07a-divider-jisr",
    kind: "divider",
    label: "BAGIAN 04",
    title: "Syaikh Husain Al-Jisr",
    bgArt: HUSHUN_V2_ART.earthOcean,
    startSec: 166.36,
    endSec: 169.5,
    divider: {
      number: "04",
      title: "Jawaban Syaikh Husain Al-Jisr",
      subtitle: "Kitab Al-Hushun al-Hamidiyyah",
    },
  }),

  // Al-Hushun al-Hamidiyyah Hlm. 88 (baris 14–19)
  makeV2Scene({
    id: "07-kitab-88",
    kind: "kitab-88",
    label: "BUKTI KITAB • AL-HUSHUN HLM. 88",
    title: "Yang Menggerakkan,\nMampu Menghentikan",
    bgArt: HUSHUN_V2_ART.solarSystem,
    startSec: 169.5,
    endSec: 184.6,
    ibarotImage: "images/hushun-v2/kitab-hlm88-ibarot.png",
    ibarotAspect: 351 / 143,
    highlights: [
      { leftPct: 0.85, topPct: 1.40, widthPct: 97.44, heightPct: 14.69, startSec: 171.6, endSec: 173.8 },
      { leftPct: 0.85, topPct: 18.18, widthPct: 97.72, heightPct: 12.59, startSec: 173.9, endSec: 176.0 },
      { leftPct: 1.14, topPct: 34.27, widthPct: 97.72, heightPct: 14.69, startSec: 176.1, endSec: 178.2 },
      { leftPct: 0.85, topPct: 50.35, widthPct: 97.72, heightPct: 13.29, startSec: 178.3, endSec: 180.4 },
      { leftPct: 0.85, topPct: 66.43, widthPct: 98.01, heightPct: 14.69, startSec: 180.5, endSec: 182.2 },
      { leftPct: 0.85, topPct: 84.62, widthPct: 98.29, heightPct: 12.59, startSec: 182.3, endSec: 184.0 },
    ],
  }),

  // Al-Hushun al-Hamidiyyah Hlm. 89 #1 (baris 5–7) — Salbu Harakatil Istimrar
  makeV2Scene({
    id: "08-kitab-89",
    kind: "kitab-89",
    label: "BUKTI KITAB • AL-HUSHUN HLM. 89",
    title: "Bantahan Inti:\nMencabut Kelembaman",
    bgArt: HUSHUN_V2_ART.oceanLayers,
    startSec: 184.6,
    endSec: 206.34,
    ibarotImage: "images/hushun-v2/kitab-hlm89-bantahan-ibarot.png",
    ibarotAspect: 344 / 74,
    highlights: [
      { leftPct: 0.58, topPct: 4.05, widthPct: 98.55, heightPct: 28.38, startSec: 194.0, endSec: 196.6 },
      { leftPct: 0.58, topPct: 37.84, widthPct: 98.84, heightPct: 25.68, startSec: 196.84, endSec: 201.8 },
      { leftPct: 32.56, topPct: 70.27, widthPct: 66.57, heightPct: 24.32, startSec: 202.0, endSec: 205.2 },
    ],
  }),

  // Bagan Tasyjir (03:26–03:43) — kunci tiap tahap persis ke ucapan narator!
  makeV2Scene({
    id: "09-tasyjir",
    kind: "tasyjir",
    label: "BANTAHAN INTI • BAGAN TASYJIR",
    title: "Mengapa Tidak Ada\nGelombang Tsunami?",
    bgArt: HUSHUN_V2_ART.earthOcean,
    startSec: 206.34,
    endSec: 223.78,
  }),

  // Al-Hushun al-Hamidiyyah Hlm. 90 (baris 13–16: فيقولون : طلعت / الشمس وغربت)
  makeV2Scene({
    id: "10-kitab-90",
    kind: "kitab-90",
    label: "BUKTI KITAB • AL-HUSHUN HLM. 90",
    title: "Bahasa Pengamatan\nManusia Sehari-hari",
    bgArt: HUSHUN_V2_ART.sundial,
    startSec: 223.78,
    endSec: 237.36,
    ibarotImage: "images/hushun-v2/kitab-hlm90-ibarot.png",
    ibarotAspect: 341 / 100,
    highlights: [
      { leftPct: 0.59, topPct: 26.0, widthPct: 29.33, heightPct: 24.0, startSec: 234.04, endSec: 235.1 },
      { leftPct: 72.14, topPct: 51.0, widthPct: 27.27, heightPct: 26.0, startSec: 235.12, endSec: 236.4 },
    ],
  }),

  // Kembali ke Hlm. 89 #2 (baris 12–17) -> HikmahTasyjirView mulai 252.0s
  makeV2Scene({
    id: "11-hikmah",
    kind: "hikmah",
    label: "KEMBALI KE HLM. 89 • HIKMAH MUKJIZAT",
    title: "Hikmah Agung\nLintas Generasi",
    bgArt: HUSHUN_V2_ART.skyDome,
    startSec: 237.36,
    endSec: 261.6,
    ibarotImage: "images/hushun-v2/kitab-hlm89-hikmah-ibarot.png",
    ibarotAspect: 345 / 141,
    highlights: [
      { leftPct: 1.16, topPct: 0.0, widthPct: 32.17, heightPct: 14.18, startSec: 250.0, endSec: 251.1 },
      { leftPct: 0.87, topPct: 17.73, widthPct: 97.97, heightPct: 13.48, startSec: 251.1, endSec: 252.0 },
      { leftPct: 0.87, topPct: 67.38, widthPct: 98.55, heightPct: 14.18, startSec: 252.0, endSec: 252.3 },
      { leftPct: 87.83, topPct: 86.52, widthPct: 11.30, heightPct: 13.48, startSec: 252.0, endSec: 252.3 },
    ],
  }),

  makeV2Scene({
    id: "12-closing",
    kind: "closing",
    label: "RUJUKAN UTAMA • TAMAT",
    title: "Sunnatullah &\nKendali Sang Pencipta",
    bgArt: HUSHUN_V2_ART.solarSystem,
    startSec: 261.6,
    endSec: HUSHUN_V2_EFFECTIVE_DURATION_SEC,
  }),
];
