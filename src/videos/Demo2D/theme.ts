import { loadFont as loadAmiri } from "@remotion/google-fonts/Amiri";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadLora } from "@remotion/google-fonts/Lora";
import { Easing } from "remotion";

/**
 * Fallback Google Fonts sementara sampai file .ttf lokal tersedia di public/fonts/.
 * - Judul: Georgia dengan fallback Lora (serif klasik)
 * - Body & Subtitle: Inter
 * - Teks Arab: Amiri (RTL)
 */
const { fontFamily: interFontFamily } = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

loadInter("italic", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

const { fontFamily: loraFontFamily } = loadLora("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

loadLora("italic", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

const { fontFamily: amiriFontFamily } = loadAmiri("normal", {
  weights: ["400", "700"],
  subsets: ["arabic", "latin"],
});

/**
 * Spesifikasi teknis komposisi Demo2D mengacu pada 2d-edukasi.md:
 * 1080×1920 (9:16), 30 fps, 60 detik (1800 frame).
 */
export const DEMO2D_CANVAS = {
  id: "Demo2D",
  width: 1080,
  height: 1920,
  fps: 30,
  durationSec: 60,
  totalFrames: 1800,
} as const;

/**
 * Safe zone vertikal YouTube Shorts / Instagram Reels sesuai 2d-edukasi.md.
 */
export const DEMO2D_SAFE_ZONE = {
  top: 160,
  bottom: 280,
  left: 80,
  right: 80,
  contentWidth: DEMO2D_CANVAS.width - 80 - 80, // 920px
  contentHeight: DEMO2D_CANVAS.height - 160 - 280, // 1480px
  subtitleReserve: 176, // ruang bawah di dalam safe zone untuk subtitle + watermark
} as const;

/**
 * Palet editorial minimalis kontras tinggi sesuai 2d-edukasi.md.
 * Tanpa efek neon atau drop shadow berlebihan.
 */
export const DEMO2D_COLORS = {
  // Token utama PRD
  bg: "#F7F4EE",
  text: "#1E1D1B",
  accent: "#2C5E4F",
  highlight: "#C8A96B",
  // Turunan netral & tint lembut untuk kartu dan garis
  surface: "#FDFCF9",
  surfaceMuted: "#EFEAE0",
  border: "#DDD6C7",
  borderStrong: "#C4B9A3",
  textSecondary: "#57524A",
  accentSoft: "#E3ECE8",
  highlightSoft: "#F5EEE0",
  // Emas tua agar teks kecil tetap kontras di atas #F7F4EE
  highlightText: "#7B5C20",
  moonShadow: "#1E1D1B",
} as const;

export const DEMO2D_FONTS = {
  serif: `Georgia, ${loraFontFamily}, "Liberation Serif", "DejaVu Serif", serif`,
  sans: `${interFontFamily}, "Segoe UI", system-ui, -apple-system, sans-serif`,
  arabic: `${amiriFontFamily}, "Noto Naskh Arabic", "DejaVu Sans", serif`,
} as const;

export const DEMO2D_FONT_SIZES = {
  kicker: 24,
  label: 28,
  subtitle: 33,
  bodyCompact: 32,
  body: 36,
  bodyLarge: 40,
  arabic: 48,
  title: 58,
  hookTitle: 64,
} as const;

export const DEMO2D_ARABIC_STYLE = {
  fontFamily: DEMO2D_FONTS.arabic,
  direction: "rtl" as const,
  unicodeBidi: "isolate" as const,
  lineHeight: 1.9,
  letterSpacing: 0,
};

/**
 * Rentang frame 6 adegan Shalat Gerhana Matahari (total tepat 1800 frame = 60 detik).
 * Disusun ulang secara proporsional dari storyboard.md (~2,4–2,6 kata/detik).
 */
export const DEMO2D_SCENES = {
  intro: {
    id: "intro",
    number: "01",
    label: "Pembuka",
    from: 0,
    durationInFrames: 180, // 00:00.0 – 00:06.0
  },
  hukumDalil: {
    id: "hukum-dalil",
    number: "02",
    label: "Hukum & Dalil",
    from: 180,
    durationInFrames: 360, // 00:06.0 – 00:18.0
  },
  struktur: {
    id: "struktur",
    number: "03",
    label: "Struktur 1 Rakaat",
    from: 540,
    durationInFrames: 450, // 00:18.0 – 00:33.0
  },
  tingkatan: {
    id: "tingkatan",
    number: "04",
    label: "3 Tingkatan",
    from: 990,
    durationInFrames: 345, // 00:33.0 – 00:44.5
  },
  ketentuan: {
    id: "ketentuan",
    number: "05",
    label: "Ketentuan Penting",
    from: 1335,
    durationInFrames: 270, // 00:44.5 – 00:53.5
  },
  outro: {
    id: "outro",
    number: "06",
    label: "Penutup",
    from: 1605,
    durationInFrames: 195, // 00:53.5 – 01:00.0
  },
} as const;

export const DEMO2D_TOTAL_SCENES = "06";

export const DEMO2D_MOTION = {
  easeOut: Easing.out(Easing.cubic),
  easeInOut: Easing.inOut(Easing.cubic),
  springCalm: {
    damping: 200,
    stiffness: 115,
    mass: 1,
  },
  fadeFrames: 14,
} as const;
