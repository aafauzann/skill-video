export const SEMBE_FPS = 30;
export const SEMBE_AUDIO_FILE = "audio/sembelihan.wav";

/**
 * Durasi asli audio narasi public/audio/sembelihan.wav (178,82 detik).
 * File audio asli TIDAK diubah atau dipotong.
 */
export const SEMBE_AUDIO_DURATION_SEC = 178.82;

/**
 * Jeda tenang di paling akhir setelah audio selesai agar penonton dapat
 * membaca keenam sumber rujukan kitab dengan nyaman.
 */
export const SEMBE_OUTRO_HOLD_SEC = 5.5;
export const SEMBE_DURATION_SEC = SEMBE_AUDIO_DURATION_SEC + SEMBE_OUTRO_HOLD_SEC;
export const SEMBE_TOTAL_FRAMES = Math.ceil(SEMBE_DURATION_SEC * SEMBE_FPS);

export const SEMBE_COLORS = {
  paperBg: "#F5EFE6",
  ivory: "rgba(255, 253, 248, 0.94)",
  ivorySolid: "#FFFDF8",
  ink: "#1E1E1E",
  inkMuted: "#5C5447",
  accent: "#B85D43", // Muted Terracotta
  secondary: "#4A5D6E", // Slate Blue-Gray
  gold: "#D4B475", // Classical gold border
  border: "#D6CCC2",
  halal: "#26593C", // Sage green gelap
  halalBg: "#EBF2ED",
  haram: "#8B2D26", // Crimson gelap
  haramBg: "#F8ECEA",
  makruh: "#8A5B1E", // Amber hangat tua
  makruhBg: "#F9F1E4",
} as const;

export const SEMBE_ASSETS = {
  paperBg: "images/bg_kertas_kosong.jpg",
  rehalBg: "images/hushun/05_quran_rehal.jpg",
  kitabPenaBg: "images/hushun/09_kitab_pena.jpg",
  kitabLineArt: "images/mukjizat/lineart-kitab-terbuka.jpg",
  anatomiBase: "images/sembelihan/anatomi-leher-base.jpg",
  anatomiSah: "images/sembelihan/anatomi-leher-sah.jpg",
  anatomiHaram: "images/sembelihan/anatomi-leher-haram.jpg",
  anatomiTengkuk: "images/sembelihan/anatomi-leher-tengkuk.jpg",
  penampangLeher: "images/sembelihan/penampang-leher.jpg",
  bersekutuPisau: "images/sembelihan/bersekutu-pisau.jpg",
  hewanHalal: "images/sembelihan/hewan-halal.jpg",
  hewanHaram: "images/sembelihan/hewan-haram.jpg",
  alatHalal: "images/sembelihan/alat-halal.jpg",
  alatHaram: "images/sembelihan/alat-haram.jpg",
  sesajenBerhala: "images/sembelihan/sesajen-berhala.jpg",
  jamuanTamu: "images/sembelihan/jamuan-tamu.jpg",
  asahPisau: "images/sembelihan/asah-pisau.jpg",
  depanHewanLain: "images/sembelihan/depan-hewan-lain.jpg",
  ikanBelalang: "images/sembelihan/ikan-belalang.jpg",
} as const;

export interface KitabSource {
  number: string;
  title: string;
  note?: string;
  author: string;
}

/**
 * Enam sumber kitab yang ditampilkan khusus pada kartu paling akhir (Sumber Rujukan).
 */
export const SEMBE_SOURCES: KitabSource[] = [
  {
    number: "01",
    title: "Mughni al-Muhtaj ila Ma'rifat Ma'ani Alfazh al-Minhaj",
    author: "Al-Khatib Asy-Syarbini",
  },
  {
    number: "02",
    title: "Fath al-Wahhab bi Syarh Manhaj al-Thullab",
    author: "Zakariyya Al-Anshari",
  },
  {
    number: "03",
    title: "Nihayat al-Muhtaj ila Syarh al-Minhaj",
    author: "Syamsuddin Ar-Ramli",
  },
  {
    number: "04",
    title: "Al-Majmu' Syarh al-Muhadzdzab",
    author: "Imam An-Nawawi",
  },
  {
    number: "05",
    title: "Asy-Syarh al-Kabir",
    note: "(termuat bersama Al-Majmu')",
    author: "Imam Ar-Rafi'i",
  },
  {
    number: "06",
    title: "Al-Wadhih fi Syarh Mukhtashar al-Khiraqi",
    author: "Abu Thalib Al-Bashri",
  },
];

export type SembeSceneKind =
  | "hook"
  | "rukun1"
  | "rukun2"
  | "rukun3"
  | "rukun4"
  | "bridge"
  | "poin5"
  | "poin6"
  | "poin7"
  | "pengecualian"
  | "sumber";

export interface SembeSceneConfig {
  id: string;
  kind: SembeSceneKind;
  label: string;
  title: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  durationInFrames: number;
}

const f = (sec: number) => Math.round(sec * SEMBE_FPS);

const makeScene = (
  base: Omit<SembeSceneConfig, "startFrame" | "durationInFrames">
): SembeSceneConfig => {
  const startFrame = f(base.startSec);
  const endFrame = f(base.endSec);
  return {
    ...base,
    startFrame,
    durationInFrames: Math.max(20, endFrame - startFrame),
  };
};

/**
 * 11 adegan berurutan rapat mengikuti jeda RMS public/audio/sembelihan.wav.
 * Daftar sumber rujukan ditaruh di paling akhir (scene 11: sumber).
 */
