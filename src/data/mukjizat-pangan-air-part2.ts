import { MUKJIZAT_COLORS, MukjizatSubtitleCue } from "./mukjizat-pangan-air-part1";

export { MUKJIZAT_COLORS };

export const MUKJIZAT2_FPS = 30;
export const MUKJIZAT2_AUDIO_FILE = "audio/mukjizat-pangan-air-part2-cut.wav";

// Durasi audio final setelah pemotongan, dalam detik.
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
 * 13 adegan dengan subtitle per frasa dari audio final 149,30 detik:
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
    endSec: 9.98,
    subtitles: [
      {
        startSec: 0.17,
        endSec: 3.08,
        segments: [{ text: "Riwayat mukjizat Nabi sudah sekuat itu." }],
      },
      {
        startSec: 3.76,
        endSec: 6.98,
        segments: [{ text: "Namun kalangan materialis dan pengkritik luar" }],
      },
      {
        startSec: 7.24,
        endSec: 9.67,
        segments: [{ text: "tetap melayangkan empat syubhat." }],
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
    startSec: 9.98,
    endSec: 25.7,
    subtitles: [
      {
        startSec: 10.55,
        endSec: 14.11,
        segments: [{ text: "Pertama, mereka berpegang pada hukum kekekalan materi." }],
      },
      {
        startSec: 14.85,
        endSec: 17.04,
        segments: [{ text: "Benda tidak bisa muncul dari ketiadaan," }],
      },
      {
        startSec: 17.41,
        endSec: 19.02,
        segments: [{ text: "sehingga dianggap mustahil" }],
      },
      {
        startSec: 19.02,
        endSec: 21.87,
        segments: [{ text: "sepanci kecil daging mengenyangkan seribu orang," }],
      },
      {
        startSec: 22.11,
        endSec: 25.19,
        segments: [{ text: "atau jari manusia memancarkan ratusan liter air." }],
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
        startSec: 26.08,
        endSec: 29.35,
        segments: [{ text: "Kedua, mereka menganggap hukum sebab akibat" }],
      },
      {
        startSec: 29.48,
        endSec: 31.97,
        segments: [{ text: "bersifat mutlak dan tidak boleh dilanggar." }],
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
    endSec: 38.44,
    subtitles: [
      {
        startSec: 32.75,
        endSec: 35.85,
        segments: [{ text: "Ketiga, sebagian menuduh kejadian itu hanyalah" }],
      },
      {
        startSec: 35.95,
        endSec: 38.03,
        segments: [{ text: "trik sulap atau ilusi massal." }],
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
    startSec: 38.44,
    endSec: 46.3,
    subtitles: [
      {
        startSec: 38.81,
        endSec: 40.58,
        segments: [{ text: "Keempat, muncul sindiran." }],
      },
      {
        startSec: 41.04,
        endSec: 43.52,
        segments: [{ text: "Jika Nabi mampu memperbanyak makanan," }],
      },
      {
        startSec: 43.85,
        endSec: 45.91,
        segments: [{ text: "mengapa beliau tetap sering merasakan lapar?" }],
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
        startSec: 46.76,
        endSec: 50.01,
        segments: [{ text: "Semua keberatan ini dijawab tuntas dan rasional" }],
      },
      {
        startSec: 50.01,
        endSec: 51.78,
        segments: [{ text: "oleh Syaikh Husain al-Jisr" }],
      },
      {
        startSec: 51.98,
        endSec: 54.19,
        segments: [{ text: "dalam kitab Al-Hushun al-Hamidiyyah." }],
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
        startSec: 55.24,
        endSec: 58.88,
        segments: [{ text: "Pertama, beliau memisahkan mustahil secara akal" }],
      },
      {
        startSec: 59.03,
        endSec: 61.41,
        segments: [{ text: "dari mustahil secara kebiasaan alam." }],
      },
      {
        startSec: 62.24,
        endSec: 65.33,
        segments: [{ text: "Mustahil secara akal adalah sesuatu yang kontradiktif," }],
      },
      {
        startSec: 65.65,
        endSec: 69.23,
        segments: [{ text: "seperti satu benda berada di dua tempat pada waktu yang sama." }],
      },
      {
        startSec: 70.02,
        endSec: 72.72,
        segments: [{ text: "Sedangkan air memancar dari jari" }],
      },
      {
        startSec: 72.72,
        endSec: 74.25,
        segments: [{ text: "dan makanan yang berlipat ganda" }],
      },
      {
        startSec: 74.49,
        endSec: 76.87,
        segments: [{ text: "tidak mengandung kontradiksi logika sedikit pun." }],
      },
      {
        startSec: 77.46,
        endSec: 79.64,
        segments: [{ text: "Ia hanya menyalahi kebiasaan alam." }],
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
        startSec: 80.36,
        endSec: 81.82,
        segments: [{ text: "Dalam akidah Ahlussunnah," }],
      },
      {
        startSec: 81.98,
        endSec: 84.92,
        segments: [{ text: "sebab akibat adalah kebiasaan yang Allah tetapkan," }],
      },
      {
        startSec: 85.26,
        endSec: 87.03,
        segments: [{ text: "bukan hukum yang mengikat Tuhan." }],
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
        startSec: 87.95,
        endSec: 90.52,
        segments: [{ text: "Kedua, pada halaman seratus hingga seratus satu" }],
      },
      {
        startSec: 90.52,
        endSec: 92.07,
        segments: [{ text: "kitab Al-Hushun al-Hamidiyyah," }],
      },
      {
        startSec: 92.45,
        endSec: 94.43,
        segments: [{ text: "Syaikh Husain al-Jisr menegaskan bahwa" }],
      },
      {
        startSec: 94.75,
        endSec: 96.39,
        segments: [{ text: "siapa pun yang percaya Tuhan" }],
      },
      {
        startSec: 96.39,
        endSec: 98.66,
        segments: [{ text: "menciptakan jagat raya dari ketiadaan," }],
      },
      {
        startSec: 98.95,
        endSec: 101.22,
        segments: [{ text: "tidak punya alasan menolak dua mukjizat ini." }],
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
        startSec: 102.03,
        endSec: 103.24,
        segments: [{ text: "Untuk mukjizat air," }],
      },
      {
        startSec: 103.24,
        endSec: 106.01,
        segments: [{ text: "Allah Mahakuasa menciptakan air secara langsung," }],
      },
      {
        startSec: 106.39,
        endSec: 108.65,
        segments: [{ text: "atau mengubah udara sekitar menjadi air," }],
      },
      {
        startSec: 108.65,
        endSec: 110.65,
        segments: [{ text: "lalu mengalirkannya dari sela jari Nabi." }],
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
        startSec: 111.56,
        endSec: 114.34,
        segments: [{ text: "Beliau bahkan mengutip berita majalah ilmiah di zamannya," }],
      },
      {
        startSec: 114.51,
        endSec: 116.23,
        segments: [{ text: "bahwa para ahli kimia saja" }],
      },
      {
        startSec: 116.23,
        endSec: 118.31,
        segments: [{ text: "berhasil mengubah udara menjadi cairan." }],
      },
      {
        startSec: 119,
        endSec: 122.23,
        segments: [{ text: "Jika manusia dengan ilmu terbatas sanggup melakukannya," }],
      },
      {
        startSec: 122.48,
        endSec: 124.7,
        segments: [{ text: "apalagi kuasa Sang Pencipta udara," }],
      },
      {
        startSec: 124.99,
        endSec: 127.19,
        segments: [{ text: "air, dan para ahli kimia itu sendiri." }],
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
    endSec: 136.7,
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
        startSec: 128.18,
        endSec: 129.42,
        segments: [{ text: "Begitu pula pada makanan." }],
      },
      {
        startSec: 129.87,
        endSec: 131.22,
        segments: [{ text: "Tidak ada penghalang akal" }],
      },
      {
        startSec: 131.3,
        endSec: 134.02,
        segments: [{ text: "jika Allah menciptakan tambahan makanan sejenis" }],
      },
      {
        startSec: 134.02,
        endSec: 136.48,
        segments: [{ text: "dan menyatukannya dengan hidangan yang sedikit itu." }],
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
    startSec: 136.7,
    endSec: 149.3,
    subtitles: [
      {
        startSec: 136.94,
        endSec: 140.34,
        segments: [{ text: "Lalu, bagaimana cara membantah" }],
      },
      {
        startSec: 140.34,
        endSec: 142.18,
        segments: [{ text: "tuduhan sulap massal" }],
      },
      {
        startSec: 142.84,
        endSec: 145.93,
        segments: [{ text: "dan mengapa Nabi tetap pernah merasakan lapar?" }],
      },
      {
        startSec: 146.62,
        endSec: 149.04,
        segments: [{ text: "Simak penutupnya di bagian tiga." }],
      },
    ],
  }),
];
