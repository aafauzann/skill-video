export interface TranscriptWord {
  word: string;
  startSec: number;
  endSec: number;
  highlight?: boolean;
}

export interface TranscriptSegment {
  id: string;
  sceneId: string;
  startSec: number;
  endSec: number;
  words: TranscriptWord[];
}

const buildWords = (
  text: string,
  startSec: number,
  endSec: number,
  highlights: string[] = [],
): TranscriptWord[] => {
  const tokens = text.trim().split(/\s+/);
  const totalChars = tokens.reduce((acc, token) => acc + Math.max(2, token.length), 0);
  const duration = Math.max(0.1, endSec - startSec);
  const highlightSet = new Set(highlights.map((h) => h.toLowerCase()));

  let cursor = startSec;
  return tokens.map((word, index) => {
    const clean = word.toLowerCase().replace(/[^a-z0-9'-]/g, "");
    const weight = Math.max(2, word.length) / totalChars;
    const wordStart = cursor;
    const wordEnd = index === tokens.length - 1 ? endSec : cursor + duration * weight;
    cursor = wordEnd;

    return {
      word,
      startSec: Number(wordStart.toFixed(2)),
      endSec: Number(wordEnd.toFixed(2)),
      highlight: highlightSet.has(clean),
    };
  });
};

/**
 * Array data transkrip statis pengganti sementara public/data/transcript.json.
 * Diambil dari naskah Shalat Gerhana Matahari di storyboard.md dan dipetakan ke 60 detik.
 * Saat file audio voiceover asli sudah tersedia, ganti timestamp ini dengan hasil Whisper.
 */
export const DEMO2D_TRANSCRIPT: TranscriptSegment[] = [
  // Adegan 1 — Hook (0.0 – 6.0s)
  {
    id: "seg-01a",
    sceneId: "intro",
    startSec: 0.35,
    endSec: 2.9,
    words: buildWords("Saat gerhana matahari terjadi,", 0.35, 2.9, ["gerhana", "matahari"]),
  },
  {
    id: "seg-01b",
    sceneId: "intro",
    startSec: 2.95,
    endSec: 5.55,
    words: buildWords(
      "tahukah kamu bagaimana tata cara shalatnya yang benar?",
      2.95,
      5.55,
      ["shalatnya", "benar"],
    ),
  },

  // Adegan 2 — Hukum & Dalil (6.0 – 18.0s)
  {
    id: "seg-02a",
    sceneId: "hukum-dalil",
    startSec: 6.3,
    endSec: 10.1,
    words: buildWords(
      "Shalat gerhana matahari hukumnya sunnah muakkadah dan dianjurkan berjamaah.",
      6.3,
      10.1,
      ["sunnah", "muakkadah", "berjamaah"],
    ),
  },
  {
    id: "seg-02b",
    sceneId: "hukum-dalil",
    startSec: 10.25,
    endSec: 14.0,
    words: buildWords(
      "Rasulullah memerintahkan kita berdoa, bertakbir, shalat, dan bersedekah.",
      10.25,
      14.0,
      ["berdoa", "bertakbir", "shalat", "bersedekah"],
    ),
  },
  {
    id: "seg-02c",
    sceneId: "hukum-dalil",
    startSec: 14.15,
    endSec: 17.55,
    words: buildWords(
      "Waktunya sejak gerhana dimulai hingga matahari terang kembali.",
      14.15,
      17.55,
      ["gerhana", "terang", "kembali"],
    ),
  },

  // Adegan 3 — Struktur Utama 1 Rakaat (18.0 – 33.0s)
  {
    id: "seg-03a",
    sceneId: "struktur",
    startSec: 18.3,
    endSec: 22.1,
    words: buildWords(
      "Berbeda dari shalat biasa, shalat gerhana dikerjakan dua rakaat",
      18.3,
      22.1,
      ["dua", "rakaat"],
    ),
  },
  {
    id: "seg-03b",
    sceneId: "struktur",
    startSec: 22.2,
    endSec: 25.8,
    words: buildWords(
      "dengan dua kali berdiri dan dua kali rukuk di setiap rakaat.",
      22.2,
      25.8,
      ["berdiri", "rukuk"],
    ),
  },
  {
    id: "seg-03c",
    sceneId: "struktur",
    startSec: 25.95,
    endSec: 29.55,
    words: buildWords(
      "Setelah rukuk pertama, kita berdiri membaca Al-Fatihah lagi,",
      25.95,
      29.55,
      ["al-fatihah"],
    ),
  },
  {
    id: "seg-03d",
    sceneId: "struktur",
    startSec: 29.65,
    endSec: 32.5,
    words: buildWords(
      "lalu rukuk kedua, baru sujud dua kali.",
      29.65,
      32.5,
      ["rukuk", "sujud"],
    ),
  },

  // Adegan 4 — 3 Tingkatan Bacaan (33.0 – 44.5s)
  {
    id: "seg-04a",
    sceneId: "tingkatan",
    startSec: 33.3,
    endSec: 36.6,
    words: buildWords(
      "Menurut kitab Nihayatuz Zain, ada tiga tingkatan:",
      33.3,
      36.6,
      ["nihayatuz", "zain", "tiga"],
    ),
  },
  {
    id: "seg-04b",
    sceneId: "tingkatan",
    startSec: 36.7,
    endSec: 39.8,
    words: buildWords(
      "minimal dua rakaat biasa, menengah dua rukuk per rakaat,",
      36.7,
      39.8,
      ["minimal", "menengah"],
    ),
  },
  {
    id: "seg-04c",
    sceneId: "tingkatan",
    startSec: 39.9,
    endSec: 44.0,
    words: buildWords(
      "dan paling sempurna dengan bacaan serta tasbih yang dipanjangkan.",
      39.9,
      44.0,
      ["sempurna", "dipanjangkan"],
    ),
  },

  // Adegan 5 — Ketentuan Penting (44.5 – 53.5s)
  {
    id: "seg-05a",
    sceneId: "ketentuan",
    startSec: 44.8,
    endSec: 47.4,
    words: buildWords(
      "Jangan lupa niat khusus shalat gerhana matahari.",
      44.8,
      47.4,
      ["niat", "gerhana"],
    ),
  },
  {
    id: "seg-05b",
    sceneId: "ketentuan",
    startSec: 47.55,
    endSec: 50.65,
    words: buildWords(
      "Karena dikerjakan siang hari, bacaannya disunnahkan pelan atau sirr,",
      47.55,
      50.65,
      ["pelan", "sirr"],
    ),
  },
  {
    id: "seg-05c",
    sceneId: "ketentuan",
    startSec: 50.75,
    endSec: 53.05,
    words: buildWords(
      "lalu ditutup dengan dua khutbah.",
      50.75,
      53.05,
      ["dua", "khutbah"],
    ),
  },

  // Adegan 6 — Penutup (53.5 – 60.0s)
  {
    id: "seg-06a",
    sceneId: "outro",
    startSec: 53.9,
    endSec: 56.6,
    words: buildWords(
      "Simpan panduan singkat ini agar kita siap menghidupkan sunnah",
      53.9,
      56.6,
      ["simpan", "sunnah"],
    ),
  },
  {
    id: "seg-06b",
    sceneId: "outro",
    startSec: 56.7,
    endSec: 59.35,
    words: buildWords(
      "saat gerhana matahari berikutnya.",
      56.7,
      59.35,
      ["gerhana", "matahari"],
    ),
  },
];
