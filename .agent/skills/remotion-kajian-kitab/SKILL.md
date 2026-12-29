---
name: remotion-kajian-kitab
description: Panduan membuat video edukasi vertikal Remotion (1080×1920) bertema kajian Islam, akidah, dan hadis yang menampilkan scan ibarot kitab asli (deteksi baris, potongan terverifikasi, ketebalan asli), animasi cover kitab mengecil ke atas lalu transisi keluar ibarot, efek stabilo kuning kanan-ke-kiri, dan pemilihan ilustrasi variatif dari seluruh folder public/images/. Gunakan saat pengguna meminta membuat video kajian/dalil/kitab dari file audio dan screenshot halaman atau sampul kitab.
---
# Remotion Kajian Kitab V2 (Cover Kitab → Ibarot Tajam + Stabilo RTL)

Gunakan skill ini saat membuat video edukasi vertikal (Reels/Shorts/TikTok, `1080×1920`, `30 fps`) di repo `Skill-video` dari file audio narasi dan rujukan kitab asli.

## 1. Cari Gambar di Seluruh `public/images/` (Jangan Terpaku Satu Folder)
- **Wajib** telusuri **seluruh** subfolder di `public/images/` (mis. `hijrah/`, `bilal/part1..part5/`, `ammar/`, `hushun/`, serta file root `public/images/`).
- Pilih ilustrasi yang paling **relevan secara naratif** dan **variatif** untuk tiap adegan (mis. tenda/kambing untuk kisah jamuan, pasukan di lembah untuk kisah perang, suasana kota Madinah untuk riwayat di Madinah, bekal unta untuk perjalanan, matahari terbit di oasis untuk penutup).
- Pertahankan opacity gambar latar cukup terlihat (`~0.88` untuk adegan ilustrasi, `~0.55` untuk adegan scan kitab) dengan lapisan krem tipis (`rgba(245, 239, 230, 0.24–0.52)`) agar ilustrasi tetap hidup dan teks tetap tajam terbaca.

## 2. Pemeriksaan ibarat V2

Jalankan dari akar repo dengan Node 22.13+ dan npm. Dependensi alat terpisah dari proyek Remotion. Gunakan folder baru untuk setiap percobaan.

```sh
S=.agent/skills/remotion-kajian-kitab
npm install --prefix "$S" --no-package-lock
npm test --prefix "$S"
IMG=public/images/mukjizat-part2/kitab-hushun-hlm91-full.png
node "$S/scan.cjs" "$IMG" out/peta
node "$S/scan.cjs" "$IMG" out/kutipan "$S/hlm91.json"
```

1. Pilih sumber paling alami. Bandingkan screenshot dan scan pada lebar tayang yang sama. Pertahankan sumber asli di lokasi aman. Jangan unggah tangkapan layar pribadi atau antarmuka pengguna ke repo publik tanpa izin.
2. Jalankan pemetaan tanpa JSON. Baca `lines.png` dan `report.json`. Angka biru adalah ID baris mulai 1. Merah menandai baris meragukan atau calon nomor halaman. Alat memakai kerapatan tinta dan celah, tanpa OCR. Gambar dengan banyak halaman memilih isi setelah calon nomor halaman pertama sampai sebelum nomor berikutnya. Periksa pilihan ini karena judul pendek juga bisa terdeteksi. Jika ada UI, kolom ganda, latar gelap atau baris menyatu, pilih ulang sumber satu kolom atau potong salinan secara manual dan petakan ulang.
3. Baca sendiri ibarat dan dengarkan narasi. Buat JSON baru mengikuti `hlm91.json`. Isi `first` dan `last` termasuk kedua baris batas, `width` sesuai lebar aktual gambar di video. Untuk setiap penggalan satu baris, catat `phrase` persis sesuai kitab, `line`, batas kiri `x1` dan kanan `x2` pada celah kata dalam piksel gambar sumber berorientasi benar, serta `delaySec` relatif awal adegan. Batas kanan eksklusif. Pisahkan frasa yang turun baris. Koordinat contoh hanya berlaku untuk gambar contoh. Alat merapikan batas mengikuti tinta, tetapi tidak memeriksa arti, ketepatan transkripsi atau waktu. Bila ragu, tandai untuk diperiksa dan jangan tampilkan sorotan yang belum jelas.
4. Pertahankan warna tinta asli, tanpa penajaman, penghitaman, binarisasi atau rekonstruksi AI. Gunakan satu kali resize Lanczos ke lebar tayang. Pada rentang intensitas rendah, bandingkan `candidate.png` dengan `original.png`. Kandidat memakai penguatan ringan maksimal 1,12×. Untuk memilihnya setelah pemeriksaan, beri `"useCandidate": true` dan ulangi di folder baru. Jika area gelap meningkat lebih dari 12%, alat mempertahankan versi asli. Angka ini hanya peringatan teknis. Jika titik, harakat atau bentuk huruf berubah, kembali ke versi asli.
5. Periksa `preview.png` pada ukuran penuh dan `phone.png` pada skala 360 piksel layar. Bandingkan karakter pertama dan terakhir, titik di atas/bawah, harakat serta kelanjutan kalimat pada sumber. Perbaiki rentang dan ulangi jika terpotong. Sembunyikan nomor halaman pada scan dan label tampilan. Simpan identitas edisi dan nomor dalam catatan produksi. Jika berbeda dari suara, laporkan dan pertahankan audio.
6. Untuk adegan baru, pakai `scan.png` yang bersih sebagai `kitabScan.src` setelah ditempatkan di folder aset yang sesuai. Salin `report.json.highlights` ke `kitabScan.highlights`. Jangan gunakan gambar pratinjau sebagai lapisan video. Jangan memotong ulang setelah menghitung koordinat. Pemeriksaan visual tetap diperlukan meskipun daftar peringatan kosong.

