import { MUKJIZAT_COLORS, MukjizatSubtitleCue } from "./mukjizat-pangan-air-part1";

export { MUKJIZAT_COLORS };

export const MUKJIZAT3_FPS = 30;
export const MUKJIZAT3_AUDIO_FILE = "audio/mukjizat-pangan-air-part3.wav";

/**
 * Durasi asli public/audio/husun part 3.wav
 * (2.886.240 sampel / 24.000 Hz = 120,26 detik = 3.608 frame @ 30 fps).
 * Durasi komposisi juga dihitung otomatis lewat calculateMetadata + getWavDurationInSeconds.
 */
export const MUKJIZAT3_AUDIO_DURATION_SEC = 120.26;
export const MUKJIZAT3_TOTAL_FRAMES = Math.ceil(
  MUKJIZAT3_AUDIO_DURATION_SEC * MUKJIZAT3_FPS
);

export const MUKJIZAT3_TRANSITION_FRAMES = 12;

export type Mukjizat3VisualType =
  | "none"
  | "tasyjir-dua-tanya"
  | "bagan-sulap-gugur"
  | "bagan-bukti-fisik"
  | "pertanyaan-lapar"
  | "tasyjir-ajaran"
  | "bagan-terukur"
  | "bagan-sunnatullah"
  | "bagan-aturan"
  | "outro-penutup";

export interface KitabHighlightV2 {
  top: number; // % dari tinggi scan
  height: number; // % dari tinggi scan
  left: number; // % dari lebar scan
  width: number; // % dari lebar scan
  delaySec: number; // detik relatif awal adegan
}

export interface Mukjizat3SceneConfig {
  id: string;
  sceneNumber: string;
  label: string;
  title: string;
  visual: Mukjizat3VisualType;
  /** Ilustrasi line-art minimalis berlatar putih (diblend multiply di atas kertas krem) */
  bgImage: string;
  bgOpacity?: number;
  startSec: number;
  endSec: number;
  startFrame: number;
  durationInFrames: number;
  /** Scan ibarot kitab V2 (posisi absolut mengikuti layout.cjs) */
  kitabScan?: {
    coverSrc: string;
    src: string;
    scanWidth: number;
    scanHeight: number;
    kitabTitle: string;
    caption: string;
    highlights: KitabHighlightV2[];
  };
  subtitles: MukjizatSubtitleCue[];
}

const sec = (s: number) => Math.round(s * MUKJIZAT3_FPS);

const makeScene = (
  cfg: Omit<Mukjizat3SceneConfig, "startFrame" | "durationInFrames">
): Mukjizat3SceneConfig => ({
  ...cfg,
  startFrame: sec(cfg.startSec),
  durationInFrames: Math.max(30, sec(cfg.endSec) - sec(cfg.startSec)),
});

/**
 * 10 adegan terstruktur selaras dengan transkrip audio public/audio/husun part 3.wav (120,26 detik):
 * - Memakai ilustrasi line-art minimalis (termasuk 4 aset baru yang belum terpakai di Part 2)
 * - Menggunakan scan ibarot V2 dari .agent/skills/remotion-kajian-kitab/scan.cjs
 *   dengan tata letak tetap layout.cjs (width 884, height 300) dan stabilo #FFDC36 RTL.
 */
