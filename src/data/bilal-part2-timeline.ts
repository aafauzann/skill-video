/**
 * Timeline presisi untuk video edukasi vertikal "Bilal bin Rabah — Part 2"
 * Disinkronkan langsung dengan audio: public/audio/bilal-part2-narasi.wav (136.37 detik)
 * Total durasi video termasuk end-card rujukan (3.63 detik): 140.00 detik (4200 frame @ 30 FPS).
 */

export const BILAL2_FPS = 30;
export const BILAL2_AUDIO_SEC = 136.37;
export const BILAL2_END_CARD_START_SEC = 136.37;
export const BILAL2_END_SEC = 140.0;
export const BILAL2_TOTAL_FRAMES = Math.round(BILAL2_END_SEC * BILAL2_FPS); // 4200

export const BILAL2_CHAPTER_LABEL = "PART 2 • MUADZIN PERTAMA";
export const BILAL2_FOOTER =
  "Sumber: ar-Rahiq al-Makhtum, Nurul Yaqin fi Sirati Sayyidil Mursalin";

export const BILAL2_TITLE_OVERLAY = {
  start: 0.0,
  fadeOutStart: 1.55,
  end: 2.05,
  title: "Kisah Bilal",
  subtitle: "Part 2",
} as const;

export type Bilal2SceneId =
  | "madinah-pagi"
  | "demam"
  | "syair-rindu"
  | "idzkhir-jalil"
  | "majannah-syamah"
  | "doa-madinah"
  | "musyawarah"
  | "simbol-usulan"
  | "mimpi-abdullah"
  | "transisi-kota"
  | "adzan-fajar";

export interface Bilal2Scene {
  id: Bilal2SceneId;
  start: number;
  end: number;
  src: string;
  motion: "zoom-in" | "zoom-out" | "pan-right" | "pan-left";
  filter?: string;
  /** Posisi fokus gambar agar komposisi framing optimal */
  objectPosition?: string;
  /** Skala awal/akhir khusus untuk variasi Ken Burns */
  baseScale?: number;
}

export const BILAL2_SCENES: Bilal2Scene[] = [
  {
    id: "madinah-pagi",
    start: 0.0,
    end: 6.15,
    src: "images/bilal/part2/01-madinah-pagi.png",
    motion: "zoom-in",
    filter: "contrast(1.03) saturate(1.04) brightness(0.96)",
  },
  {
    id: "demam",
    start: 6.15,
    end: 10.88,
    src: "images/bilal/part2/02-bilal-abubakar-demam.png",
    motion: "zoom-in",
    filter: "contrast(1.04) saturate(1.02) brightness(0.93)",
  },
  {
    id: "syair-rindu",
    start: 10.88,
    end: 16.72,
    src: "images/bilal/part2/03-bilal-syair-rindu.png",
    motion: "zoom-out",
    filter: "contrast(1.04) saturate(1.05) brightness(0.94)",
  },
  {
    id: "idzkhir-jalil",
    start: 16.72,
    end: 33.68,
    src: "images/bilal/part2/04-lembah-idzkhir-jalil.png",
    motion: "pan-right",
    objectPosition: "50% 78%",
    baseScale: 1.14,
    filter: "contrast(1.03) saturate(1.06) brightness(0.9)",
  },
  {
    id: "majannah-syamah",
    start: 33.68,
    end: 49.78,
    src: "images/bilal/part2/05-majannah-syamah-thafil.png",
    motion: "zoom-out",
    objectPosition: "50% 35%",
    baseScale: 1.04,
    filter: "contrast(1.04) saturate(1.04) brightness(0.9)",
  },
  {
    id: "doa-madinah",
    start: 49.78,
    end: 84.5,
    src: "images/bilal/part2/06-cahaya-doa-madinah.png",
    motion: "zoom-in",
    objectPosition: "50% 42%",
    filter: "contrast(1.04) saturate(1.08) brightness(0.92)",
  },
  {
    id: "musyawarah",
    start: 84.5,
    end: 91.0,
    src: "images/bilal/part2/07-musyawarah-masjid.png",
    motion: "zoom-in",
    filter: "contrast(1.04) saturate(1.04) brightness(0.94)",
  },
  {
    id: "simbol-usulan",
    start: 91.0,
    end: 103.4,
    src: "images/bilal/part2/08-simbol-usulan-adzan.png",
    motion: "pan-left",
    filter: "contrast(1.04) saturate(1.05) brightness(0.93)",
  },
  {
    id: "mimpi-abdullah",
    start: 103.4,
    end: 114.78,
    src: "images/bilal/part2/09-mimpi-abdullah-bin-zaid.png",
    motion: "zoom-in",
    filter: "contrast(1.04) saturate(1.05) brightness(0.95)",
  },
  {
    id: "transisi-kota",
    start: 114.78,
    end: 123.98,
    src: "images/bilal/part2/10-transisi-makkah-madinah.png",
    motion: "pan-right",
    filter: "contrast(1.04) saturate(1.07) brightness(0.95)",
  },
  {
    id: "adzan-fajar",
    start: 123.98,
    end: 136.37,
    src: "images/bilal/part2/11-bilal-adzan-fajar.png",
    motion: "zoom-out",
    filter: "contrast(1.05) saturate(1.08) brightness(0.96)",
  },
];

