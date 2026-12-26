export const RUKUN_WUDHU_FPS = 30;
export const RUKUN_WUDHU_AUDIO_FILE =
  "Generated Audio December 26, 2026 - 10_20PM.wav";

/**
 * Durasi asli file audio Generated Audio December 26, 2026 - 10_20PM.wav
 * (2.456.880 sampel / 24.000 Hz = 102,370 detik).
 */
export const RUKUN_WUDHU_AUDIO_SEC = 102.37;

/**
 * Jeda tambahan khusus Ending Card agar penonton sempat membaca ringkasan
 * 6 rukun wudhu dan sumber kitab setelah narasi selesai.
 */
export const RUKUN_WUDHU_ENDING_HOLD_SEC = 5.0;

export const RUKUN_WUDHU_TOTAL_SEC =
  RUKUN_WUDHU_AUDIO_SEC + RUKUN_WUDHU_ENDING_HOLD_SEC;
export const RUKUN_WUDHU_TOTAL_FRAMES = Math.ceil(
  RUKUN_WUDHU_TOTAL_SEC * RUKUN_WUDHU_FPS
);

/**
 * Palet editorial kontras tinggi di atas kertas krem kusut.
 * Aksen perunggu/tembaga tua (#7B4C16) agar teks, nomor urut,
 * dan garis batas sangat jelas terbaca.
 */
export const RUKUN_WUDHU_COLORS = {
  ink: "#1E2A24",
  inkMuted: "#3E4D45",
  inkSoft: "#55645C",
  gold: "#7B4C16",
  goldSoft: "rgba(123, 76, 22, 0.28)",
  rule: "rgba(30, 42, 36, 0.18)",
  ruleGold: "rgba(123, 76, 22, 0.58)",
  valid: "#26593C",
  validBg: "rgba(38, 89, 60, 0.11)",
  validBorder: "rgba(38, 89, 60, 0.35)",
  invalid: "#8B2D26",
  invalidBg: "rgba(139, 45, 38, 0.10)",
  invalidBorder: "rgba(139, 45, 38, 0.35)",
} as const;

export const RUKUN_WUDHU_HEADER = "FIKIH • FATHUL QORIB";
export const RUKUN_WUDHU_SOURCE =
  "Sumber: Matan at-Taqrib & Fathul Qorib al-Mujib (Syaikh Muhammad bin Qasim al-Ghazzi)";

export interface SubtitleSegment {
  text: string;
  highlight?: boolean;
}

export interface SubtitleCue {
  start: number;
  end: number;
  /** Perkiraan detik terakhir kata terakhir mulai diucapkan (agar tidak terlalu lambat di akhir) */
  speakEnd?: number;
  segments: SubtitleSegment[];
}

export type GuideRevealDirection =
  | "top-to-bottom"
  | "left-to-right"
  | "right-to-left"
  | "center-horizontal"
  | "fade";

export interface GuideLayerConfig {
  image: string;
  start: number;
  end: number;
  direction: GuideRevealDirection;
}

export interface DetailIllustrationConfig {
  image: string;
  /** Detik mulai crossfade menggantikan ilustrasi utama */
  start: number;
}

export interface VerticalListItem {
  number: string;
  text: string;
  subtext?: string;
  appearAt: number;
}

export interface VerticalListConfig {
  title: string;
  /** Detik mulai crossfade menggantikan ilustrasi utama */
  start: number;
  items: VerticalListItem[];
}

export interface ComparisonBadge {
  type: "check" | "cross";
  label: string;
  sublabel?: string;
  /** Posisi horizontal (%) relatif terhadap lebar 1080px, default 50% */
  leftPct?: number;
  /** Posisi vertikal (px dari atas) */
  topPx: number;
  appearAt: number;
  /** Opsional detik menghilang (misal sebelum crossfade ke list) */
  hideAt?: number;
}

export interface RukunPillarScene {
  id: string;
  number: string;
  shortNum: string;
  arabic: string;
  latinTitle: string;
  summary: string;
  baseImage: string;
  guideLayers: GuideLayerConfig[];
  /** Ilustrasi detail tambahan untuk sub-topik (janggut, kuku, rambut, khuf) */
  detailIllustration?: DetailIllustrationConfig;
  /** Daftar vertikal rapi (contoh: 3 macam niat wudhu) tanpa duplikasi subtitle */
  verticalList?: VerticalListConfig;
  /** Penanda centang (sah) / silang (tidak sah) yang sinkron dengan suara */
  badges?: ComparisonBadge[];
  revealBaseWindow?: {
    start: number;
    end: number;
  };
  start: number;
  arabicAppearAt: number;
  latinAppearAt: number;
  end: number;
  /**
   * Hanya berisi kalimat PENJELASAN tambahan yang belum ditampilkan di bagian atas
   * maupun di dalam daftar vertikal.
   */
  cues: SubtitleCue[];
}

