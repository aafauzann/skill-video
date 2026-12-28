export const MUKJIZAT_FPS = 30;
export const MUKJIZAT_AUDIO_FILE = "audio/mukjizat-pangan-air-part1.wav";

/**
 * Durasi asli Generated Audio December 28, 2026 - 5_49PM.wav
 * (3.550.560 sampel / 24.000 Hz = 147,94 detik = 4.439 frame @ 30 fps).
 * Durasi komposisi juga dihitung otomatis lewat calculateMetadata + getWavDurationInSeconds.
 */
export const MUKJIZAT_AUDIO_DURATION_SEC = 147.94;
export const MUKJIZAT_TOTAL_FRAMES = Math.ceil(
  MUKJIZAT_AUDIO_DURATION_SEC * MUKJIZAT_FPS
);

export const MUKJIZAT_TRANSITION_FRAMES = 12;

export const MUKJIZAT_COLORS = {
  paper: "#F5EFE6",
  paperCard: "rgba(249, 244, 236, 0.94)",
  paperBorder: "rgba(30, 30, 30, 0.14)",
  ink: "#1E1E1E",
  inkMuted: "#544D44",
  accent: "#B85D43", // Muted Terracotta
  secondary: "#4A5D6E", // Slate Blue-Gray
  rule: "rgba(184, 93, 67, 0.42)",
} as const;

export interface MukjizatSubtitleSegment {
  text: string;
  highlight?: boolean;
}

export interface MukjizatSubtitleCue {
  startSec: number;
  endSec: number;
  segments: MukjizatSubtitleSegment[];
}

export type MukjizatVisualType =
  | "none"
  | "hook"
  | "materialisme"
  | "hadis-list"
  | "zaura"
  | "khandaq"
  | "thalhah-tabuk"
  | "nawawi-mutawatir"
  | "penutup";

export interface MukjizatSceneConfig {
  id: string;
  sceneNumber: string;
  label: string;
  title: string;
  visual: MukjizatVisualType;
  /** Ilustrasi line-art minimalis berlatar putih (diblend multiply di atas kertas krem) */
  bgImage: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  durationInFrames: number;
  /** Opsional: scan kitab asli V2 (bersih tanpa stabilo terbakar) + koordinat stabilo RTL */
  kitabScan?: {
    coverSrc: string;
    kitabTitle: string;
    src: string;
    scanWidth: number;
    scanHeight: number;
    caption: string;
    source: string;
    highlights: {
      top: number; // % dari tinggi gambar
      height: number; // % dari tinggi gambar
      left: number; // % dari lebar gambar
      width: number; // % dari lebar gambar
      delaySec: number; // detik relatif dari awal scene
    }[];
  };
  /** Opsional: kutipan Arab dengan harakat & terjemahan */
  arabicQuote?: {
    arabic: string;
    translation: string;
    source: string;
  };
  subtitles: MukjizatSubtitleCue[];
}

const sec = (s: number) => Math.round(s * MUKJIZAT_FPS);

const makeScene = (
  cfg: Omit<MukjizatSceneConfig, "startFrame" | "durationInFrames">
): MukjizatSceneConfig => ({
  ...cfg,
  startFrame: sec(cfg.startSec),
  durationInFrames: Math.max(30, sec(cfg.endSec) - sec(cfg.startSec)),
});

/**
 * 16 adegan dinamis dengan ilustrasi line-art minimalis dari public/images/1798*.jpg
 * (termasuk pergantian gambar di bagian Khandaq & sinkronisasi eksak 5 kitab hadis).
 */
