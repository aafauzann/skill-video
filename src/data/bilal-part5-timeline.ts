/**
 * Timeline presisi untuk video edukasi vertikal
 * "Bilal bin Rabah — Part 5: Adzan Terakhir"
 * Disinkronkan langsung dengan transkripsi word-level Whisper pada:
 * public/audio/bilal-part5-narasi.wav (132.65 detik, 38 segmen kalimat).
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
    // Turban Bilal mulai y ≈ 290px, jadi overlay dibuat ringkas di y = 148..248px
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
    // Whisper: "Allahu Akbar, Allahu Akbar" = 92.86 -> 95.60 ("menggema" -> 96.24)
    // Turban Bilal mulai y ≈ 350px, jadi overlay aman di y = 176..290px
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
    // Anchor di bawah agar kepala/sorban Bilal tidak naik ke zona subtitle langit atas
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
 * Posisi area kosong (negative space) terukur dari koordinat grid tiap ilustrasi
 * agar teks TIDAK PERNAH menutup wajah, sorban, tubuh tokoh utama, atau Masjid Nabawi.
 */
export type Bilal5SubtitlePosition =
  | "top-sky" // langit atas luas tengah (Scene 1, 5)
  | "top-sky-compact" // langit atas ringkas di atas kepala (Scene 2, 8)
  | "top-sky-above-abu" // langit atas kanan di sebelah kanan kepala Bilal & di atas Abu Bakar (Scene 3)
  | "top-sky-left" // langit/dinding kiri atas di atas kepala Bilal & cucu Nabi (Scene 7)
  | "top-sky-right" // langit fajar kanan atas menjauhi pohon kurma kiri (Scene 9)
  | "side-sky-right" // langit emas kanan (x >= 48%) menjauhi Bilal di sisi kiri (Scene 10)
  | "wall-top-left" // dinding gelap kiri atas di luar sorotan jendela (Scene 4)
  | "wall-top-left-low" // sudut dinding kiri atas menjauhi Bilal bersimpuh (Scene 6)
  | "bottom-low"; // bagian bawah tengah (awal Scene 1 saat Title Overlay aktif)

export interface ProgressiveSubtitleCue {
  id: string;
  start: number;
  end: number;
  /** Baris 1: frasa pengantar (krem terang #F8F4EC, semibold) */
  lead: string;
  /** Baris 2: kata/frasa kunci (kuning emas #E8C15A, extrabold) */
  hero: string;
  /** Warna opsional untuk baris 2 */
  heroColor?: string;
  /** Posisi dinamis mengikuti area kosong masing-masing ilustrasi */
  position: Bilal5SubtitlePosition;
  /** Rasio jeda munculnya baris 2 dari total durasi (default 0.28) */
  heroDelayRatio?: number;
}

