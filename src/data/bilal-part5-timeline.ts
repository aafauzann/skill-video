/**
 * Timeline presisi untuk video edukasi vertikal
 * "Bilal bin Rabah — Part 5: Adzan Terakhir"
 * Disinkronkan langsung dengan transkripsi word-level Whisper pada:
 * public/audio/bilal-part5-narasi.wav (132.65 detik, 38 segmen kalimat).
 *
 * Gaya subtitle organik & editorial:
 * - Tidak semua baris kedua dibesarkan — hanya kata/frasa yang memang perlu ditekankan.
 * - Menggunakan 5 varian ritme: plain, inline-accent, hero-below, hero-above, hero-only.
 * - Posisi bebas mengikuti area kosong (negative space) tiap ilustrasi:
 *   atas, kiri/kanan tengah, dinding samping, hingga bawah kiri/kanan/tengah.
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
    // Whisper: "ashaduanna Muhammata Rasulullah" = 22.00 -> 24.70
    id: "syahadat-rasul",
    start: 21.95,
    fadeOutStart: 24.75,
    end: 25.25,
    arabic: "أَشْهَدُ أَنَّ مُحَمَّدًا رَسُوْلُ اللهِ",
    translation: '"Asyhadu anna Muhammadar Rasulullah"',
    fontSize: 42,
    translationSize: 25,
    top: 164,
  },
  {
    // Whisper: "Allahu Akbar, Allahu Akbar" = 92.86 -> 95.60
    id: "takbir-akhir",
    start: 92.75,
    fadeOutStart: 95.9,
    end: 96.4,
    arabic: "اللهُ أَكْبَرُ، اللهُ أَكْبَرُ",
    translation: '"Allahu Akbar, Allahu Akbar"',
    fontSize: 52,
    translationSize: 28,
    top: 176,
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
  transformOrigin?: string;
  baseScale?: number;
}

export const BILAL5_SCENES: Bilal5Scene[] = [
  {
    id: "madinah-berduka",
    start: 0.0,
    end: 14.0,
    src: "images/bilal/part5/01-madinah-berduka.png",
    motion: "zoom-in",
    objectPosition: "50% 50%",
    transformOrigin: "50% 60%",
    baseScale: 1.0,
    filter: "contrast(1.03) saturate(1.04) brightness(0.95)",
  },
  {
    id: "bilal-tercekat-adzan",
    start: 14.0,
    end: 32.25,
    src: "images/bilal/part5/02-bilal-tercekat-adzan.png",
    motion: "zoom-in",
    objectPosition: "50% 50%",
    transformOrigin: "50% 95%",
    baseScale: 1.0,
    filter: "contrast(1.04) saturate(1.04) brightness(0.95)",
  },
  {
    id: "izin-ke-syam",
    start: 32.25,
    end: 45.0,
    src: "images/bilal/part5/03-izin-ke-syam.png",
    motion: "pan-right",
    objectPosition: "50% 50%",
    transformOrigin: "50% 95%",
    baseScale: 1.02,
    filter: "contrast(1.03) saturate(1.04) brightness(0.95)",
  },
  {
    id: "mimpi-bertemu-rasul",
    start: 45.0,
    end: 57.85,
    src: "images/bilal/part5/04-mimpi-bertemu-rasul.png",
    motion: "zoom-in",
    objectPosition: "50% 50%",
    transformOrigin: "50% 70%",
    baseScale: 1.0,
    filter: "contrast(1.04) saturate(1.05) brightness(0.94)",
  },
  {
    id: "perjalanan-ke-madinah",
    start: 57.85,
    end: 65.25,
    src: "images/bilal/part5/05-perjalanan-ke-madinah.png",
    motion: "pan-left",
    objectPosition: "50% 50%",
    transformOrigin: "50% 80%",
    baseScale: 1.02,
    filter: "contrast(1.03) saturate(1.06) brightness(0.96)",
  },
  {
    id: "ziarah-makam-nabi",
    start: 65.25,
    end: 70.1,
    src: "images/bilal/part5/06-ziarah-makam-nabi.png",
    motion: "zoom-in",
    objectPosition: "50% 50%",
    transformOrigin: "50% 75%",
    baseScale: 1.0,
    filter: "contrast(1.04) saturate(1.04) brightness(0.94)",
  },
  {
    id: "hasan-husein-memohon",
    start: 70.1,
    end: 82.6,
    src: "images/bilal/part5/07-hasan-husein-memohon.png",
    motion: "zoom-out",
    objectPosition: "50% 50%",
    transformOrigin: "50% 80%",
    baseScale: 1.0,
    filter: "contrast(1.03) saturate(1.05) brightness(0.95)",
  },
  {
    id: "takbir-menggema-madinah",
    start: 82.6,
    end: 104.25,
    src: "images/bilal/part5/08-takbir-menggema-madinah.png",
    motion: "zoom-in",
    objectPosition: "50% 50%",
    transformOrigin: "50% 95%",
    baseScale: 1.0,
    filter: "contrast(1.04) saturate(1.06) brightness(0.95)",
  },
  {
    id: "tangis-seluruh-kota",
    start: 104.25,
    end: 118.55,
    src: "images/bilal/part5/09-tangis-seluruh-kota.png",
    motion: "pan-right",
    objectPosition: "50% 50%",
    transformOrigin: "50% 75%",
    baseScale: 1.02,
    filter: "contrast(1.03) saturate(1.05) brightness(0.95)",
  },
  {
    id: "penutup-kisah-bilal",
    start: 118.55,
    end: 132.65,
    src: "images/bilal/part5/10-penutup-kisah-bilal.png",
    motion: "zoom-out",
    objectPosition: "50% 50%",
    transformOrigin: "40% 85%",
    baseScale: 1.0,
    filter: "contrast(1.04) saturate(1.07) brightness(0.96)",
  },
];

/**
 * Varian ritme editorial subtitle:
 * - "plain"         : kalimat tenang ukuran sedang (tanpa kata dibesarkan)
 * - "inline-accent" : kalimat normal dengan aksen emas tipis pada kata dalam *...*
 * - "hero-below"    : pengantar sedang + kata kunci besar di bawah
 * - "hero-above"    : kata kunci besar di atas + keterangan pendek di bawah
 * - "hero-only"     : satu kata/frasa pendek yang berdiri sendiri sebagai penekanan
 */
