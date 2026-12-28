import { MUKJIZAT_COLORS, MukjizatSubtitleCue } from "./mukjizat-pangan-air-part1";

export { MUKJIZAT_COLORS };

export const MUKJIZAT2_FPS = 30;
export const MUKJIZAT2_AUDIO_FILE = "audio/mukjizat-pangan-air-part2-cut.wav";

/**
 * Durasi asli Generated Audio December 28, 2026 - 8_05PM.wav
 * (3.628.800 sampel / 24.000 Hz = 151,20 detik = 4.536 frame @ 30 fps).
 * Durasi komposisi juga dihitung otomatis lewat calculateMetadata + getWavDurationInSeconds.
 */
export const MUKJIZAT2_AUDIO_DURATION_SEC = 149.3;
export const MUKJIZAT2_TOTAL_FRAMES = Math.ceil(
  MUKJIZAT2_AUDIO_DURATION_SEC * MUKJIZAT2_FPS
);

export const MUKJIZAT2_TRANSITION_FRAMES = 12;

export type Mukjizat2VisualType =
  | "none"
  | "tasyjir-syubhat"
  | "syubhat-1"
  | "syubhat-2"
  | "syubhat-3"
  | "syubhat-4"
  | "aljisr-intro"
  | "tasyjir-muhal"
  | "bagan-kausalitas"
  | "bagan-kimia"
  | "bagan-logika"
  | "teaser-part3";