export interface ProgressiveSubtitleCue {
  id: string;
  start: number;
  end: number;
  text: string;
  /** Kata/frasa yang disorot kuning emas hangat (exact substring match) */
  highlights?: string[];
  position?: "top" | "bottom" | "upper-mid";
}

export const BILAL2_SUBTITLE_CUES: ProgressiveSubtitleCue[] = [
  // Scene 1: 01-madinah-pagi.png (0.00 -> 6.15)
  {
    id: "s1-01",
    start: 0.15,
    end: 3.05,
    text: "Setelah merdeka dan berhijrah ke Madinah,",
    highlights: ["Madinah"],
    position: "bottom",
  },
  {
    id: "s1-02",
    start: 3.2,
    end: 6.0,
    text: "kehidupan Bilal bin Rabah berubah total.",
    highlights: ["Bilal bin Rabah"],
    position: "bottom",
  },

  // Scene 2: 02-bilal-abubakar-demam.png (6.15 -> 10.88)
  {
    id: "s2-01",
    start: 6.55,
    end: 10.65,
    text: "Di kota yang baru itu, ia sempat terserang demam bersama Abu Bakar.",
    highlights: ["Abu Bakar"],
    position: "bottom",
  },

  // Scene 3: 03-bilal-syair-rindu.png (10.88 -> 16.72)
  {
    id: "s3-01",
    start: 11.3,
    end: 16.45,
    text: "Saat panas tubuhnya mereda, Bilal melantunkan syair kerinduan pada tanah Makkah:",
    highlights: ["Bilal", "Makkah"],
    position: "bottom",
  },

  // Scene 6 intro (before Arabic Doa card starts): 49.78 -> 53.00
  {
    id: "s6-intro",
    start: 50.05,
    end: 52.85,
    text: "Mendengar itu, Rasulullah berdoa:",
    highlights: ["Rasulullah"],
    position: "bottom",
  },

  // Scene 7: 07-musyawarah-masjid.png (84.50 -> 91.00)
  {
    id: "s7-01",
    start: 85.0,
    end: 88.8,
    text: "Tak lama kemudian, jumlah kaum muslimin semakin bertambah.",
    position: "bottom",
  },
  {
    id: "s7-02",
    start: 89.0,
    end: 90.85,
    text: "Mereka pun bermusyawarah...",
    highlights: ["bermusyawarah"],
    position: "bottom",
  },

  // Scene 8: 08-simbol-usulan-adzan.png (91.00 -> 103.40)
  {
    id: "s8-01",
    start: 91.3,
    end: 95.9,
    text: "Ada yang mengusulkan mengibarkan bendera, menyalakan api,",
    position: "bottom",
  },
  {
    id: "s8-02",
    start: 96.05,
    end: 99.9,
    text: "meniup terompet seperti Yahudi, hingga membunyikan lonceng seperti Nasrani...",
    highlights: ["Yahudi", "Nasrani"],
    position: "bottom",
  },
  {
    id: "s8-03",
    start: 100.05,
    end: 103.2,
    text: "hingga akhirnya seruan suara dipilih, meski lafaz atau bunyinya belum ditetapkan.",
    highlights: ["seruan suara"],
    position: "bottom",
  },

  // Scene 9: 09-mimpi-abdullah-bin-zaid.png (103.40 -> 114.78)
  {
    id: "s9-01",
    start: 103.85,
    end: 109.2,
    text: "Hingga seorang sahabat Anshar, Abdullah bin Zaid, bermimpi diajarkan lafaz adzan.",
    highlights: ["Anshar", "Abdullah bin Zaid"],
    position: "bottom",
  },
  {
    id: "s9-02",
    start: 109.6,
    end: 114.55,
    text: "Ketika mimpi itu diceritakan kepada Nabi, beliau membenarkannya.",
    highlights: ["Nabi"],
    position: "bottom",
  },

  // Scene 10: 10-transisi-makkah-madinah.png (114.78 -> 123.98)
  {
    id: "s10-01",
    start: 115.2,
    end: 120.4,
    text: "Rasulullah lalu meminta Abdullah mengajarkan kalimat tersebut kepada Bilal bin Rabah,",
    highlights: ["Rasulullah", "Abdullah", "Bilal bin Rabah"],
    position: "bottom",
  },
  {
    id: "s10-02",
    start: 120.7,
    end: 123.75,
    text: "karena suaranya paling merdu dan paling lantang.",
    highlights: ["paling merdu", "paling lantang"],
    position: "bottom",
  },

  // Scene 11: 11-bilal-adzan-fajar.png (123.98 -> 136.37)
  {
    id: "s11-01",
    start: 124.45,
    end: 130.65,
    text: "Sejak hari itu, suara yang dahulu hanya berucap lirih di bawah tindihan batu besar Makkah,",
    highlights: ["Makkah"],
    position: "bottom",
  },
  {
    id: "s11-02",
    start: 131.0,
    end: 136.15,
    text: "kini dipercaya menjadi suara pertama yang memanggil umat Islam menuju salat.",
    highlights: ["suara pertama", "Islam"],
    position: "bottom",
  },
];

