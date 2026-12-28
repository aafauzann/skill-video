export const HUSHUN_FPS = 30;
export const HUSHUN_AUDIO_FILE = "audio/hushun-narasi.wav";

/**
 * Durasi asli Generated Audio December 28, 2026 - 1_10AM.wav
 * (11.250.720 sampel / 24.000 Hz = 468,780 detik = 14.064 frame @ 30 fps).
 * Durasi komposisi juga dihitung otomatis lewat calculateMetadata + getWavDurationInSeconds.
 */
export const HUSHUN_AUDIO_DURATION_SEC = 468.19;
export const HUSHUN_TOTAL_FRAMES = Math.ceil(
  HUSHUN_AUDIO_DURATION_SEC * HUSHUN_FPS
);

export const HUSHUN_TRANSITION_FRAMES = 15;

export const HUSHUN_COLORS = {
  paper: "#F5EFE6",
  paperCard: "rgba(245, 239, 230, 0.88)",
  paperBorder: "rgba(30, 30, 30, 0.14)",
  ink: "#1E1E1E",
  accent: "#B85D43", // Muted Terracotta
  secondary: "#4A5D6E", // Slate Blue-Gray
  rule: "rgba(184, 93, 67, 0.42)",
} as const;

export interface HushunSubtitleSegment {
  text: string;
  highlight?: boolean;
}

export interface HushunSubtitleCue {
  /** Detik mulai relatif terhadap awal video (absolut) */
  startSec: number;
  /** Detik selesai relatif terhadap awal video (absolut) */
  endSec: number;
  segments: HushunSubtitleSegment[];
}

export interface HushunArabicCard {
  label: string;
  arabic: string;
  translation: string;
  source: string;
}

export interface HushunBookCard {
  eyebrow: string;
  title: string;
  author: string;
  detail?: string;
}

export interface HushunSceneConfig {
  id: string;
  sceneNumber: string;
  /** Label kecil di bagian atas */
  label?: string;
  /** Judul editorial serif di bagian atas */
  title?: string;
  /** Path gambar relatif terhadap public/ */
  image: string;
  /** Start frame pada timeline 30 fps (mudah digeser manual) */
  startFrame: number;
  /** Durasi frame adegan pada timeline 30 fps (mudah digeser manual) */
  durationInFrames: number;
  /** Arah gerak lembut Ken Burns */
  kenBurns: "zoom-in" | "zoom-out" | "pan-up" | "pan-down";
  /** Kartu overlay teks Arab (QS. Yasin / Hadis HR. Ahmad) */
  arabicCard?: HushunArabicCard;
  /** Kartu rujukan kitab (Al-Hushun al-Hamidiyyah / Al-Fadhl al-Mubin) */
  bookCard?: HushunBookCard;
  /** Kutipan besar penutup */
  closingQuote?: string;
  /** Subtitle bawah khusus adegan ini */
  subtitles: HushunSubtitleCue[];
}

const sec = (s: number) => Math.round(s * HUSHUN_FPS);

/**
 * Helper untuk memastikan startFrame + durationInFrames selalu rapat & mudah disesuaikan.
 */
const makeScene = (
  base: Omit<HushunSceneConfig, "startFrame" | "durationInFrames"> & {
    startSec: number;
    endSec: number;
  }
): HushunSceneConfig => {
  const startFrame = sec(base.startSec);
  const endFrame = sec(base.endSec);
  return {
    id: base.id,
    sceneNumber: base.sceneNumber,
    label: base.label,
    title: base.title,
    image: base.image,
    startFrame,
    durationInFrames: Math.max(30, endFrame - startFrame),
    kenBurns: base.kenBurns,
    arabicCard: base.arabicCard,
    bookCard: base.bookCard,
    closingQuote: base.closingQuote,
    subtitles: base.subtitles,
  };
};

/**
 * 15 adegan editorial (11 adegan inti + 4 ilustrasi variasi tambahan agar
 * durasi ~7,8 menit terasa dinamis dan tidak membosankan).
 * Setiap titik potong selaras dengan jeda hening alami (>= 0,7 detik) pada narasi.
 */
