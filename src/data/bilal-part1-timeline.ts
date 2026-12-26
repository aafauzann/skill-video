export const BILAL1_FPS = 30;

// Audio narasi public/audio/bilal-part1-narasi.wav = 105.73s
// Ditambah jeda napas ~0.27s lalu end-card 4.00s -> total 110.00s (3300 frame)
export const BILAL1_AUDIO_END_SEC = 105.73;
export const BILAL1_END_CARD_START_SEC = 106.0;
export const BILAL1_END_SEC = 110.0;
export const BILAL1_TOTAL_FRAMES = Math.round(BILAL1_END_SEC * BILAL1_FPS);

export const BILAL1_CHAPTER_LABEL = "PART 1 • AHAD, AHAD";
export const BILAL1_FOOTER =
  "Sumber: ar-Rahiq al-Makhtum, Nurul Yaqin fi Sirati Sayyidil Mursalin";

export const BILAL1_TITLE_OVERLAY = {
  title: "Kisah Bilal",
  subtitle: "Part 1 • Ahad, Ahad",
  fadeOutStart: 1.5,
  end: 2.05,
};

export interface Bilal1ReferenceKitab {
  title: string;
  author: string;
}

export const BILAL1_REFERENCE_KITABS: Bilal1ReferenceKitab[] = [
  {
    title: "ar-Rahiq al-Makhtum",
    author: "Syekh Shafiyyurrahman al-Mubarakfuri",
  },
  {
    title: "Nurul Yaqin fi Sirati Sayyidil Mursalin",
    author: "Syekh Muhammad al-Khudhari Bek",
  },
];

export type KenBurnsMotion = "zoom-in" | "zoom-out" | "pan-right" | "pan-left";

export interface Bilal1Scene {
  id: string;
  src: string;
  start: number;
  end: number;
  motion: KenBurnsMotion;
  baseScale?: number;
  objectPosition?: string;
  filter?: string;
}

/**
 * 10 adegan visual (dengan 1 shot tambahan 04b untuk variasi lorong Makkah)
 * disinkronkan tepat ke batas jeda suara bilal-part1-narasi.wav (105.73s).
 */
export const BILAL1_SCENES: Bilal1Scene[] = [
  {
    id: "01-padang-pasir-makkah",
    src: "images/bilal/part1/01-padang-pasir-makkah.png",
    start: 0.0,
    end: 17.44,
    motion: "zoom-in",
    baseScale: 1.03,
    objectPosition: "50% 45%",
  },
  {
    id: "02-batu-besar-dada",
    src: "images/bilal/part1/02-batu-besar-dada.png",
    start: 17.44,
    end: 27.18,
    motion: "zoom-in",
    baseScale: 1.03,
    objectPosition: "50% 55%",
  },
  {
    id: "03-ancaman-umayyah",
    src: "images/bilal/part1/03-ancaman-umayyah.png",
    start: 27.18,
    end: 33.28,
    motion: "pan-right",
    baseScale: 1.04,
    objectPosition: "50% 48%",
  },
  {
    id: "04-diseret-jalan-makkah",
    src: "images/bilal/part1/04-diseret-jalan-makkah.png",
    start: 33.28,
    end: 36.62,
    motion: "pan-left",
    baseScale: 1.04,
    objectPosition: "50% 50%",
  },
  {
    id: "04b-diseret-lorong-makkah",
    src: "images/bilal/part1/04b-diseret-lorong-makkah.png",
    start: 36.62,
    end: 42.99,
    motion: "zoom-in",
    baseScale: 1.03,
    objectPosition: "50% 55%",
  },
  {
    id: "05-ahad-ahad",
    src: "images/bilal/part1/05-ahad-ahad.png",
    start: 42.99,
    end: 61.19,
    motion: "zoom-in",
    baseScale: 1.08,
    objectPosition: "60% 48%",
  },
  {
    id: "06-iman-tak-tergoyahkan",
    src: "images/bilal/part1/06-iman-tak-tergoyahkan.png",
    start: 61.19,
    end: 71.59,
    motion: "zoom-out",
    baseScale: 1.02,
    objectPosition: "50% 44%",
  },
  {
    id: "07-abu-bakar-melintas",
    src: "images/bilal/part1/07-abu-bakar-melintas.png",
    start: 71.59,
    end: 82.82,
    motion: "zoom-in",
    baseScale: 1.03,
    objectPosition: "50% 35%",
  },
  {
    id: "08-abu-bakar-menebus",
    src: "images/bilal/part1/08-abu-bakar-menebus.png",
    start: 82.82,
    end: 89.11,
    motion: "pan-right",
    baseScale: 1.03,
    objectPosition: "50% 50%",
  },
  {
    id: "09-rantai-putus",
    src: "images/bilal/part1/09-rantai-putus.png",
    start: 89.11,
    end: 93.18,
    motion: "zoom-out",
    baseScale: 1.02,
    objectPosition: "50% 50%",
  },
  {
    id: "10-jembatan-ke-part2",
    src: "images/bilal/part1/10-jembatan-ke-part2.png",
    start: 93.18,
    end: BILAL1_END_CARD_START_SEC,
    motion: "pan-left",
    baseScale: 1.04,
    objectPosition: "50% 46%",
  },
];