## 3. Animasi Cover Kitab → Mengecil ke Atas → Transisi Keluar *Ibarot*
Untuk seri lain, saat narator menyebut kitab rujukan (mis. *Fath al-Bari* atau *Syarah Shahih Muslim*) dan foto sampul kitab tersedia:
1. **Fase Masuk (`0–14 frame`)**: Sampul kitab muncul tegas di tengah layar (`scale: 0.82 → 1.0`, bingkai emas `#D4B475`, bayangan dalam).
2. **Fase Mengecil ke Atas (`38–62 frame`)**: Sampul kitab **mengecil dan bergeser ke atas** (`scale: 1.0 → 0.34`, `translateY: 0 → -360px` atau `-395px` jika ada kartu kutipan Arab di bawahnya) menggunakan `Easing.inOut(Easing.cubic)`.
3. **Fase Keluar *Ibarot* (`48–68 frame`)**: Kartu scan *ibarot* (dan kartu kutipan Arab jika ada) meluncur muncul tepat di bawah sampul (`opacity: 0 → 1`, `translateY: 44 → 0`, `scale: 0.92 → 1.0`).

**Seri Mukjizat menggunakan posisi tetap berikut untuk adegan ibarat.** Gunakan layout.cjs sebagai acuan untuk Remotion atau renderer lokal pada kanvas 1080 × 1920. Pilih width 884 dalam konfigurasi. Tempatkan judul utama di atas y=510. Tempatkan sampul kecil menggantung di kiri atas bingkai ganda. Sisakan ruang agar tidak menutupi baris pertama. Tempatkan terjemahan ringkas dalam kapsul di tepi bawah, di luar area tinta. Jika bergerak, gerakkan scan dan lapisan stabilo dalam satu wadah. Jaga tulisan tetap diam saat dibaca. Tulis nama kitab di samping kanan sampul mulai x=304 dengan baseline y=757. Pertahankan proporsi asli sampul. Gunakan maksimal 500 piksel tinggi scan. Jika melebihi batas, pecah menjadi dua adegan pada batas kalimat.

```js
const {layout, sweep} = require('./layout.cjs')
const positions = layout(scanWidth, scanHeight)
const marks = report.highlights.map(m => sweep(positions.scan, m, localFrame / fps))
```

Semua koordinat di atas absolut terhadap kanvas. Gunakan positions.paper sebagai bingkai, positions.cover untuk sampul, positions.scan untuk gambar tanpa stabilo dan positions.caption untuk terjemahan. Mulai subtitle di positions.subtitleTop. Terapkan marks langsung pada kanvas dalam lapisan yang sama dengan scan. Jika wadah relatif terhadap scan, kurangi koordinat asal scan dari posisi marks. Hindari menggambar dua lapisan stabilo.

