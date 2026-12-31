# PRD: Video Edukasi Vertikal Kajian Kitab — Standar V3 (Editorial 2D SWF & Semi-Tasyjir)

> **Status:** Standar produksi aktif (disarikan dari iterasi V1 → V2 → V3 pada komposisi [`SejarahMasehi`](src/videos/SejarahMasehi/index.tsx), commit `12632f0`).
> **Dokumen pendamping:** `2d-edukasi.md` (palet & tipografi editorial) dan `PRD-Animasi-Karakter-SVG.md` (opsional untuk adegan karakter ber-sendi).

---

## 1. Tujuan & Prinsip Inti
Standar V3 dibuat untuk memastikan video edukasi kajian Islam & kitab klasik vertikal (`9:16`) **nyaman dibaca di layar ponsel**, terasa **hidup seperti animasi vektor 2D (SWF/Flash)** — bukan sekadar *slideshow* gambar kecil — dan menampilkan **bukti rujukan kitab asli** secara tajam serta autentik.

### 5 Prinsip Wajib V3
1. **Single-Focus Beat Stage (`<BeatStage>`):** Jangan menumpuk ilustrasi, tasyjir, dalil Arab, dan kartu kitab di satu layar yang sama. Berikan panggung penuh bergantian untuk tiap elemen dengan *cross-fade* lembut.
2. **Skala Ramah Ponsel (Mobile-First):**
   - Ilustrasi vektor SVG: `820px–860px` lebar.
   - Kartu Tasyjir & checklist: lebar `920px`, judul serif `38px–42px`, isi `26px–29px`, badge hukum `25px`.
   - Kartu rujukan kitab: lebar kartu `1004px`, scan ibarat maks `936px` (ketebalan & resolusi asli).
3. **Gerak 2D Vektor Hidup (SWF/Flash Feel):** Gunakan animasi berkelanjutan dan *spring* elastis (lembar kalender terkelupas, orbit berputar, pohon kurma bergoyang & buah jatuh, garis cabang `strokeDashoffset`, partikel/kilatan ringan). Jangan gunakan gambar statis kaku.
4. **Stabilo Arab Berurutan Per Baris (RTL):** Pada teks Al-Qur'an maupun hadis yang terdiri dari 2+ baris, stabilo kuning `#FFDC36` **wajib menyapu satu baris demi satu baris** dari kanan ke kiri mengikuti jeda baca/napas audio — **dilarang** memakai satu kotak stabilo tinggi yang menyorot dua baris sekaligus.
5. **Aturan Ketat Subtitle:** Subtitle **wajib disembunyikan** setiap kali Tasyjir, kartu poin, *checklist*, teks Arab, tabel tanggal, atau kartu kitab sedang tampil. Subtitle hanya aktif pada momen narasi dengan ilustrasi murni atau *hook* pembuka.

---

## 2. Spesifikasi Teknis & Alur Audio-First
* **Kanvas & Frame Rate:** `1080 × 1920` (9:16), `30 fps`.
* **Safe Zone UI Shorts/Reels:** Kiri/kanan `72px`, atas `132px`, bawah `280px` (`reserveSubtitle`: `380px` saat subtitle aktif).
* **Isolasi Kode:** Setiap video berada di folder terpisah `src/videos/<NamaVideo>/`, didaftarkan di `src/Root.tsx` (catatan: `src/Root.tsx` sudah memanggil `registerRoot()`, sehingga perintah `remotion bundle` dan `remotion render` wajib menargetkan `src/Root.tsx`, bukan `src/index.ts`).
* **Alur Audio-First Wajib:**
  1. Simpan audio narasi final di `public/audio/<nama-file>.wav` dan cek hening awal/akhir dengan RMS (hindari intro hening; Scene 0 langsung aktif sejak `frame 0` dengan `noFadeIn`).
  2. Buat transkrip *word-level timestamp* menggunakan `scripts/transcribe.py` (`WHISPER_MODEL=small WHISPER_LANG=id`) → `public/<slug>/transcript.json`.
  3. Rapikan ejaan istilah Indonesia/Arab yang terpotong Whisper (mis. `Al-Haitami`, `Al-Ghazali`, `Ad-Din`, kata ulang berhubung `-`) dan hapus halusinasi Whisper di dalam rentang bacaan Arab.
  4. **Ukur jeda RMS audio** pada setiap segmen bacaan ayat/hadis Arab untuk menentukan waktu mulai/selesai tiap baris stabilo secara presisi.
  5. Simpan *sync anchors* dalam format **array JSON top-level** di `src/videos/<NamaVideo>/<NamaVideo>SyncAnchors.json` dan verifikasi wajib lulus (`drift <= 0.35s`) via:
     ```bash
     node .agent/skills/remotion-kajian-kitab/sync.cjs verify \
       public/<slug>/transcript.json \
       src/videos/<NamaVideo>/<NamaVideo>SyncAnchors.json \
       --max-drift=0.35
     ```

