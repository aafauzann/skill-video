export const ALJAM3_FPS = 30;
export const ALJAM3_WIDTH = 1080;
export const ALJAM3_HEIGHT = 1920;
export const ALJAM3_AUDIO_FILE = "Generated Audio December 28, 2026 - 12_45PM.wav";

export const ALJAM3_COLORS = {
  bg: "#F7F5F0",
  dot: "rgba(30, 30, 30, 0.08)",
  ink: "#1A1D21",
  muted: "#5A6270",
  terracotta: "#A8421B", // Aksen situs Aljam3
  googleBlue: "#1A73E8", // Aksen Gemini Web / Google
  success: "#188038",
  card: "rgba(255, 255, 255, 0.94)",
  border: "#E4E0D8",
} as const;

export type BrandTheme = "aljam3" | "google";
export type PageTransition = "none" | "dissolve" | "slide-left" | "slide-up";

export interface ZoomKeyframe {
  /** Frame lokal (relatif terhadap awal scene) mulai transisi zoom/pan */
  startFrame: number;
  /** Frame lokal selesai transisi (lalu tahan sampai keyframe berikutnya) */
  endFrame: number;
  /** Skala zoom kamera (1.0 = full view, 1.7–2.3 = fokus tombol/teks) */
  scale: number;
  /** Titik fokus horizontal dalam persen layar (0–100) */
  focalX: number;
  /** Titik fokus vertikal dalam persen layar (0–100) */
  focalY: number;
}

export interface TapEvent {
  /** Frame lokal saat sentuhan jari / ripple muncul */
  frame: number;
  x: number;
  y: number;
  brand?: BrandTheme;
}

export interface HighlightBox {
  startFrame: number;
  endFrame: number;
  x: number;
  y: number;
  width: number;
  height: number;
  shape?: "rect" | "circle";
  brand?: BrandTheme;
}

export interface ToastEvent {
  startFrame: number;
  endFrame: number;
  text: string;
  brand?: BrandTheme;
}

export interface ScreenStep {
  /** Nama file langsung di public/ (tanpa subfolder), contoh: "84470.png" */
  image: string;
  /** Frame lokal saat layar ini mulai tampil */
  startFrame: number;
  transition: PageTransition;
}

export interface TutorialScene {
  id: string;
  stepLabel: string;
  brand: BrandTheme;
  startSec: number;
  durationSec: number;
  /** true untuk Scene 6 (kartu panduan bahasa Google kustom) */
  isTroubleshoot?: boolean;
  /** true untuk penutup "Selamat Mencoba!" */
  isOutro?: boolean;
  /** Daftar layar berurutan di dalam mockup smartphone */
  screens: ScreenStep[];
  /** Keyframe auto-zoom & pan kamera */
  zoomKeyframes: ZoomKeyframe[];
  /** Daftar simulasi ketukan jari (ripple) */
  taps: TapEvent[];
  /** Daftar penanda area penting (soft pulse box) */
  highlights: HighlightBox[];
  /** Opsional toast singkat (misal "Tersalin!") */
  toasts?: ToastEvent[];
  /** Opsional efek scroll ringan ke bawah (px dalam frame layar) */
  scrollY?: { startFrame: number; endFrame: number; distancePct: number };
}

const f = (sec: number) => Math.round(sec * ALJAM3_FPS);

/**
 * 10 scene tutorial "Cara Menambah Konektor Aljam3 di Gemini Web".
 * Seluruh nama file gambar berada langsung di folder public/ (84470.png - 84484.png,
 * mengabaikan duplikat 84475.png dan 84478.png yang tidak ada).
 *
 * Catatan: durasi total default 88 detik (estimasi TTS). Setelah file audio asli
 * tersedia di public/, sesuaikan `startSec` & `durationSec` menggunakan hasil Whisper.
 */