**Profil Besar (Full-Width Mobile `968px`) — Seri Mukjizat Part 3+:**
Untuk keterbacaan optimal di layar HP vertikal (`1080×1920`), gunakan profil besar (dan jalankan `scan.cjs` dengan `"width": 968` agar hanya satu kali resize Lanczos):
- `paper`: `{ left: 32, top: 580, width: 1016, height: 800 }` (bingkai ganda krem)
- `cover`: `{ left: 68, top: 472, width: 168, height: 246 }` (sampul menggantung kiri atas)
- `kitabTitle`: `left: 266, top: 618, fontSize: 34`
- `scan`: `{ left: 56, top: Math.round(978 - h / 2), width: 968, height: h }` (jarak aman di bawah sampul)
- `caption`: `{ left: 74, top: 1218, width: 932, height: 130 }` (font italic `27px`)
- Kartu Tasyjir/bagan: `maxWidth: 940–970`, label `22–25px`, judul kartu `38–54px`, isi `24–30px`, header atas `60–68px`, line-art `860–960px`.
- Stabilo kuning RTL: `#FFDC36`, `mixBlendMode: "multiply"`.

## 4. Efek Stabilo Kuning Kanan-ke-Kiri (`RTL`)
- Bungkus `<Img>` *ibarot* dalam `<div style={{ position: "relative", width: "100%", overflow: "hidden", backgroundColor: "#FFFFFF" }}>`.
- Tambahkan layer highlight per baris/frasa target dengan posisi persentase (`top`, `height`, `left`, `width`):
  - Warna stabilo: `#FFDC36`
  - Blend mode: `mixBlendMode: "multiply"`
  - Arah sapuan **kanan ke kiri** mengikuti bacaan Arab:
    ```tsx
    left: `${hl.left + hl.width * (1 - sweep)}%`,
    width: `${hl.width * sweep}%`,
    ```
  - Atur `delaySec` agar stabilo menyapu **setelah** sampul kitab selesai mengecil ke atas dan kartu *ibarot* terbuka (umumnya mulai `~2.3s` dari awal adegan).

## 5. Tipografi, Subtitle & Komponen Wajib
- **Font Arab**: `@remotion/google-fonts/Amiri` (`400`, `700`), wajib `direction: "rtl"`, `unicodeBidi: "isolate"`, `lineHeight: 1.85`.
- **Font Indonesia**: `@remotion/google-fonts/Inter` + serif editorial (`Georgia, "Times New Roman", serif`).
- **Palet kertas krem editorial**: latar `#F5EFE6`, tinta `#1E1E1E`, aksen terracotta `#B85D43`, sekunder slate blue `#4A5D6E`.
- **Subtitle**: Gunakan Hybrid F4 dengan Plus Jakarta Sans Bold 700 untuk narasi Indonesia. Kata aktif terakota #A3482C, kata terdahulu hitam #211E1B, kata berikutnya tetap mengambil ruang tetapi belum terlihat. Pertahankan font judul dan kitab.
- **Progress bar**: Garis tipis `height: 8` warna `#B85D43` di tepi atas.
- **Watermark wajib**: `<WatermarkOverlay tone="light-bg" opacity={0.35} />` di layer paling atas `<AbsoluteFill>`.

## Sinkronisasi subtitle dengan narasi

1. Kunci audio final setelah semua potongan, perubahan tempo dan jeda. Transkripsikan ulang file yang benar-benar diputar. Jika audio berubah, ukur ulang. Durasi total tidak menentukan letak kata.
2. Dengarkan per frasa dan gunakan waktu mulai serta akhir ucapan dalam detik absolut. Pertahankan kata yang terucap, termasuk pengulangan dan angka. Pisahkan ringkasan visual dari subtitle. Sisakan jeda hening tanpa teks. Periksa nama Arab dengan sumber dan catat perbedaan rujukan tanpa mengubah ucapan.
3. Tampilkan HybridSubtitle dari komposisi induk dengan waktu absolut frame / fps, terpisah dari transisi adegan. Contoh ada di src/scenes/MukjizatPanganAirPart2Video.tsx. Pertahankan posisi tengah bawah dan maksimal dua baris. Ukur mulai setiap kata pada audio final. Majukan waktu tampil 0,10 detik sekali saja, batasi awal pada nol dan akhiri setiap frasa paling lambat saat frasa berikutnya muncul. Waktu di mukjizatPart2Timing.ts sudah mencakup penyesuaian ini.
4. Gunakan validateCaptions untuk memeriksa teks, urutan, durasi, dan batas waktu. Jika waktu belum tersedia, dengarkan audio dan tandai kata secara manual. Jangan menebak waktu dari panjang kata. Jangan memakai waktu Part 2 untuk narasi lain. Pertahankan LetterSubtitle sebagai opsi bila pengguna meminta efek per huruf.
5. Jalankan `node scripts/test-subtitle-sync.mjs` (Node 22.13+). Dengarkan MP4 sambil membaca teks pada kecepatan normal, terutama sesudah jeda, di setiap pergantian adegan dan menjelang akhir. Koreksi setiap frasa yang mendahului atau tertinggal lebih dari 0,15 detik. Tes struktur tidak dapat menilai kecocokan ucapan.