---

## 3. Sistem Desain Editorial (`2d-edukasi.md`)

### Palet Warna
| Token | Hex | Kegunaan |
|---|---|---|
| `paperBase` | `#F7F4EE` | Dasar kanvas kertas hangat |
| `paperCard` | `#FDFCF9` | Kartu utama & kotak ayat |
| `paperMuted` | `#EFEAE0` | Latar kartu sekunder / kalender non-aktif |
| `border` | `#DDD6C7` | Bingkai tipis editorial luar (`40px`) |
| `primary` | `#1E1D1B` | Teks utama, garis ilustrasi |
| `primaryMuted` | `#57524A` | Teks sekunder & terjemahan |
| `sage` | `#2C5E4F` | Aksen utama, kicker, status `WAJIB HIJRIAH` / `MUBAH` / `BOLEH` |
| `sageSoft` | `#E3ECE8` | Latar kartu bernuansa hijau lembut |
| `gold` | `#C8A96B` | Bingkai ganda, cabang tasyjir, aksen klasik |
| `goldDeep` | `#9C7332` | Teks aksen emas gelap (kontras tinggi) |
| `goldSoft` | `#F5EEE0` | Latar badge & kartu aksen emas |
| `stabilo` | `#FFDC36` | Stabilo kuning RTL (`multiply`) |
| `terracotta` | `#A3482C` | Kata aktif pada subtitle progresif |
| `brick` | `#8C3B32` | Status `HARAM` / `TASYABBUH` / coretan tanggal |
| `brickSoft` | `#F7ECEA` | Latar kartu peringatan / daftar larangan |

### Tipografi & Lapisan Global
* **Teks Arab (`Amiri`, 46–68px, bold):** Harakat penuh, `direction: "rtl"`, `unicodeBidi: "isolate"`.
* **Judul & Caption Kitab (`Georgia, Lora, serif`):** Judul scene `52px`, judul node tasyjir `42px`, terjemahan/caption miring `28px–33px`.
* **UI, Badge & Subtitle (`Plus Jakarta Sans, Inter, sans-serif`):** Kicker `20–24px` (tracking `0.12em–0.2em`), subtitle progresif `44px` bold.
* **Tekstur Kertas:** `public/images/bg_kertas_kosong.jpg` (`objectFit: 'cover'`, `opacity: 0.44`, `mixBlendMode: 'multiply'`).
* **Watermark:** `public/images/watermark-mn-dark.png` (lebar `56px`, `opacity: 0.36`, `right: 68`, `bottom: 290`).
* **Progress Bar:** Garis tipis `7px` di tepi atas berwarna `sage`.

---

## 4. Spesifikasi Komponen Wajib V3

### 4.1. `<ArabicVerseBox />` (Stabilo Per Baris RTL)
* Mendukung prop `lines?: Array<{ text: string; startSec?: number; endSec?: number }>` (serta fallback pemisahan `\n`).
* Setiap baris dibungkus `inline-block` terpisah dengan `whiteSpace: "nowrap"` sehingga tidak pernah membungkus diam-diam menjadi dua baris.
* Bar stabilo diletakkan tepat di belakang masing-masing baris (`left: 4`, `right: 4`, `top: "18%"`, `bottom: "14%"`, `backgroundColor: "#FFDC36"`, `opacity: 0.44`, `mixBlendMode: "multiply"`, `transformOrigin: "right center"`).
* Baris 2 hanya mulai menyapu (`scaleX: 0 → 1`) setelah Baris 1 selesai. Jika `startSec`/`endSec` tidak diisi, durasi dibagi proporsional berdasarkan jumlah huruf dasar tanpa harakat.
* Ukuran huruf otomatis menjaga tiap baris tetap satu baris di dalam kartu `940px` (override `fontSize` tersedia untuk hadis panjang 4–5 baris).