export const SEMBE_SCENES: SembeSceneConfig[] = [
  makeScene({
    id: "01-hook",
    kind: "hook",
    label: "Fikih Mazhab Syafi'i • Bab Sembelihan",
    title: "Tidak Semua Sembelihan\nOtomatis Halal",
    startSec: 0,
    endSec: 13.5,
  }),
  makeScene({
    id: "02-rukun1",
    kind: "rukun1",
    label: "Rukun 01 dari 04",
    title: "Memotong Dua Saluran\nSecara Sempurna",
    startSec: 13.5,
    endSec: 38.0,
  }),
  makeScene({
    id: "03-rukun2",
    kind: "rukun2",
    label: "Rukun 02 dari 04",
    title: "Syarat Orang yang\nMenyembelih",
    startSec: 38.0,
    endSec: 66.8,
  }),
  makeScene({
    id: "04-rukun3",
    kind: "rukun3",
    label: "Rukun 03 dari 04",
    title: "Hewan Halal &\nMasih Hidup Stabil",
    startSec: 66.8,
    endSec: 83.75,
  }),
  makeScene({
    id: "05-rukun4",
    kind: "rukun4",
    label: "Rukun 04 dari 04",
    title: "Alat Tajam yang Melukai\nSelain Tulang",
    startSec: 83.75,
    endSec: 104.8,
  }),
  makeScene({
    id: "06-bridge",
    kind: "bridge",
    label: "Bagian Kedua",
    title: "Tiga Hal Penting\nLainnya",
    startSec: 104.8,
    endSec: 108.45,
  }),
  makeScene({
    id: "07-poin5",
    kind: "poin5",
    label: "Hal Penting 05",
    title: "Sembelihan untuk\nSelain Allah",
    startSec: 108.45,
    endSec: 127.35,
  }),
  makeScene({
    id: "08-poin6",
    kind: "poin6",
    label: "Hal Penting 06",
    title: "Adab yang Makruh\nSaat Menyembelih",
    startSec: 127.35,
    endSec: 145.1,
  }),
  makeScene({
    id: "09-poin7",
    kind: "poin7",
    label: "Hal Penting 07",
    title: "Membaca Bismillah\nSaat Menyembelih",
    startSec: 145.1,
    endSec: 164.1,
  }),
  makeScene({
    id: "10-pengecualian",
    kind: "pengecualian",
    label: "Pengecualian & Penutup",
    title: "Ketentuan Khusus\n& Kesimpulan",
    startSec: 164.1,
    endSec: 178.9,
  }),
  makeScene({
    id: "11-sumber",
    kind: "sumber",
    label: "Referensi Kajian",
    title: "Sumber Rujukan Kitab",
    startSec: 178.9,
    endSec: SEMBE_DURATION_SEC,
  }),
];

/**
 * Titik waktu absolut (detik) untuk seluruh pemicu animasi.
 * Disinkronkan ke src/data/sembelihanSubtitles.json & src/data/sembelihanSyncAnchors.json.
 */
export const SEMBE_TRIGGERS = {
  hookMazhab: 3.84,
  hookRukun: 10.66,

  r1Ar: 14.72,
  r1Arti: 17.8,
  r1Sengaja: 21.16,
  r1Haram: 26.64,
  r1Tengkuk: 31.26,

  r2Ar: 39.04,
  r2Halal: 46.98,
  r2Haram: 50.1,
  r2Mumayyiz: 57.42,
  r2Makruh: 60.92,

  r3Ar: 68.04,
  r3Arti: 72.1,
  r3Babi: 75.42,
  r3Buas: 77.92,

  r4Ar: 84.88,
  r4Halal: 92.54,
  r4Haram: 97.2,
  r4Tumpul: 102.38,

  bridge3: 106.28,

  p5Ar: 109.52,
  p5Sesajen: 116.5,
  p5Tamu: 121.94,

  p6Ar: 128.44,
  p6Asah: 134.78,
  p6Depan: 137.42,
  p6Kepala: 139.96,

  p7Ar: 146.16,
  p7Syafii: 150.9,
  p7TigaMazhab: 155.84,
  p7HatiHati: 160.82,

  exIkan: 165.9,
  exCurian: 168.5,
  penutup: 174.08,
} as const;

export const SEMBE_ARABIC = {
  rukun1: "قَطْعُ كُلِّ الْحُلْقُومِ وَالْمَرِيءِ",
  rukun2: "شَرْطُ ذَابِحٍ حِلُّ مُنَاكَحَتِهِ",
  rukun3: "كَوْنُهُ مَأْكُولًا فِيهِ حَيَاةٌ مُسْتَقِرَّةٌ",
  rukun4: "كَوْنُهَا مُحَدَّدَةً تَجْرَحُ إِلَّا عَظْمًا",
  poin5: "لَا تَحِلُّ ذَبِيحَةُ مُسْلِمٍ وَلَا غَيْرِهِ لِغَيْرِ اللَّهِ",
  poin6:
    "وَيُكْرَهُ أَنْ يَحُدَّهَا قُبَالَهَا وَأَنْ يَذْبَحَ وَاحِدَةً وَالْأُخْرَى تَنْظُرُ إِلَيْهَا",
  poin7: "أَنْ يَقُولَ بِسْمِ اللَّهِ",
} as const;

/**
 * Subtitle bawah disembunyikan pada jeda kartu sumber rujukan akhir.
 */
export const SEMBE_SUBTITLE_HIDDEN_RANGES: Array<[number, number]> = [
  [178.85, SEMBE_DURATION_SEC + 2],
];