export type SubtitlePosition =
  | "top-left"
  | "top-center"
  | "upper-mid"
  | "center"
  | "bottom-center"
  | "bottom-left";

export interface ProgressiveSubtitleCue {
  id: string;
  start: number;
  end: number;
  lead?: string;
  hero?: string;
  follow?: string;
  heroColor?: string;
  position?: SubtitlePosition;
}

/**
 * Overlay teks Arab & terjemahan pada Scene 5 ("Ahad... Ahad... Yang Maha Esa...").
 * Ditempatkan di celah langit atas-tengah agar tidak menutupi wajah Bilal.
 */
export const BILAL1_AHAD_OVERLAY = {
  start: 55.15,
  end: 61.15,
  firstAhadSec: 55.38,
  secondAhadSec: 56.8,
  firstMeaningSec: 58.22,
  secondMeaningSec: 59.82,
};

/**
 * Subtitle progresif berkapitalisasi EYD asli (tanpa text-transform).
 * Setiap posisi dipilih mengikuti celah kosong ilustrasi agar tidak menindih tokoh/objek utama.
 */
export const BILAL1_SUBTITLE_CUES: ProgressiveSubtitleCue[] = [
  // Scene 1: 01-padang-pasir-makkah.png (celah kosong: pasir bawah)
  {
    id: "s1-a",
    start: 0.05,
    end: 3.65,
    lead: "Di tengah teriknya padang pasir",
    hero: "Makkah",
    follow: "yang membara,",
    position: "bottom-center",
  },
  {
    id: "s1-b",
    start: 3.78,
    end: 10.25,
    lead: "seorang budak bernama",
    hero: "Bilal bin Rabah",
    follow: "diseret keluar oleh majikannya, Umayyah bin Khalaf.",
    position: "bottom-center",
  },
  {
    id: "s1-c",
    start: 10.8,
    end: 17.3,
    lead: "Di bawah matahari yang menyengat,",
    follow: "punggungnya diletakkan di atas pasir panas yang sanggup membakar kulit.",
    position: "bottom-center",
  },

  // Scene 2: 02-batu-besar-dada.png (celah kosong: langit atas)
  {
    id: "s2-a",
    start: 18.0,
    end: 23.0,
    lead: "Tak berhenti di situ,",
    hero: "Umayyah",
    follow: "memerintahkan anak buahnya mengangkat sebuah batu besar yang berat,",
    position: "top-center",
  },
  {
    id: "s2-b",
    start: 23.05,
    end: 27.05,
    lead: "lalu menindihkannya",
    hero: "tepat di atas dada Bilal.",
    position: "top-center",
  },

  // Scene 3: 03-ancaman-umayyah.png (celah kosong: langit atas)
  {
    id: "s3-a",
    start: 27.7,
    end: 29.55,
    lead: "Ia kemudian memaksa:",
    position: "top-center",
  },
  {
    id: "s3-b",
    start: 29.65,
    end: 33.15,
    hero: "“Tinggalkan agama Muhammad!",
    follow: "Sembahlah berhala kami!”",
    heroColor: "#F7D36C",
    position: "top-center",
  },

  // Scene 4: 04-diseret-jalan-makkah.png (celah kosong: pasir jalanan bawah)
  {
    id: "s4-a",
    start: 33.75,
    end: 36.55,
    lead: "Setiap hari,",
    hero: "siksaan itu diulang.",
    position: "bottom-center",
  },

  // Scene 4b: 04b-diseret-lorong-makkah.png (celah kosong: langit atas)
  {
    id: "s4-b",
    start: 37.0,
    end: 42.8,
    lead: "Lehernya bahkan diikat tali dan diseret keliling jalanan",
    hero: "Makkah",
    follow: "oleh anak-anak yang bersorak mengejek.",
    position: "top-center",
  },

  // Scene 5: 05-ahad-ahad.png (celah kosong: langit atas; setelah 55.15s digantikan overlay Arab)
  {
    id: "s5-a",
    start: 43.65,
    end: 49.35,
    lead: "Namun di bawah tindihan batu yang mencekik napas",
    follow: "dan lecutan cambuk yang merobek kulit,",
    position: "top-center",
  },
  {
    id: "s5-b",
    start: 49.42,
    end: 55.05,
    lead: "hanya satu kata yang terus keluar dari bibir",
    hero: "Bilal",
    follow: "dengan lirih namun tak tergoyahkan:",
    position: "top-center",
  },

  // Scene 6: 06-iman-tak-tergoyahkan.png (celah kosong: langit atas)
  {
    id: "s6-a",
    start: 61.62,
    end: 65.15,
    lead: "Tidak ada keluhan.",
    hero: "Tidak ada kata menyerah.",
    position: "top-center",
  },
  {
    id: "s6-b",
    start: 65.45,
    end: 71.45,
    lead: "Bagi Bilal,",
    follow: "rasa sakit di tubuhnya jauh lebih ringan daripada kehilangan iman di dalam hatinya.",
    position: "top-center",
  },

  // Scene 7: 07-abu-bakar-melintas.png (celah kosong: pasir bawah agar wajah Abu Bakar bersih)
  {
    id: "s7-a",
    start: 71.9,
    end: 78.55,
    lead: "Hingga pada suatu hari, seorang sahabat mulia bernama",
    hero: "Abu Bakar ash-Shiddiq",
    follow: "melintas dan menyaksikan penyiksaan kejam itu.",
    position: "bottom-center",
  },
  {
    id: "s7-b",
    start: 79.25,
    end: 82.7,
    lead: "Hatinya hancur",
    follow: "melihat saudara seimannya disiksa tanpa ampun.",
    position: "bottom-center",
  },

  // Scene 8: 08-abu-bakar-menebus.png (celah kosong: langit atas)
  {
    id: "s8-a",
    start: 83.1,
    end: 89.0,
    lead: "Tanpa berpikir panjang,",
    hero: "Abu Bakar",
    follow: "menebus Bilal dari tangan Umayyah bin Khalaf dan langsung memerdekakannya.",
    position: "top-center",
  },

  // Scene 9: 09-rantai-putus.png (celah kosong: langit atas)
  {
    id: "s9-a",
    start: 89.35,
    end: 93.05,
    lead: "Hari itu, rantai perbudakan di tubuh",
    hero: "Bilal",
    follow: "akhirnya putus.",
    position: "top-center",
  },

  // Scene 10: 10-jembatan-ke-part2.png (celah kosong: langit fajar atas)
  {
    id: "s10-a",
    start: 93.55,
    end: 99.95,
    lead: "Namun sejarah baru saja dimulai—",
    follow: "sebab suara yang dahulu hanya berucap lirih di bawah tindihan batu Makkah,",
    position: "top-center",
  },
  {
    id: "s10-b",
    start: 100.05,
    end: 105.75,
    lead: "kelak akan dipercaya menjadi",
    hero: "suara pertama",
    follow: "yang memanggil seluruh umat Islam menuju salat.",
    position: "top-center",
  },
];
