/**
 * Timeline presisi untuk video edukasi vertikal "Bilal bin Rabah — Part 4: Fathu Makkah"
 * Disinkronkan langsung dengan segmen suara aktual pada:
 * public/audio/bilal-part4-narasi.wav (117.95 detik, 35 segmen ucapan).
 *
 * Total durasi video termasuk end-card rujukan (3.85 detik): 121.80 detik (3654 frame @ 30 FPS).
 */

export const BILAL4_FPS = 30;
export const BILAL4_AUDIO_SEC = 117.95;
export const BILAL4_END_CARD_START_SEC = 117.95;
export const BILAL4_END_SEC = 121.8;
export const BILAL4_TOTAL_FRAMES = Math.round(BILAL4_END_SEC * BILAL4_FPS); // 3654

export const BILAL4_CHAPTER_LABEL = "PART 4 • FATHU MAKKAH";
export const BILAL4_FOOTER =
  "Sumber: ar-Rahiq al-Makhtum — Syekh Shafiyyurrahman al-Mubarakfuri";

export const BILAL4_TITLE_OVERLAY = {
  start: 0.0,
  fadeOutStart: 1.55,
  end: 2.05,
  title: "Kisah Bilal",
  subtitle: "Part 4 • Adzan di Atas Ka'bah",
} as const;

export const BILAL4_TAKBIR_OVERLAY = {
  start: 89.55,
  arabic1Start: 89.85,
  arabic2Start: 91.75,
  translationStart: 89.95,
  end: 93.7,
  arabic1: "اللهُ أَكْبَرُ،",
  arabic2: "اللهُ أَكْبَرُ",
  translation: '"Allahu Akbar, Allahu Akbar..."',
} as const;

export type Bilal4SceneId =
  | "pasukan-fathu-makkah"
  | "pembersihan-kabah"
  | "pengampunan-umum"
  | "memanggil-bilal"
  | "bilal-naik-kabah"
  | "tokoh-quraisy-terdiam"
  | "takbir-puncak-kabah"
  | "kilas-balik-ahad"
  | "gema-langit-makkah"
  | "abadi-dalam-sejarah";

export interface Bilal4Scene {
  id: Bilal4SceneId;
  start: number;
  end: number;
  src: string;
  motion: "zoom-in" | "zoom-out" | "pan-right" | "pan-left";
  filter?: string;
  objectPosition?: string;
  baseScale?: number;
}

export const BILAL4_SCENES: Bilal4Scene[] = [
  {
    id: "pasukan-fathu-makkah",
    start: 0.0,
    end: 21.65,
    src: "images/bilal/part4/01-pasukan-fathu-makkah.png",
    motion: "zoom-in",
    filter: "contrast(1.03) saturate(1.05) brightness(0.96)",
  },
  {
    id: "pembersihan-kabah",
    start: 21.65,
    end: 29.82,
    src: "images/bilal/part4/02-pembersihan-kabah.png",
    motion: "zoom-out",
    objectPosition: "50% 48%",
    filter: "contrast(1.03) saturate(1.05) brightness(0.96)",
  },
  {
    id: "pengampunan-umum",
    start: 29.82,
    end: 42.72,
    src: "images/bilal/part4/03-pengampunan-umum.png",
    motion: "pan-right",
    objectPosition: "50% 46%",
    baseScale: 1.03,
    filter: "contrast(1.03) saturate(1.05) brightness(0.95)",
  },
  {
    id: "memanggil-bilal",
    start: 42.72,
    end: 62.78,
    src: "images/bilal/part4/04-memanggil-bilal.png",
    motion: "zoom-in",
    objectPosition: "50% 42%",
    filter: "contrast(1.04) saturate(1.04) brightness(0.95)",
  },
  {
    id: "bilal-naik-kabah",
    start: 62.78,
    end: 73.92,
    src: "images/bilal/part4/05-bilal-naik-kabah.png",
    motion: "pan-left",
    objectPosition: "50% 44%",
    baseScale: 1.03,
    filter: "contrast(1.04) saturate(1.05) brightness(0.95)",
  },
  {
    id: "tokoh-quraisy-terdiam",
    start: 73.92,
    end: 83.68,
    src: "images/bilal/part4/06-tokoh-quraisy-terdiam.png",
    motion: "zoom-in",
    objectPosition: "50% 44%",
    filter: "contrast(1.04) saturate(1.04) brightness(0.95)",
  },
  {
    id: "takbir-puncak-kabah",
    start: 83.68,
    end: 93.58,
    src: "images/bilal/part4/07-takbir-puncak-kabah.png",
    motion: "zoom-in",
    objectPosition: "50% 42%",
    filter: "contrast(1.04) saturate(1.06) brightness(0.95)",
  },
  {
    id: "kilas-balik-ahad",
    start: 93.58,
    end: 106.08,
    src: "images/bilal/part4/08-kilas-balik-ahad.png",
    motion: "zoom-out",
    objectPosition: "50% 48%",
    filter: "contrast(1.04) saturate(1.06) brightness(0.95)",
  },
  {
    id: "gema-langit-makkah",
    start: 106.08,
    end: 115.22,
    src: "images/bilal/part4/09-gema-langit-makkah.png",
    motion: "pan-right",
    objectPosition: "50% 46%",
    baseScale: 1.03,
    filter: "contrast(1.03) saturate(1.07) brightness(0.96)",
  },
  {
    id: "abadi-dalam-sejarah",
    start: 115.22,
    end: 117.95,
    src: "images/bilal/part4/10-abadi-dalam-sejarah.png",
    motion: "zoom-in",
    objectPosition: "50% 48%",
    filter: "contrast(1.04) saturate(1.08) brightness(0.95)",
  },
];

