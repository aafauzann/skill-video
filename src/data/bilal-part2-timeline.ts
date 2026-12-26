/**
 * Timeline presisi untuk video edukasi vertikal "Bilal bin Rabah — Part 2"
 * Disinkronkan langsung dengan transkrip audio aktual:
 * public/audio/bilal-part2-narasi.wav (136.37 detik, 37 segmen suara).
 *
 * Catatan audio aktual:
 * - Bait 1 & Bait 2 syair Bilal: hanya narasi terjemahan Indonesia (teks Arab & terjemahan tampil bersama).
 * - Doa Nabi untuk Madinah: lafaz Arab dibacakan (42.10–56.40s), lalu terjemahan Indonesia (57.25–74.95s).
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
  | "abdullah-bercerita-bilal"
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
    end: 28.18,
    src: "images/bilal/part2/04-lembah-idzkhir-jalil.png",
    motion: "pan-right",
    objectPosition: "50% 78%",
    baseScale: 1.14,
    filter: "contrast(1.03) saturate(1.06) brightness(0.9)",
  },
  {
    id: "majannah-syamah",
    start: 28.18,
    end: 38.7,
    src: "images/bilal/part2/05-majannah-syamah-thafil.png",
    motion: "zoom-out",
    objectPosition: "50% 35%",
    baseScale: 1.04,
    filter: "contrast(1.04) saturate(1.04) brightness(0.9)",
  },
  {
    id: "doa-madinah",
    start: 38.7,
    end: 75.38,
    src: "images/bilal/part2/06-cahaya-doa-madinah.png",
    motion: "zoom-in",
    objectPosition: "50% 42%",
    filter: "contrast(1.04) saturate(1.08) brightness(0.92)",
  },
  {
    id: "musyawarah",
    start: 75.38,
    end: 84.5,
    src: "images/bilal/part2/07-musyawarah-masjid.png",
    motion: "zoom-in",
    filter: "contrast(1.04) saturate(1.04) brightness(0.94)",
  },
  {
    id: "simbol-usulan",
    start: 84.5,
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
    filter: "contrast(1.05) saturate(0.96) brightness(0.9)",
  },
  {
    id: "abdullah-bercerita-bilal",
    start: 114.78,
    end: 123.98,
    src: "images/bilal/part2/10-abdullah-bercerita-bilal.png",
    motion: "zoom-in",
    objectPosition: "50% 54%",
    filter: "contrast(1.06) saturate(0.9) brightness(0.84)",
  },
  {
    id: "adzan-fajar",
    start: 123.98,
    end: 136.37,
    src: "images/bilal/part2/11-bilal-adzan-fajar.png",
    motion: "zoom-out",
    filter: "contrast(1.05) saturate(0.98) brightness(0.94)",
  },
];

export type Bilal2SubtitlePosition =
  | "top-left"
  | "top-center"
  | "upper-mid"
  | "center"
  | "bottom-left"
  | "bottom-center";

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
  position?: Bilal2SubtitlePosition;
}

export const BILAL2_SUBTITLE_CUES: ProgressiveSubtitleCue[] = [
  // Scene 1: 01-madinah-pagi.png (0.00 -> 6.15)
  {
    id: "s1-01",
    start: 0.05,
    end: 3.0,
    lead: "Setelah merdeka dan berhijrah ke",
    hero: "Madinah",
    position: "bottom-center",
  },
  {
    id: "s1-02",
    start: 3.15,
    end: 6.0,
    lead: "Kehidupan",
    hero: "Bilal bin Rabah",
    follow: "berubah total.",
    position: "top-left",
  },

  // Scene 2: 02-bilal-abubakar-demam.png (6.15 -> 10.88)
  {
    id: "s2-01",
    start: 6.5,
    end: 10.65,
    lead: "Di kota yang baru itu, ia terserang demam bersama",
    hero: "Abu Bakar",
    position: "top-left",
  },

  // Scene 3: 03-bilal-syair-rindu.png (10.88 -> 16.72)
  {
    id: "s3-01",
    start: 11.25,
    end: 16.45,
    lead: "Saat panas tubuhnya mereda, Bilal melantunkan",
    hero: "syair kerinduan",
    follow: "pada tanah Makkah:",
    heroColor: "#F8D774",
    position: "top-left",
  },

  // Scene 6 intro (sebelum kartu Doa Madinah): 38.70 -> 41.65
  {
    id: "s6-intro",
    start: 39.05,
    end: 41.55,
    lead: "Mendengar itu,",
    hero: "Rasulullah berdoa:",
    position: "top-center",
  },

  // Scene 7: 07-musyawarah-masjid.png (75.38 -> 84.50)
  {
    id: "s7-01",
    start: 75.75,
    end: 79.35,
    lead: "Tak lama kemudian, jumlah kaum muslimin",
    hero: "semakin bertambah.",
    position: "top-left",
  },
  {
    id: "s7-02",
    start: 79.65,
    end: 84.25,
    lead: "Mereka pun",
    hero: "bermusyawarah",
    follow: "mencari cara untuk memanggil orang-orang salat berjamaah.",
    heroColor: "#F7D36C",
    position: "top-center",
  },

  // Scene 8: 08-simbol-usulan-adzan.png (84.50 -> 103.40)
  {
    id: "s8-01",
    start: 84.95,
    end: 88.8,
    lead: "Ada yang mengusulkan mengibarkan",
    hero: "bendera & api",
    follow: "sebagai penanda waktu salat.",
    position: "top-left",
  },
  {
    id: "s8-02",
    start: 89.05,
    end: 93.85,
    lead: "Meniup terompet seperti Yahudi, hingga membunyikan",
    hero: "lonceng Nasrani.",
    heroColor: "#F6BE7A",
    position: "top-center",
  },
  {
    id: "s8-03",
    start: 94.35,
    end: 96.45,
    lead: "Semua usulan itu",
    hero: "tidak disetujui.",
    heroColor: "#F4A261",
    position: "upper-mid",
  },
  {
    id: "s8-04",
    start: 96.8,
    end: 103.15,
    lead: "Yang akhirnya dipilih adalah",
    hero: "seruan suara",
    follow: "meski lafaz atau bunyinya belum ditetapkan.",
    heroColor: "#F9DE7E",
    position: "upper-mid",
  },

  // Scene 9: 09-mimpi-abdullah-bin-zaid.png (103.40 -> 114.78) — malam hari
  {
    id: "s9-01",
    start: 103.8,
    end: 109.35,
    lead: "Hingga seorang sahabat Anshar,",
    hero: "Abdullah bin Zaid",
    follow: "bermimpi diajarkan lafaz adzan.",
    position: "top-left",
  },
  {
    id: "s9-02",
    start: 109.75,
    end: 114.55,
    lead: "Ketika mimpi itu diceritakan kepada Nabi,",
    hero: "beliau membenarkannya.",
    heroColor: "#B7E4C7",
    position: "top-center",
  },

  // Scene 10: 10-abdullah-bercerita-bilal.png (114.78 -> 123.98) — suasana Shubuh agak gelap
  {
    id: "s10-01",
    start: 115.15,
    end: 120.6,
    lead: "Rasulullah lalu meminta Abdullah mengajarkannya kepada",
    hero: "Bilal bin Rabah",
    position: "top-left",
  },
  {
    id: "s10-02",
    start: 120.85,
    end: 123.75,
    lead: "Karena suaranya",
    hero: "paling merdu",
    follow: "dan paling lantang.",
    heroColor: "#F9DE7E",
    position: "top-center",
  },

  // Scene 11: 11-bilal-adzan-fajar.png (123.98 -> 136.37) — masih malam menjelang Shubuh
  {
    id: "s11-01",
    start: 124.4,
    end: 130.8,
    lead: "Sejak hari itu, suara yang dahulu berucap lirih di bawah tindihan",
    hero: "batu besar Makkah",
    heroColor: "#F6BE7A",
    position: "top-left",
  },
  {
    id: "s11-02",
    start: 131.2,
    end: 136.2,
    lead: "Kini dipercaya menjadi",
    hero: "suara pertama",
    follow: "yang memanggil umat Islam menuju salat.",
    heroColor: "#FCE084",
    position: "top-center",
  },
];

export interface ArabicCardData {
  id: string;
  start: number;
  end: number;
  /** Awal dan akhir narasi terjemahan Bahasa Indonesia (teks Arab tampil bersamaan) */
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
    end: 27.95,
    translationStart: 17.25,
    translationEnd: 27.55,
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
    start: 28.5,
    end: 38.55,
    translationStart: 28.8,
    translationEnd: 38.3,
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
    start: 41.8,
    end: 75.2,
    translationStart: 57.25,
    translationEnd: 74.95,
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
