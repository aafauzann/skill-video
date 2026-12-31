export const KG_CANVAS = {
  id: "KesejahteraanGuru",
  width: 1080,
  height: 1920,
  fps: 30,
  defaultDurationSec: 302.57,
  defaultTotalFrames: Math.ceil(302.57 * 30),
} as const;

export const KG_AUDIO_FILE = "audio/kesejahteraan guru.wav";
export const KG_TRANSCRIPT_FILE = "kesejahteraan-guru/transcript.json";
export const KG_BG_PAPER = "images/bg_kertas_kosong.jpg";
export const KG_WATERMARK = "images/watermark-mn-dark.png";

export const KG_SFX = {
  whoosh: { src: "audio/sfx/whoosh.wav", volume: 0.16 },
  pop: { src: "audio/sfx/pop.wav", volume: 0.2 },
  cling: { src: "audio/sfx/cling.wav", volume: 0.16 },
  centang: { src: "audio/sfx/centang.wav", volume: 0.22 },
  tetot: { src: "audio/sfx/tetot.wav", volume: 0.16 },
} as const;

export const KG_COLORS = {
  paperBase: "#F7F4EE",
  paperCard: "#FDFCF9",
  paperMuted: "#EFEAE0",
  border: "#DDD6C7",
  primary: "#1E1D1B",
  primaryMuted: "#57524A",
  sage: "#2C5E4F",
  sageSoft: "#E3ECE8",
  gold: "#C8A96B",
  goldDeep: "#9C7332",
  goldSoft: "#F5EEE0",
  stabilo: "#FFDC36",
  terracotta: "#A3482C",
  brick: "#8C3B32",
  brickSoft: "#F7ECEA",
} as const;

export const KG_SAFE = {
  left: 72,
  right: 72,
  top: 132,
  bottom: 280,
} as const;

export const KG_SCENES = {
  scene0: { startSec: 0, endSec: 24.44 },
  scene1: { startSec: 24.44, endSec: 63.4 },
  scene2: { startSec: 63.4, endSec: 87.64 },
  scene3: { startSec: 87.64, endSec: 138.02 },
  scene4: { startSec: 138.02, endSec: 205.4 },
  scene5: { startSec: 205.4, endSec: 272.9 },
  scene6: { startSec: 272.9, endSec: 302.57 },
} as const;

export const KG_TRIGGERS = {
  // Scene 0
  s0Pahlawan: 4.34,
  s0Timeline: 12.6,
  s0JauhSekali: 23.12,

  // Scene 1
  s1Kitab: 24.44,
  s1Halaman: 32.6,
  s1Tebusan: 38.0,
  s1Tier4000: 41.8,
  s1Tier3000: 43.0,
  s1Tier2000: 44.1,
  s1Tier1000: 45.2,
  s1Tukar: 47.32,
  s1SepuluhAnak: 51.44,
  s1BadgeNilai: 57.76,

  // Scene 2
  s2Madinah: 63.4,
  s2Literasi: 74.54,
  s2Quraisy: 74.8,
  s2MadinahGap: 77.02,
  s2Output: 83.78,

  // Scene 3
  s3Step1: 91.08,
  s3Step2: 95.46,
  s3Step3: 106.36,
  s3Step3Value: 117.14,
  s3Step4: 124.3,
  s3Step4Note: 132.7,

  // Scene 4
  s4Honorer: 140.73,
  s4Equiv: 162.16,
  s4Bulan187: 165.36,
  s4LimaBelasTahun: 169.18,
  s4Ladder: 171.66,
  s4Pppk: 171.66,
  s4Tpg: 184.24,
  s4Swasta: 193.74,
  s4Verdict: 199.94,

  // Scene 5
  s5BadarCompare: 210.96,
  s5TigaBocor: 230.64,
  s5Bocor1: 238.02,
  s5Bocor2: 250.08,
  s5Bocor3: 261.16,

  // Scene 6
  s6Warning: 272.9,
  s6Stamp: 278.34,
  s6RuangBelajar: 282.88,
  s6Closing: 291.52,
  s6Check1: 292.0,
  s6Check2: 295.8,
  s6Check3: 299.2,
} as const;

/**
 * Subtitle strictly HIDDEN whenever cards, tasyjir, kitab cover, data tables,
 * or checklist are displayed. Active ONLY on pure illustration/hook beats.
 */
export const KG_NO_SUBTITLE_WINDOWS: Array<{ startSec: number; endSec: number }> = [
  { startSec: 12.6, endSec: 63.4 },
  { startSec: 74.4, endSec: 205.4 },
  { startSec: 210.8, endSec: 282.8 },
  { startSec: 291.4, endSec: 303.0 },
];

export const KG_SUBTITLE_KEYWORDS = new Set([
  "guru",
  "kesejahteraan",
  "pahlawan",
  "mengajar",
  "madinah",
  "badar",
  "hijriah",
  "kas",
  "negara",
  "perang",
  "kebebasan",
  "peradaban",
  "belajar",
  "ilmiah",
  "generasi",
]);