export type Bilal5SubtitleVariant =
  | "plain"
  | "inline-accent"
  | "hero-below"
  | "hero-above"
  | "hero-only";

/**
 * Posisi dinamis bebas mengikuti area kosong (negative space) di setiap adegan.
 */
export type Bilal5SubtitlePosition =
  | "top-center"
  | "top-left"
  | "top-right"
  | "top-sky-compact"
  | "top-right-abu"
  | "mid-left"
  | "mid-right"
  | "mid-right-low"
  | "wall-top-left"
  | "wall-mid-left"
  | "bottom-center"
  | "bottom-left"
  | "bottom-right";

export interface ProgressiveSubtitleCue {
  id: string;
  start: number;
  end: number;
  variant: Bilal5SubtitleVariant;
  position: Bilal5SubtitlePosition;
  /**
   * Baris teks (setiap elemen array = 1 baris).
   * Untuk varian "inline-accent", bungkus kata yang ingin disorot emas dengan *...*.
   * Untuk "hero-below", lines[0] = pengantar, lines[1] = kata kunci besar.
   * Untuk "hero-above", lines[0] = kata kunci besar, lines[1] = keterangan pendek.
   */
  lines: string[];
  /** Override opsional warna aksen/hero (default kuning emas #E8C15A) */
  accentColor?: string;
}

