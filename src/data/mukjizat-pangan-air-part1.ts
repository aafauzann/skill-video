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

export const MUKJIZAT_TRANSITION_FRAMES = 14;

export const MUKJIZAT_COLORS = {
  paper: "#F5EFE6",
  paperCard: "rgba(248, 243, 235, 0.92)",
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
  | "hook"
  | "materialisme"
  | "hadis-list"
  | "hudaibiyah"
  | "zaura"
  | "khandaq"
  | "panci-berkah"
  | "thalhah-tabuk"
  | "nawawi-mutawatir"
  | "penutup";

export interface MukjizatSceneConfig {
  id: string;
  sceneNumber: string;
  label: string;
  title: string;
  visual: MukjizatVisualType;
  bgImage: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  durationInFrames: number;
  /** Opsional: scan kitab asli yang di-crop rapat & diberi stabilo */
  kitabScan?: {
    coverSrc?: string;
    src: string;
    caption: string;
    source: string;
    highlights?: {
      top: number; // % dari tinggi gambar
      height: number; // % dari tinggi gambar
      left: number; // % dari lebar gambar
      width: number; // % dari lebar gambar
      delaySec?: number; // detik relatif dari awal scene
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
 * 10 adegan editorial sinkron presisi dengan transkrip audio
 * Generated Audio December 28, 2026 - 5_49PM.wav (147,94 detik).
 */
export const MUKJIZAT_SCENES: MukjizatSceneConfig[] = [
  makeScene({
    id: "scene-01-hook",
    sceneNumber: "01",
    label: "Kajian Akidah & Sains • Bagian 1",
    title: "Air & Makanan dari Ketidakmungkinan?",
    visual: "hook",
    bgImage: "images/hijrah/14-kemah-ummu-mabad.png",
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
    id: "scene-02-materialisme",
    sceneNumber: "02",
    label: "Gugatan Materialisme",
    title: "Benarkah Menabrak Akal Sehat?",
    visual: "materialisme",
    bgImage: "images/bilal/part1/01-padang-pasir-makkah.png",
    startSec: 9.8,
    endSec: 25.8,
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
        endSec: 19.6,
        segments: [
          { text: "Menurut " },
          { text: "hukum kekekalan materi", highlight: true },
          { text: ", benda tak mungkin muncul dari ketiadaan." },
        ],
      },
      {
        startSec: 19.6,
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
    id: "scene-03-hadis-list",
    sceneNumber: "03",
    label: "Bukti Sejarah Terbuka",
    title: "Tercatat di Kitab Induk Hadis",
    visual: "hadis-list",
    bgImage: "images/bilal/part2/07-musyawarah-masjid.png",
    startSec: 25.8,
    endSec: 44.3,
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
      {
        startSec: 33.4,
        endSec: 44.0,
        segments: [
          { text: "Tercatat kuat di " },
          { text: "lima kitab induk hadis", highlight: true },
          { text: " rujukan umat Islam." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-04-hudaibiyah",
    sceneNumber: "04",
    label: "Mukjizat Pertama",
    title: "Air Memancar di Hudaibiyah",
    visual: "hudaibiyah",
    bgImage: "images/bilal/part4/01-pasukan-fathu-makkah.png",
    startSec: 44.3,
    endSec: 66.8,
    kitabScan: {
      coverSrc: "images/mukjizat/cover-fathul-bari.jpg",
      src: "images/mukjizat/kitab-hudaibiyah-fathulbari.png",
      caption: "Fath al-Bari bi Syarh al-Bukhari — Kitab al-Manaqib",
      source: "Hadis 3576 / 3577 • hal. 452",
      highlights: [
        { top: 6, height: 41, left: 0.5, width: 47, delaySec: 2.3 },
        { top: 49, height: 41, left: 72, width: 27.5, delaySec: 3.1 },
        { top: 49, height: 41, left: 17, width: 20, delaySec: 3.9 },
      ],
    },
    subtitles: [
      {
        startSec: 44.7,
        endSec: 55.2,
        segments: [
          { text: "Saat pasukan kehausan di Hudaibiyah, air tersisa sedikit di " },
          { text: "wadah kulit kecil", highlight: true },
          { text: " milik Nabi." },
        ],
      },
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
    sceneNumber: "05",
    label: "Peristiwa Serupa",
    title: "Zaura, Madinah — 300 Sahabat",
    visual: "zaura",
    bgImage: "images/bilal/part2/01-madinah-pagi.png",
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
    id: "scene-06-khandaq",
    sceneNumber: "06",
    label: "Mukjizat Kedua",
    title: "Jamuan Kecil di Perang Khandaq",
    visual: "khandaq",
    bgImage: "images/bilal/part3/02-pasukan-badar.png",
    startSec: 75.5,
    endSec: 95.8,
    subtitles: [
      {
        startSec: 75.9,
        endSec: 89.2,
        segments: [
          { text: "Jabir bin Abdillah menyembelih " },
          { text: "seekor anak kambing kecil", highlight: true },
          { text: " dan menumbuk ±2,5 kg gandum." },
        ],
      },
      {
        startSec: 89.2,
        endSec: 95.4,
        segments: [
          { text: "Namun Nabi memanggil seluruh pasukan Khandaq — sekitar " },
          { text: "1.000 orang", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-07-panci-berkah",
    sceneNumber: "07",
    label: "Riwayat Shahih Bukhari",
    title: "Tetap Penuh & Tidak Berkurang",
    visual: "panci-berkah",
    bgImage: "images/hijrah/19-rumah-abu-ayyub.png",
    startSec: 95.8,
    endSec: 107.6,
    kitabScan: {
      coverSrc: "images/mukjizat/cover-fathul-bari.jpg",
      src: "images/mukjizat/kitab-khandaq-fathulbari.png",
      caption: "Fath al-Bari bi Syarh al-Bukhari — Kitab al-Maghazi",
      source: "Hadis 4101–4102 • hal. 246",
      highlights: [
        { top: 76, height: 17, left: 1, width: 87, delaySec: 2.4 },
      ],
    },
    subtitles: [
      {
        startSec: 96.2,
        endSec: 102.2,
        segments: [
          { text: "Setelah didoakan keberkahan, " },
          { text: "semua makan sampai kenyang", highlight: true },
          { text: "." },
        ],
      },
      {
        startSec: 102.2,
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
    id: "scene-08-thalhah-tabuk",
    sceneNumber: "08",
    label: "Pengulangan di Berbagai Tempat",
    title: "Rumah Abu Thalhah & Perang Tabuk",
    visual: "thalhah-tabuk",
    bgImage: "images/hijrah/11-asma-bekal-unta.png",
    startSec: 107.6,
    endSec: 120.5,
    subtitles: [
      {
        startSec: 108.0,
        endSec: 114.6,
        segments: [
          { text: "Di rumah Abu Thalhah: " },
          { text: "70–80 sahabat kenyang", highlight: true },
          { text: " dari beberapa potong roti." },
        ],
      },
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
    sceneNumber: "09",
    label: "Penilaian Ulama Ahli Hadis",
    title: "Derajat Mutawatir Maknawi",
    visual: "nawawi-mutawatir",
    bgImage: "images/hushun/05_quran_rehal.jpg",
    startSec: 120.5,
    endSec: 131.5,
    kitabScan: {
      coverSrc: "images/mukjizat/cover-syarah-muslim.jpg",
      src: "images/mukjizat/kitab-nawawi-syarah-muslim.png",
      caption: "Al-Minhaj Syarh Shahih Muslim — Imam Nawawi",
      source: "Bab fi Mu'jizat an-Nabi ﷺ • hal. 38",
      highlights: [
        { top: 36, height: 14, left: 1, width: 7, delaySec: 2.3 },
        { top: 50, height: 15, left: 78, width: 21, delaySec: 2.8 },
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
    id: "scene-10-penutup",
    sceneNumber: "10",
    label: "Bersambung ke Bagian 2",
    title: "Al-Hushun al-Hamidiyyah",
    visual: "penutup",
    bgImage: "images/hijrah/20-penutup-sunrise-oasis.png",
    startSec: 131.5,
    endSec: MUKJIZAT_AUDIO_DURATION_SEC,
    subtitles: [
      {
        startSec: 131.9,
        endSec: 138.8,
        segments: [
          { text: "Riwayatnya sekuat itu dan disaksikan ribuan orang. " },
          { text: "Mengapa materialis tetap menolak?", highlight: true },
        ],
      },
      {
        startSec: 138.8,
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
