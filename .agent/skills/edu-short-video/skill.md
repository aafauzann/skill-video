---
name: video-edukasi-remotion
description: Panduan membuat dan memperbarui video edukasi monolog/slide vertikal di Remotion dengan alur Audio-First (prioritas Whisper + fallback silencedetect), animasi teks bertahap sesuai suara, latar kertas lucek 60-30-10, tipografi Arab Amiri, strict TypeScript, analisis materi, tata letak adaptif, audit video dan GitHub Actions.
---

# Skill: Video Edukasi Remotion (Format Monolog / Slide)

Gunakan aturan ini setiap kali diminta membuat atau memperbarui video edukasi monolog/slide di repo `Skill-video`.

> **Catatan Format:** Jika diminta membuat video **dialog 2 pembicara** (tanya-jawab atau debat fikih), ikuti aturan di [`.agent/skills/dialog-fikih/SKILL.md`](../dialog-fikih/SKILL.md), bukan file ini.

## 1. Perlindungan Aset Lama & Pemisahan File
- Sebelum mengubah apa pun, audit struktur repo (`package.json`, `src/Root.tsx`, `public/`, `scripts/`, `.github/workflows/`).
- **Jangan menghapus, menimpa, atau mengubah** komposisi lama, audio lama, script lama, atau konfigurasi skill lama.
- Pisahkan file baru khusus tiap video agar tidak bentrok:
  - Script sinkronisasi: `scripts/sync-<nama>.mjs`
  - Data konten & palet warna: `src/config/<nama>Data.ts`
  - Timing hasil sinkronisasi: `src/config/<nama>Timing.json`
  - Komponen komposisi: `src/scenes/<Nama>Video.tsx`
  - Audio hasil konversi otomatis (di-gitignore): `public/audio/<nama>_full.mp3`
- Jangan downgrade atau mengganti versi `remotion` yang sudah terpasang.

## 2. Alur Audio-First & Sinkronisasi Presisi (Anti-Geser)
1. **Penanganan file audio root:**
   - Gunakan file yang dipilih pengguna atau sourceFile milik komposisi. Bila belum ada pilihan dan beberapa file cocok, cocokkan transkrip pembuka dan penutup atau minta pengguna memilih. Jangan gunakan ukuran file atau tanggal terbaru sebagai penentu. Cari di root repo (`.wav`, `.mp3`, `.m4a`, `.ogg`, `.flac`, `.aac`, `.opus`, `.webm`). Jangan memindahkan, mengganti nama, atau menghapus file audio asli di root agar tetap terlacak git.
   - Konversi audio non-MP3 via `ffmpeg` menjadi MP3 mono `44.1 kHz` (`-codec:a libmp3lame -q:a 3`) ke `public/audio/<nama>_full.mp3`, lalu tambahkan path hasil konversi tersebut ke `.gitignore`.
   - Baca durasi presisi dengan `ffprobe` lalu hitung `totalFrames = Math.ceil(duration * 30)`.
2. **Prioritas sinkronisasi titik transisi:**
   - **Prioritas 1 (direkomendasikan):** Gunakan `faster-whisper` atau `whisper` (`language="id"`, `word_timestamps=True`) untuk mendapatkan timestamp eksak tiap kalimat/kata kunci agar tidak terjadi pergeseran di tengah video.
     - *Tip kompatibilitas PyAV:* jika `faster-whisper` gagal karena `TypeError: open() got an unexpected keyword argument 'metadata_errors'`, decode audio menggunakan `ffmpeg` ke PCM `s16le` 16 kHz mono → array `float32` numpy lalu kirim langsung ke `model.transcribe(audio_np, ...)`.
   - **Prioritas 2 (fallback):** Gunakan `ffmpeg -af silencedetect` (mis. `-32dB`, `0.35s`, melonggar ke `-28dB`, `0.22s`) hanya jika Whisper tidak tersedia.
3. **Proteksi `marks` di GitHub Actions CI:**
   - Script `sync-<nama>.mjs` **wajib mempertahankan** `marks` berbasis Whisper yang sudah ada di `<nama>Timing.json` hanya jika identitas audio, fps dan batas adegan masih cocok. Bila audio berubah, regenerasi timing dari rekaman baru. Jika CI tidak memiliki Whisper tetapi rekaman cocok, gunakan timing tersimpan (cukup konversi/salin file audio saja). Jangan sampai CI menimpa timing presisi dengan `silencedetect`.