export const INTRO_SCENE = {
  start: 0,
  end: 5.35,
  title: "Rukun Wudhu",
  subtitle: "6 Perkara dalam Kitab Fathul Qorib al-Mujib",
  // Tidak perlu subtitle bawah karena judul & subjudul sudah tampil besar di tengah
  cues: [] as SubtitleCue[],
};

export const RUKUN_PILLARS: RukunPillarScene[] = [
  {
    id: "rukun-1",
    number: "01 / 06",
    shortNum: "01",
    arabic: "النِّيَّةُ عِنْدَ غَسْلِ الْوَجْهِ",
    latinTitle: "Niat ketika membasuh wajah",
    summary: "An-niyyatu 'inda ghaslil wajhi",
    baseImage: "images/rukun-1-base.png",
    guideLayers: [
      {
        image: "images/rukun-1-guide.png",
        start: 13.3,
        end: 18.4,
        direction: "left-to-right",
      },
    ],
    start: 5.35,
    arabicAppearAt: 6.5,
    latinAppearAt: 9.65,
    end: 28.4,
    // Penanda sah / tidak sah saat narator berkata "bukan sebelum atau sesudahnya"
    badges: [
      {
        type: "check",
        label: "Bersamaan",
        sublabel: "Saat basuhan pertama wajah",
        leftPct: 31,
        topPx: 1300,
        appearAt: 17.8,
        hideAt: 21.3,
      },
      {
        type: "cross",
        label: "Sebelum / Sesudah",
        sublabel: "Tidak sah sebagai niat",
        leftPct: 69,
        topPx: 1300,
        appearAt: 19.05,
        hideAt: 21.3,
      },
    ],
    // Daftar vertikal 3 contoh niat (menggantikan subtitle bawah agar tidak dobel)
    verticalList: {
      title: "Contoh Lafaz Niat",
      start: 21.35,
      items: [
        {
          number: "01",
          text: "Menghilangkan hadats",
          subtext: "Nawaitu raf'al hadatsi",
          appearAt: 21.6,
        },
        {
          number: "02",
          text: "Fardhu wudhu",
          subtext: "Nawaitu fardhal wudhu'i",
          appearAt: 24.2,
        },
        {
          number: "03",
          text: "Wudhu saja",
          subtext: "Nawaitul wudhu'a",
          appearAt: 25.9,
        },
      ],
    },
    // Tidak mengulang lafaz Arab, arti singkat, maupun 3 contoh niat di bawah
    cues: [
      {
        start: 13.15,
        speakEnd: 18.45,
        end: 19.0,
        segments: [
          {
            text: "Niat wajib dilakukan di dalam hati bersamaan dengan membasuh bagian pertama dari wajah,",
          },
        ],
      },
    ],
  },
  {
    id: "rukun-2",
    number: "02 / 06",
    shortNum: "02",
    arabic: "غَسْلُ الْوَجْهِ",
    latinTitle: "Membasuh seluruh wajah",
    summary: "Ghaslul wajhi",
    baseImage: "images/rukun-2-base.png",
    guideLayers: [
      {
        image: "images/rukun-2-vert.png",
        start: 33.6,
        end: 40.5,
        direction: "top-to-bottom",
      },
      {
        image: "images/rukun-2-horiz.png",
        start: 41.05,
        end: 42.95,
        direction: "center-horizontal",
      },
    ],
    // Ilustrasi janggut tebal vs tipis saat narator menjelaskannya
    detailIllustration: {
      image: "images/rukun-2-janggut.png",
      start: 43.75,
    },
    badges: [
      {
        type: "check",
        label: "Janggut Tebal",
        sublabel: "Cukup bagian luar",
        leftPct: 35.1,
        topPx: 1280,
        appearAt: 44.3,
      },
      {
        type: "check",
        label: "Janggut Tipis",
        sublabel: "Wajib sampai kulit",
        leftPct: 64.8,
        topPx: 1280,
        appearAt: 48.35,
      },
    ],
    start: 28.4,
    arabicAppearAt: 29.2,
    latinAppearAt: 30.75,
    end: 52.35,
    cues: [
      {
        start: 33.5,
        speakEnd: 37.6,
        end: 38.05,
        segments: [
          {
            text: "yaitu memanjang dari tempat tumbuhnya rambut kepala pada umumnya",
          },
        ],
      },
      {
        start: 38.1,
        speakEnd: 40.55,
        end: 41.0,
        segments: [
          { text: "hingga ujung tulang rahang bawah atau " },
          { text: "dagu", highlight: true },
          { text: "," },
        ],
      },
      {
        start: 41.05,
        speakEnd: 42.85,
        end: 43.6,
        segments: [
          { text: "dan melebar antara " },
          { text: "kedua telinga", highlight: true },
          { text: "." },
        ],
      },
      {
        start: 43.75,
        speakEnd: 47.7,
        end: 48.2,
        segments: [
          {
            text: "Bagi laki-laki yang berjanggut tebal, cukup membasuh bagian luarnya saja,",
          },
        ],
      },
      {
        start: 48.25,
        speakEnd: 51.4,
        end: 52.1,
        segments: [
          { text: "sedangkan janggut tipis " },
          { text: "wajib sampai ke kulit di bawahnya", highlight: true },
          { text: "." },
        ],
      },
    ],
  },
  {
    id: "rukun-3",
    number: "03 / 06",
    shortNum: "03",
    arabic: "غَسْلُ الْيَدَيْنِ إِلَى الْمِرْفَقَيْنِ",
    latinTitle: "Membasuh kedua tangan hingga siku",
    summary: "Ghaslul yadaini ilal mirfaqaini",
    baseImage: "images/rukun-3-base.png",
    guideLayers: [
      {
        image: "images/rukun-3-guide.png",
        start: 60.05,
        end: 61.75,
        direction: "fade",
      },
    ],
    // Ilustrasi kuku & ujung jari saat narator membahas kotoran di bawah kuku
    detailIllustration: {
      image: "images/rukun-3-kuku.png",
      start: 62.35,
    },
    start: 52.35,
    arabicAppearAt: 53.35,
    latinAppearAt: 56.35,
    end: 67.85,
    cues: [
      {
        start: 60.1,
        speakEnd: 61.7,
        end: 62.25,
        segments: [
          { text: "Kedua siku " },
          { text: "wajib ikut terbasuh", highlight: true },
          { text: "," },
        ],
      },
      {
        start: 62.35,
        speakEnd: 66.85,
        end: 67.6,
        segments: [
          {
            text: "termasuk memastikan tidak ada kotoran di bawah kuku yang menghalangi sampainya air.",
          },
        ],
      },
    ],
  },
  {
    id: "rukun-4",
    number: "04 / 06",
    shortNum: "04",
    arabic: "مَسْحُ بَعْضِ الرَّأْسِ",
    latinTitle: "Mengusap sebagian kepala",
    summary: "Mashu ba'dhir ra'si",
    baseImage: "images/rukun-4-base.png",
    guideLayers: [
      {
        image: "images/rukun-4-guide.png",
        start: 71.8,
        end: 73.5,
        direction: "right-to-left",
      },
    ],
    // Ilustrasi kulit kepala & helai rambut di batas kepala
    detailIllustration: {
      image: "images/rukun-4-rambut.png",
      start: 73.95,
    },
    start: 67.85,
    arabicAppearAt: 68.8,
    latinAppearAt: 71.1,
    end: 79.45,
    cues: [
      {
        start: 73.95,
        speakEnd: 78.5,
        end: 79.2,
        segments: [
          {
            text: "baik mengenai kulit kepala maupun sebagian rambut yang berada di batas kepala.",
          },
        ],
      },
    ],
  },
  {
    id: "rukun-5",
    number: "05 / 06",
    shortNum: "05",
    arabic: "غَسْلُ الرِّجْلَيْنِ إِلَى الْكَعْبَيْنِ",
    latinTitle: "Membasuh kedua kaki hingga mata kaki",
    summary: "Ghaslur rijlaini ilal ka'baini",
    baseImage: "images/rukun-5-base.png",
    guideLayers: [
      {
        image: "images/rukun-5-guide.png",
        start: 85.15,
        end: 86.4,
        direction: "fade",
      },
    ],
    // Ilustrasi khuf (sepatu kulit penutup mata kaki)
    detailIllustration: {
      image: "images/rukun-5-khuf.png",
      start: 87.0,
    },
    start: 79.45,
    arabicAppearAt: 80.45,
    latinAppearAt: 83.25,
    end: 90.75,
    cues: [
      {
        start: 87.0,
        speakEnd: 89.9,
        end: 90.55,
        segments: [
          { text: "Ketentuan ini berlaku bagi yang " },
          { text: "tidak sedang memakai khuf", highlight: true },
          { text: "." },
        ],
      },
    ],
  },
  {
    id: "rukun-6",
    number: "06 / 06",
    shortNum: "06",
    arabic: "التَّرْتِيبُ",
    latinTitle: "Tertib (berurutan)",
    summary: "At-tartibu",
    baseImage: "images/rukun-6-rich.png",
    guideLayers: [],
    revealBaseWindow: {
      start: 94.2,
      end: 97.55,
    },
    badges: [
      {
        type: "cross",
        label: "Tidak Sah",
        sublabel: "Jika urutannya terlewat",
        leftPct: 50,
        topPx: 1300,
        appearAt: 100.85,
      },
    ],
    start: 90.75,
    arabicAppearAt: 91.65,
    latinAppearAt: 92.9,
    end: 102.37,
    cues: [
      {
        start: 94.2,
        speakEnd: 97.35,
        end: 98.05,
        segments: [
          { text: "yaitu melakukan semua rukun tadi secara " },
          { text: "berurutan", highlight: true },
          { text: "." },
        ],
      },
      {
        start: 98.25,
        speakEnd: 100.4,
        end: 100.8,
        segments: [{ text: "Jika lupa atau terlewat urutannya," }],
      },
    ],
  },
];

export const ENDING_SCENE = {
  start: 102.37,
  end: RUKUN_WUDHU_TOTAL_SEC,
};