export const BILAL5_SUBTITLE_CUES: ProgressiveSubtitleCue[] = [
  // ── Scene 1: 01-madinah-berduka.png (0.00 -> 14.00) ──
  // Bebas: langit atas, tengah langit, dan bawah (awal di bawah saat Title Overlay tampil)
  {
    id: "s1-01",
    start: 0.0,
    end: 3.15,
    variant: "plain",
    position: "bottom-center",
    lines: ["Setelah puncak kemuliaan", "di atas atap Ka'bah"],
  },
  {
    id: "s1-02",
    start: 3.55,
    end: 7.35,
    variant: "inline-accent",
    position: "top-left",
    lines: ["ujian *paling berat*", "dalam hidup Bilal bin Rabah", "akhirnya tiba."],
  },
  {
    id: "s1-03",
    start: 7.75,
    end: 9.65,
    variant: "hero-below",
    position: "top-right",
    lines: ["Pada tahun", "11 Hijriyah"],
  },
  {
    id: "s1-04",
    start: 9.8,
    end: 13.85,
    variant: "inline-accent",
    position: "bottom-center",
    lines: ["Rasulullah wafat meninggalkan Madinah", "dalam *duka* yang teramat dalam."],
  },

  // ── Scene 2: 02-bilal-tercekat-adzan.png (14.00 -> 32.25) ──
  // Area aman: langit atas ringkas (y=164..265), pojok kanan atas sempit, bawah tengah
  {
    id: "s2-01",
    start: 14.25,
    end: 17.55,
    variant: "plain",
    position: "bottom-left",
    lines: ["Sejak hari itu,", "Bilal tak lagi sanggup"],
  },
  {
    id: "s2-02",
    start: 17.6,
    end: 19.95,
    variant: "inline-accent",
    position: "top-sky-compact",
    lines: ["mengumandangkan adzan di *Masjid Nabawi*"],
  },
  {
    id: "s2-03",
    start: 20.25,
    end: 21.9,
    variant: "plain",
    position: "top-sky-compact",
    lines: ["Setiap kali sampai", "pada kalimat"],
  },
  // 21.95 -> 25.25: Overlay Arab "أَشْهَدُ أَنَّ مُحَمَّدًا رَسُوْلُ اللهِ"
  {
    id: "s2-04",
    start: 25.45,
    end: 26.85,
    variant: "hero-only",
    position: "top-sky-compact",
    lines: ["tercekat"],
  },
  {
    id: "s2-05",
    start: 26.9,
    end: 28.9,
    variant: "inline-accent",
    position: "bottom-center",
    lines: ["dan air matanya", "mengalir *deras*"],
  },
  {
    id: "s2-06",
    start: 28.95,
    end: 32.15,
    variant: "plain",
    position: "bottom-left",
    lines: ["karena rindu", "yang tak tertahankan", "kepada sang kekasih."],
  },

  // ── Scene 3: 03-izin-ke-syam.png (32.25 -> 45.00) ──
  // Area aman: langit kanan di atas Abu Bakar (left: 46%, y=148), bawah kiri/kanan di bawah jubah
  {
    id: "s3-01",
    start: 32.45,
    end: 36.2,
    variant: "hero-below",
    position: "top-right-abu",
    lines: ["Bilal meminta izin", "Khalifah Abu Bakar"],
  },
  {
    id: "s3-02",
    start: 36.25,
    end: 39.45,
    variant: "inline-accent",
    position: "bottom-center",
    lines: ["meninggalkan Madinah", "dan berjihad di *negeri Syam*"],
  },
  {
    id: "s3-03",
    start: 39.7,
    end: 41.8,
    variant: "plain",
    position: "top-right-abu",
    lines: ["Ia tinggal di sana", "cukup lama"],
  },
  {
    id: "s3-04",
    start: 42.05,
    end: 44.9,
    variant: "inline-accent",
    position: "bottom-left",
    lines: ["jauh dari kota", "yang menyimpan *banyak kenangan*"],
  },

  // ── Scene 4: 04-mimpi-bertemu-rasul.png (45.00 -> 57.85) ──
  // Area aman: dinding gelap kiri (atas/tengah) & sudut bawah kiri
  {
    id: "s4-01",
    start: 45.2,
    end: 47.2,
    variant: "plain",
    position: "wall-top-left",
    lines: ["Hingga suatu", "malam"],
  },
  {
    id: "s4-02",
    start: 47.4,
    end: 49.85,
    variant: "hero-below",
    position: "wall-mid-left",
    lines: ["Bilal bermimpi", "Rasulullah"],
  },
  {
    id: "s4-03",
    start: 50.05,
    end: 52.9,
    variant: "plain",
    position: "wall-top-left",
    lines: ["beliau menyapa", "dengan lembut:"],
  },
  {
    id: "s4-04",
    start: 53.1,
    end: 55.15,
    variant: "inline-accent",
    position: "wall-mid-left",
    lines: ['"Ada apa ini', 'wahai *Bilal?*"'],
  },
  {
    id: "s4-05",
    start: 55.35,
    end: 57.75,
    variant: "hero-below",
    position: "wall-mid-left",
    lines: ['"Mengapa tak pernah', 'menziarahiku?"'],
  },

  // ── Scene 5: 05-perjalanan-ke-madinah.png (57.85 -> 65.25) ──
  // Area aman: langit fajar luas atas & padang pasir bawah
  {
    id: "s5-01",
    start: 58.1,
    end: 60.95,
    variant: "inline-accent",
    position: "top-left",
    lines: ["Bilal terbangun dengan", "hati yang *bergetar hebat*"],
  },
  {
    id: "s5-02",
    start: 61.2,
    end: 65.1,
    variant: "hero-below",
    position: "bottom-right",
    lines: ["segera memacu tunggangan", "Madinah"],
  },

  // ── Scene 6: 06-ziarah-makam-nabi.png (65.25 -> 70.10) ──
  // Area aman: dinding batu kiri atas/tengah & sudut bawah kanan
  {
    id: "s6-01",
    start: 65.5,
    end: 68.45,
    variant: "hero-above",
    position: "wall-mid-left",
    lines: ["Makam Nabi", "ia ziarahi kembali"],
  },
  {
    id: "s6-02",
    start: 68.5,
    end: 70.0,
    variant: "plain",
    position: "bottom-right",
    lines: ["sambil menangis", "pilu."],
  },

  // ── Scene 7: 07-hasan-husein-memohon.png (70.10 -> 82.60) ──
  // Area aman: langit/dinding atas (y=170..480) & bawah kiri/tengah
  {
    id: "s7-01",
    start: 70.3,
    end: 73.75,
    variant: "plain",
    position: "top-left",
    lines: ["Tak lama kemudian,", "dua cucu Rasulullah"],
  },
  {
    id: "s7-02",
    start: 73.9,
    end: 75.05,
    variant: "hero-only",
    position: "top-center",
    lines: ["Hasan dan Husein"],
  },
  {
    id: "s7-03",
    start: 75.1,
    end: 77.2,
    variant: "plain",
    position: "top-right",
    lines: ["datang memeluknya", "dan memohon:"],
  },
  {
    id: "s7-04",
    start: 77.45,
    end: 80.5,
    variant: "inline-accent",
    position: "bottom-center",
    lines: ['"Wahai paman, kami sangat', '*rindu* mendengar adzanmu'],
  },
  {
    id: "s7-05",
    start: 80.55,
    end: 82.5,
    variant: "plain",
    position: "top-left",
    lines: ["seperti dahulu", 'di zaman kakek."'],
  },

  // ── Scene 8: 08-takbir-menggema-madinah.png (82.60 -> 104.25) ──
  // Area aman: langit atas ringkas, sisi tengah kanan/kiri samping Bilal, bawah kiri/kanan
  {
    id: "s8-01",
    start: 82.7,
    end: 85.25,
    variant: "plain",
    position: "bottom-left",
    lines: ["Bilal tak kuasa", "menolak permintaan itu."],
  },
  {
    id: "s8-02",
    start: 85.5,
    end: 89.25,
    variant: "inline-accent",
    position: "mid-right",
    lines: ["Ia naik ke", "tempat *biasa berdiri*"],
  },
  {
    id: "s8-03",
    start: 89.45,
    end: 92.6,
    variant: "hero-below",
    position: "mid-left",
    lines: ["mulai", "adzan"],
  },
  // 92.75 -> 96.40: Overlay Arab "اللهُ أَكْبَرُ، اللهُ أَكْبَرُ"
  {
    id: "s8-04",
    start: 96.65,
    end: 98.85,
    variant: "hero-above",
    position: "mid-right",
    lines: ["terhenyak", "seluruh Madinah"],
  },
  {
    id: "s8-05",
    start: 99.1,
    end: 101.35,
    variant: "plain",
    position: "bottom-center",
    lines: ["penduduk berhamburan", "keluar rumah"],
  },
  {
    id: "s8-06",
    start: 101.5,
    end: 104.1,
    variant: "inline-accent",
    position: "top-sky-compact",
    lines: ["mengira *Rasulullah* telah kembali hidup."],
  },

  // ── Scene 9: 09-tangis-seluruh-kota.png (104.25 -> 118.55) ──
  // Area aman: langit fajar luas kanan/tengah atas (di atas Masjid Nabawi)
  {
    id: "s9-01",
    start: 104.45,
    end: 106.3,
    variant: "plain",
    position: "top-right",
    lines: ["Ketika Bilal tiba", "pada kalimat"],
  },
  {
    id: "s9-02",
    start: 106.35,
    end: 109.35,
    variant: "inline-accent",
    position: "top-center",
    lines: ['"*Asyhadu anna*', '*Muhammadar Rasulullah*"'],
  },
  {
    id: "s9-03",
    start: 109.55,
    end: 111.8,
    variant: "hero-above",
    position: "top-right",
    lines: ["tangis pecah", "di seluruh kota"],
  },
  {
    id: "s9-04",
    start: 111.85,
    end: 115.35,
    variant: "plain",
    position: "top-right",
    lines: ["tak ada hari lebih banyak", "meneteskan air mata"],
  },
  {
    id: "s9-05",
    start: 115.4,
    end: 118.4,
    variant: "inline-accent",
    position: "top-right",
    lines: ["di Madinah setelah", "wafatnya *Nabi*"],
  },

  // ── Scene 10: 10-penutup-kisah-bilal.png (118.55 -> 132.65) ──
  // Area aman: langit emas kanan (x >= 48%, y=200..850) & sudut bawah kanan
  {
    id: "s10-01",
    start: 118.75,
    end: 121.05,
    variant: "hero-below",
    position: "mid-right",
    lines: ["Itulah kisah hidup", "Bilal bin Rabah"],
  },
  {
    id: "s10-02",
    start: 121.25,
    end: 124.1,
    variant: "inline-accent",
    position: "mid-right-low",
    lines: ["budak yang disiksa", "karena *iman*"],
  },
  {
    id: "s10-03",
    start: 124.35,
    end: 127.55,
    variant: "hero-above",
    position: "mid-right",
    lines: ["muadzin pertama", "merdu suaranya"],
  },
  {
    id: "s10-04",
    start: 127.75,
    end: 130.4,
    variant: "plain",
    position: "bottom-right",
    lines: ["sahabat yang setia", "kepada Rasulullah"],
  },
  {
    id: "s10-05",
    start: 130.45,
    end: 132.6,
    variant: "inline-accent",
    position: "mid-right",
    lines: ["*tak pernah padam*", "hingga akhir hayat."],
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