export const BILAL5_SUBTITLE_CUES: ProgressiveSubtitleCue[] = [
  // ── Scene 1: 01-madinah-berduka.png (0.00 -> 14.00) ──
  // Whisper:
  //   0.00-2.78: Setelah puncak kemuliaan di atas atap Ka'bah,
  //   3.60-7.00: Ujian paling berat dalam hidup Bilal bin Rabah akhirnya tiba.
  //   7.78-9.32: Pada tahun 11 Hijriyah,
  //   9.82-13.54: Rasulullah wafat meninggalkan Madinah dalam duka yang teramat dalam.
  {
    id: "s1-01",
    start: 0.0,
    end: 3.15,
    lead: "Setelah puncak kemuliaan",
    hero: "di atas atap Ka'bah",
    position: "bottom-low",
  },
  {
    id: "s1-02",
    start: 3.55,
    end: 7.35,
    lead: "ujian paling berat",
    hero: "Bilal bin Rabah tiba",
    position: "top-sky",
  },
  {
    id: "s1-03",
    start: 7.75,
    end: 9.65,
    lead: "Pada tahun",
    hero: "11 Hijriyah",
    position: "top-sky",
  },
  {
    id: "s1-04",
    start: 9.8,
    end: 13.85,
    lead: "Rasulullah wafat dalam",
    hero: "duka yang teramat dalam",
    position: "top-sky",
  },

  // ── Scene 2: 02-bilal-tercekat-adzan.png (14.00 -> 32.25) ──
  // Area kosong: Langit atas ringkas (y=152..250px, 40px+ DI ATAS sorban Bilal y=290px)
  // Whisper:
  //   14.30-15.24: Sejak hari itu,
  //   15.74-19.64: Bilal merasa tidak lagi sanggup mengumandangkan adzan di Masjid Nabawi.
  //   20.32-22.00: Setiap kali sampai pada kalimat
  //   22.00-24.70: Asyhadu anna Muhammadar Rasulullah, (ARABIC OVERLAY)
  //   25.54-26.82: suaranya tercekat
  //   26.82-28.94: dan air matanya mengalir deras
  //   28.94-31.94: karena rindu yang tak tertahankan kepada sang kekasih.
  {
    id: "s2-01",
    start: 14.25,
    end: 17.55,
    lead: "Sejak hari itu, Bilal",
    hero: "tak lagi sanggup",
    position: "top-sky-compact",
  },
  {
    id: "s2-02",
    start: 17.6,
    end: 19.95,
    lead: "mengumandangkan adzan",
    hero: "di Masjid Nabawi",
    position: "top-sky-compact",
  },
  {
    id: "s2-03",
    start: 20.25,
    end: 21.9,
    lead: "Setiap kali sampai",
    hero: "pada kalimat",
    position: "top-sky-compact",
  },
  // 21.95 -> 25.25: Overlay Arab "أَشْهَدُ أَنَّ مُحَمَّدًا رَسُوْلُ اللهِ" (y=148..248px)
  {
    id: "s2-04",
    start: 25.45,
    end: 26.85,
    lead: "suaranya",
    hero: "tercekat pilu",
    position: "top-sky-compact",
  },
  {
    id: "s2-05",
    start: 26.9,
    end: 28.9,
    lead: "dan air matanya",
    hero: "mengalir deras",
    position: "top-sky-compact",
  },
  {
    id: "s2-06",
    start: 28.95,
    end: 32.15,
    lead: "karena rindu",
    hero: "kepada sang kekasih",
    position: "top-sky-compact",
  },

  // ── Scene 3: 03-izin-ke-syam.png (32.25 -> 45.00) ──
  // Area kosong: Langit kanan atas (left: 46%, di kanan kepala Bilal & 70px di atas Abu Bakar)
  // Whisper:
  //   32.46-33.26: Akhirnya,
  //   33.80-36.24: Bilal meminta izin kepada Khalifah Abu Bakar
  //   36.24-39.18: untuk meninggalkan Madinah dan berjihad di negeri Syam.
  //   39.74-41.38: Ia pun tinggal di sana cukup lama,
  //   42.12-44.68: jauh dari kota yang menyimpan terlalu banyak kenangan.
  {
    id: "s3-01",
    start: 32.45,
    end: 36.2,
    lead: "Akhirnya, Bilal meminta izin",
    hero: "Khalifah Abu Bakar",
    position: "top-sky-above-abu",
  },
  {
    id: "s3-02",
    start: 36.25,
    end: 39.45,
    lead: "meninggalkan Madinah",
    hero: "ke negeri Syam",
    position: "top-sky-above-abu",
  },
  {
    id: "s3-03",
    start: 39.7,
    end: 41.8,
    lead: "tinggal di sana",
    hero: "cukup lama",
    position: "top-sky-above-abu",
  },
  {
    id: "s3-04",
    start: 42.05,
    end: 44.9,
    lead: "jauh dari kota",
    hero: "penuh kenangan",
    position: "top-sky-above-abu",
  },

  // ── Scene 4: 04-mimpi-bertemu-rasul.png (45.00 -> 57.85) ──
  // Area kosong: Dinding gelap bagian kiri atas di luar sorotan cahaya jendela
  // Whisper:
  //   45.24-46.86: Hingga suatu malam,
  //   47.46-49.48: Bilal bermimpi bertemu Rasulullah.
  //   50.08-52.58: Dalam mimpi itu, beliau menyapa dengan lembut:
  //   53.12-54.86: "Ada apa ini wahai Bilal?
  //   55.38-57.46: Mengapa engkau tidak pernah menziarahiku?"
  {
    id: "s4-01",
    start: 45.2,
    end: 47.2,
    lead: "Hingga suatu",
    hero: "malam hening",
    position: "wall-top-left",
  },
  {
    id: "s4-02",
    start: 47.4,
    end: 49.85,
    lead: "Bilal bermimpi",
    hero: "bertemu Rasulullah",
    position: "wall-top-left",
  },
  {
    id: "s4-03",
    start: 50.05,
    end: 52.9,
    lead: "beliau menyapa",
    hero: "dengan lembut:",
    position: "wall-top-left",
  },
  {
    id: "s4-04",
    start: 53.1,
    end: 55.15,
    lead: '"Ada apa ini',
    hero: 'wahai Bilal?"',
    position: "wall-top-left",
  },
  {
    id: "s4-05",
    start: 55.35,
    end: 57.75,
    lead: '"Mengapa tak pernah',
    hero: 'menziarahiku?"',
    position: "wall-top-left",
  },

  // ── Scene 5: 05-perjalanan-ke-madinah.png (57.85 -> 65.25) ──
  // Area kosong: Langit fajar luas bagian atas di atas bukit pasir
  // Whisper:
  //   58.16-60.68: Bilal terbangun dengan hati yang bergetar hebat.
  //   61.26-64.88: Keesokan harinya, ia segera memacu tunggangannya menuju Madinah.
  {
    id: "s5-01",
    start: 58.1,
    end: 60.95,
    lead: "Bilal terbangun dengan",
    hero: "hati bergetar hebat",
    position: "top-sky",
  },
  {
    id: "s5-02",
    start: 61.2,
    end: 65.1,
    lead: "segera memacu tunggangan",
    hero: "menuju Madinah",
    position: "top-sky",
  },

  // ── Scene 6: 06-ziarah-makam-nabi.png (65.25 -> 70.10) ──
  // Area kosong: Sudut dinding atas kiri menjauhi sosok Bilal yang bersimpuh
  // Whisper:
  //   65.56-68.52: Setibanya di sana, ia menziarahi makam Nabi
  //   68.52-69.88: sambil menangis pilu.
  {
    id: "s6-01",
    start: 65.5,
    end: 68.45,
    lead: "Ia menziarahi",
    hero: "makam Nabi",
    position: "wall-top-left-low",
  },
  {
    id: "s6-02",
    start: 68.5,
    end: 70.0,
    lead: "sambil",
    hero: "menangis pilu",
    position: "wall-top-left-low",
  },

  // ── Scene 7: 07-hasan-husein-memohon.png (70.10 -> 82.60) ──
  // Area kosong: Ruang langit/dinding kiri atas di atas kepala Bilal & cucu Nabi
  // Whisper:
  //   70.34-73.42: Tak lama kemudian, dua cucu kesayangan Rasulullah,
  //   73.92-74.82: Hasan dan Husein
  //   74.82-76.80: datang memeluknya dan memohon:
  //   77.50-78.20: "Wahai paman,
  //   78.68-82.45: kami sangat rindu mendengar adzanmu seperti dahulu di zaman kakek."
  {
    id: "s7-01",
    start: 70.3,
    end: 73.75,
    lead: "Dua cucu kesayangan",
    hero: "Rasulullah",
    position: "top-sky-left",
  },
  {
    id: "s7-02",
    start: 73.9,
    end: 75.05,
    lead: "datanglah",
    hero: "Hasan dan Husein",
    position: "top-sky-left",
  },
  {
    id: "s7-03",
    start: 75.1,
    end: 77.2,
    lead: "memeluknya",
    hero: "dan memohon:",
    position: "top-sky-left",
  },
  {
    id: "s7-04",
    start: 77.45,
    end: 80.5,
    lead: '"Wahai paman, kami',
    hero: "rindu mendengar adzanmu",
    position: "top-sky-left",
  },
  {
    id: "s7-05",
    start: 80.55,
    end: 82.5,
    lead: "seperti dahulu",
    hero: 'di zaman kakek"',
    position: "top-sky-left",
  },

  // ── Scene 8: 08-takbir-menggema-madinah.png (82.60 -> 104.25) ──
  // Area kosong: Langit keemasan atas (y=158..270px, 80px DI ATAS sorban Bilal y=350px)
  // Whisper:
  //   82.70-84.96: Bilal tak kuasa menolak permintaan itu.
  //   85.54-89.06: Ia pun naik ke tempat ia biasa berdiri semasa hidup Rasulullah,
  //   89.50-91.24: lalu mulai mengumandangkan adzan.
  //   91.82-96.24: Saat lafaz "Allahu Akbar, Allahu Akbar" menggema, (ARABIC OVERLAY 92.75..96.40)
  //   96.68-98.50: seluruh kota Madinah terhenyak.
  //   99.12-101.16: Penduduk Madinah berhamburan keluar rumah,
  //   101.56-104.00: mengira seolah-olah Rasulullah telah kembali hidup.
  {
    id: "s8-01",
    start: 82.7,
    end: 85.25,
    lead: "Bilal tak kuasa",
    hero: "menolak permintaan",
    position: "top-sky-compact",
  },
  {
    id: "s8-02",
    start: 85.5,
    end: 89.25,
    lead: "Ia naik ke",
    hero: "tempat biasanya",
    position: "top-sky-compact",
  },
  {
    id: "s8-03",
    start: 89.45,
    end: 92.6,
    lead: "mulai mengumandangkan",
    hero: "adzan terakhir",
    position: "top-sky-compact",
  },
  // 92.75 -> 96.40: Overlay Arab "اللهُ أَكْبَرُ، اللهُ أَكْبَرُ" (y=156..270px)
  {
    id: "s8-04",
    start: 96.65,
    end: 98.85,
    lead: "Seluruh kota",
    hero: "Madinah terhenyak",
    position: "top-sky-compact",
  },
  {
    id: "s8-05",
    start: 99.1,
    end: 101.35,
    lead: "penduduk berhamburan",
    hero: "keluar rumah",
    position: "top-sky-compact",
  },
  {
    id: "s8-06",
    start: 101.5,
    end: 104.1,
    lead: "mengira Rasulullah",
    hero: "telah kembali hidup",
    position: "top-sky-compact",
  },

  // ── Scene 9: 09-tangis-seluruh-kota.png (104.25 -> 118.55) ──
  // Area kosong: Langit fajar atas di atas Masjid Nabawi (menjauhi pohon kurma kiri)
  // Whisper:
  //   104.48-106.32: Dan ketika Bilal tiba pada kalimat
  //   106.32-108.96: "Asyhadu anna Muhammadar Rasulullah",
  //   109.60-111.84: tangis seluruh kota pecah.
  //   111.84-115.38: Tak pernah ada hari yang lebih banyak meneteskan air mata di Madinah
  //   115.38-118.22: setelah wafatnya Nabi melebihi hari itu.
  {
    id: "s9-01",
    start: 104.45,
    end: 106.3,
    lead: "Ketika Bilal tiba",
    hero: "pada kalimat",
    position: "top-sky-right",
  },
  {
    id: "s9-02",
    start: 106.35,
    end: 109.35,
    lead: "Asyhadu anna",
    hero: "Muhammadar Rasulullah",
    position: "top-sky-right",
  },
  {
    id: "s9-03",
    start: 109.55,
    end: 111.8,
    lead: "tangis seluruh",
    hero: "kota pecah",
    position: "top-sky-right",
  },
  {
    id: "s9-04",
    start: 111.85,
    end: 115.35,
    lead: "tak ada hari lebih banyak",
    hero: "meneteskan air mata",
    position: "top-sky-right",
  },
  {
    id: "s9-05",
    start: 115.4,
    end: 118.4,
    lead: "di Madinah setelah",
    hero: "wafatnya Nabi",
    position: "top-sky-right",
  },

  // ── Scene 10: 10-penutup-kisah-bilal.png (118.55 -> 132.65) ──
  // Area kosong: Langit emas sisi kanan (x >= 48%), 100% di luar bahu/sorban Bilal
  // Whisper:
  //   118.78-120.80: Itulah kisah hidup Bilal bin Rabah—
  //   121.28-123.82: budak yang disiksa karena mempertahankan iman,
  //   124.38-127.36: muadzin pertama yang dipilih karena kemerduan suaranya,
  //   127.78-130.42: dan sahabat yang kesetiaannya kepada Rasulullah
  //   130.42-132.62: tak pernah padam hingga akhir hayatnya.
  {
    id: "s10-01",
    start: 118.75,
    end: 121.05,
    lead: "Itulah kisah hidup",
    hero: "Bilal bin Rabah",
    position: "side-sky-right",
  },
  {
    id: "s10-02",
    start: 121.25,
    end: 124.1,
    lead: "budak yang disiksa",
    hero: "mempertahankan iman",
    position: "side-sky-right",
  },
  {
    id: "s10-03",
    start: 124.35,
    end: 127.55,
    lead: "muadzin pertama",
    hero: "merdu suaranya",
    position: "side-sky-right",
  },
  {
    id: "s10-04",
    start: 127.75,
    end: 130.4,
    lead: "kesetiaan kepada",
    hero: "Rasulullah",
    position: "side-sky-right",
  },
  {
    id: "s10-05",
    start: 130.45,
    end: 132.6,
    lead: "tak pernah padam",
    hero: "hingga akhir hayat",
    position: "side-sky-right",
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