## Tasyjir mengikuti narator (`sync.cjs` — Wajib)

Jangan pernah menebak angka detik pemicu secara manual atau memakai `delay` relatif (`startF + 22`, `startF + 38`) untuk cabang *tasyjir*, kartu perbandingan, diagram SVG, atau sorotan stabilo kitab.

### Alur wajib sebelum menulis atau merevisi timing
```sh
S=.agent/skills/remotion-kajian-kitab
# 1. Cetak seluruh transkrip Whisper bertimestamp (tambahkan --cut jika ada potongan <Audio />)
node "$S/sync.cjs" dump src/subtitles.json --cut=261.6:265.65

# 2. Cari detik persis kata pemicu (toleran ejaan dengar Whisper seperti kelembaban/Mu Jisat/Al-Husn)
node "$S/sync.cjs" find src/subtitles.json "hukum kelembaman" "direm mendadak" "tidak ada gelombang"

# 3. Verifikasi seluruh pemicu adegan terhadap transkrip (exit code 1 bila drift > batas!)
node "$S/sync.cjs" verify src/subtitles.json src/sync-anchors.json --max-drift=0.35 --cut=261.6:265.65
```

### Aturan anti-meleset (hasil audit bug nyata)
1. **Satu sumber detik absolut (`absTimeSec`)**: Teruskan `absTimeSec = scene.startSec + localFrame / fps` ke semua komponen visual. Kunci setiap kartu, cabang, dan garis SVG ke detik absolut kata pemicu di `subtitles.json` — **bukan** `localFrame` tetap atau `delay` berurutan (`startF + 18/36/54`).
2. **Urutan visual mengikuti urutan ucap**: Bila narator menyebut premis dulu lalu kesimpulan di akhir kalimat (mis. *"seluruh benda langit → bukan kehendaknya sendiri → tunduk mutlak → ketetapan Allah"*), susun kemunculan *tasyjir* atas-ke-bawah dalam urutan yang **sama persis** dengan alur bicara.
3. **Pecah sub-elemen SVG per kata pemicu**: Jangan tampilkan semua panah/label diagram sekaligus saat kotak utama muncul (contoh: pada analogi bus direm, munculkan gambar bus saat *"naik bus"*, panah `REM` saat *"direm mendadak"*, dan panah inersia saat *"terdorong ke depan"*).
4. **Garis konektor tanpa ujung menggantung**: Ikat `opacity` atau `strokeDashoffset` garis penghubung ke node **tujuan** (`nodes[i + 1]`), bukan node asal (`nodes[i]`), agar tidak ada garis gantung sebelum kotak berikutnya masuk.
5. **Kompensasi potongan audio (`endAt` / `startFrom`)**: Untuk setiap `<Sequence>` audio yang melompati segmen yang dipotong (`cutEnd` → `resumeStart`), wajib gunakan `videoSec = audioSec - (resumeStart - cutEnd)` (flag `--cut=cutEnd:resumeStart` di `sync.cjs`). Jangan memakai timestamp mentah `subtitles.json` untuk adegan setelah potongan!
6. **Jeda sampul kitab & stabilo RTL**: Pada `<KitabCameraHighlight />`, tunggu animasi luncur sampul selesai (`~1.87s` / `56 frame`) dan mulai sapuan stabilo tepat saat kalimat kutipan dibacakan (bukan saat narator baru menyebut judul kitab).
7. **Verifikasi 2 titik frame per pemicu**: Sebelum render penuh, selalu render *still frame* **sebelum** pemicu penting (pastikan node belum bocor terlalu awal) dan **sesudah** pemicu (pastikan teks subtitle dan kotak/harakat tidak bertabrakan).
8. **Pertahankan desain & ruang tata letak**: Pertahankan ruang kotak yang belum muncul agar grid stabil, dan bila pengantar selesai sebelum rincian disebut, tampilkan kembali bagan yang sama saat tiap poin disebut.

