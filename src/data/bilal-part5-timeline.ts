/**
 * Timeline presisi untuk video edukasi vertikal
 * "Bilal bin Rabah — Part 5: Adzan Terakhir"
 * Disinkronkan langsung dengan segmen suara aktual pada:
 * public/audio/bilal-part5-narasi.wav (132.65 detik, 51 segmen ucapan).
 *
 * Total durasi video termasuk end-card rujukan (3.85 detik): 136.50 detik (4095 frame @ 30 FPS).
 */

export const BILAL5_FPS = 30;
export const BILAL5_AUDIO_SEC = 132.65;
export const BILAL5_END_CARD_START_SEC = 132.65;
export const BILAL5_END_SEC = 136.5;
export const BILAL5_TOTAL_FRAMES = Math.round(BILAL5_END_SEC * BILAL5_FPS); // 4095

export const BILAL5_CHAPTER_LABEL = "PART 5 • ADZAN TERAKHIR";
export const BILAL5_FOOTER =
  "Sumber: ar-Rahiq al-Makhtum & kitab-kitab sirah mu'tabar";

export const BILAL5_TITLE_OVERLAY = {
  start: 0.0,
  fadeOutStart: 1.55,
  end: 2.05,
  title: "Kisah Bilal",
  subtitle: "Part 5 • Adzan Terakhir",
} as const;

export interface Bilal5ArabicOverlay {
  id: string;
  start: number;
  fadeOutStart: number;
  end: number;
  arabic: string;
  translation: string;
  fontSize: number;
  translationSize: number;
  top: number;
}

export const BILAL5_ARABIC_OVERLAYS: Bilal5ArabicOverlay[] = [
  {
    id: "syahadat-rasul",
    start: 22.35,
    fadeOutStart: 25.0,
    end: 25.45,
    arabic: "أَشْهَدُ أَنَّ مُحَمَّدًا رَسُوْلُ اللهِ",
    translation: '"Asyhadu anna Muhammadar Rasulullah"',
    fontSize: 50,
    translationSize: 30,
    top: 158,
  },
  {
    id: "takbir-akhir",
    start: 91.85,
    fadeOutStart: 95.95,
    end: 96.45,
    arabic: "اللهُ أَكْبَرُ، اللهُ أَكْبَرُ",
    translation: '"Allahu Akbar, Allahu Akbar"',
    fontSize: 56,
    translationSize: 32,
    top: 185,
  },
];

export type Bilal5SceneId =
  | "madinah-berduka"
  | "bilal-tercekat-adzan"
  | "izin-ke-syam"
  | "mimpi-bertemu-rasul"
  | "perjalanan-ke-madinah"
  | "ziarah-makam-nabi"
  | "hasan-husein-memohon"
  | "takbir-menggema-madinah"
  | "tangis-seluruh-kota"
  | "penutup-kisah-bilal";

export interface Bilal5Scene {
  id: Bilal5SceneId;
  start: number;
  end: number;
  src: string;
  motion: "zoom-in" | "zoom-out" | "pan-right" | "pan-left";
  filter?: string;
  objectPosition?: string;
  baseScale?: number;
}