export const MUKJIZAT3_SCENES: Mukjizat3SceneConfig[] = [
  makeScene({
    id: "scene-01-hook",
    sceneNumber: "01",
    label: "Kajian Akidah & Logika • Bagian 3",
    title: "Dua Pertanyaan Tersisa",
    visual: "tasyjir-dua-tanya",
    bgImage: "images/1798453772177.jpg",
    bgOpacity: 0.2,
    startSec: 0,
    endSec: 15.6,
    subtitles: [
      {
        startSec: 0.2,
        endSec: 7.4,
        segments: [
          { text: "Setelah akal memisahkan " },
          { text: "mustahil logika", highlight: true },
          { text: " dan kebiasaan alam, masih tersisa dua pertanyaan." },
        ],
      },
      {
        startSec: 7.4,
        endSec: 11.8,
        segments: [
          { text: "Mungkinkah ribuan saksi itu hanya " },
          { text: "terkena sulap", highlight: true },
          { text: "?" },
        ],
      },
      {
        startSec: 11.8,
        endSec: 15.5,
        segments: [
          { text: "Dan mengapa Nabi sendiri tetap pernah " },
          { text: "merasakan lapar", highlight: true },
          { text: "?" },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-02-sulap-gugur",
    sceneNumber: "02",
    label: "Jawaban Pertama",
    title: "Tuduhan Sulap Gugur oleh Fakta",
    visual: "bagan-sulap-gugur",
    bgImage: "images/1798454505725.jpg",
    bgOpacity: 0.26,
    startSec: 15.6,
    endSec: 28.6,
    subtitles: [
      {
        startSec: 15.7,
        endSec: 20.4,
        segments: [
          { text: "Pertama, tuduhan sulap gugur oleh " },
          { text: "kenyataan fisik", highlight: true },
          { text: "." },
        ],
      },
      {
        startSec: 20.4,
        endSec: 28.4,
        segments: [
          { text: "Tipuan mata tak mungkin menghilangkan dahaga " },
          { text: "1.500 orang di tengah terik gurun", highlight: true },
          { text: "," },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-03-bukti-fisik",
    sceneNumber: "03",
    label: "Fakta Penginderaan Massal",
    title: "Diminum & Dimakan Nyata",
    visual: "bagan-bukti-fisik",
    bgImage: "images/1798454741454.jpg",
    bgOpacity: 0.26,
    startSec: 28.6,
    endSec: 37.8,
    subtitles: [
      {
        startSec: 28.7,
        endSec: 32.8,
        segments: [
          { text: "atau mengenyangkan " },
          { text: "1.000 tentara", highlight: true },
          { text: " yang sudah kelaparan tiga hari." },
        ],
      },
      {
        startSec: 32.8,
        endSec: 37.6,
        segments: [
          { text: "Air benar-benar diminum, dan makanan benar-benar " },
          { text: "dimakan sampai kenyang", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-04-negeri-ikhtiar",
    sceneNumber: "04",
    label: "Jawaban Kedua",
    title: "Dunia Adalah Negeri Ikhtiar",
    visual: "pertanyaan-lapar",
    bgImage: "images/1798454549802.jpg",
    bgOpacity: 0.26,
    startSec: 37.8,
    endSec: 48.0,
    subtitles: [
      {
        startSec: 37.9,
        endSec: 43.4,
        segments: [
          { text: "Kedua, mengapa Nabi tidak selalu memakai mukjizat " },
          { text: "setiap kali lapar", highlight: true },
          { text: "?" },
        ],
      },
      {
        startSec: 43.4,
        endSec: 47.8,
        segments: [
          { text: "Karena dunia ini adalah negeri " },
          { text: "ikhtiar dan ujian", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-05-tiga-ajaran",
    sceneNumber: "05",
    label: "Hikmah Kenabian",
    title: "Menjaga Hukum Usaha Manusia",
    visual: "tasyjir-ajaran",
    bgImage: "images/1798454495708.jpg",
    bgOpacity: 0.22,
    startSec: 48.0,
    endSec: 57.4,
    subtitles: [
      {
        startSec: 48.1,
        endSec: 52.4,
        segments: [
          { text: "Nabi diutus bukan untuk menghapus " },
          { text: "hukum usaha manusia", highlight: true },
          { text: "," },
        ],
      },
      {
        startSec: 52.4,
        endSec: 57.2,
        segments: [
          { text: "melainkan mengajarkan " },
          { text: "kesabaran, kerja keras, dan tawakal", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-06-mukjizat-terukur",
    sceneNumber: "06",
    label: "Proporsi Mukjizat",
    title: "Bukti Kenabian, Bukan Jalan Pintas",
    visual: "bagan-terukur",
    bgImage: "images/1798453803083.jpg",
    bgOpacity: 0.2,
    startSec: 57.4,
    endSec: 67.0,
    subtitles: [
      {
        startSec: 57.5,
        endSec: 63.0,
        segments: [
          { text: "Karena itu, mukjizat hadir secara terukur sebagai " },
          { text: "bukti kenabian", highlight: true },
          { text: "," },
        ],
      },
      {
        startSec: 63.0,
        endSec: 66.8,
        segments: [
          { text: "bukan sebagai " },
          { text: "alat pintas sehari-hari", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-07-sunnatullah",
    sceneNumber: "07",
    label: "Prinsip Akidah",
    title: "Sunnatullah & Kuasa Pencipta",
    visual: "bagan-sunnatullah",
    bgImage: "images/1798454516225.jpg",
    bgOpacity: 0.24,
    startSec: 67.0,
    endSec: 79.8,
    subtitles: [
      {
        startSec: 67.1,
        endSec: 72.8,
        segments: [
          { text: "Pada akhirnya, hukum alam adalah " },
          { text: "sunnatullah", highlight: true },
          { text: " dalam kondisi normal." },
        ],
      },
      {
        startSec: 72.8,
        endSec: 79.6,
        segments: [
          { text: "Sedangkan mukjizat adalah pengecualian di bawah " },
          { text: "kuasa Sang Pencipta", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-08-aturan",
    sceneNumber: "08",
    label: "Refleksi Logika",
    title: "Aturan Bukan di Atas Pembuatnya",
    visual: "bagan-aturan",
    bgImage: "images/1798454463055.jpg",
    bgOpacity: 0.2,
    startSec: 79.8,
    endSec: 87.6,
    subtitles: [
      {
        startSec: 79.9,
        endSec: 87.4,
        segments: [
          { text: "Menolak mukjizat dengan dalih hukum alam sama saja menempatkan " },
          { text: "aturan di atas Pembuat aturannya", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-09-kitab-penutup",
    sceneNumber: "09",
    label: "Rujukan Kitab Asli",
    title: "Keyakinan Kaum Muslimin",
    visual: "none",
    bgImage: "images/1798454383457.jpg",
    bgOpacity: 0.14,
    startSec: 87.6,
    endSec: 108.8,
    kitabScan: {
      coverSrc: "images/cover_husun.jpg",
      src: "images/mukjizat-part3/kitab-hushun-hlm91-penutup.png",
      scanWidth: 884,
      scanHeight: 300,
      kitabTitle: "Al-Hushun al-Hamidiyyah • Syekh Husain al-Jisr",
      caption:
        "“Karena semua itu mungkin secara akal dan Allah Mahakuasa menampakkannya, maka kami mengimani dan membenarkannya.”",
      highlights: [
        {
          left: 12.007504690431519,
          top: 40.331491712707184,
          width: 58.630393996247655,
          height: 19.060773480662984,
          delaySec: 1.5,
        },
        {
          left: 1.0318949343339587,
          top: 40.331491712707184,
          width: 10.412757973733584,
          height: 19.060773480662984,
          delaySec: 4.5,
        },
        {
          left: 64.07129455909944,
          top: 60.49723756906077,
          width: 34.8968105065666,
          height: 15.74585635359116,
          delaySec: 4.8,
        },
        {
          left: 0.8442776735459663,
          top: 60.49723756906077,
          width: 60.412757973733584,
          height: 15.74585635359116,
          delaySec: 7.5,
        },
        {
          left: 24.671669793621014,
          top: 79.2817679558011,
          width: 74.57786116322701,
          height: 19.060773480662984,
          delaySec: 11.2,
        },
      ],
    },
    subtitles: [
      {
        startSec: 87.7,
        endSec: 94.0,
        segments: [
          { text: "Karena semua itu mungkin secara akal dan di bawah " },
          { text: "kekuasaan Allah", highlight: true },
          { text: "," },
        ],
      },
      {
        startSec: 94.0,
        endSec: 99.6,
        segments: [
          { text: "sementara hadis-hadisnya sampai sebagai " },
          { text: "mukjizat Nabi", highlight: true },
          { text: "," },
        ],
      },
      {
        startSec: 99.6,
        endSec: 108.6,
        segments: [
          { text: "maka kaum muslimin " },
          { text: "mengimani dan membenarkannya", highlight: true },
          { text: " sebagai bukti kenabian." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-10-outro",
    sceneNumber: "10",
    label: "Ringkasan • Tamat",
    title: "Al-Hushun al-Hamidiyyah",
    visual: "outro-penutup",
    bgImage: "images/1798453782948.jpg",
    bgOpacity: 0.22,
    startSec: 108.8,
    endSec: 120.26,
    subtitles: [
      {
        startSec: 108.9,
        endSec: 114.8,
        segments: [
          { text: "Itulah ringkasan penjelasan " },
          { text: "Syekh Husain al-Jisr", highlight: true },
          { text: " dalam Al-Hushun al-Hamidiyyah." },
        ],
      },
      {
        startSec: 114.8,
        endSec: 120.1,
        segments: [
          { text: "Tonton pembahasan lengkapnya pada " },
          { text: "video penuh di tautan terkait", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
];