## 6. Alur Audio, Validasi & Render
1. Dengarkan/transkripsi audio asli (jangan hapus atau ubah file audio asli; salin ke nama bersih bila perlu).
2. Bila perlu memotong frasa pembuka/penutup (mis. *"Bagian dua."* atau ajakan tautan penutup), analisis amplop RMS untuk menemukan jeda hening penuh, potong lossless ke file baru `*-cut.wav` dengan fade-in `10ms` / fade-out `30ms`, lalu sesuaikan timestamp scene & subtitle.
3. Hitung durasi otomatis di `src/Root.tsx` menggunakan `calculateMetadata` + `getWavDurationInSeconds`.
4. Pisahkan file komposisi baru (jangan menimpa atau menghapus komposisi/workflow lama).
5. Jalankan `npx tsc --noEmit` dan pastikan **0 error**.
6. Pada workflow GitHub Actions render MP4, selalu lindungi langkah `apt-get` agar tidak menggantung:
   - `timeout-minutes: 5`
   - `DEBIAN_FRONTEND: noninteractive`
   - `--no-install-recommends`
   - `-o Acquire::http::Timeout=20 -o Acquire::https::Timeout=20 -o Acquire::Retries=2 -o Dpkg::Options::=--force-confdef -o Dpkg::Options::=--force-confold`
7. Tinjau frame awal, pertengahan dan akhir setiap sapuan dari MP4. Pastikan sorotan tidak meluber, berhenti pada kata yang tepat dan bertahan sampai frasa selesai. Ikuti izin pengguna untuk unggah, pilihan cabang dan pemicu render.

## 7. Standar Tambahan Terverifikasi (Seri Mukjizat Part 1–3)
- **Transisi Sampul Kitab Tengah → Kiri Atas → Baru Keluar Ibarot**:
  - `frame 0–14`: sampul kitab tampil besar di tengah (`440×630`, `left: (1080-440)/2`, `top: 620`, border emas `3px solid #D4B475`, bayangan tegas).
  - `frame 14–32`: jeda singkat agar sampul terbaca jelas.
  - `frame 32–56`: sampul meluncur halus & mengecil (`Easing.inOut(Easing.cubic)`) ke `{ left: 68, top: 472, width: 168, height: 246 }`.
  - `frame 48–66`: bingkai ganda krem (`paper`), nama kitab, scan ibarot `968px`, dan kapsul terjemahan bawah muncul setelah sampul sampai di pojok kiri atas.
  - Stabilo kuning `#FFDC36` RTL (`mixBlendMode: "multiply"`, satu lapisan saja) baru mulai menyapu pada `delaySec >= 2.4` agar tidak mendahului ibarot.
- **Subtitle Hybrid F4 Aman di Layar 1080px**:
  - Gunakan `@remotion/google-fonts/PlusJakartaSans` Bold `700`, `top: 1630`, `left: 48`, `right: 48`, `transform: "translateY(-50%)"`, `whiteSpace: "pre-wrap"`, `textAlign: "center"`, `lineHeight: 1.38`.
  - Gunakan **`fontSize: 40`** untuk mencegah teks panjang (>40 karakter/baris) terpotong ke pinggir (`52px` hanya aman bila setiap baris ≤37 karakter).
  - Warna: kata aktif `#A3482C`, kata terdahulu `#211E1B`, kata berikutnya `visibility: "hidden"`.
- **Tasyjir Tepat Mengikuti Audio (`absTimeSec`)**:
  - Hindari delay frame tetap (`enter(18)`, `enter(26)`). Teruskan `absTimeSec={(scene.startFrame + localFrame) / fps}` dari scene ke komponen visual.
  - Gunakan helper `revealAt(triggerSec)` yang mengembalikan `0` saat `absTimeSec < triggerSec`, dan memicu `spring` tepat pada detik kata pemicu diucapkan.
  - Pertahankan ruang tata letak kotak yang belum muncul agar grid tidak bergeser.
- **Kartu Akhir *Rujukan Utama • Tamat***:
  - Tampilkan sampul kitab rujukan utama (`268×386`, `border: 3px solid #D4B475`, bayangan tegas) di dalam kartu penutup.

