/**
 * Timeline presisi untuk video edukasi vertikal "Bilal bin Rabah — Part 3: Perang Badar"
 * Disinkronkan langsung dengan segmen suara aktual pada:
 * public/audio/bilal-part3-narasi.wav (138.30 detik, 38 segmen ucapan).
 *
 * Total durasi video termasuk end-card rujukan (3.70 detik): 142.00 detik (4260 frame @ 30 FPS).
 */

export const BILAL3_FPS = 30;
export const BILAL3_AUDIO_SEC = 138.3;
export const BILAL3_END_CARD_START_SEC = 138.3;
export const BILAL3_END_SEC = 142.0;
export const BILAL3_TOTAL_FRAMES = Math.round(BILAL3_END_SEC * BILAL3_FPS); // 4260

export const BILAL3_CHAPTER_LABEL = "PART 3 • PERANG BADAR";
export const BILAL3_FOOTER =
  "Sumber: ar-Rahiq al-Makhtum — Syekh Shafiyyurrahman al-Mubarakfuri";

export const BILAL3_TITLE_OVERLAY = {
  start: 0.0,
  fadeOutStart: 1.55,
  end: 2.05,
  title: "Kisah Bilal",
  subtitle: "Part 3 • Perang Badar",
} as const;

export const BILAL3_BATTLE_COUNTER = {
  start: 21.8,
  end: 30.35,
  label: "313 Pasukan Muslim  vs  1.000 Pasukan Quraisy",
} as const;

export type Bilal3SceneId =
  | "lembah-badar"
  | "pasukan-badar"
  | "bilal-melihat-umayyah"
  | "abdurrahman-umayyah"
  | "seruan-pertama-bilal"
  | "abdurrahman-menahan"
  | "seruan-ansharullah"
  | "anshar-mengepung"
  | "abdurrahman-mengenang"
  | "jembatan-ke-kabah";

export interface Bilal3Scene {
  id: Bilal3SceneId;
  start: number;
  end: number;
  src: string;
  motion: "zoom-in" | "zoom-out" | "pan-right" | "pan-left";
  filter?: string;
  objectPosition?: string;
  baseScale?: number;
}

export const BILAL3_SCENES: Bilal3Scene[] = [
  {
    id: "lembah-badar",
    start: 0.0,
    end: 20.95,
    src: "images/bilal/part3/01-lembah-badar.png",
    motion: "zoom-in",
    filter: "contrast(1.03) saturate(1.05) brightness(0.95)",
  },
  {
    id: "pasukan-badar",
    start: 20.95,
    end: 30.52,
    src: "images/bilal/part3/02-pasukan-badar.png",
    motion: "pan-right",
    objectPosition: "50% 48%",
    baseScale: 1.04,
    filter: "contrast(1.04) saturate(1.04) brightness(0.94)",
  },
  {
    id: "bilal-melihat-umayyah",
    start: 30.52,
    end: 43.85,
    src: "images/bilal/part3/03-bilal-melihat-umayyah.png",
    motion: "zoom-in",
    objectPosition: "50% 42%",
    filter: "contrast(1.04) saturate(1.04) brightness(0.94)",
  },
  {
    id: "abdurrahman-umayyah",
    start: 43.85,
    end: 53.85,
    src: "images/bilal/part3/04-abdurrahman-umayyah.png",
    motion: "pan-left",
    objectPosition: "50% 46%",
    baseScale: 1.03,
    filter: "contrast(1.04) saturate(1.04) brightness(0.94)",
  },
  {
    id: "seruan-pertama-bilal",
    start: 53.85,
    end: 69.48,
    src: "images/bilal/part3/05-seruan-pertama-bilal.png",
    motion: "zoom-in",
    objectPosition: "50% 40%",
    filter: "contrast(1.05) saturate(1.05) brightness(0.93)",
  },
  {
    id: "abdurrahman-menahan",
    start: 69.48,
    end: 78.32,
    src: "images/bilal/part3/06-abdurrahman-menahan.png",
    motion: "zoom-out",
    objectPosition: "50% 44%",
    filter: "contrast(1.04) saturate(1.04) brightness(0.93)",
  },
  {
    id: "seruan-ansharullah",
    start: 78.32,
    end: 91.05,
    src: "images/bilal/part3/07-seruan-ansharullah.png",
    motion: "zoom-in",
    objectPosition: "50% 42%",
    filter: "contrast(1.05) saturate(1.06) brightness(0.93)",
  },
  {
    id: "anshar-mengepung",
    start: 91.05,
    end: 108.98,
    src: "images/bilal/part3/08-anshar-mengepung.png",
    motion: "zoom-in",
    objectPosition: "50% 46%",
    filter: "contrast(1.05) saturate(1.05) brightness(0.92)",
  },
  {
    id: "abdurrahman-mengenang",
    start: 108.98,
    end: 121.48,
    src: "images/bilal/part3/09-abdurrahman-mengenang.png",
    motion: "zoom-out",
    objectPosition: "50% 44%",
    filter: "contrast(1.03) saturate(1.05) brightness(0.94)",
  },
  {
    id: "jembatan-ke-kabah",
    start: 121.48,
    end: 138.3,
    src: "images/bilal/part3/10-jembatan-ke-kabah.png",
    motion: "zoom-in",
    objectPosition: "50% 45%",
    filter: "contrast(1.04) saturate(1.08) brightness(0.95)",
  },
];