export const MUKJIZAT_SCENES: MukjizatSceneConfig[] = [
  makeScene({
    id: "scene-01-hook",
    sceneNumber: "01",
    label: "Kajian Akidah & Sains • Bagian 1",
    title: "Air & Makanan dari Ketidakmungkinan?",
    visual: "none",
    bgImage: "images/1798453772177.jpg",
    startSec: 0,
    endSec: 9.8,
    subtitles: [
      {
        startSec: 0.2,
        endSec: 4.9,
        segments: [
          { text: "Pernah dengar mukjizat Nabi Muhammad " },
          { text: "memancarkan air dari sela jari", highlight: true },
          { text: "?" },
        ],
      },
      {
        startSec: 4.9,
        endSec: 9.5,
        segments: [
          { text: "Dan memberi makan " },
          { text: "1.000 orang", highlight: true },
          { text: " hanya dari seekor anak kambing kecil?" },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-02a-materialisme",
    sceneNumber: "02",
    label: "Gugatan Materialisme",
    title: "Hukum Kekekalan Materi",
    visual: "none",
    bgImage: "images/1798453793039.jpg",
    startSec: 9.8,
    endSec: 19.6,
    subtitles: [
      {
        startSec: 10.1,
        endSec: 14.3,
        segments: [
          { text: "Bagi penganut materialisme, kisah ini langsung dicap " },
          { text: "mustahil", highlight: true },
          { text: "." },
        ],
      },
      {
        startSec: 14.3,
        endSec: 19.4,
        segments: [
          { text: "Menurut " },
          { text: "hukum kekekalan materi", highlight: true },
          { text: ", benda tak mungkin muncul dari ketiadaan." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-02b-kritis",
    sceneNumber: "03",
    label: "Tinjauan Kritis",
    title: "Benarkah Menabrak Akal Sehat?",
    visual: "none",
    bgImage: "images/1798454463055.jpg",
    startSec: 19.6,
    endSec: 25.8,
    subtitles: [
      {
        startSec: 19.8,
        endSec: 25.5,
        segments: [
          { text: "Benarkah mukjizat menabrak akal — atau " },
          { text: "cara pandang mereka yang keliru", highlight: true },
          { text: "?" },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-03a-terbuka",
    sceneNumber: "04",
    label: "Bukti Sejarah Terbuka",
    title: "Disaksikan Ratusan hingga Ribuan Orang",
    visual: "none",
    bgImage: "images/1798454473056.jpg",
    startSec: 25.8,
    endSec: 33.6,
    subtitles: [
      {
        startSec: 26.2,
        endSec: 33.4,
        segments: [
          { text: "Ini bukan cerita samar, melainkan " },
          { text: "peristiwa terbuka", highlight: true },
          { text: " di hadapan ratusan hingga ribuan saksi." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-03b-hadis-list",
    sceneNumber: "05",
    label: "Tercatat Kuat",
    title: "5 Kitab Induk Hadis",
    visual: "hadis-list",
    bgImage: "images/1798453782948.jpg",
    startSec: 33.6,
    endSec: 44.3,
    subtitles: [
      {
        startSec: 33.8,
        endSec: 36.8,
        segments: [
          { text: "Kisahnya tercatat kuat di " },
          { text: "kitab-kitab induk hadis", highlight: true },
          { text: ":" },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-04a-hudaibiyah-haus",
    sceneNumber: "06",
    label: "Mukjizat Pertama • Hudaibiyah",
    title: "Kehausan Hebat di Gurun",
    visual: "none",
    bgImage: "images/1798454495708.jpg",
    startSec: 44.3,
    endSec: 54.8,
    subtitles: [
      {
        startSec: 44.7,
        endSec: 54.5,
        segments: [
          { text: "Pasukan dilanda kehausan hebat; air tersisa sedikit di " },
          { text: "wadah kulit kecil", highlight: true },
          { text: " milik Nabi." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-04b-hudaibiyah-kitab",
    sceneNumber: "07",
    label: "Riwayat Fath al-Bari",
    title: "Air Memancar — 1.500 Orang",
    visual: "none",
    bgImage: "images/1798454702685.jpg",
    startSec: 54.8,
    endSec: 66.8,
    kitabScan: {
      coverSrc: "images/mukjizat/cover-fathul-bari.jpg",
      kitabTitle: "Fath al-Bari bi Syarh al-Bukhari — Hadis 3576/3577",
      src: "images/mukjizat/kitab-hudaibiyah-fathulbari-v2.png",
      scanWidth: 968,
      scanHeight: 145,
      caption:
        "“Maka air memancar dari sela jarinya seperti mata air... jumlah kami 1.500 orang.”",
      source: "Fath al-Bari • Hadis 3576 / 3577 • hal. 452",
      highlights: [
        {
          left: 0.8771929824561403,
          top: 1.948051948051948,
          width: 37.42690058479532,
          height: 42.857142857142854,
          delaySec: 1.6,
        },
        {
          left: 90.44834307992203,
          top: 50,
          width: 8.674463937621832,
          height: 40.25974025974026,
          delaySec: 3.4,
        },
        {
          left: 8.382066276803119,
          top: 50,
          width: 17.056530214424953,
          height: 40.25974025974026,
          delaySec: 5.0,
        },
      ],
    },
    subtitles: [
      {
        startSec: 55.2,
        endSec: 66.4,
        segments: [
          { text: "Air memancar deras dari sela jarinya hingga cukup bagi " },
          { text: "1.500 orang", highlight: true },
          { text: " minum dan berwudu." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-05-zaura",
    sceneNumber: "08",
    label: "Peristiwa Serupa",
    title: "Zaura, Madinah — 300 Sahabat",
    visual: "none",
    bgImage: "images/1798454710573.jpg",
    startSec: 66.8,
    endSec: 75.5,
    subtitles: [
      {
        startSec: 67.2,
        endSec: 75.2,
        segments: [
          { text: "Terulang di Zaura, Madinah: sekitar " },
          { text: "300 sahabat", highlight: true },
          { text: " berwudu dari air di sela jari beliau." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-06a-khandaq-gali",
    sceneNumber: "09",
    label: "Mukjizat Kedua • Perang Khandaq",
    title: "Menggali Parit dalam Kelaparan",
    visual: "none",
    bgImage: "images/1798454721647.jpg",
    startSec: 75.5,
    endSec: 81.8,
    subtitles: [
      {
        startSec: 75.9,
        endSec: 81.6,
        segments: [
          { text: "Kedua, memperbanyak makanan. Saat " },
          { text: "menggali parit Khandaq", highlight: true },
          { text: " dalam kelaparan…" },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-06b-khandaq-jabir",
    sceneNumber: "10",
    label: "Persiapan Jabir bin Abdillah",
    title: "1 Anak Kambing & ±2,5 kg Gandum",
    visual: "none",
    bgImage: "images/1798454394203.jpg",
    startSec: 81.8,
    endSec: 89.2,
    subtitles: [
      {
        startSec: 82.0,
        endSec: 89.0,
        segments: [
          { text: "Jabir menyembelih " },
          { text: "seekor anak kambing kecil", highlight: true },
          { text: " dan menumbuk ±2,5 kg gandum." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-06c-khandaq-panggil",
    sceneNumber: "11",
    label: "Doa Keberkahan",
    title: "1.000 Pasukan Dipanggil",
    visual: "none",
    bgImage: "images/1798454526120.jpg",
    startSec: 89.2,
    endSec: 95.8,
    subtitles: [
      {
        startSec: 89.4,
        endSec: 95.5,
        segments: [
          { text: "Namun Nabi memanggil seluruh pasukan Khandaq — sekitar " },
          { text: "1.000 orang", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-07a-khandaq-kenyang",
    sceneNumber: "12",
    label: "Makan Bersama",
    title: "Semua Makan Sampai Kenyang",
    visual: "none",
    bgImage: "images/1798454731928.jpg",
    startSec: 95.8,
    endSec: 100.8,
    subtitles: [
      {
        startSec: 96.1,
        endSec: 100.6,
        segments: [
          { text: "Setelah didoakan keberkahan, " },
          { text: "semua makan sampai kenyang", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-07b-khandaq-kitab",
    sceneNumber: "13",
    label: "Riwayat Fath al-Bari",
    title: "Tetap Penuh & Tidak Berkurang",
    visual: "none",
    bgImage: "images/1798454539289.jpg",
    startSec: 100.8,
    endSec: 107.6,
    kitabScan: {
      coverSrc: "images/mukjizat/cover-fathul-bari.jpg",
      kitabTitle: "Fath al-Bari bi Syarh al-Bukhari — Hadis 4101–4102",
      src: "images/mukjizat/kitab-khandaq-fathulbari-v2.png",
      scanWidth: 968,
      scanHeight: 191,
      caption:
        "“Mereka 1.000 orang makan hingga kenyang, dan panci daging kami tetap penuh mendidih seperti semula.”",
      source: "Fath al-Bari • Hadis 4101–4102 • hal. 246",
      highlights: [
        {
          left: 0.6903353057199211,
          top: 32.5,
          width: 88.26429980276134,
          height: 33.5,
          delaySec: 1.4,
        },
        {
          left: 71.10453648915187,
          top: 68,
          width: 28.007889546351084,
          height: 25.5,
          delaySec: 3.6,
        },
      ],
    },
    subtitles: [
      {
        startSec: 101.2,
        endSec: 107.3,
        segments: [
          { text: "Daging di panci " },
          { text: "tetap penuh mendidih", highlight: true },
          { text: " dan adonan tidak berkurang." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-08a-abu-thalhah",
    sceneNumber: "14",
    label: "Rumah Abu Thalhah",
    title: "70–80 Sahabat dari Beberapa Roti",
    visual: "none",
    bgImage: "images/1798454404629.jpg",
    startSec: 107.6,
    endSec: 114.4,
    subtitles: [
      {
        startSec: 108.0,
        endSec: 114.2,
        segments: [
          { text: "Di rumah Abu Thalhah: " },
          { text: "70–80 sahabat kenyang", highlight: true },
          { text: " dari beberapa potong roti." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-08b-tabuk",
    sceneNumber: "15",
    label: "Perang Tabuk",
    title: "Seluruh Wadah Pasukan Terisi Penuh",
    visual: "none",
    bgImage: "images/1798454752749.jpg",
    startSec: 114.4,
    endSec: 120.5,
    subtitles: [
      {
        startSec: 114.6,
        endSec: 120.2,
        segments: [
          { text: "Pada Perang Tabuk: sisa bekal sedikit " },
          { text: "memenuhi seluruh wadah pasukan", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-09-nawawi",
    sceneNumber: "16",
    label: "Penilaian Imam Nawawi",
    title: "Derajat Mutawatir Maknawi",
    visual: "none",
    bgImage: "images/1798454485185.jpg",
    startSec: 120.5,
    endSec: 131.5,
    kitabScan: {
      coverSrc: "images/mukjizat/cover-syarah-muslim.jpg",
      kitabTitle: "Al-Minhaj Syarh Shahih Muslim — hal. 38",
      src: "images/mukjizat/kitab-nawawi-syarah-muslim-v2.png",
      scanWidth: 968,
      scanHeight: 268,
      caption:
        "“...terjadi di berbagai tempat dan keadaan berbeda, dan keseluruhannya mencapai derajat mutawatir.”",
      source: "Syarh Shahih Muslim • Imam Nawawi • hal. 38",
      highlights: [
        {
          left: 0.6615214994487321,
          top: 55.776892430278885,
          width: 6.725468577728776,
          height: 21.115537848605577,
          delaySec: 2.0,
        },
        {
          left: 81.91841234840132,
          top: 76.89243027888446,
          width: 17.420066152149946,
          height: 20.717131474103585,
          delaySec: 2.8,
        },
      ],
    },
    arabicQuote: {
      arabic: "وَبَلَغَ مَجْمُوعُهَا التَّوَاتُرَ",
      translation: "“Dan keseluruhannya mencapai derajat mutawatir.”",
      source: "Imam Nawawi, Syarah Shahih Muslim, hal. 38",
    },
    subtitles: [
      {
        startSec: 121.0,
        endSec: 131.0,
        segments: [
          { text: "Karena berulang & diriwayatkan banyak sahabat, derajatnya " },
          { text: "mutawatir maknawi", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-10a-mengapa-menolak",
    sceneNumber: "17",
    label: "Pertanyaan Kunci",
    title: "Mengapa Materialis Tetap Menolak?",
    visual: "none",
    bgImage: "images/1798454416891.jpg",
    startSec: 131.5,
    endSec: 138.8,
    subtitles: [
      {
        startSec: 131.9,
        endSec: 138.6,
        segments: [
          { text: "Riwayatnya sekuat itu dan disaksikan ribuan orang. " },
          { text: "Mengapa materialis tetap menolak?", highlight: true },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-10b-penutup",
    sceneNumber: "18",
    label: "Bersambung ke Bagian 2",
    title: "Al-Hushun al-Hamidiyyah",
    visual: "penutup",
    bgImage: "images/1798453803083.jpg",
    startSec: 138.8,
    endSec: MUKJIZAT_AUDIO_DURATION_SEC,
    subtitles: [
      {
        startSec: 139.0,
        endSec: 147.2,
        segments: [
          { text: "Bagaimana " },
          { text: "Al-Hushun al-Hamidiyyah", highlight: true },
          { text: " membongkarnya? Simak di Bagian 2." },
        ],
      },
    ],
  }),
];