export const HUSHUN_SCENES: HushunSceneConfig[] = [
  makeScene({
    id: "scene-01-hook",
    sceneNumber: "01",
    label: "Kajian Akidah & Sains",
    title: "Kalau Bumi Berhenti...",
    image: "images/hushun/01_bumi_ombak_tenang.jpg",
    startSec: 0,
    endSec: 26.27,
    kenBurns: "zoom-in",
    subtitles: [
      {
        startSec: 0.4,
        endSec: 7.4,
        segments: [
          { text: "Kalau bumi berhenti berputar, " },
          { text: "kenapa air laut tidak tumpah?", highlight: true },
        ],
      },
      {
        startSec: 14.0,
        endSec: 25.8,
        segments: [
          { text: "Pertanyaan kritis antara " },
          { text: "mukjizat kenabian", highlight: true },
          { text: " dan hukum fisika modern." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-02-konsep",
    sceneNumber: "02",
    label: "Mukjizat vs. Logika Fisika",
    title: "Dunia Tetap Tenang",
    image: "images/hushun/08_gedung_kokoh.jpg",
    startSec: 26.27,
    endSec: 50.0,
    kenBurns: "pan-up",
    subtitles: [
      {
        startSec: 26.8,
        endSec: 49.0,
        segments: [
          { text: "Gedung, daratan, dan manusia tetap berdiri " },
          { text: "kokoh tanpa terlempar", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-02b-samudra",
    sceneNumber: "03",
    label: "Stabilitas Samudra & Daratan",
    image: "images/hushun/extra_04_lapisan_samudra.jpg",
    startSec: 50.0,
    endSec: 70.35,
    kenBurns: "zoom-out",
    subtitles: [
      {
        startSec: 50.8,
        endSec: 69.5,
        segments: [
          { text: "Lapisan laut dan kerak bumi tetap berada di tempatnya dengan " },
          { text: "tenang", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-03-yasin",
    sceneNumber: "04",
    label: "Dalil Al-Qur'an",
    image: "images/hushun/05_quran_rehal.jpg",
    startSec: 70.35,
    endSec: 90.65,
    kenBurns: "zoom-in",
    arabicCard: {
      label: "QS. Yasin : 38",
      arabic:
        "وَالشَّمْسُ تَجْرِي لِمُسْتَقَرٍّ لَّهَا ۚ ذَٰلِكَ تَقْدِيرُ الْعَزِيزِ الْعَلِيمِ",
      translation:
        "“Dan matahari berjalan di tempat peredarannya. Demikianlah ketetapan Allah Yang Maha Perkasa lagi Maha Mengetahui.”",
      source: "Surah Yasin, ayat 38",
    },
    subtitles: [],
  }),
  makeScene({
    id: "scene-04-orbit",
    sceneNumber: "05",
    label: "Prinsip Orbit Semesta",
    title: "Keteraturan Siang & Malam",
    image: "images/hushun/04_orbit_siang_malam.jpg",
    startSec: 90.65,
    endSec: 112.0,
    kenBurns: "pan-down",
    subtitles: [
      {
        startSec: 91.2,
        endSec: 111.0,
        segments: [
          { text: "Seluruh benda langit bergerak dalam " },
          { text: "kendali mutlak Allah", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-04b-kubah",
    sceneNumber: "06",
    label: "Tatanan Kosmos",
    image: "images/hushun/extra_01_langit_kubah.jpg",
    startSec: 112.0,
    endSec: 130.03,
    kenBurns: "zoom-in",
    subtitles: [
      {
        startSec: 112.8,
        endSec: 129.0,
        segments: [
          { text: "Tidak ada satu pun orbit yang lepas dari " },
          { text: "taqdir Sang Pencipta", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-05-yusya",
    sceneNumber: "07",
    label: "Riwayat Mukjizat",
    image: "images/hushun/06_baitul_maqdis.jpg",
    startSec: 130.03,
    endSec: 153.27,
    kenBurns: "zoom-out",
    arabicCard: {
      label: "HR. Ahmad",
      arabic:
        "إِنَّ الشَّمْسَ لَمْ تُحْبَسْ لِبَشَرٍ إِلَّا لِيُوشَعَ لَيَالِيَ سَارَ إِلَى بَيْتِ الْمَقْدِسِ",
      translation:
        "“Sesungguhnya matahari tidak pernah ditahan (perjalanannya) untuk seorang manusia pun kecuali bagi Yusya' pada malam-malam ketika ia berjalan menuju Baitul Maqdis.”",
      source: "Musnad Imam Ahmad • Riwayat Nabi Yusya' bin Nun as.",
    },
    subtitles: [],
  }),
  makeScene({
    id: "scene-05b-waktu",
    sceneNumber: "08",
    label: "Ketika Waktu Tertahan",
    image: "images/hushun/extra_02_jam_matahari.jpg",
    startSec: 153.27,
    endSec: 167.55,
    kenBurns: "zoom-in",
    subtitles: [
      {
        startSec: 154.0,
        endSec: 166.8,
        segments: [
          { text: "Peristiwa luar biasa saat matahari " },
          { text: "tertahan di cakrawala", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-06-rotasi",
    sceneNumber: "09",
    label: "Astronomi Modern & Rotasi Bumi",
    title: "Hukum I Newton — Inersia",
    image: "images/hushun/07_sumbu_rotasi.jpg",
    startSec: 167.55,
    endSec: 191.3,
    kenBurns: "pan-up",
    subtitles: [
      {
        startSec: 168.4,
        endSec: 190.5,
        segments: [
          { text: "Hukum I Newton — " },
          { text: "Hukum Kelembaman (Inersia)", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-06b-pendulum",
    sceneNumber: "10",
    label: "Konsep Momentum",
    image: "images/hushun/extra_03_pendulum_inersia.jpg",
    startSec: 191.3,
    endSec: 227.43,
    kenBurns: "zoom-out",
    subtitles: [
      {
        startSec: 192.0,
        endSec: 226.4,
        segments: [
          { text: "Setiap benda yang bergerak cenderung " },
          { text: "mempertahankan geraknya", highlight: true },
          { text: " bila tidak ada gaya pengubah." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-07-bus",
    sceneNumber: "11",
    label: "Analogi Keseharian",
    title: "Harakah al-Istimrar",
    image: "images/hushun/02_penumpang_bus.jpg",
    startSec: 227.43,
    endSec: 266.95,
    kenBurns: "zoom-in",
    subtitles: [
      {
        startSec: 228.5,
        endSec: 265.8,
        segments: [
          { text: "Seperti penumpang bus yang terdorong ke depan saat direm — inilah " },
          { text: "Harakah al-Istimrar (Gerak Berkelanjutan)", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-08-kitab",
    sceneNumber: "12",
    label: "Kitab Rujukan Utama",
    image: "images/hushun/09_kitab_pena.jpg",
    startSec: 266.95,
    endSec: 310.95,
    kenBurns: "zoom-out",
    bookCard: {
      eyebrow: "Rujukan Klasik",
      title: "Al-Hushun al-Hamidiyyah",
      author: "Syaikh Husain Al-Jisr",
      detail: "Halaman 97–99 • Pembahasan Mukjizat & Hukum Alam",
    },
    subtitles: [],
  }),
  makeScene({
    id: "scene-09-bantahan",
    sceneNumber: "13",
    label: "Bantahan Inti Ulama",
    title: "Salbu Harakatil Istimrar",
    image: "images/hushun/03_perbandingan_bumi.jpg",
    startSec: 310.95,
    endSec: 360.27,
    kenBurns: "pan-down",
    subtitles: [
      {
        startSec: 311.8,
        endSec: 337.5,
        segments: [
          { text: "Bukan sekadar menghentikan bumi, Allah juga melakukan " },
          { text: "Salbu Harakatil Istimrar", highlight: true },
          { text: "." },
        ],
      },
      {
        startSec: 338.8,
        endSec: 359.2,
        segments: [
          { text: "Mencabut gerak berkelanjutan secara " },
          { text: "serentak pada bumi, laut, dan udara", highlight: true },
          { text: "." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-10-tatasurya",
    sceneNumber: "14",
    label: "Penguatan Keseimbangan",
    image: "images/hushun/10_tata_surya.jpg",
    startSec: 360.27,
    endSec: 447.82,
    kenBurns: "zoom-in",
    bookCard: {
      eyebrow: "Penguatan Rujukan",
      title: "Al-Fadhl al-Mubin",
      author: "Syaikh Muhammad Jamaluddin Al-Qasimi",
      detail: "Harmoni dan keseimbangan tata surya di bawah kehendak Ilahi",
    },
    subtitles: [
      {
        startSec: 402.0,
        endSec: 446.5,
        segments: [
          { text: "Keteraturan planet dan gravitasi adalah wujud " },
          { text: "ketetapan Allah", highlight: true },
          { text: " yang tak pernah lalai." },
        ],
      },
    ],
  }),
  makeScene({
    id: "scene-11-penutup",
    sceneNumber: "15",
    label: "Hikmah Agung & Penutup",
    image: "images/hushun/11_manusia_cahaya.jpg",
    startSec: 447.82,
    endSec: HUSHUN_AUDIO_DURATION_SEC,
    kenBurns: "zoom-out",
    closingQuote:
      "“Sains adalah Sunnatullah. Mukjizat adalah pengecualian di bawah kendali Sang Pencipta.”",
    subtitles: [],
  }),
];