export type Bilal3SubtitlePosition =
  | "top-left"
  | "top-center"
  | "top-sky"
  | "top-right"
  | "upper-mid"
  | "center"
  | "bottom-left"
  | "bottom-center"
  | "bottom-low";

export interface ProgressiveSubtitleCue {
  id: string;
  start: number;
  end: number;
  /** Baris pengantar (ukuran sedang, krem terang) */
  lead?: string;
  /** Kata/frasa yang ditegaskan (ukuran besar, tebal, warna sorotan) */
  hero?: string;
  /** Warna opsional untuk hero (default kuning emas hangat #F7D36C) */
  heroColor?: string;
  /** Baris lanjutan di bawah hero */
  follow?: string;
  /** Posisi dinamis mengikuti area lapang di setiap ilustrasi */
  position?: Bilal3SubtitlePosition;
}

export const BILAL3_SUBTITLE_CUES: ProgressiveSubtitleCue[] = [
  // Scene 1: 01-lembah-badar.png (0.00 -> 20.95) — langit atas sangat luas & kosong
  {
    id: "s1-01",
    start: 0.15,
    end: 7.45,
    lead: "Dua tahun setelah hijrah, sejarah mempertemukan",
    hero: "Bilal bin Rabah",
    follow: "dengan masa lalunya di medan Perang Badar.",
    position: "bottom-low",
  },
  {
    id: "s1-02",
    start: 7.9,
    end: 11.4,
    lead: "Ini adalah",
    hero: "pertempuran besar",
    follow: "pertama dalam sejarah Islam",
    position: "top-sky",
  },
  {
    id: "s1-03",
    start: 11.55,
    end: 15.35,
    lead: "yang terjadi pada tanggal",
    hero: "17 Ramadhan",
    follow: "tahun 2 Hijriyah",
    heroColor: "#F9DE7E",
    position: "top-sky",
  },
  {
    id: "s1-04",
    start: 15.55,
    end: 20.75,
    lead: "di sebuah lembah bernama",
    hero: "Badar",
    follow: "sekitar 130 kilometer dari Madinah.",
    position: "top-sky",
  },

  // Scene 2: 02-pasukan-badar.png (20.95 -> 30.52) — langit atas kosong (0–26%)
  {
    id: "s2-01",
    start: 21.35,
    end: 26.0,
    lead: "Di sana,",
    hero: "313 pasukan muslim",
    follow: "dengan perlengkapan seadanya",
    heroColor: "#F7D36C",
    position: "top-sky",
  },
  {
    id: "s2-02",
    start: 26.15,
    end: 30.35,
    lead: "berhadapan langsung dengan sekitar",
    hero: "1.000 pasukan Quraisy",
    follow: "yang bersenjata lengkap.",
    heroColor: "#F6BE7A",
    position: "top-sky",
  },

  // Scene 3: 03-bilal-melihat-umayyah.png (30.52 -> 43.85) — Bilal di kiri, langit kanan sangat kosong!
  {
    id: "s3-01",
    start: 30.95,
    end: 36.2,
    lead: "Di tengah pertempuran, Bilal melihat sosok yang",
    hero: "menindih dadanya",
    position: "top-right",
  },
  {
    id: "s3-02",
    start: 36.35,
    end: 39.45,
    lead: "dengan batu besar di",
    hero: "pasir panas Makkah.",
    heroColor: "#F6BE7A",
    position: "top-right",
  },
  {
    id: "s3-03",
    start: 39.75,
    end: 43.65,
    lead: "Dia adalah",
    hero: "Umayyah bin Khalaf",
    follow: "bersama putranya, Ali.",
    position: "top-right",
  },

  // Scene 4: 04-abdurrahman-umayyah.png (43.85 -> 53.85) — langit atas kosong (0–28%)
  {
    id: "s4-01",
    start: 44.3,
    end: 47.0,
    lead: "Saat itu, Umayyah sudah",
    hero: "tidak berdaya.",
    position: "top-sky",
  },
  {
    id: "s4-02a",
    start: 47.3,
    end: 50.45,
    lead: "Ia berusaha menyelamatkan diri sebagai",
    hero: "tawanan sahabat lamanya",
    position: "top-sky",
  },
  {
    id: "s4-02b",
    start: 50.55,
    end: 53.65,
    lead: "di masa jahiliyah,",
    hero: "Abdurrahman bin Auf.",
    heroColor: "#F9DE7E",
    position: "top-sky",
  },

  // Scene 5: 05-seruan-pertama-bilal.png (53.85 -> 69.48) — close-up Bilal; taruh SEMUA di bawah!
  {
    id: "s5-01a",
    start: 54.15,
    end: 57.3,
    lead: "Begitu pandangan Bilal",
    hero: "tertumbuk kepadanya,",
    position: "bottom-low",
  },
  {
    id: "s5-01b",
    start: 57.45,
    end: 60.65,
    lead: "seluruh luka dan siksaan di Makkah seolah",
    hero: "kembali hidup.",
    heroColor: "#F6BE7A",
    position: "bottom-low",
  },
  {
    id: "s5-02",
    start: 61.0,
    end: 62.9,
    lead: "Bilal pun",
    hero: "berteriak lantang:",
    position: "bottom-low",
  },
  {
    id: "s5-03",
    start: 63.2,
    end: 66.25,
    lead: '"Inilah gembong kekufuran,',
    hero: 'Umayyah bin Khalaf!"',
    heroColor: "#F8D774",
    position: "bottom-low",
  },
  {
    id: "s5-04",
    start: 66.45,
    end: 69.25,
    hero: '"Aku tidak akan selamat',
    follow: 'jika ia sampai selamat!"',
    heroColor: "#F8D774",
    position: "bottom-low",
  },

  // Scene 6: 06-abdurrahman-menahan.png (69.48 -> 78.32) — langit atas kosong (0–26%)
  {
    id: "s6-01",
    start: 69.95,
    end: 72.8,
    lead: "Abdurrahman bin Auf sempat berusaha",
    hero: "menahannya.",
    position: "top-sky",
  },
  {
    id: "s6-02",
    start: 73.1,
    end: 76.35,
    lead: '"Wahai Bilal,',
    hero: 'dia tawananku,"',
    follow: "ucapnya.",
    heroColor: "#F9DE7E",
    position: "top-sky",
  },
  {
    id: "s6-03",
    start: 76.7,
    end: 78.2,
    lead: "Namun Bilal",
    hero: "tidak surut.",
    heroColor: "#F4A261",
    position: "top-sky",
  },

  // Scene 7: 07-seruan-ansharullah.png (78.32 -> 91.05) — Bilal berdiri tinggi; taruh SEMUA di bawah!
  {
    id: "s7-01",
    start: 78.5,
    end: 82.65,
    lead: "Ia berseru paling keras memanggil",
    hero: "pasukan Islam:",
    position: "bottom-low",
  },
  {
    id: "s7-02a",
    start: 83.05,
    end: 85.0,
    lead: '"Wahai',
    hero: "Ansharullah,",
    heroColor: "#F8D774",
    position: "bottom-low",
  },
  {
    id: "s7-02b",
    start: 85.1,
    end: 87.95,
    lead: "inilah gembong kekufuran,",
    hero: 'Umayyah bin Khalaf!"',
    heroColor: "#F8D774",
    position: "bottom-low",
  },
  {
    id: "s7-03",
    start: 88.1,
    end: 90.85,
    hero: '"Aku tidak akan selamat',
    follow: 'jika ia sampai selamat!"',
    heroColor: "#F8D774",
    position: "bottom-low",
  },

  // Scene 8: 08-anshar-mengepung.png (91.05 -> 108.98) — langit atas kosong (0–25%); cue dipendekkan agar tidak kena kepala Bilal!
  {
    id: "s8-01",
    start: 91.45,
    end: 96.15,
    lead: "Mendengar seruan itu, kaum",
    hero: "Anshar",
    follow: "mengepung dari segala arah.",
    position: "top-sky",
  },
  {
    id: "s8-02a",
    start: 96.4,
    end: 99.45,
    lead: "Abdurrahman meminta Umayyah",
    hero: "merunduk",
    position: "top-sky",
  },
  {
    id: "s8-02b",
    start: 99.55,
    end: 102.3,
    lead: "lalu menindihkan tubuhnya untuk",
    hero: "melindunginya.",
    heroColor: "#F7D36C",
    position: "top-sky",
  },
  {
    id: "s8-03a",
    start: 102.6,
    end: 105.4,
    lead: "Namun pedang para sahabat tetap",
    hero: "menembus celah",
    heroColor: "#F6BE7A",
    position: "top-sky",
  },
  {
    id: "s8-03b",
    start: 105.5,
    end: 108.75,
    lead: "hingga",
    hero: "Umayyah bin Khalaf",
    follow: "dan putranya tewas di tempat.",
    heroColor: "#F6BE7A",
    position: "top-sky",
  },

  // Scene 9: 09-abdurrahman-mengenang.png (108.98 -> 121.48) — langit kanan atas & tikar bawah kosong!
  {
    id: "s9-01a",
    start: 109.4,
    end: 112.0,
    lead: "Kelak,",
    hero: "Abdurrahman bin Auf",
    position: "top-sky",
  },
  {
    id: "s9-01b",
    start: 112.1,
    end: 114.4,
    lead: "mengenang peristiwa itu",
    hero: "dengan penuh haru:",
    heroColor: "#F9DE7E",
    position: "top-sky",
  },
  {
    id: "s9-02",
    start: 114.7,
    end: 117.0,
    lead: '"Semoga Allah merahmati',
    hero: 'Bilal."',
    heroColor: "#B7E4C7",
    position: "bottom-low",
  },
  {
    id: "s9-03",
    start: 117.2,
    end: 121.3,
    lead: '"Baju-baju besiku hilang, dan ia membuatku kehilangan',
    hero: 'tawananku."',
    heroColor: "#F9DE7E",
    position: "bottom-low",
  },

  // Scene 10: 10-jembatan-ke-kabah.png (121.48 -> 138.30) — langit atas & jalan gurun bawah kosong!
  {
    id: "s10-01",
    start: 121.8,
    end: 128.35,
    lead: "Hari itu, di tanah Badar, kekejaman sang majikan berakhir di hadapan",
    hero: "mantan budaknya sendiri.",
    heroColor: "#F7D36C",
    position: "bottom-low",
  },
  {
    id: "s10-02",
    start: 128.55,
    end: 133.25,
    lead: "Namun puncak kemuliaan Bilal menunggu",
    hero: "beberapa tahun lagi—",
    heroColor: "#FCE084",
    position: "top-sky",
  },
  {
    id: "s10-03",
    start: 133.55,
    end: 138.25,
    lead: "di atas atap",
    hero: "Ka'bah",
    follow: "saat kota Makkah akhirnya ditaklukkan.",
    heroColor: "#FCE084",
    position: "top-sky",
  },
];

export interface Part3ReferenceKitab {
  title: string;
  author: string;
}

export const BILAL3_REFERENCE_KITABS: Part3ReferenceKitab[] = [
  {
    title: "ar-Rahiq al-Makhtum",
    author: "Syekh Shafiyyurrahman al-Mubarakfuri",
  },
];
