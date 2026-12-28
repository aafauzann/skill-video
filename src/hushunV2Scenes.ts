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
  ink: "#1E1E1E",
  accent: "#B85D43", // Muted Terracotta
  secondary: "#4A5D6E", // Slate Blue-Gray
  highlighter: "rgba(255, 224, 102, 0.52)",
  ivory: "rgba(255, 252, 245, 0.94)",
  border: "#D6CCC2",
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
  /** Persen dari kiri halaman kitab hasil crop */
  leftPct: number;
  /** Persen dari atas halaman kitab hasil crop */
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
  startSec: number;
  endSec: number;
  startFrame: number;
  durationInFrames: number;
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
 * 17 adegan disinkronkan dengan audio yang ada (src/subtitles.json).
 * Menggunakan scan digital baru:
 * - kitab_tahafut_239.png (Imam Al-Ghazali, Tahafut al-Falasifah Mas'alah 17, Hlm. 239)
 * - kitab_hlm_88.png (Al-Hushun al-Hamidiyyah, Hlm. 88)
 * - kitab_hlm_89.png (Al-Hushun al-Hamidiyyah, Hlm. 89)
 * - kitab_hlm_90.png (Al-Hushun al-Hamidiyyah, Hlm. 90)
 */
export const HUSHUN_V2_SCENES: HushunV2SceneConfig[] = [
  makeV2Scene({
    id: "01-hook",
    kind: "hook",
    label: "Hukum Kelembaman & Mukjizat",
    startSec: 0,
    endSec: 20.8,
  }),

  makeV2Scene({
    id: "01b-metode",
    kind: "metode",
    label: "Metode Pembahasan",
    startSec: 20.8,
    endSec: 32.86,
  }),

  makeV2Scene({
    id: "02a-divider-quran",
    kind: "divider",
    label: "Bagian 01",
    startSec: 32.86,
    endSec: 36.6,
    divider: {
      number: "01",
      title: "Ayat Al-Qur'an",
      subtitle: "Pijakan paling dasar — QS. Yasin : 38",
    },
  }),

  // QS. Yasin: 38 — kartu Arab di bawah mushaf; terjemahan ditahan hingga bacaan Arab selesai (~46.85s)
  makeV2Scene({
    id: "02-quran",
    kind: "quran",
    label: "Dalil Al-Qur'an • QS. Yasin: 38",
    startSec: 36.6,
    endSec: 63.64,
    arabicCard: {
      arabic:
        "وَالشَّمْسُ تَجْرِي لِمُسْتَقَرٍّ لَّهَا ۚ ذَٰلِكَ تَقْدِيرُ الْعَزِيزِ الْعَلِيمِ",
      caption: "QS. Yasin : 38",
      startSec: 39.5,
      endSec: 54.0,
      fontSize: 40,
    },
  }),

  makeV2Scene({
    id: "03a-divider-hadith",
    kind: "divider",
    label: "Bagian 02",
    startSec: 63.64,
    endSec: 66.85,
    divider: {
      number: "02",
      title: "Riwayat Hadis",
      subtitle: "HR. Ahmad dari sahabat Abu Hurairah ra.",
    },
  }),

  // Hadis Nabi Yusya' — kartu Arab di atas Baitul Maqdis; terjemahan ditahan hingga ~77.8s
  makeV2Scene({
    id: "03-hadith",
    kind: "hadith",
    label: "Riwayat Nabi Yusya' bin Nun as.",
    startSec: 66.85,
    endSec: 94.94,
    arabicCard: {
      arabic:
        "إِنَّ الشَّمْسَ لَمْ تُحْبَسْ لِبَشَرٍ إِلَّا لِيُوشَعَ لَيَالِيَ سَارَ إِلَى بَيْتِ الْمَقْدِسِ",
      caption: "HR. Ahmad • Dari Abu Hurairah ra.",
      startSec: 70.1,
      endSec: 88.8,
      fontSize: 36,
    },
  }),

  makeV2Scene({
    id: "04-whiteboard-inersia",
    kind: "whiteboard-inersia",
    label: "Astronomi & Hukum I Newton",
    startSec: 94.94,
    endSec: 125.68,
  }),

  makeV2Scene({
    id: "05-whiteboard-keraguan",
    kind: "whiteboard-keraguan",
    label: "Papan Tulis • Skenario Keraguan",
    startSec: 125.68,
    endSec: 135.66,
  }),

  makeV2Scene({
    id: "06a-divider-ghazali",
    kind: "divider",
    label: "Bagian 03",
    startSec: 135.66,
    endSec: 139.2,
    divider: {
      number: "03",
      title: "Pandangan Imam Al-Ghazali",
      subtitle: "Tahafut al-Falasifah (hlm. 239) & Mi'yar al-'Ilm (hlm. 181)",
    },
  }),

  // Imam Al-Ghazali: Fase A (kitab_tahafut_239.png baris 1–2 & 8–9) -> Fase B (3 contoh ≠ tidak wajib)
  makeV2Scene({
    id: "06-ghazali",
    kind: "ghazali",
    label: "Imam Al-Ghazali • Tahafut al-Falasifah Hlm. 239",
    startSec: 139.2,
    endSec: 166.36,
    highlights: [
      { leftPct: 10, topPct: 11.8, widthPct: 86, heightPct: 4.5, startSec: 141.4, endSec: 143.8 },
      { leftPct: 10, topPct: 16.3, widthPct: 86, heightPct: 4.2, startSec: 143.9, endSec: 146.0 },
      { leftPct: 10, topPct: 45.8, widthPct: 86, heightPct: 4.5, startSec: 146.6, endSec: 149.0 },
      { leftPct: 10, topPct: 50.2, widthPct: 86, heightPct: 4.5, startSec: 149.1, endSec: 151.4 },
    ],
  }),

  makeV2Scene({
    id: "07a-divider-jisr",
    kind: "divider",
    label: "Bagian 04",
    startSec: 166.36,
    endSec: 169.5,
    divider: {
      number: "04",
      title: "Jawaban Syaikh Husain Al-Jisr",
      subtitle: "Kitab Al-Hushun al-Hamidiyyah",
    },
  }),

  // Al-Hushun al-Hamidiyyah Hlm. 88 (baris 13–18)
  makeV2Scene({
    id: "07-kitab-88",
    kind: "kitab-88",
    label: "Al-Hushun al-Hamidiyyah • Hlm. 88",
    startSec: 169.5,
    endSec: 184.6,
    highlights: [
      { leftPct: 8, topPct: 62.0, widthPct: 84, heightPct: 4.8, startSec: 171.6, endSec: 173.8 },
      { leftPct: 8, topPct: 67.2, widthPct: 84, heightPct: 4.8, startSec: 173.9, endSec: 176.0 },
      { leftPct: 8, topPct: 72.4, widthPct: 84, heightPct: 4.8, startSec: 176.1, endSec: 178.2 },
      { leftPct: 8, topPct: 77.6, widthPct: 84, heightPct: 4.8, startSec: 178.3, endSec: 180.4 },
      { leftPct: 8, topPct: 82.8, widthPct: 84, heightPct: 4.8, startSec: 180.5, endSec: 182.2 },
      { leftPct: 8, topPct: 87.8, widthPct: 84, heightPct: 4.8, startSec: 182.3, endSec: 184.0 },
    ],
  }),

  // Al-Hushun al-Hamidiyyah Hlm. 89 #1 (baris 4–6)
  makeV2Scene({
    id: "08-kitab-89",
    kind: "kitab-89",
    label: "Bantahan Inti • Hlm. 89",
    startSec: 184.6,
    endSec: 206.34,
    highlights: [
      { leftPct: 8, topPct: 30.8, widthPct: 84, heightPct: 4.5, startSec: 193.0, endSec: 196.4 },
      { leftPct: 8, topPct: 35.8, widthPct: 84, heightPct: 4.5, startSec: 196.5, endSec: 200.2 },
      { leftPct: 8, topPct: 40.8, widthPct: 84, heightPct: 4.5, startSec: 200.3, endSec: 203.8 },
    ],
  }),

  // Bagan Tasyjir (03:26–03:43) — kunci tiap tahap persis ke ucapan narator!
  makeV2Scene({
    id: "09-tasyjir",
    kind: "tasyjir",
    label: "Bagan Tasyjir • Ringkasan Logika",
    startSec: 206.34,
    endSec: 223.78,
  }),

  // Al-Hushun al-Hamidiyyah Hlm. 90 (baris 14–15: فيقولون : طلعت / الشمس وغربت)
  makeV2Scene({
    id: "10-kitab-90",
    kind: "kitab-90",
    label: "Bahasa Pengamatan • Hlm. 90",
    startSec: 223.78,
    endSec: 237.36,
    highlights: [
      { leftPct: 8, topPct: 75.5, widthPct: 26, heightPct: 4.6, startSec: 231.0, endSec: 233.2 },
      { leftPct: 71, topPct: 80.5, widthPct: 22, heightPct: 4.6, startSec: 233.4, endSec: 235.8 },
    ],
  }),

  // Kembali ke Hlm. 89 #2 (baris 11–16) -> 11_manusia_cahaya.jpg (~252s+)
  makeV2Scene({
    id: "11-hikmah",
    kind: "hikmah",
    label: "Kembali ke Hlm. 89 — Hikmah Mukjizat",
    startSec: 237.36,
    endSec: 261.6,
    highlights: [
      { leftPct: 8, topPct: 63.0, widthPct: 84, heightPct: 4.6, startSec: 240.2, endSec: 242.0 },
      { leftPct: 8, topPct: 68.0, widthPct: 84, heightPct: 4.6, startSec: 242.1, endSec: 244.0 },
      { leftPct: 8, topPct: 73.0, widthPct: 84, heightPct: 4.6, startSec: 244.1, endSec: 246.0 },
      { leftPct: 8, topPct: 78.0, widthPct: 84, heightPct: 4.6, startSec: 246.1, endSec: 248.0 },
      { leftPct: 8, topPct: 82.8, widthPct: 84, heightPct: 4.6, startSec: 248.1, endSec: 250.0 },
      { leftPct: 8, topPct: 87.5, widthPct: 84, heightPct: 4.6, startSec: 250.1, endSec: 252.0 },
    ],
  }),

  makeV2Scene({
    id: "12-closing",
    kind: "closing",
    label: "Kesimpulan Akhir",
    startSec: 261.6,
    endSec: HUSHUN_V2_EFFECTIVE_DURATION_SEC,
  }),
];