export interface ArabicCardData {
  id: string;
  start: number;
  end: number;
  arabicStart: number;
  arabicEnd: number;
  translationStart: number;
  translationEnd: number;
  arabicLines: string[];
  arabicFontSize: number;
  translation: string;
  label?: string;
}

export const BILAL2_ARABIC_CARDS: ArabicCardData[] = [
  {
    id: "bait-1",
    start: 17.0,
    end: 33.45,
    arabicStart: 17.25,
    arabicEnd: 23.4,
    translationStart: 24.05,
    translationEnd: 33.2,
    label: "Bait Pertama Syair Bilal bin Rabah",
    arabicLines: [
      "أَلَا لَيْتَ شِعْرِي هَلْ أَبِيتَنَّ لَيْلَةً",
      "بِوَادٍ وَحَوْلِي إِذْخِرٌ وَجَلِيلُ",
    ],
    arabicFontSize: 46,
    translation:
      '"Ah, andai aku tahu, akankah aku dapat bermalam suatu malam di sebuah lembah Makkah, sementara di sekelilingku ada rerumputan idzkhir dan jalil?"',
  },
  {
    id: "bait-2",
    start: 33.9,
    end: 49.55,
    arabicStart: 34.0,
    arabicEnd: 41.25,
    translationStart: 42.1,
    translationEnd: 49.3,
    label: "Bait Kedua Syair Bilal bin Rabah",
    arabicLines: [
      "وَهَلْ أَرِدَنَّ يَوْمًا مِيَاهَ مَجَنَّةٍ",
      "وَهَلْ يَبْدُوَنَّ لِي شَامَةٌ وَطَفِيلُ",
    ],
    arabicFontSize: 46,
    translation:
      '"Dan akankah suatu hari aku dapat mendatangi kembali sumber air Majannah, serta akankah tampak kembali di hadapanku bukit Syamah dan Thafil?"',
  },
  {
    id: "doa-madinah",
    start: 52.85,
    end: 84.3,
    arabicStart: 53.1,
    arabicEnd: 65.35,
    translationStart: 66.15,
    translationEnd: 83.8,
    label: "Doa Rasulullah ﷺ untuk Madinah",
    arabicLines: [
      "اللَّهُمَّ حَبِّبْ إِلَيْنَا الْمَدِينَةَ كَحُبِّنَا مَكَّةَ أَوْ أَشَدَّ حُبًّا، وَصَحِّحْهَا، وَبَارِكْ فِي صَاعِهَا وَمُدِّهَا، وَانْقُلْ حُمَّاهَا فَاجْعَلْهَا بِالْجُحْفَةِ.",
    ],
    arabicFontSize: 44,
    translation:
      '"Ya Allah, jadikanlah kami mencintai Madinah seperti cinta kami kepada Makkah, atau bahkan lebih besar lagi cintanya. Sehatkanlah udaranya, berkahilah sha\' dan mud-nya, serta pindahkanlah demamnya dan jadikanlah ia berada di al-Juhfah."',
  },
];

export interface Part2ReferenceKitab {
  title: string;
  author: string;
}

export const BILAL2_REFERENCE_KITABS: Part2ReferenceKitab[] = [
  {
    title: "ar-Rahiq al-Makhtum",
    author: "Syekh Shafiyyurrahman al-Mubarakfuri",
  },
  {
    title: "Nurul Yaqin fi Sirati Sayyidil Mursalin",
    author: "Syekh Muhammad al-Khudhari Bek",
  },
];