export const BILAL5_SCENES: Bilal5Scene[] = [
  {
    id: "madinah-berduka",
    start: 0.0,
    end: 14.2,
    src: "images/bilal/part5/01-madinah-berduka.png",
    motion: "zoom-in",
    objectPosition: "50% 48%",
    filter: "contrast(1.03) saturate(1.04) brightness(0.95)",
  },
  {
    id: "bilal-tercekat-adzan",
    start: 14.2,
    end: 32.35,
    src: "images/bilal/part5/02-bilal-tercekat-adzan.png",
    motion: "zoom-in",
    objectPosition: "50% 40%",
    filter: "contrast(1.04) saturate(1.04) brightness(0.95)",
  },
  {
    id: "izin-ke-syam",
    start: 32.35,
    end: 45.25,
    src: "images/bilal/part5/03-izin-ke-syam.png",
    motion: "pan-right",
    objectPosition: "50% 45%",
    baseScale: 1.03,
    filter: "contrast(1.03) saturate(1.04) brightness(0.95)",
  },
  {
    id: "mimpi-bertemu-rasul",
    start: 45.25,
    end: 58.0,
    src: "images/bilal/part5/04-mimpi-bertemu-rasul.png",
    motion: "zoom-in",
    objectPosition: "50% 46%",
    filter: "contrast(1.04) saturate(1.05) brightness(0.94)",
  },
  {
    id: "perjalanan-ke-madinah",
    start: 58.0,
    end: 65.35,
    src: "images/bilal/part5/05-perjalanan-ke-madinah.png",
    motion: "pan-left",
    objectPosition: "50% 46%",
    baseScale: 1.03,
    filter: "contrast(1.03) saturate(1.06) brightness(0.96)",
  },
  {
    id: "ziarah-makam-nabi",
    start: 65.35,
    end: 70.15,
    src: "images/bilal/part5/06-ziarah-makam-nabi.png",
    motion: "zoom-in",
    objectPosition: "50% 48%",
    filter: "contrast(1.04) saturate(1.04) brightness(0.94)",
  },
  {
    id: "hasan-husein-memohon",
    start: 70.15,
    end: 82.55,
    src: "images/bilal/part5/07-hasan-husein-memohon.png",
    motion: "zoom-out",
    objectPosition: "50% 46%",
    filter: "contrast(1.03) saturate(1.05) brightness(0.95)",
  },
  {
    id: "takbir-menggema-madinah",
    start: 82.55,
    end: 104.3,
    src: "images/bilal/part5/08-takbir-menggema-madinah.png",
    motion: "zoom-in",
    objectPosition: "50% 42%",
    filter: "contrast(1.04) saturate(1.06) brightness(0.95)",
  },
  {
    id: "tangis-seluruh-kota",
    start: 104.3,
    end: 118.6,
    src: "images/bilal/part5/09-tangis-seluruh-kota.png",
    motion: "pan-right",
    objectPosition: "50% 46%",
    baseScale: 1.03,
    filter: "contrast(1.03) saturate(1.05) brightness(0.95)",
  },
  {
    id: "penutup-kisah-bilal",
    start: 118.6,
    end: 132.65,
    src: "images/bilal/part5/10-penutup-kisah-bilal.png",
    motion: "zoom-out",
    objectPosition: "48% 46%",
    filter: "contrast(1.04) saturate(1.07) brightness(0.96)",
  },
];

/**
 * Posisi area kosong (negative space) per ilustrasi agar teks tidak pernah
 * menutupi wajah, sorban, tubuh tokoh utama, atau bangunan Masjid Nabawi.
 */
export type Bilal5SubtitlePosition =
  | "top-sky" // langit atas tengah (Scene 1, 3, 5, 7, 8, 9)
  | "top-sky-left" // langit atas agak kiri (Scene 7 antara pohon kurma)
  | "top-sky-right" // langit atas kanan (Scene 9 menjauhi pohon kurma kiri, Scene 10)
  | "side-top-right" // sisi kanan atas sempit (Scene 2, 8 menjauhi wajah Bilal)
  | "side-top-left" // sisi kiri atas sempit (Scene 2 menjauhi wajah Bilal)
  | "wall-top-left" // dinding gelap kiri atas (Scene 4 di luar sorotan cahaya)
  | "wall-top-left-low" // sudut dinding atas kiri (Scene 6 menjauhi Bilal bersimpuh)
  | "bottom-low"; // bagian bawah tengah (dipakai di awal Scene 1 saat Title Overlay aktif)

export interface ProgressiveSubtitleCue {
  id: string;
  start: number;
  end: number;
  /** Baris 1: frasa pengantar (~38-44px, semibold, #F8F4EC) */
  lead: string;
  /** Baris 2: kata/frasa kunci (~66-78px, extrabold, #E8C15A) */
  hero: string;
  /** Warna opsional untuk baris 2 (default kuning emas hangat #E8C15A) */
  heroColor?: string;
  /** Posisi dinamis mengikuti area kosong masing-masing ilustrasi */
  position: Bilal5SubtitlePosition;
  /** Rasio jeda munculnya baris 2 dari total durasi (default 0.34) */
  heroDelayRatio?: number;
}

