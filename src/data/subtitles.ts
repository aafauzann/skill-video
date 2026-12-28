import { BrandTheme } from "./scenes";

export interface TutorialSubtitleCue {
  startSec: number;
  endSec: number;
  text: string;
  brand: BrandTheme;
}

/**
 * Subtitle dinamis (progressive word highlight) untuk tutorial
 * "Cara Menambah Konektor Aljam3 di Gemini Web".
 * Seluruh waktu dalam detik agar mudah disesuaikan dengan hasil transkrip Whisper
 * setelah file `public/Generated Audio December 28, 2026 - 12_45PM.wav` tersedia.
 */
export const ALJAM3_SUBTITLES: TutorialSubtitleCue[] = [
  {
    startSec: 0.0,
    endSec: 4.1,
    brand: "aljam3",
    text: "Mau cari referensi ribuan kitab kuning dan literatur Islam langsung lewat Gemini?",
  },
  {
    startSec: 4.2,
    endSec: 8.4,
    brand: "aljam3",
    text: "Begini cara menghubungkan perpustakaan Aljam3 ke Gemini Web dalam hitungan detik.",
  },
  {
    startSec: 8.6,
    endSec: 12.2,
    brand: "aljam3",
    text: "Pertama, buka situs aljam3.com. Ketuk ikon menu garis tiga di pojok kanan atas,",
  },
  {
    startSec: 12.3,
    endSec: 16.4,
    brand: "aljam3",
    text: "lalu pilih menu Al-Musa'adat adz-Dzakiyyah, atau Asisten Pintar.",
  },
  {
    startSec: 16.6,
    endSec: 21.0,
    brand: "aljam3",
    text: "Di halaman ini, kamu cukup salin tautan koneksi MCP-nya: aljam3.com/mcp.",
  },
  {
    startSec: 21.1,
    endSec: 24.9,
    brand: "aljam3",
    text: "Aksesnya gratis, dan tidak perlu login atau API key.",
  },
  {
    startSec: 25.1,
    endSec: 28.8,
    brand: "google",
    text: "Selanjutnya, buka gemini.google.com di browser kamu.",
  },
  {
    startSec: 28.9,
    endSec: 32.4,
    brand: "google",
    text: "Ketuk menu di kiri atas, pilih Sesuaikan...",
  },
  {
    startSec: 32.6,
    endSec: 36.1,
    brand: "google",
    text: "...lalu geser ke tab Konektor.",
  },
  {
    startSec: 36.2,
    endSec: 39.9,
    brand: "google",
    text: "Nah, tinggal ketuk ikon tanda tambah di pojok kanan atas.",
  },
  {
    startSec: 40.1,
    endSec: 44.3,
    brand: "google",
    text: "Tapi, bagaimana kalau tombol tambah atau menu konektor kustomnya tidak muncul? Jangan khawatir.",
  },
  {
    startSec: 44.4,
    endSec: 48.2,
    brand: "google",
    text: "Buka setelan bahasa akun Google kamu di myaccount.google.com/language.",
  },
  {
    startSec: 48.3,
    endSec: 50.8,
    brand: "google",
    text: "Ubah bahasa utama ke English (United Kingdom).",
  },
  {
    startSec: 50.9,
    endSec: 53.9,
    brand: "google",
    text: "Setelah itu, muat ulang Gemini Web, dan opsi konektor kustom langsung muncul.",
  },
  {
    startSec: 54.1,
    endSec: 61.4,
    brand: "google",
    text: "Sekarang, tempel tautan yang sudah disalin tadi ke kolom URL Server MCP, lalu tekan Berikutnya.",
  },
  {
    startSec: 61.6,
    endSec: 68.9,
    brand: "google",
    text: "Baca sebentar ketentuan keamanannya, centang kotak persetujuan, dan ketuk Hubungkan.",
  },
  {
    startSec: 69.1,
    endSec: 73.2,
    brand: "google",
    text: "Tunggu sampai sinkronisasi selesai.",
  },
  {
    startSec: 73.3,
    endSec: 78.4,
    brand: "google",
    text: "Setelah ketujuh fitur pencarian kitabnya muncul, ketuk Hubungkan sekali lagi untuk menyimpannya.",
  },
  {
    startSec: 78.6,
    endSec: 84.5,
    brand: "aljam3",
    text: "Selesai! Sekarang kamu tinggal panggil Aljam3 langsung di kolom obrolan Gemini,",
  },
  {
    startSec: 84.6,
    endSec: 88.0,
    brand: "aljam3",
    text: "dan semua referensi kitab bisa dicari dengan cepat. Selamat mencoba!",
  },
];