### 4.2. `<KitabReferenceCard />` & `<TypoKitabCover />`
* **Wajib dirender di luar `<SceneShell>`** (di dalam fragment `<> <SceneShell /> <KitabReferenceCard /> </>`) karena memakai koordinat absolut penuh `1080 × 1920`.
* Animasi masuk: sampul pahlawan (`420×600`) muncul di tengah → meluncur ke kiri atas (`162×232`, `rotate(-2deg)`) pada frame `26–44` → bingkai ganda krem (`1004px`) dan potongan scan asli (`maxW: 936`, `maxH: 500`) muncul → stabilo kuning `#FFDC36` (`mixBlendMode: "multiply"`) menyapu *mahal syahid* secara RTL tanpa *zoom-pan* agar huruf Arab tetap tajam.
* **Fallback Sampul (`typo:<hex>`):** Untuk kitab yang belum memiliki foto sampul JPG, gunakan `<TypoKitabCover bg="#hex" arabicTitle="..." title="..." author="..." />` bergaya kulit-emas klasik yang juga dipakai pada galeri penutup (`compact`).
* **Aturan Aset Scan & Kutipan Kitab:** Simpan file mentah `ss_*.png` tanpa diubah; hasil potongan `crop_*.png` tidak boleh di-sharpen, di-binarisasi, atau direkonstruksi dengan AI. Selalu verifikasi posisi stabilo dengan preview/grid piksel. **Bila menampilkan kutipan teks dari kitab, wajib langsung memakai `<KitabReferenceCard />` dengan scan asli (jangan diketik ulang sebagai `<ArabicVerseBox />`)** — `<ArabicVerseBox />` dikhususkan untuk ayat Al-Qur'an dan hadis Nabi singkat yang tidak memiliki scan halaman.

### 4.3. `<ProgressiveSubtitle />` (Hybrid F4)
* Posisi melayang di bawah (`bottom: 300`, `left/right: 116`), tanpa kotak latar berat.
* Maksimal 5 kata per frasa; kata aktif berwarna `terracotta` (`#A3482C`), kata kunci `sage` (`#2C5E4F`), kata biasa `primary` (`#1E1D1B`), kata mendatang disembunyikan dengan `visibility: hidden` agar tata letak tidak melompat.
* Otomatis mengembalikan `null` bila `absTimeSec` berada dalam `SM_NO_SUBTITLE_WINDOWS`.

### 4.4. `<TasyjirNode />` & `<AnimatedBranch />`
* Cabang penghubung menggunakan SVG `strokeDasharray`/`strokeDashoffset` dengan ketebalan `6px` berwarna `gold`.
* Node tasyjir memakai `spring` lembut (`damping: 14, stiffness: 170`), padding luas (`28px 34px`), border `3px`, judul `42px` serif, subjudul `29px`, dan badge status `25px`.

### 4.5. Ilustrasi SVG Prosedural (`src/videos/<NamaVideo>/svg/`)
* **Dilarang** memanggil *image generator* untuk membuat ilustrasi baru.
* Gunakan gambar referensi hanya sebagai acuan komposisi/gaya garis, lalu bangun komponen SVG React yang dapat dianimasikan langsung per elemen.

### 4.6. Pemetaan SFX (`public/audio/sfx/`, volume lembut `0.16–0.22`)
* `whoosh.wav` (`0.16`): pergantian scene dan masuk `<KitabReferenceCard />`.
* `pop.wav` (`0.20`): kemunculan kartu pertanyaan, cabang tasyjir, langkah praktis, dan galeri kitab.
* `cling.wav` (`0.16`): dimulainya sapuan stabilo kuning RTL pada ayat/hadis dan scan kitab.
* `centang.wav` (`0.22`): munculnya badge hukum boleh/wajib dan poin ceklis penutup.
* `tetot.wav` (`0.16`): coretan tanggal / stempel larangan tegas (`HARAM`).

---

## 5. Checklist Verifikasi Wajib Sebelum Push & Render
1. `npx tsc --noEmit` → wajib `0` error.
2. `sync.cjs verify` → seluruh anchor `OK` (`drift <= 0.35s`).
3. Render *still frame* lokal (`--scale=0.5 --browser-executable=/usr/bin/google-chrome`) dari bundle `src/Root.tsx`, mencakup:
   - `frame 0` (pastikan langsung tampil penuh, tidak blank/transparan).
   - Tengah sapuan **baris 1** dan **baris 2+** pada setiap ayat/hadis multibaris (memastikan hanya 1 baris yang sedang tersapu stabilo).
   - Setiap `<KitabReferenceCard />` baru (cek ketajaman scan, posisi stabilo terhadap huruf Arab, dan keterbacaan caption).
   - Semua *badge* hukum penting (pastikan durasi tampilnya cukup lama sebelum tertutup kartu berikutnya).
   - Scene penutup & galeri sampul kitab.