4. **Kunci urutan & durasi komposisi:**
   - Susunan `<Sequence>`, nilai `from`, dan `durationInFrames` tiap adegan wajib mengikuti `marks` dari `<nama>Timing.json`.
   - Putar `<Audio src={staticFile(timing.audioPath)} />` hanya ketika `hasAudio === true`.

## 3. Animasi Teks Bertahap Sesuai Suara (*Progressive Reveal*)
- **Jangan** menampilkan semua isi adegan sekaligus pada frame 0.
- Petakan **setiap elemen** (badge, judul, ayat/*syahid*, kapsul transisi, simpul diagram, syarat, kartu perbandingan *Asal* → *Beralih ke*, keterangan, dan kutipan penutup) ke detik ucapannya masing-masing.
- Gunakan helper `toLocalFrame(absSec, sceneStartFrame, fps)` dan komponen `<Reveal atFrame={...}>` berbasis `spring` lembut (fade + pergeseran vertikal halus) sehingga visual terasa hidup dan benar-benar mengikuti ritme narasi.

## 4. Tipografi Arab & Indonesia Wajib
- **Teks Arab** (ayat Al-Qur'an, hadis, syair, ibarat kitab, atau istilah kunci):
  - Font: `@remotion/google-fonts/Amiri` (bobot `400` dan `700`, subset `arabic` & `latin`)
  - `direction: 'rtl'`
  - `unicodeBidi: 'isolate'`
  - `lineHeight: 1.9` (atau `1.85`–`1.9` agar harakat atas/bawah tidak terpotong)
  - `letterSpacing: 0`
  - Pertahankan harakat/syakal lengkap dan persis sesuai rujukan.
- **Teks Indonesia / label / UI:**
  - Font: `@remotion/google-fonts/PlusJakartaSans` (bobot `400`–`700`, subset `latin`).

## 5. Gaya Visual: Editorial Minimalis & Kertas Lucek (60-30-10)
- Pilih suasana *light-mode* yang hangat, tenang, dan mudah dibaca tanpa gradien neon:
  - **Opsi Kertas Lucek (Aged/Crumpled Paper — disarankan untuk nuansa kitab/balaghah):**
    - 60% latar perkamen tua `#EAE0CC` dengan kartu permukaan hangat `#F6EFE1` dan border `#CEC0A6`.
    - Tekstur SVG inline: lipatan/crumple (`feTurbulence` + `feDiffuseLighting`), serat/bintik kertas halus, bercak aging lembut, garis lipatan diagonal halus, dan vignette sepia.
    - *Catatan performa CI:* filter SVG `feTurbulence` memperpanjang waktu render CPU di GitHub Actions. Untuk video panjang (>3 menit), pertimbangkan memakai tekstur gambar statis ter-rasterisasi jika waktu render terlalu lama.
  - **Opsi Editorial Bersih:** latar kertas hangat `#FAF9F5`, kartu `#FFFFFF`, border `#E5E2D9`.
  - 30% tinta gelap (`#23201B` / `#1F2421`) untuk teks utama dan `#5C5447` / `#5D6560` untuk teks pendukung.
  - 10% aksen hijau zamrud kalem (`#185549` / `#1B5E52`) untuk sorotan aktif, serta amber hangat (`#8A5B1E` / `#9A6B26`) khusus untuk bentuk asal/kontras (*muqtadha al-zhahir*).
- Utamakan **diagram SVG minimalis** (mis. segitiga relasi, panah transisi, garis progres footer) agar tajam di resolusi `1080×1920`.
- Berikan *whitespace* dan padding aman untuk Shorts/Reels/TikTok.

## 6. Sinkronisasi Dalil, Ayat & Istilah
- Satu naskah final adalah acuan tunggal (*single source of truth*).
- Teks Arab, terjemahan, dan sumber rujukan di layar wajib **sama persis** dengan yang diucapkan di voiceover (tanpa selisih surat/ayat/kitab).

## 7. Standar TypeScript Ketat & GitHub Actions Anti-Gagal
- **Strict TypeScript (`tsc --noEmit`):**
  - Komponen utama yang didaftarkan ke `<Composition>` di `src/Root.tsx` sebaiknya bertipe `React.FC<Record<string, unknown>>` (lalu divalidasi/di-cast ke interface timing di dalam komponen) agar tidak terkena error `TS2322` (`not assignable to LooseComponentType<Record<string, unknown>>`).
- **Workflow edukasi `.github/workflows/render-edu.yml`**
  - Daftarkan ID komposisi edukasi yang diuji dari `src/Root.tsx` ke input `type: choice` (`workflow_dispatch`).
  - Pasang `ffmpeg` dan library sistem Chromium pada runner Ubuntu, lalu jalankan `npx remotion browser ensure`.
  - Jalankan script sinkronisasi audio secara kondisional hanya untuk komposisi terkait (`if: ${{ github.event.inputs.composition == '<Id>' }}`).
  - Pertahankan flag render khusus (mis. `--gl=angle` untuk komposisi 3D/WebGL, `--codec=h264 --crf=20` untuk video edukasi H.264).
  - Unggah hasil MP4 via `actions/upload-artifact@v4` dengan `if-no-files-found: error`.
  - Validasi sintaks YAML sebelum commit.

## 8. Watermark Otomatis Wajib (Semua Video Render)
- Setiap video yang dibuat atau dirender **wajib** menyertakan komponen reusable [`WatermarkOverlay`](../../../src/components/WatermarkOverlay.tsx) di layer paling atas `<AbsoluteFill>` komposisi utama.
- Aset PNG transparan tersedia di:
  - `public/images/watermark-mn-dark.png` (tinta gelap `#1E2A24` untuk latar terang/kertas krem)
  - `public/images/watermark-mn-light.png` (tinta terang `#F6F2E9` untuk latar gelap/malam atau mode `auto`)
- Aturan tampilan standar:
  - Posisi pojok kanan bawah (`right: 62`, `bottom: 64`, `width: 68`).
  - Transparansi **25%** (`opacity: 0.25`).
  - Warna **menyesuaikan background**:
    - Gunakan `tone="light-bg"` untuk latar kertas/terang.
    - Gunakan `tone="dark-bg"` untuk latar gelap.
    - Gunakan `tone="auto"` (default, memakai `mixBlendMode: "difference"`) jika video berganti-ganti latar terang dan gelap.

## 9. Standar Ilustrasi, Subtitle & Penanda Fikih
1. **Blending ilustrasi di atas kertas kusut (`mixBlendMode: 'multiply'`):**
   - Gunakan PNG garis `#1E2A24` di atas latar `#FFFFFF` murni (tanpa off-white).
   - **Wajib** terapkan `opacity` dan `transform` **langsung pada elemen `<Img>`** — jangan membungkusnya di dalam parent `<div>`/`<AbsoluteFill>` yang memiliki `opacity < 1` atau `transform`, agar *stacking context* tidak mengisolasi `mixBlendMode: 'multiply'` dan memunculkan kotak putih.
2. **Kontras aksen tinggi di atas kertas krem:**
   - Hindari kuning/emas muda (`#B38B4D`) untuk teks karena kurang terbaca di atas kertas krem. Gunakan **perunggu/tembaga tua (`#7B4C16`)** untuk nomor urut, garis batas, dan kata kunci subtitle.
3. **Sinkronisasi ketat dengan suara (jangan mendahului narator):**
   - Pisahkan ilustrasi dasar (`*-base.png`) dan layer garis batas aksen (`*-guide.png`, mis. vertikal & horizontal terpisah).
   - Munculkan garis batas menggunakan `clipPath` (`top-to-bottom`, `left-to-right`, `right-to-left`, `center-horizontal`, atau `fade`) **tepat saat narator menyebutkannya**.
   - Lafaz Arab dan arti singkat juga muncul tepat ketika diucapkan.
4. **Jangan duplikasi teks atas–bawah (*no double subtitle*):**
   - Jika judul, lafaz Arab, arti singkat, atau poin daftar sudah ditampilkan jelas di bagian atas/tengah, **jangan** mengulangnya lagi di area subtitle bawah. Sembunyikan garis pemisah subtitle saat tidak ada subtitle aktif.
5. **Subtitle progresif per kata (*word-by-word*):**
   - Untuk kalimat penjelasan tambahan, tampilkan kata demi kata (`opacity: 0 -> 1` + geser vertikal halus) tepat pada waktu kata hasil Whisper yang telah diperiksa di dalam rentang `speakEnd`, dengan ruang kata tetap agar tidak terjadi lompatan *layout*.
6. **Daftar vertikal untuk contoh/macam-macam:**
   - Bila narator menyebutkan beberapa contoh/macam (mis. contoh niat, syarat, atau cara), tampilkan sebagai **list vertikal bernomor (`01`, `02`, `03`)** yang muncul bertahap sesuai suara — bukan di subtitle bawah.
7. **Ilustrasi detail per sub-topik & hindari gambar abstrak:**
   - Berikan ilustrasi khusus yang *crossfade* mulus untuk setiap sub-topik penting yang disebutkan (mis. janggut tebal/tipis, kotoran di bawah kuku, rambut/kulit kepala, khuf).
   - Untuk konsep urutan (**tertib**), susun **diagram alur dari ilustrasi asli** poin-poin sebelumnya (bukan ikon/mandala abstrak).
8. **Penanda centang (`✓`) & silang (`✗`):**
   - Saat membandingkan **sah vs tidak sah** (atau benar vs salah), tampilkan ikon lingkaran minimalis:
     - Hijau sage gelap (`#26593C`) untuk **sah / benar (`✓`)**.
     - Merah bata gelap (`#8B2D26`) untuk **tidak sah / salah (`✗`)**.

## 10. Persiapan materi dan retensi

- Untuk revisi terbatas, pertahankan rekaman, bagian dan identitas visual yang disetujui. Untuk episode baru, tentukan satu hasil belajar. Tandai istilah baru, syarat, pengecualian dan hubungan sebab-akibat. Pecah materi rumit menjadi contoh nyata, aturan, lalu penerapan. Pertahankan batasan hukum dan konteks mazhab. Cocokkan kutipan Arab dengan sumber serta suara. Jika berbeda, catat waktu dan minta keputusan untuk bagian bermasalah. Jangan membuat rujukan atau mengubah kutipan demi menyederhanakan slide.
- Susun tiga pembuka singkat berdasarkan naskah, misalnya pertanyaan kasus, dua pilihan, atau kesalahan umum yang dijelaskan dalam rekaman. Pilih satu yang terjawab di video. Pada 0–3 detik padukan judul dengan hook, mulai narasi asli tanpa jeda buatan dan jangan menutupi lafaz. Jika audio sudah final, gunakan pertanyaan editorial sebagai judul terpisah dari transkrip. Jangan mengubah ucapan atau menambah suara tanpa permintaan.
- Pilih layout sesuai isi. Gunakan fokus tunggal untuk definisi, daftar bertahap untuk syarat, dua sisi untuk perbandingan singkat, alur untuk urutan, lapisan gambar untuk batas anggota, dan satu blok RTL untuk dalil. Jika dua sisi terlalu sempit gunakan susunan vertikal. Pilih satu kata kunci per frasa dan sorot dengan tembaga saat disebut. Hindari label hukum yang belum dijelaskan.
- Tandai nada menurut makna dan intonasi. Pertanyaan memberi waktu berpikir sebelum jawaban, peringatan cukup ditegaskan dengan aksen, rincian teknis memakai garis penunjuk. Pada ayat, hadis, doa dan sumber pertahankan suasana tenang. Bila efek suara diminta gunakan bunyi kertas pelan saat transisi materi, hindari kutipan dan uji keterdengaran ucapan di HP. Jangan menambah musik secara otomatis.
- Tinjau bagian tanpa perkembangan visual selama 8 detik atau lebih. Gunakan penunjuk atau contoh baru hanya jika narasi mendukung. Pertahankan jeda untuk membaca. Akhiri dengan jawaban atas pembuka, ringkasan satu kalimat dan satu pertanyaan penerapan yang relevan bila ada ruang. Cocokkan penurunan retensi dengan detik adegan bila tersedia data penonton. Uji satu perubahan per versi.

## 11. Produksi dan pemeriksaan otomatis

Dari akar proyek tetapkan E=.agent/skills/edu-short-video/edu.py. Gunakan Python 3.11 atau lebih baru, Pillow, FFmpeg dan ffprobe. Simpan setiap versi pada direktori kerja tersendiri. Untuk Iltifat, gunakan file sumber yang tercantum di src/config/iltifatTiming.json atau tetapkan ILTIFAT_AUDIO ke nama file yang dipilih di akar repo. Jika file hilang jangan mengganti dengan rekaman lain. Sinkronisasi pertama memerlukan faster-whisper atau whisper dan sembilan frasa yang cocok berurutan. Gunakan ILTIFAT_RESYNC=1 untuk mengulang analisis. Bila ada frasa yang tidak cocok, periksa transkrip dan perbaiki penanda berdasarkan ucapan, lalu jalankan ulang. Komposisi lama masih memiliki waktu animasi internal yang perlu diperiksa. Workflow manual render-edu memerlukan rekaman di checkout runner.

Untuk episode baru buat rencana JSON seperti contoh berikut. Jalur relatif dihitung dari direktori kerja shell. Ganti waktu dan isi contoh dengan data asli.

~~~json
{
  "topic":"Urutan wudhu", "audio":"narasi.wav", "font":"PlusJakartaSans-Bold.ttf",
  "slides":[{"start":0,"end":2,"kind":"urutan","title":"Urutan wudhu",
    "words":[{"word":"Urutan","start":0.12,"end":0.65},{"word":"wudhu","start":0.8,"end":1.5}],
    "avoid":[[100,420,600,380]]}],
  "review":{"sync":false,"arabic":false,"mobile":false,"content":false,"sound":false}
}
~~~

1. Jalankan python "$E" plan episode.json > timeline.json. Gunakan waktu absolut dalam detik, dari awal hingga akhir audio. Setelah verifikasi pertama salin audioSha256 dari timeline ke episode.json dan simpan timeline untuk memeriksa revisi. Bila hash berubah periksa ulang transkrip sebelum mengganti hash. Masukkan words dari Whisper dalam urutan asli. Jika tidak tersedia dengarkan tiap potongan, gunakan jeda FFmpeg dan masukkan waktu yang diverifikasi manual. Jangan memperkirakan waktu hanya dari panjang kata. Cocokkan ulang nama, angka dan Arab. Jika satu kata memuat beberapa kata tertulis, pecah dengan mendengarkan audio atau tampilkan sebagai satu frasa.
2. Gunakan marks untuk Sequence, dan frame kata dikurangi frame awal adegan untuk Reveal. Gunakan box dan fontSize dari keluaran untuk subtitle Latin. Pada avoid masukkan persegi [x,y,lebar,tinggi] dalam piksel desain 1080 × 1920 untuk judul, diagram, wajah, teks dan penanda pada posisi ekstrem animasi. Jika ada peringatan ruang, pecah frasa atau ubah susunan objek lalu ulangi. Jangan menduplikasi teks judul. Ukur ulang dengan font asli di Chromium setelah font dimuat. Periksa harakat, panjang baris, area tombol dan tabrakan di awal, tengah dan akhir gerakan pada lebar 360 px. Untuk Arab ukur blok Amiri utuh dengan RTL di browser, jangan memotong huruf atau harakat.
3. Buat thumbnail episode baru dengan python "$E" cover episode.json sampul.png. Gunakan judul pendek yang mewakili materi, periksa hasil penempatan otomatis MN dan lengkapi bila aset asli tidak tersedia, dan cek pada lebar 180 px. Jangan menimpa sampul pengguna.
4. Jalankan npx tsc --noEmit, cek aset, git status dan git check-ignore. Pastikan audio asli tersedia untuk runner dan diizinkan untuk disimpan. Gunakan cabang kerja dan target publikasi yang diminta pengguna. Periksa ID dan sumber sebelum menjalankan render. Jangan memicu workflow Ammar untuk materi edukasi. Pantau render yang diminta dan periksa MP4 hasilnya.
5. Jalankan python "$E" audit episode.json timeline.json final.mp4 > audit.json. Periksa waktu layar kosong dan peringatan baca. Perbaiki batas slide, penempatan dan jeda yang salah lalu render ulang bagian terdampak. Jangan mempercepat bacaan atau mengubah dalil. Ulangi audit pada ekspor penuh H.264 yuv420p, AAC, 30 fps, 1080 × 1920. Simpan hasil baru.
6. Lima pemeriksaan teknis dan lima pemeriksaan manusia bernilai masing-masing 10 poin. Isi review hanya setelah mendengarkan sinkronisasi, memeriksa Arab dan sumber, melihat layar HP, menilai isi dan mendengarkan akhir suara. Catat jika kutipan tidak ada. Skor menunjukkan pemeriksaan yang lolos. Laporkan kekurangan dan bagian yang belum diuji, termasuk jika program tidak tersedia. Jangan menyimpulkan retensi atau kesahihan dari skor.