export const BILAL5_SUBTITLE_CUES: ProgressiveSubtitleCue[] = [
  // ── Scene 1: 01-madinah-berduka.png (0.00 -> 14.20) ──
  // Area kosong: Langit senja atas/tengah (awal di bawah saat Title Overlay tampil)
  {
    id: "s1-01",
    start: 0.05,
    end: 3.35,
    lead: "Setelah puncak kemuliaan",
    hero: "di atap Ka'bah",
    position: "bottom-low",
  },
  {
    id: "s1-02",
    start: 3.65,
    end: 7.45,
    lead: "ujian paling berat",
    hero: "Bilal bin Rabah tiba",
    position: "top-sky",
  },
  {
    id: "s1-03",
    start: 7.85,
    end: 9.75,
    lead: "Pada tahun",
    hero: "11 Hijriyah",
    heroColor: "#E8C15A",
    position: "top-sky",
  },
  {
    id: "s1-04",
    start: 9.95,
    end: 13.95,
    lead: "Rasulullah wafat dalam",
    hero: "duka yang dalam",
    position: "top-sky",
  },

  // ── Scene 2: 02-bilal-tercekat-adzan.png (14.20 -> 32.35) ──
  // Area kosong: Sisi atas kanan/kiri menjauhi wajah Bilal
  {
    id: "s2-01",
    start: 14.45,
    end: 17.55,
    lead: "Sejak hari itu",
    hero: "Bilal tak sanggup",
    position: "side-top-right",
  },
  {
    id: "s2-02",
    start: 17.65,
    end: 20.15,
    lead: "mengumandangkan adzan",
    hero: "di Masjid Nabawi",
    position: "side-top-left",
  },
  {
    id: "s2-03",
    start: 20.4,
    end: 22.3,
    lead: "Setiap sampai",
    hero: "pada kalimat",
    position: "side-top-right",
  },
  // 22.35 -> 25.45: Overlay Arab "أَشْهَدُ أَنَّ مُحَمَّدًا رَسُوْلُ اللهِ" di langit atas
  {
    id: "s2-04",
    start: 25.65,
    end: 27.05,
    lead: "suaranya",
    hero: "tercekat pilu",
    position: "side-top-left",
  },
  {
    id: "s2-05",
    start: 27.15,
    end: 29.65,
    lead: "air matanya",
    hero: "mengalir deras",
    position: "side-top-right",
  },
  {
    id: "s2-06",
    start: 29.75,
    end: 32.15,
    lead: "karena rindu",
    hero: "kepada sang kekasih",
    position: "side-top-left",
  },

  // ── Scene 3: 03-izin-ke-syam.png (32.35 -> 45.25) ──
  // Area kosong: Langit gurun atas di atas kepala Bilal dan Abu Bakar
  {
    id: "s3-01",
    start: 32.65,
    end: 36.15,
    lead: "Bilal meminta izin",
    hero: "Khalifah Abu Bakar",
    position: "top-sky",
  },
  {
    id: "s3-02",
    start: 36.25,
    end: 39.6,
    lead: "berjihad di",
    hero: "negeri Syam",
    position: "top-sky",
  },
  {
    id: "s3-03",
    start: 39.85,
    end: 42.0,
    lead: "tinggal cukup lama",
    hero: "jauh dari Madinah",
    position: "top-sky",
  },
  {
    id: "s3-04",
    start: 42.1,
    end: 45.05,
    lead: "kota penyimpan",
    hero: "banyak kenangan",
    position: "top-sky",
  },

  // ── Scene 4: 04-mimpi-bertemu-rasul.png (45.25 -> 58.00) ──
  // Area kosong: Dinding gelap bagian kiri atas di luar sorotan cahaya jendela
  {
    id: "s4-01",
    start: 45.55,
    end: 47.4,
    lead: "Hingga suatu",
    hero: "malam hening",
    position: "wall-top-left",
  },
  {
    id: "s4-02",
    start: 47.5,
    end: 49.95,
    lead: "Bilal bermimpi",
    hero: "bertemu Rasulullah",
    position: "wall-top-left",
  },
  {
    id: "s4-03",
    start: 50.15,
    end: 53.2,
    lead: "beliau menyapa",
    hero: "dengan lembut:",
    position: "wall-top-left",
  },
  {
    id: "s4-04",
    start: 53.4,
    end: 55.35,
    lead: '"Ada apa ini',
    hero: 'wahai Bilal?"',
    position: "wall-top-left",
  },
  {
    id: "s4-05",
    start: 55.55,
    end: 57.85,
    lead: '"Mengapa tak pernah',
    hero: 'menziarahiku?"',
    position: "wall-top-left",
  },

  // ── Scene 5: 05-perjalanan-ke-madinah.png (58.00 -> 65.35) ──
  // Area kosong: Langit fajar luas bagian atas di atas bukit pasir
  {
    id: "s5-01",
    start: 58.3,
    end: 61.15,
    lead: "Terbangun dengan",
    hero: "hati bergetar hebat",
    position: "top-sky",
  },
  {
    id: "s5-02",
    start: 61.35,
    end: 65.2,
    lead: "ia memacu unta",
    hero: "menuju Madinah",
    position: "top-sky",
  },

  // ── Scene 6: 06-ziarah-makam-nabi.png (65.35 -> 70.15) ──
  // Area kosong: Sudut dinding atas kiri menjauhi sosok Bilal yang bersimpuh
  {
    id: "s6-01",
    start: 65.6,
    end: 67.65,
    lead: "Menziarahi",
    hero: "makam Nabi",
    position: "wall-top-left-low",
  },
  {
    id: "s6-02",
    start: 67.75,
    end: 70.0,
    lead: "sambil",
    hero: "menangis pilu",
    position: "wall-top-left-low",
  },

  // ── Scene 7: 07-hasan-husein-memohon.png (70.15 -> 82.55) ──
  // Area kosong: Ruang langit/dinding atas di antara pohon kurma dan di atas kepala Bilal
  {
    id: "s7-01",
    start: 70.45,
    end: 73.75,
    lead: "Dua cucu Rasulullah",
    hero: "datang memeluknya",
    position: "top-sky-left",
  },
  {
    id: "s7-02",
    start: 73.9,
    end: 75.2,
    lead: "dialah",
    hero: "Hasan dan Husein",
    position: "top-sky-left",
  },
  {
    id: "s7-03",
    start: 75.25,
    end: 78.6,
    lead: "memohon lembut:",
    hero: '"Wahai paman,',
    position: "top-sky-left",
  },
  {
    id: "s7-04",
    start: 78.8,
    end: 82.4,
    lead: "kami sangat",
    hero: 'rindu adzanmu"',
    position: "top-sky-left",
  },

  // ── Scene 8: 08-takbir-menggema-madinah.png (82.55 -> 104.30) ──
  // Area kosong: Ruang langit keemasan atas kiri/kanan agar tidak menutupi wajah Bilal
  {
    id: "s8-01",
    start: 82.8,
    end: 85.45,
    lead: "Bilal tak kuasa",
    hero: "menolak permintaan",
    position: "top-sky",
  },
  {
    id: "s8-02",
    start: 85.7,
    end: 89.4,
    lead: "Ia naik ke",
    hero: "tempat biasanya",
    position: "top-sky",
  },
  {
    id: "s8-03",
    start: 89.6,
    end: 91.65,
    lead: "mulai mengumandangkan",
    hero: "adzan terakhir",
    position: "top-sky",
  },
  // 91.85 -> 96.45: Overlay Arab "اللهُ أَكْبَرُ، اللهُ أَكْبَرُ" di langit atas
  {
    id: "s8-04",
    start: 96.75,
    end: 98.9,
    lead: "Seluruh kota",
    hero: "Madinah terhenyak",
    position: "top-sky",
  },
  {
    id: "s8-05",
    start: 99.15,
    end: 101.4,
    lead: "penduduk berhamburan",
    hero: "keluar rumah",
    position: "top-sky",
  },
  {
    id: "s8-06",
    start: 101.5,
    end: 104.15,
    lead: "mengira Rasulullah",
    hero: "kembali hidup",
    position: "top-sky",
  },

  // ── Scene 9: 09-tangis-seluruh-kota.png (104.30 -> 118.60) ──
  // Area kosong: Langit fajar luas bagian atas di atas bangunan Masjid Nabawi
  {
    id: "s9-01",
    start: 104.6,
    end: 106.65,
    lead: "Ketika tiba",
    hero: "pada kalimat",
    position: "top-sky-right",
  },
  {
    id: "s9-02",
    start: 106.75,
    end: 109.55,
    lead: "Asyhadu anna",
    hero: "Muhammadar Rasulullah",
    position: "top-sky-right",
  },
  {
    id: "s9-03",
    start: 109.8,
    end: 111.75,
    lead: "tangis seluruh",
    hero: "kota pecah",
    position: "top-sky-right",
  },
  {
    id: "s9-04",
    start: 111.95,
    end: 115.55,
    lead: "paling banyak",
    hero: "meneteskan air mata",
    position: "top-sky-right",
  },
  {
    id: "s9-05",
    start: 115.7,
    end: 118.45,
    lead: "setelah wafatnya",
    hero: "Nabi di Madinah",
    position: "top-sky-right",
  },

  // ── Scene 10: 10-penutup-kisah-bilal.png (118.60 -> 132.65) ──
  // Area kosong: Ruang langit kanan atas di atas cakrawala Madinah
  {
    id: "s10-01",
    start: 118.9,
    end: 121.2,
    lead: "Itulah kisah hidup",
    hero: "Bilal bin Rabah",
    position: "top-sky-right",
  },
  {
    id: "s10-02",
    start: 121.35,
    end: 124.25,
    lead: "budak yang disiksa",
    hero: "pertahankan iman",
    position: "top-sky-right",
  },
  {
    id: "s10-03",
    start: 124.4,
    end: 127.75,
    lead: "dipilih menjadi",
    hero: "muadzin pertama",
    position: "top-sky-right",
  },
  {
    id: "s10-04",
    start: 127.95,
    end: 130.65,
    lead: "kesetiaan kepada",
    hero: "Rasulullah",
    position: "top-sky-right",
  },
  {
    id: "s10-05",
    start: 130.8,
    end: 132.6,
    lead: "tak pernah padam",
    hero: "hingga akhir hayat",
    position: "top-sky-right",
  },
];

export interface Part5ReferenceKitab {
  title: string;
  author?: string;
}

export const BILAL5_REFERENCE_KITABS: Part5ReferenceKitab[] = [
  {
    title: "ar-Rahiq al-Makhtum",
    author: "Syekh Shafiyyurrahman al-Mubarakfuri",
  },
  {
    title: "Kitab-kitab Sirah Nabawiyah mu'tabar",
  },
];