export interface Mukjizat2SceneConfig {
  id: string;
  sceneNumber: string;
  label: string;
  title: string;
  visual: Mukjizat2VisualType;
  /** Ilustrasi line-art minimalis berlatar putih (diblend multiply di atas kertas krem) */
  bgImage: string;
  bgOpacity?: number;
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

const sec = (s: number) => Math.round(s * MUKJIZAT2_FPS);

const makeScene = (
  cfg: Omit<Mukjizat2SceneConfig, "startFrame" | "durationInFrames">
): Mukjizat2SceneConfig => ({
  ...cfg,
  startFrame: sec(cfg.startSec),
  durationInFrames: Math.max(30, sec(cfg.endSec) - sec(cfg.startSec)),
});

/**
 * 12 adegan terstruktur selaras dengan transkrip audio 151,20 detik:
 * menggabungkan tasyjir/bagan editorial, ilustrasi line-art minimalis (repo + unggahan baru),
 * animasi cover kitab Al-Hushun al-Hamidiyyah mengecil ke atas, dan scan ibarot hlm. 91 + stabilo RTL.
 */
export const MUKJIZAT2_SCENES: Mukjizat2SceneConfig[] = [
  makeScene({
    id: "scene-01-hook",
    sceneNumber: "01",
    label: "Kajian Akidah & Sains • Bagian 2",
    title: "Empat Syubhat Terhadap Mukjizat",
    visual: "tasyjir-syubhat",
    bgImage: "images/1798453772177.jpg",
    bgOpacity: 0.22,
    startSec: 0,
    endSec: 9.5,
    subtitles: [
      {
        startSec: 0.12,
        endSec: 3.3,
        segments: [
          { text: "Riwayat mukjizat Nabi " },
          { text: "sudah sekuat itu", highlight: true },
          { text: "." },
        ],
      },
      {
        startSec: 3.3,
        endSec: 9.3,
        segments: [
          { text: "Namun kalangan materialis dan pengkritik luar tetap melayangkan " },
          { text: "empat syubhat", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-02-syubhat-1",
    sceneNumber: "02",
    label: "Syubhat Pertama",
    title: "Hukum Kekekalan Materi",
    visual: "syubhat-1",
    bgImage: "images/1798453793039.jpg",
    bgOpacity: 0.34,
    startSec: 9.5,
    endSec: 25.7,
    subtitles: [
      {
        startSec: 9.6,
        endSec: 14.6,
        segments: [
          { text: "Pertama, mereka berpegang pada " },
          { text: "hukum kekekalan materi", highlight: true },
          { text: "." },
        ],
      },
      {
        startSec: 14.6,
        endSec: 20.9,
        segments: [
          { text: "Benda tak bisa muncul dari ketiadaan, sehingga dianggap mustahil " },
          { text: "sepanci daging kenyangkan 1.000 orang", highlight: true },
          { text: "," },
        ],
      },
      {
        startSec: 20.9,
        endSec: 25.5,
        segments: [
          { text: "atau jari manusia memancarkan " },
          { text: "ratusan liter air", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-03-syubhat-2",
    sceneNumber: "03",
    label: "Syubhat Kedua",
    title: "Sebab–Akibat Dianggap Mutlak",
    visual: "syubhat-2",
    bgImage: "images/1798454463055.jpg",
    bgOpacity: 0.28,
    startSec: 25.7,
    endSec: 32.5,
    subtitles: [
      {
        startSec: 25.8,
        endSec: 32.3,
        segments: [
          { text: "Kedua, mereka menganggap " },
          { text: "hukum sebab akibat bersifat mutlak", highlight: true },
          { text: " dan tidak boleh dilanggar." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-04-syubhat-3",
    sceneNumber: "04",
    label: "Syubhat Ketiga",
    title: "Tuduhan Sulap & Ilusi Massal",
    visual: "syubhat-3",
    bgImage: "images/1798454416891.jpg",
    bgOpacity: 0.16,
    startSec: 32.5,
    endSec: 38.9,
    subtitles: [
      {
        startSec: 32.6,
        endSec: 38.7,
        segments: [
          { text: "Ketiga, sebagian menuduh kejadian itu hanyalah " },
          { text: "trik sulap atau ilusi massal", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-05-syubhat-4",
    sceneNumber: "05",
    label: "Syubhat Keempat",
    title: "Mengapa Nabi Tetap Lapar?",
    visual: "syubhat-4",
    bgImage: "images/1798454495708.jpg",
    bgOpacity: 0.28,
    startSec: 38.9,
    endSec: 46.3,
    subtitles: [
      {
        startSec: 39.0,
        endSec: 46.1,
        segments: [
          { text: "Keempat, muncul sindiran: jika Nabi mampu memperbanyak makanan, " },
          { text: "mengapa beliau tetap sering lapar?", highlight: true },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-06-aljisr-intro",
    sceneNumber: "06",
    label: "Jawaban Akidah & Logika",
    title: "Al-Hushun al-Hamidiyyah",
    visual: "aljisr-intro",
    bgImage: "images/1798453803083.jpg",
    bgOpacity: 0.24,
    startSec: 46.3,
    endSec: 55.1,
    subtitles: [
      {
        startSec: 46.4,
        endSec: 54.9,
        segments: [
          { text: "Semua keberatan ini dijawab tuntas oleh " },
          { text: "Syaikh Husain al-Jisr", highlight: true },
          { text: " dalam kitab Al-Hushun al-Hamidiyyah." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-07-tasyjir-muhal",
    sceneNumber: "07",
    label: "Tasyjir • Peta Logika",
    title: "Mustahil Akal vs Kebiasaan",
    visual: "tasyjir-muhal",
    bgImage: "images/1798454444475.jpg",
    bgOpacity: 0.14,
    startSec: 55.1,
    endSec: 79.9,
    subtitles: [
      {
        startSec: 55.2,
        endSec: 61.3,
        segments: [
          { text: "Pertama, beliau memisahkan " },
          { text: "mustahil secara akal", highlight: true },
          { text: " dari mustahil secara kebiasaan alam." },
        ],
      },
      {
        startSec: 61.3,
        endSec: 69.3,
        segments: [
          { text: "Mustahil secara akal itu kontradiktif, seperti " },
          { text: "satu benda di dua tempat sekaligus", highlight: true },
          { text: "." },
        ],
      },
      {
        startSec: 69.3,
        endSec: 76.7,
        segments: [
          { text: "Sedangkan air dari jari dan makanan berlipat ganda " },
          { text: "tidak mengandung kontradiksi logika", highlight: true },
          { text: "." },
        ],
      },
      {
        startSec: 76.7,
        endSec: 79.8,
        segments: [
          { text: "Ia hanya menyalahi " },
          { text: "kebiasaan alam", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-08-kausalitas",
    sceneNumber: "08",
    label: "Prinsip Akidah Ahlussunnah",
    title: "Sebab–Akibat Bukan Hukum Mutlak",
    visual: "bagan-kausalitas",
    bgImage: "images/1798454485185.jpg",
    bgOpacity: 0.2,
    startSec: 79.9,
    endSec: 87.5,
    subtitles: [
      {
        startSec: 80.0,
        endSec: 87.3,
        segments: [
          { text: "Dalam akidah Ahlussunnah, sebab akibat adalah " },
          { text: "kebiasaan yang Allah tetapkan", highlight: true },
          { text: ", bukan hukum yang mengikat Tuhan." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-09-kitab-air",
    sceneNumber: "09",
    label: "Rujukan Kitab Asli",
    title: "Mukjizat Air & Kuasa Penciptaan",
    visual: "none",
    bgImage: "images/mukjizat-part2/lineart-distilasi-udara.jpg",
    bgOpacity: 0.2,
    startSec: 87.5,
    endSec: 101.7,
    kitabScan: {
      coverSrc: "images/cover_husun.jpg",
      kitabTitle: "Al-Hushun al-Hamidiyyah — hlm. 91",
      src: "images/mukjizat-part2/kitab-hushun-hlm91-air-v2.png",
      scanWidth: 968,
      scanHeight: 196,
      caption:
        "“Barangsiapa meyakini wujud Tuhan & kuasa-Nya mencipta dari tiada, tiada penghalang membenarkan dua mukjizat ini.”",
      source: "Al-Hushun al-Hamidiyyah • Scan cetak hlm. 91",
      highlights: [
        {
          left: 0.7497656982193065,
          top: 2.7777777777777777,
          width: 26.710402999062794,
          height: 30.555555555555557,
          delaySec: 2.4,
        },
        {
          left: 11.715089034676664,
          top: 35.648148148148145,
          width: 86.97282099343956,
          height: 29.62962962962963,
          delaySec: 4.6,
        },
        {
          left: 3.561387066541706,
          top: 68.98148148148148,
          width: 62.6991565135895,
          height: 29.62962962962963,
          delaySec: 7.4,
        },
      ],
    },
    subtitles: [
      {
        startSec: 87.6,
        endSec: 94.5,
        segments: [
          { text: "Kedua, dalam kitab " },
          { text: "Al-Hushun al-Hamidiyyah", highlight: true },
          { text: ", Syaikh Husain al-Jisr menegaskan:" },
        ],
      },
      {
        startSec: 94.5,
        endSec: 101.5,
        segments: [
          { text: "Siapa yang percaya Tuhan menciptakan alam dari tiada, " },
          { text: "tak punya alasan menolak dua mukjizat ini", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-10-kimia-udara",
    sceneNumber: "10",
    label: "Sains Kimia & Mukjizat Air",
    title: "Mengubah Udara Menjadi Air",
    visual: "bagan-kimia",
    bgImage: "images/mukjizat-part2/lineart-distilasi-udara.jpg",
    bgOpacity: 0.92,
    startSec: 101.7,
    endSec: 111.3,
    subtitles: [
      {
        startSec: 101.8,
        endSec: 111.1,
        segments: [
          { text: "Allah Mahakuasa menciptakan air langsung, atau " },
          { text: "mengubah udara menjadi air", highlight: true },
          { text: " dari sela jari Nabi." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-11-logika-pencipta",
    sceneNumber: "11",
    label: "Bagan Perbandingan Logika",
    title: "Ahli Kimia vs Sang Pencipta",
    visual: "bagan-logika",
    bgImage: "images/1798454383457.jpg",
    bgOpacity: 0.2,
    startSec: 111.3,
    endSec: 127.5,
    subtitles: [
      {
        startSec: 111.4,
        endSec: 118.6,
        segments: [
          { text: "Beliau mengutip majalah ilmiah bahwa " },
          { text: "ahli kimia saja mampu mencairkan udara", highlight: true },
          { text: "." },
        ],
      },
      {
        startSec: 118.6,
        endSec: 127.3,
        segments: [
          { text: "Jika manusia terbatas sanggup melakukannya, " },
          { text: "apalagi Sang Pencipta udara, air, dan ahli kimia", highlight: true },
          { text: "?" },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-12-kitab-makanan",
    sceneNumber: "12",
    label: "Rujukan Kitab Asli",
    title: "Tambahan Makanan Sejenis",
    visual: "none",
    bgImage: "images/mukjizat-part2/lineart-ganda-roti.jpg",
    bgOpacity: 0.22,
    startSec: 127.5,
    endSec: 139.7,
    kitabScan: {
      coverSrc: "images/cover_husun.jpg",
      kitabTitle: "Al-Hushun al-Hamidiyyah — hlm. 91",
      src: "images/mukjizat-part2/kitab-hushun-hlm91-makanan-v2.png",
      scanWidth: 968,
      scanHeight: 266,
      caption:
        "“Tiada penghalang Allah menciptakan tambahan makanan sejenis... karena semua itu termasuk yang mungkin secara akal.”",
      source: "Al-Hushun al-Hamidiyyah • Scan cetak hlm. 91",
      highlights: [
        {
          left: 0.7525870178739417,
          top: 2.0547945205479454,
          width: 23.706491063029162,
          height: 22.945205479452056,
          delaySec: 2.4,
        },
        {
          left: 0.7525870178739417,
          top: 26.71232876712329,
          width: 98.21260583254939,
          height: 21.91780821917808,
          delaySec: 4.0,
        },
        {
          left: 80.620884289746,
          top: 51.36986301369863,
          width: 18.344308560677327,
          height: 21.575342465753426,
          delaySec: 6.4,
        },
        {
          left: 12.041392285983067,
          top: 75,
          width: 58.79586077140169,
          height: 23.63013698630137,
          delaySec: 8.2,
        },
      ],
    },
    arabicQuote: {
      arabic: "فَحَيْثُ كَانَ جَمِيعُ ذَلِكَ مِنَ الْجَائِزَاتِ الْعَقْلِيَّةِ",
      translation: "“Karena semua itu termasuk hal yang mungkin secara akal.”",
      source: "Al-Hushun al-Hamidiyyah, hlm. 91",
    },
    subtitles: [
      {
        startSec: 127.6,
        endSec: 134.1,
        segments: [
          { text: "Begitu pula pada makanan. Tak ada penghalang akal jika Allah " },
          { text: "menciptakan tambahan makanan sejenis", highlight: true },
        ],
      },
      {
        startSec: 134.1,
        endSec: 139.5,
        segments: [
          { text: "dan menyatukannya dengan " },
          { text: "hidangan yang sedikit itu", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-13-teaser",
    sceneNumber: "13",
    label: "Bersambung ke Bagian 3",
    title: "Sulap Massal & Mengapa Nabi Lapar?",
    visual: "teaser-part3",
    bgImage: "images/1798453782948.jpg",
    bgOpacity: 0.22,
    startSec: 139.7,
    endSec: 149.3,
    subtitles: [
      {
        startSec: 139.8,
        endSec: 144.7,
        segments: [
          { text: "Lalu bagaimana membantah " },
          { text: "tuduhan sulap massal", highlight: true },
          { text: " dan mengapa Nabi tetap lapar?" },
        ],
      },
      {
        startSec: 144.7,
        endSec: 149.1,
        segments: [
          { text: "Simak penutupnya di " },
          { text: "bagian tiga", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
];