export const ALJAM3_SCENES: TutorialScene[] = [
  // 1. Hook & Cari Aljam3
  {
    id: "01-hook-cari",
    stepLabel: "Langkah 1 • Cari Aljam3",
    brand: "aljam3",
    startSec: 0,
    durationSec: 8.5,
    screens: [
      { image: "84470.png", startFrame: 0, transition: "none" },
      { image: "84471.png", startFrame: f(4.2), transition: "dissolve" },
    ],
    zoomKeyframes: [
      { startFrame: 0, endFrame: f(1.2), scale: 1.0, focalX: 50, focalY: 50 },
      { startFrame: f(1.3), endFrame: f(2.3), scale: 1.6, focalX: 35, focalY: 7 },
      { startFrame: f(3.6), endFrame: f(4.2), scale: 1.0, focalX: 50, focalY: 50 },
      { startFrame: f(4.6), endFrame: f(5.6), scale: 1.8, focalX: 30, focalY: 30 },
      { startFrame: f(7.6), endFrame: f(8.4), scale: 1.0, focalX: 50, focalY: 50 },
    ],
    taps: [
      { frame: f(3.1), x: 35, y: 7, brand: "aljam3" },
      { frame: f(6.3), x: 30, y: 30, brand: "aljam3" },
    ],
    highlights: [
      { startFrame: f(2.1), endFrame: f(3.5), x: 35, y: 7, width: 48, height: 6.5, brand: "aljam3" },
      { startFrame: f(5.4), endFrame: f(7.2), x: 30, y: 30, width: 52, height: 8, brand: "aljam3" },
    ],
  },

  // 2. Menu Aljam3 (slide-in drawer 84473.png)
  {
    id: "02-menu-aljam3",
    stepLabel: "Langkah 2 • Buka Menu Aljam3",
    brand: "aljam3",
    startSec: 8.5,
    durationSec: 8.0,
    screens: [
      { image: "84472.png", startFrame: 0, transition: "dissolve" },
      { image: "84473.png", startFrame: f(3.5), transition: "slide-left" },
    ],
    zoomKeyframes: [
      { startFrame: 0, endFrame: f(0.8), scale: 1.0, focalX: 50, focalY: 50 },
      { startFrame: f(0.9), endFrame: f(1.9), scale: 2.2, focalX: 93, focalY: 17.5 },
      { startFrame: f(3.0), endFrame: f(3.5), scale: 1.0, focalX: 50, focalY: 50 },
      { startFrame: f(4.1), endFrame: f(5.1), scale: 1.9, focalX: 68, focalY: 58.5 },
      { startFrame: f(7.0), endFrame: f(7.9), scale: 1.0, focalX: 50, focalY: 50 },
    ],
    taps: [
      { frame: f(2.5), x: 93, y: 17.5, brand: "aljam3" },
      { frame: f(5.9), x: 68, y: 58.5, brand: "aljam3" },
    ],
    highlights: [
      { startFrame: f(1.7), endFrame: f(2.9), x: 93, y: 17.5, width: 10, height: 5.5, shape: "circle", brand: "aljam3" },
      { startFrame: f(4.9), endFrame: f(6.6), x: 68, y: 58.5, width: 52, height: 7.5, brand: "aljam3" },
    ],
  },

  // 3. Salin Link MCP (84474.png — abaikan duplikat 84475.png)
  {
    id: "03-salin-mcp",
    stepLabel: "Langkah 3 • Salin Link MCP",
    brand: "aljam3",
    startSec: 16.5,
    durationSec: 8.5,
    screens: [{ image: "84474.png", startFrame: 0, transition: "dissolve" }],
    zoomKeyframes: [
      { startFrame: 0, endFrame: f(0.8), scale: 1.0, focalX: 50, focalY: 50 },
      { startFrame: f(0.9), endFrame: f(1.9), scale: 1.9, focalX: 45, focalY: 67 },
      { startFrame: f(4.0), endFrame: f(5.0), scale: 1.95, focalX: 75, focalY: 74 },
      { startFrame: f(7.4), endFrame: f(8.4), scale: 1.0, focalX: 50, focalY: 50 },
    ],
    taps: [{ frame: f(5.3), x: 75, y: 74, brand: "aljam3" }],
    highlights: [
      { startFrame: f(1.7), endFrame: f(4.1), x: 45, y: 67, width: 62, height: 7, brand: "aljam3" },
      { startFrame: f(4.8), endFrame: f(6.3), x: 75, y: 74, width: 34, height: 6.5, brand: "aljam3" },
    ],
    toasts: [{ startFrame: f(5.5), endFrame: f(7.8), text: "✓ Tersalin!", brand: "aljam3" }],
  },

  // 4. Buka Gemini & Menu (84476.png -> slide-left 84477.png)
  {
    id: "04-buka-gemini",
    stepLabel: "Langkah 4 • Buka Gemini Web",
    brand: "google",
    startSec: 25.0,
    durationSec: 7.5,
    screens: [
      { image: "84476.png", startFrame: 0, transition: "dissolve" },
      { image: "84477.png", startFrame: f(3.5), transition: "slide-left" },
    ],
    zoomKeyframes: [
      { startFrame: 0, endFrame: f(0.7), scale: 1.0, focalX: 50, focalY: 50 },
      { startFrame: f(0.8), endFrame: f(1.8), scale: 1.8, focalX: 35, focalY: 71 },
      { startFrame: f(3.0), endFrame: f(3.5), scale: 1.0, focalX: 50, focalY: 50 },
      { startFrame: f(4.1), endFrame: f(5.1), scale: 1.9, focalX: 30, focalY: 37.5 },
      { startFrame: f(6.7), endFrame: f(7.4), scale: 1.0, focalX: 50, focalY: 50 },
    ],
    taps: [
      { frame: f(2.4), x: 35, y: 71, brand: "google" },
      { frame: f(5.6), x: 30, y: 37.5, brand: "google" },
    ],
    highlights: [
      { startFrame: f(1.6), endFrame: f(2.9), x: 35, y: 71, width: 58, height: 8.5, brand: "google" },
      { startFrame: f(4.9), endFrame: f(6.4), x: 30, y: 37.5, width: 44, height: 7, brand: "google" },
    ],
  },

  // 5. Tab Konektor & Tombol + (84479.png -> 84480.png)
  {
    id: "05-tab-konektor",
    stepLabel: "Langkah 5 • Tab Konektor",
    brand: "google",
    startSec: 32.5,
    durationSec: 7.5,
    screens: [
      { image: "84479.png", startFrame: 0, transition: "dissolve" },
      { image: "84480.png", startFrame: f(3.6), transition: "dissolve" },
    ],
    zoomKeyframes: [
      { startFrame: 0, endFrame: f(0.7), scale: 1.0, focalX: 50, focalY: 50 },
      { startFrame: f(0.8), endFrame: f(1.8), scale: 2.0, focalX: 40, focalY: 21.5 },
      { startFrame: f(3.1), endFrame: f(3.6), scale: 1.0, focalX: 50, focalY: 50 },
      { startFrame: f(4.1), endFrame: f(5.1), scale: 2.3, focalX: 91, focalY: 14 },
      { startFrame: f(6.6), endFrame: f(7.4), scale: 1.0, focalX: 50, focalY: 50 },
    ],
    taps: [
      { frame: f(2.4), x: 40, y: 21.5, brand: "google" },
      { frame: f(5.7), x: 91, y: 14, brand: "google" },
    ],
    highlights: [
      { startFrame: f(1.6), endFrame: f(2.9), x: 40, y: 21.5, width: 30, height: 6, brand: "google" },
      { startFrame: f(4.9), endFrame: f(6.4), x: 91, y: 14, width: 12, height: 6, shape: "circle", brand: "google" },
    ],
  },

  // 6. Solusi Jika Tombol + Tidak Muncul (Custom UI Card)
  {
    id: "06-troubleshoot-bahasa",
    stepLabel: "Tips • Jika Menu Tidak Muncul",
    brand: "google",
    startSec: 40.0,
    durationSec: 14.0,
    isTroubleshoot: true,
    screens: [{ image: "84480.png", startFrame: 0, transition: "none" }],
    zoomKeyframes: [{ startFrame: 0, endFrame: 1, scale: 1.0, focalX: 50, focalY: 50 }],
    taps: [],
    highlights: [],
  },

  // 7. Tempel URL MCP (slide-up modal 84481.png)
  {
    id: "07-tempel-url",
    stepLabel: "Langkah 6 • Tempel URL MCP",
    brand: "google",
    startSec: 54.0,
    durationSec: 7.5,
    screens: [{ image: "84481.png", startFrame: 0, transition: "slide-up" }],
    zoomKeyframes: [
      { startFrame: 0, endFrame: f(0.8), scale: 1.0, focalX: 50, focalY: 50 },
      { startFrame: f(0.9), endFrame: f(1.9), scale: 1.9, focalX: 45, focalY: 28.5 },
      { startFrame: f(4.0), endFrame: f(5.0), scale: 1.9, focalX: 78, focalY: 45.5 },
      { startFrame: f(6.7), endFrame: f(7.4), scale: 1.0, focalX: 50, focalY: 50 },
    ],
    taps: [{ frame: f(5.6), x: 78, y: 45.5, brand: "google" }],
    highlights: [
      { startFrame: f(1.7), endFrame: f(3.9), x: 45, y: 28.5, width: 72, height: 7, brand: "google" },
      { startFrame: f(4.8), endFrame: f(6.2), x: 78, y: 45.5, width: 30, height: 6.5, brand: "google" },
    ],
  },

  // 8. Setujui Keamanan (slide-up modal 84482.png + scroll ringan)
  {
    id: "08-setujui-keamanan",
    stepLabel: "Langkah 7 • Setujui Keamanan",
    brand: "google",
    startSec: 61.5,
    durationSec: 7.5,
    screens: [{ image: "84482.png", startFrame: 0, transition: "slide-up" }],
    scrollY: { startFrame: f(0.4), endFrame: f(1.8), distancePct: 3 },
    zoomKeyframes: [
      { startFrame: 0, endFrame: f(0.8), scale: 1.0, focalX: 50, focalY: 50 },
      { startFrame: f(1.2), endFrame: f(2.2), scale: 2.0, focalX: 15, focalY: 79.5 },
      { startFrame: f(4.0), endFrame: f(5.0), scale: 2.0, focalX: 78, focalY: 89 },
      { startFrame: f(6.7), endFrame: f(7.4), scale: 1.0, focalX: 50, focalY: 50 },
    ],
    taps: [
      { frame: f(2.8), x: 15, y: 79.5, brand: "google" },
      { frame: f(5.7), x: 78, y: 89, brand: "google" },
    ],
    highlights: [
      { startFrame: f(2.0), endFrame: f(3.5), x: 15, y: 79.5, width: 12, height: 6, shape: "circle", brand: "google" },
      { startFrame: f(4.8), endFrame: f(6.4), x: 78, y: 89, width: 30, height: 6.5, brand: "google" },
    ],
  },

  // 9. Simpan Aplikasi Kustom (84483.png)
  {
    id: "09-simpan-aplikasi",
    stepLabel: "Langkah 8 • Simpan Konektor",
    brand: "google",
    startSec: 69.0,
    durationSec: 9.5,
    screens: [{ image: "84483.png", startFrame: 0, transition: "slide-up" }],
    zoomKeyframes: [
      { startFrame: 0, endFrame: f(0.9), scale: 1.0, focalX: 50, focalY: 50 },
      { startFrame: f(1.0), endFrame: f(2.2), scale: 1.7, focalX: 35, focalY: 62 },
      { startFrame: f(5.2), endFrame: f(6.2), scale: 1.85, focalX: 78, focalY: 76.5 },
      { startFrame: f(8.4), endFrame: f(9.4), scale: 1.0, focalX: 50, focalY: 50 },
    ],
    taps: [{ frame: f(7.0), x: 78, y: 76.5, brand: "google" }],
    highlights: [
      { startFrame: f(2.0), endFrame: f(5.1), x: 35, y: 62, width: 62, height: 22, brand: "google" },
      { startFrame: f(6.0), endFrame: f(7.8), x: 78, y: 76.5, width: 32, height: 6.5, brand: "google" },
    ],
  },

  // 10. Penutup & Siap Pakai (84484.png)
  {
    id: "10-penutup",
    stepLabel: "Selesai • Siap Dipakai!",
    brand: "aljam3",
    startSec: 78.5,
    durationSec: 9.5,
    isOutro: true,
    screens: [{ image: "84484.png", startFrame: 0, transition: "dissolve" }],
    zoomKeyframes: [
      { startFrame: 0, endFrame: f(0.8), scale: 1.0, focalX: 50, focalY: 50 },
      { startFrame: f(0.9), endFrame: f(2.0), scale: 2.1, focalX: 32, focalY: 55.5 },
      { startFrame: f(5.2), endFrame: f(6.8), scale: 1.0, focalX: 50, focalY: 50 },
    ],
    taps: [],
    highlights: [
      { startFrame: f(1.8), endFrame: f(5.2), x: 32, y: 55.5, width: 42, height: 7.5, brand: "aljam3" },
    ],
  },
];

export const ALJAM3_DEFAULT_DURATION_SEC =
  ALJAM3_SCENES[ALJAM3_SCENES.length - 1].startSec +
  ALJAM3_SCENES[ALJAM3_SCENES.length - 1].durationSec;
export const ALJAM3_TOTAL_FRAMES = Math.ceil(
  ALJAM3_DEFAULT_DURATION_SEC * ALJAM3_FPS
);