export type Bilal4SubtitlePosition =
  | "top-left"
  | "top-center"
  | "top-sky"
  | "top-right"
  | "upper-mid"
  | "center"
  | "bottom-left"
  | "bottom-center"
  | "bottom-low";

export interface ProgressiveSubtitleCue {
  id: string;
  start: number;
  end: number;
  /** Baris pengantar (ukuran sedang, krem terang) */
  lead?: string;
  /** Kata/frasa yang ditegaskan (ukuran besar, tebal, warna sorotan) */
  hero?: string;
  /** Warna opsional untuk hero (default kuning emas hangat #F7D36C) */
  heroColor?: string;
  /** Baris lanjutan di bawah hero */
  follow?: string;
  /** Posisi dinamis mengikuti area lapang di setiap ilustrasi */
  position?: Bilal4SubtitlePosition;
}

export const BILAL4_SUBTITLE_CUES: ProgressiveSubtitleCue[] = [
  // Scene 1: 01-pasukan-fathu-makkah.png (0.00 -> 21.65)
  {
    id: "s1-01",
    start: 0.05,
    end: 5.05,
    lead: "Delapan tahun setelah hijrah,",
    hero: "sejarah akhirnya berbalik sempurna.",
    position: "bottom-low",
  },
  {
    id: "s1-02",
    start: 5.5,
    end: 9.0,
    lead: "Rasulullah bersama",
    hero: "sepuluh ribu pasukan muslim",
    position: "top-sky",
  },
  {
    id: "s1-03",
    start: 9.05,
    end: 12.75,
    lead: "kembali memasuki kota Makkah",
    hero: "tanpa pertumpahan darah.",
    heroColor: "#F9DE7E",
    position: "top-sky",
  },
  {
    id: "s1-04",
    start: 13.15,
    end: 17.1,
    lead: "Peristiwa besar inilah yang dikenal sebagai",
    hero: "Fathu Makkah—",
    heroColor: "#F7D36C",
    position: "top-sky",
  },
  {
    id: "s1-05",
    start: 17.25,
    end: 21.55,
    lead: "pembebasan kota suci dari kekuasaan",
    hero: "berhala dan kesyirikan.",
    heroColor: "#F6BE7A",
    position: "top-sky",
  },

  // Scene 2: 02-pembersihan-kabah.png (21.65 -> 29.82)
  {
    id: "s2-01",
    start: 21.95,
    end: 25.4,
    lead: "Setibanya di",
    hero: "Masjidil Haram,",
    follow: "Rasulullah membersihkan Ka'bah",
    heroColor: "#F7D36C",
    position: "top-sky",
  },
  {
    id: "s2-02",
    start: 25.45,
    end: 29.65,
    lead: "dari",
    hero: "ratusan berhala",
    follow: "yang dahulu dipuja kaum Quraisy.",
    heroColor: "#F9DE7E",
    position: "top-sky",
  },

  // Scene 3: 03-pengampunan-umum.png (29.82 -> 42.72)
  {
    id: "s3-01",
    start: 30.05,
    end: 34.4,
    lead: "Beliau lalu berdiri di pintu Ka'bah, menatap",
    hero: "barisan tokoh Quraisy",
    position: "top-sky",
  },
  {
    id: "s3-02",
    start: 34.45,
    end: 39.65,
    lead: "yang pernah mengusir dan menyiksa para sahabat, seraya memberikan",
    hero: "pengampunan umum:",
    heroColor: "#F7D36C",
    position: "top-sky",
  },
  {
    id: "s3-03",
    start: 40.0,
    end: 42.6,
    hero: '"Pergilah, kalian semua bebas."',
    heroColor: "#FCE084",
    position: "top-sky",
  },

  // Scene 4: 04-memanggil-bilal.png (42.72 -> 62.78)
  {
    id: "s4-01",
    start: 43.05,
    end: 45.95,
    lead: "Tak lama kemudian,",
    hero: "waktu salat tiba.",
    position: "bottom-low",
  },
  {
    id: "s4-02",
    start: 46.15,
    end: 50.6,
    lead: "Di tengah keheningan seluruh kota Makkah, Rasulullah memanggil satu nama",
    hero: "untuk naik",
    position: "bottom-low",
  },
  {
    id: "s4-03",
    start: 50.65,
    end: 54.65,
    lead: "ke",
    hero: "tempat paling tinggi",
    follow: "di atas Baitullah.",
    heroColor: "#F9DE7E",
    position: "bottom-low",
  },
  {
    id: "s4-04",
    start: 54.9,
    end: 59.35,
    lead: "Beliau tidak memilih bangsawan Quraisy,",
    hero: "bukan pula tokoh paling kaya.",
    position: "bottom-low",
  },
  {
    id: "s4-05",
    start: 59.6,
    end: 62.6,
    lead: "Beliau memanggil",
    hero: "Bilal bin Rabah.",
    heroColor: "#FCE084",
    position: "bottom-low",
  },

  // Scene 5: 05-bilal-naik-kabah.png (62.78 -> 73.92)
  {
    id: "s5-01",
    start: 63.1,
    end: 66.2,
    lead: "Bilal melangkah naik ke atas",
    hero: "atap Ka'bah—",
    heroColor: "#F7D36C",
    position: "bottom-low",
  },
  {
    id: "s5-02",
    start: 66.4,
    end: 70.15,
    lead: "di halaman yang sama tempat ia dahulu",
    hero: "diarak, dicambuk,",
    position: "bottom-low",
  },
  {
    id: "s5-03",
    start: 70.2,
    end: 73.8,
    lead: "dan",
    hero: "ditindih batu besar",
    follow: "di bawah terik matahari.",
    heroColor: "#F6BE7A",
    position: "bottom-low",
  },

  // Scene 6: 06-tokoh-quraisy-terdiam.png (73.92 -> 83.68)
  {
    id: "s6-01",
    start: 74.2,
    end: 78.85,
    lead: "Sementara di bawah sana, para pemuka Quraisy seperti",
    hero: "Abu Sufyan bin Harb,",
    heroColor: "#F7D36C",
    position: "top-sky",
  },
  {
    id: "s6-02",
    start: 79.1,
    end: 83.55,
    lead: "'Attab bin Asid, dan al-Harits bin Hisyam hanya bisa",
    hero: "terdiam menyaksikan.",
    heroColor: "#F6BE7A",
    position: "top-sky",
  },

  // Scene 7: 07-takbir-puncak-kabah.png (83.68 -> 93.58)
  // Saat takbir (89.55 -> 93.70) overlay Arab Amiri muncul di bagian atas langit
  {
    id: "s7-01",
    start: 83.95,
    end: 89.4,
    lead: "Lalu, dari puncak Ka'bah, suara itu menggema",
    hero: "membelah langit Makkah:",
    heroColor: "#F9DE7E",
    position: "bottom-low",
  },

  // Scene 8: 08-kilas-balik-ahad.png (93.58 -> 106.08)
  {
    id: "s8-01",
    start: 93.75,
    end: 99.4,
    lead: "Suara yang dahulu terhimpit batu di pasir membara",
    hero: "dan hanya sanggup berbisik lirih",
    position: "top-sky",
  },
  {
    id: "s8-02",
    start: 99.5,
    end: 101.25,
    hero: '"Ahad, Ahad",',
    heroColor: "#FCE084",
    position: "top-sky",
  },
  {
    id: "s8-03",
    start: 101.3,
    end: 105.95,
    lead: "kini",
    hero: "berkumandang paling tinggi",
    follow: "di hadapan seluruh penduduk Makkah.",
    heroColor: "#F7D36C",
    position: "top-sky",
  },

  // Scene 9: 09-gema-langit-makkah.png (106.08 -> 115.22)
  {
    id: "s9-01",
    start: 106.3,
    end: 109.8,
    lead: "Dari seorang budak yang",
    hero: "tidak berharga di mata manusia,",
    position: "top-sky",
  },
  {
    id: "s9-02",
    start: 110.0,
    end: 112.75,
    hero: "iman dan kesabaran",
    follow: "mengangkat Bilal bin Rabah",
    heroColor: "#F9DE7E",
    position: "top-sky",
  },
  {
    id: "s9-03",
    start: 112.8,
    end: 115.15,
    lead: "menjadi",
    hero: "suara pertama Islam—",
    heroColor: "#FCE084",
    position: "top-sky",
  },

  // Scene 10: 10-abadi-dalam-sejarah.png (115.22 -> 117.95)
  {
    id: "s10-01",
    start: 115.4,
    end: 117.9,
    lead: "—",
    hero: "abadi dikenang",
    follow: "sepanjang sejarah.",
    heroColor: "#FCE084",
    position: "top-sky",
  },
];

export interface Part4ReferenceKitab {
  title: string;
  author: string;
}

export const BILAL4_REFERENCE_KITABS: Part4ReferenceKitab[] = [
  {
    title: "ar-Rahiq al-Makhtum",
    author: "Syekh Shafiyyurrahman al-Mubarakfuri",
  },
];