4. Uji **render berurutan lokal singkat** (`--frames=a-b`) pada titik transisi masuk `<ArabicVerseBox />` / komponen dengan `useMemo` untuk memastikan tidak ada React error #310.
5. Push ke `main` lalu jalankan workflow GitHub Actions (`.github/workflows/render-sejarah-masehi.yml` atau workflow serupa dengan `timeout-minutes: 45`, validasi `ffprobe`: `1080×1920`, `h264`, `yuv420p`, `30fps`, `aac`).

---

## 6. Implementasi Acuan: `SejarahMasehi` V3/V4
* **Audio:** `public/audio/Tahun Baru Masehi.wav` (`520.03s` / 8m 40.03s, `15.601` frame @ `30 fps`).
* **Struktur Scene (9 Scene):**
  - `Scene0Hook` (`0.00–29.04s`): Kalender sobek `31 DES` → `1 JAN` + percikan kembang api monoline (subtitle ON `0–11.7s`), dilanjutkan 4 kartu pertanyaan (subtitle OFF).
  - `Scene1Romawi` (`29.04–65.28s`): `RomawiJulianSvg` (`860px`, subtitle ON `29.04–35.7s`), lalu Tasyjir vertikal Romawi Kuno → Julius Caesar → Dionysius Exiguus.
  - `Scene2Gregorius` (`65.28–126.14s`): `KoreksiOrbitSvg` (`860px`, subtitle ON `65.28–73.0s`), indikator selisih `+11 menit/thn`, ekuinoks `21 Mar → 11 Mar`, dan grid Oktober 1582 (coret `5–14 Okt`).
  - `Scene3Kurma` (`126.14–197.42s`): Kartu Senat Romawi, `KurmaRuthabSvg`, **QS. Maryam: 25** (stabilo 2 baris berurutan `158.80–161.80s` & `161.80–164.75s`), perbandingan musim, dan *Tafsir Al-Maraghi*.
  - `Scene4HukumPerayaan` (`197.42–320.20s`): `BatasTasyabbuhSvg` (subtitle ON `197.42–205.5s`), peta 3 kategori (Tasyabbuh + HR. Abu Dawud + *Hasyiyah Al-Bajuri* + *Al-Fatawa Al-Kubra*; Hura-hura + *Hawasyi Tuhfat Al-Muhtaj*; Kumpul keluarga mubah + 4 syarat).
  - `Scene5KalenderFikih` (`320.20–370.88s`): `HilalHijriahSvg` (subtitle ON `320.20–327.2s`), *Al-Majmu'*, Tasyjir Fikih (Ibadah `WAJIB QAMARIYAH` vs Muamalah `BOLEH & SAH` di `355.6s`), *Nihayat Al-Muhtaj*, dan kartu kesimpulan.
  - `Scene6IbadahLalai` (`370.88–468.62s`): `IbadahMalamSvg`, HR. Muslim No. 2948, *Shahih Muslim*, *Al-Minhaj (Syarh Muslim)*, *Latha'if Al-Ma'arif*, lalu **langsung** kartu scan asli *Ihya' 'Ulum Ad-Din* sejak `433.8s` dengan 5 segmen stabilo RTL sinkron jeda napas RMS (`436.15–448.40s`).
  - `Scene7AmalanPraktis` (`468.62–503.88s`): 4 kartu langkah praktis di rumah pada malam tahun baru.
  - `Scene8Ending` (`503.88–520.03s`): 3 poin ceklis penutup + galeri `5×2` seluruh **10 sampul kitab asli** (`SM_KITAB_GALLERY`).
* **Daftar 10 Kitab Rujukan (Semua Sampul Asli):** *Tafsir Al-Maraghi*, *Hasyiyah Al-Bajuri*, *Al-Fatawa Al-Kubra*, *Hawasyi Tuhfat Al-Muhtaj*, *Al-Majmu'*, *Nihayat Al-Muhtaj*, *Shahih Muslim*, *Syarh Shahih Muslim*, *Latha'if Al-Ma'arif*, dan *Ihya' 'Ulum Ad-Din*.
