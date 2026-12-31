# PRD: Video Edukasi Vertikal — Sejarah Tahun Masehi & Sikap Islam (Semi-Tasyjir)

## 1. Ringkasan Proyek
Membangun video edukasi vertikal (`9:16`) bergaya **editorial kitab klasik + animasi 2D semi-tasyjir** menggunakan Remotion. Video ini mengulas:
1. Akar sejarah Tahun Masehi (Romawi kuno → Kalender Julian → era 1 M oleh Dionysius Exiguus).
2. Alasan astronomis dan keagamaan koreksi Kalender Gregorian oleh Paus Gregorius XIII (1582 M).
3. Fakta sejarah & isyarat Al-Qur'an (QS. Maryam: 25) bahwa 1 Januari bukan hari lahir Nabi Isa a.s.
4. Dasar kalender Qamariyah (QS. At-Taubah: 36) dan penetapan Tahun Hijriah di masa Khalifah Umar bin Khaththab r.a.
5. Pemilahan hukum fikih mazhab Syafi'i (Ibadah wajib Hijriah vs Muamalah boleh Masehi).
6. Garis batas larangan *tasyabbuh* dalam perayaan hari raya keagamaan non-Muslim.
7. Peluang emas memperbanyak ibadah di waktu banyak orang lalai (*Al-'ibadah fil-harj*).

---

## 2. Spesifikasi Teknis & Isolasi Proyek
* **Kanvas & Frame Rate:** `1080×1920` (9:16), `30 fps`, seluruh elemen utama berada di dalam *safe zone* YouTube Shorts & Instagram Reels.
* **Isolasi Kode:** Seluruh komponen, data scene, dan SVG wajib berada di dalam `src/videos/SejarahMasehi/` agar tidak mengganggu video lain di repositori.
* **Composition ID:** `SejarahMasehi` (daftarkan di `src/Root.tsx`).
* **Alur Audio-First & Langkah Awal Wajib:**
  * **Audio utama:** `public/audio/tahun baru.wav` *(arahan pengguna: "Audio pakai tahun baru.wav"; file asli tidak diubah/dihapus dan digunakan langsung lewat `staticFile("audio/tahun baru.wav")` tanpa menduplikasi file 18 MB ke `narasi.wav` — kecuali pengguna kelak meminta salinan terpisah)*.
    * Spesifikasi terverifikasi: **1 channel (mono), 16-bit PCM, 24.000 Hz, 378,47 detik (6 menit 18,47 detik), ~11.354 frame @ 30 fps**.
  * **Transkrip *word-level timestamp*:** `public/sejarah-masehi/transcript.json`.
  * **Prasyarat Implementasi:** Karena `transcript.json` belum tersedia dan `faster-whisper` serta `numpy` belum terpasang di VM, langkah pertama implementasi wajib memasang `faster-whisper` dan `numpy`, lalu menjalankan `scripts/transcribe.py` pada `public/audio/tahun baru.wav` untuk menghasilkan `public/sejarah-masehi/transcript.json`.
  * **Verifikasi Timestamp Arab:** Karena Whisper sering keliru mentranskripsi lafaz Arab, verifikasi batas *timestamp* Scene 3, 4, 6, dan 7 terhadap naskah asli. Saat narator membacakan ayat/hadis Arab, **sembunyikan subtitle bawah** (cukup tampilkan `<ArabicVerseBox />` berharakat penuh di tengah).
  * **Durasi & Sinkronisasi Otomatis:** Hitung `durationInFrames` di `src/Root.tsx` menggunakan `calculateMetadata` + `getWavDurationInSeconds` (`src/lib/audioDuration.ts`), dan kunci seluruh titik pergantian scene serta node tasyjir ke detik absolut (`absTimeSec`) di `transcript.json` (validasi dengan `.agent/skills/remotion-kajian-kitab/sync.cjs`).
  * **Tanpa intro hening:** Scene 0 langsung aktif sejak `frame 0` menyatu dengan kalimat pertama audio.

---

## 3. Strategi Aset Visual & Audio

### 3.1. Ilustrasi 100% Programmatic SVG (Berbasis Referensi)
> **ATURAN KETAT:** Dilarang memanggil *image generator* untuk membuat gambar baru.

* **Folder Referensi (sudah tersedia, tidak di-bundle):** `src/videos/SejarahMasehi/references/` berisi 6 gambar gaya *flat 2D monoline* (`1024×1024` PNG):
  1. `01_romawi_julian.png` (jam matahari Romawi, gulungan batu, matahari emas)
  2. `02_koreksi_orbit.png` (bola armilari & diagram orbit bumi mengelilingi matahari)
  3. `03_kurma_ruthab.png` (pohon kurma dengan buah *ruthab* emas jatuh ke tepi aliran air)
  4. `04_hilal_hijriah.png` (hilal emas di atas siluet kubah masjid Madinah)
  5. `05_batas_tasyabbuh.png` (timbangan keadilan & kompas klasik)
  6. `06_ibadah_malam.png` (lentera bercahaya, mushaf di atas rehal, tasbih, bulan sabit)
* **Implementasi Utama:** Gunakan 6 gambar tersebut murni sebagai acuan komposisi dan gaya garis, lalu bangun ulang seluruh ilustrasi dan pohon tasyjir sebagai komponen React **Programmatic SVG** di `src/videos/SejarahMasehi/svg/`.
* **Animasi Garis SVG:** Animasikan kemunculan garis ilustrasi dan cabang tasyjir menggunakan `strokeDasharray` dan `strokeDashoffset` secara halus mengikuti ketukan narasi (`absTimeSec`).
* **Opsi Cadangan (Fallback):** Jika ada objek SVG tertentu yang terlalu rumit digambar rapi secara prosedural (misalnya pohon kurma atau lentera), izinkan penyalinan file PNG dari `references/` ke `public/sejarah-masehi/` dan penggunaan dengan `mixBlendMode: 'multiply'` agar latar putihnya menyatu dengan tekstur kertas.

### 3.2. Sampul Kitab & Screenshot (SS) Ibarat Asli
Aset bukti rujukan asli sudah disimpan di `public/sejarah-masehi/kitab/` dengan daftar file berikut:

| Scene | Kitab & Pengarang | File Sampul (resolusi) | File SS Ibarat (resolusi) | Label Sumber |
|---|---|---|---|---|
| **Scene 3** | *Tafsir Al-Maraghi* — Ahmad Musthafa Al-Maraghi | `sampul_maraghi.jpg` (`417×587`) | `ss_maraghi_16_45.png` (`450×1024`) | Tafsir Al-Maraghi, Juz 16, Hlm. 45 |
| **Scene 4** | *Fath Al-Bari* — Ibnu Hajar Al-Asqalani | `sampul_fathul_bari.jpg` (`330×475`) | `ss_fathul_bari_11_511.png` (`450×1024`) | Fath Al-Bari, Juz 11, Hlm. 511–512 |
| **Scene 5** | *Al-Majmu'* — Imam An-Nawawi | `sampul_majmu.jpg` (`500×736`) | `ss_majmu_12_187.png` (`450×1024`) | Al-Majmu', Juz 12, Hlm. 187 |
| **Scene 5** | *Nihayat Al-Muhtaj* — Imam Ar-Ramli | `sampul_nihayah.jpg` (`297×448`) | `ss_nihayah_4_191.png` (`450×1024`) | Nihayat Al-Muhtaj, Juz 4, Hlm. 191 |
| **Scene 6** | *Hasyiyah Al-Bajuri* — Ibrahim Al-Bajuri | `sampul_bajuri.jpg` (`721×1024`) | `ss_bajuri_2_234.png` (`450×1024`) | Hasyiyah Al-Bajuri, Juz 2, Hlm. 234 |
| **Scene 7** | *Latha'if Al-Ma'arif* — Ibnu Rajab Al-Hanbali | `sampul_lathaif.jpg` (`387×516`) | `ss_lathaif_52.png` (`450×1024`) | Mukhtashar Latha'if Al-Ma'arif, Hlm. 52 |
| **Scene 7 *(opsional)*** | *Shahih Muslim* — Imam Muslim bin Al-Hajjaj | `sampul_muslim.jpg` (`250×352`) | *(dikutip lewat Latha'if hlm. 52)* | Shahih Muslim (no. 2948) |

#### Verifikasi *Mahal Syahid* pada SS Asli
* **`ss_maraghi_16_45.png`:** `إذ روي أنها كانت نخلة يابسة لا رأس لها ولا ثمر وكان الوقت شتاء ، فأنزل الله لها رزقا فجعل للنخلة رأسا وخوصا وجعل لها ثمرا رطبا - وهذه رواية يعوزها الدليل .`
* **`ss_fathul_bari_11_511.png`:** `فقال عمر: الهجرة فرقت بين الحق والباطل فأرخوا بها، وذلك سنة سبع عشرة. فلما اتفقوا قال بعضهم: ابدؤوا برمضان، فقال عمر: بل بالمحرم، فإنه منصرف الناس، من حجهم، فاتفقوا عليه.` *(5 kata terakhir berada pada awal hlm. 512 di bagian bawah SS yang sama.)*
* **`ss_majmu_12_187.png`:** `التوقيت بشهور الفرس والروم جائز كشهور العرب، لأنها معلومة` & `ولو وقت بفصح النصارى؛ نص الشافعي رضي الله عنه: أنه لا يصح.`
* **`ss_nihayah_4_191.png`:** `(فإن عين) العاقدان (شهور العرب أو الفرس أو الروم جاز) لأنها معلومة مضبوطة` & `وعيد الكفار كفصح النصارى وفطير اليهود إن عرفها المسلمون ولو عدلين منهم`
* **`ss_bajuri_2_234.png`:** `وموافقة الكفار في أعيادهم ونحوها`
* **`ss_lathaif_52.png`:** `وفي صحيح مسلم من حديث معقل بن يسار، عن النبي ﷺ قال: «العبادة في الهرج كهجرة إليَّ» (١)` serta 3 faedah menghidupkan waktu lalai (`أخفى`, `أشق على النفوس`, `يُدفع به البلاء عن الناس كلهم`).

* **Pemotongan SS (`scan.cjs`):** Gunakan `.agent/skills/remotion-kajian-kitab/scan.cjs` (tanpa penajaman/penghitaman/binarisasi/rekonstruksi AI; pertahankan tinta asli) untuk membuang UI browser `aljam3.com` dan mengambil hanya blok *ibarot* yang relevan, lalu periksa `preview.png` dan `phone.png`.
* **Komponen `<KitabReferenceCard />`:**
  * Menampilkan **sampul kitab** berukuran kecil (`width: 90px–110px`, sudut membulat `6px`, bayangan lembut) di sisi kiri/atas, berdampingan dengan **SS ibarat kitab** dalam bingkai tipis `1px solid #B38B4D` berlatar kertas/putih bersih.
  * Di bawah bingkai, tampilkan label sumber kecil (font sans-serif, warna `#1E2A24` opasitas `0.75`).
* **Aturan Animasi SS Kitab (Wajib Tajam):**
  * Masuk dengan *slide-up* lembut (`spring` *damping* tinggi) dan keluar dengan *fade-out* halus (anti *white flash*).
  * Sorot *mahal syahid* (kalimat kunci) pada gambar SS memakai **steady highlighter**: persegi panjang transparan `#B38B4D` (`opacity: 0.25–0.30`) yang lebarnya tumbuh dari **kanan ke kiri (RTL)** sesuai arah baca Arab (`transformOrigin: 'right center'`, `scaleX: 0 -> 1`).
  * **Dilarang** memakai efek *zoom-pan* berlebihan pada SS kitab agar huruf Arab hasil scan tetap tajam dan mudah dibaca di layar ponsel.

### 3.3. Aset Bersama & Pemetaan SFX (`public/`)
* **Background (Wajib):** Gunakan `public/images/bg_kertas_kosong.jpg` (`576×1024`, tekstur kertas krem hangat yang sudah ada di proyek, `objectFit: 'cover'`). Dilarang memakai latar polos.
* **Watermark (Wajib):** Pasang logo monogram **MN** (`public/images/watermark-mn-dark.png`, `513×484`) sebagai *overlay* tetap di sudut **kanan bawah** (di dalam *safe zone*, lebar `65px–75px`, opasitas `0.75`) dari `frame 0` sampai akhir video.
* **Pemetaan SFX Aktual (`public/audio/sfx/` — volume lembut `0.15`–`0.25`):**
  * `whoosh.wav` (`volume: 0.15`): pergantian antar scene dan animasi masuk `<KitabReferenceCard />`.
  * `pop.wav` (`volume: 0.20`): kemunculan node cabang tasyjir di Scene 1, 4, dan 5.
  * `cling.wav` (`volume: 0.15`): kemunculan *steady highlighter* RTL pada ayat/hadis dan *mahal syahid* SS kitab.
  * `centang.wav` (`volume: 0.20`): kemunculan badge `WAJIB HIJRIAH` / `BOLEH & SAH` di Scene 5 serta 4 poin ceklis di Scene 8.
  * `tetot.wav` (`volume: 0.15`, opsional): animasi coretan tanggal `5–14 Okt` di Scene 2 dan badge `HARAM (Tasyabbuh)` di Scene 6; boleh dilewati jika dirasa kurang menyatu dengan nuansa tenang.

---

## 4. Sistem Desain (Minimalis Editorial)
* **Palet Warna:**
  * Primer (teks utama, garis ilustrasi, bingkai): `#1E2A24` (dark charcoal green).
  * Aksen (cabang tasyjir, nomor urut, sorotan kata kunci, highlighter): `#B38B4D` (muted antique gold).
  * Status hukum (halus pada badge tasyjir): `#3A5A40` (hijau zaitun redup untuk *Boleh/Wajib Hijriah*) dan `#8C3B32` (merah bata redup untuk *Haram/Tasyabbuh*).
* **Tipografi:**
  * Teks Arab (ayat & hadis): Font `@remotion/google-fonts/Amiri`, rata tengah, `direction: 'rtl'`, `unicodeBidi: 'isolate'`, harakat utuh dan tajam, ukuran besar (`44px–54px`), `lineHeight: 1.85`. Gunakan *steady highlighter* lembut tanpa *zoom-pan*.
  * Teks Indonesia (judul, node tasyjir, subtitle): `@remotion/google-fonts/PlusJakartaSans` atau `Inter`.
  * Pertahankan huruf kecil untuk gelar (`a.s.`, `r.a.`, `saw.` / `ﷺ`) — jangan gunakan `textTransform: 'uppercase'` pada label yang memuat gelar.
* **Progressive Subtitle:**
  * Posisi rendah di area bawah (jarak dari tepi bawah `200px–240px`) agar tidak bertabrakan dengan ilustrasi, tasyjir, `<KitabReferenceCard />`, maupun UI Shorts/Reels.
  * Muncul per frasa pendek (3–5 kata) sinkron dengan `transcript.json`; kata kunci penting ditebalkan dan diberi warna `#B38B4D`.
  * **Otomatis disembunyikan saat segmen bacaan ayat/hadis Arab berlangsung** (cukup tampilkan `<ArabicVerseBox />` berharakat penuh di tengah).
* **Transisi Antar Scene:** Gunakan *cross-fade* / *fade-out* lembut berbasis `interpolate` dengan `extrapolateLeft/Right: 'clamp'` agar tidak pernah terjadi kilatan putih (*white flash*).

---

## 5. Peta Scene Lengkap (9 Scene)

### Scene 0 — Hook & Judul Utama
* **Segmen Narasi:** *"Hampir setiap hari kita melihat kalender Masehi... Yuk, kita telusuri pelan-pelan."*
* **Visual (SVG):**
  * Header kecil: `SEJARAH & FIKIH • PENANGGALAN`.
  * Kartu kalender minimalis `1 JAN` yang bergeser lembut menjadi judul utama **"Sejarah Tahun Masehi & Sikap Islam"** dengan garis aksen emas `#B38B4D`.

### Scene 1 — Akar Romawi & Kalender Julian
* **Segmen Narasi:** *"Kalender Masehi yang kita pakai hari ini... penomoran tahun satu Masehi."*
* **Visual (SVG ref `01_romawi_julian.png` + Mini-Tasyjir):**
  * Ilustrasi SVG jam matahari Romawi, gulungan batu, dan matahari emas.
  * Alur tasyjir bertahap di bawahnya: `Romawi Kuno` ──▶ `Julius Caesar (45 SM • 365,25 hari)` ──▶ `Dionysius Exiguus (532 M • Tahun 1 M)`.

### Scene 2 — Selisih 11 Menit & Koreksi Paus Gregorius XIII
* **Segmen Narasi:** *"Nah, masalah mulai muncul... Kalender Gregorian."*
* **Visual (SVG ref `02_koreksi_orbit.png` + Animasi Lompatan Tanggal):**
  * Ilustrasi SVG bola armilari & orbit bumi mengelilingi matahari.
  * Jalur data ringkas: `+11 menit/tahun` ──▶ `Tumpuk 10 hari` ──▶ `Ekuinoks 21 Mar mundur ke 11 Mar`.
  * Kartu animasi Oktober 1582: `Kamis, 4 Okt` ──▶ *(Coret 5–14 Okt)* ──▶ `Jumat, 15 Okt 1582` + catatan `Kabisat Abad ÷ 400`.

### Scene 3 — Mengapa 1 Januari Bukan Hari Lahir Nabi Isa a.s.?
* **Segmen Narasi:** *"Lalu, benarkah satu Januari... dalil yang kuat."*
* **Visual (Teks Arab + SVG ref `03_kurma_ruthab.png` + Kitab Card):**
  * Label: `QS. MARYAM: 25`
  * Teks Arab (`Amiri`, sembunyikan subtitle bawah saat dibacakan):
    `وَهُزِّي إِلَيْكِ بِجِذْعِ النَّخْلَةِ تُسَاقِطْ عَلَيْكِ رُطَبًا جَنِيًّا`
  * Ilustrasi SVG pohon kurma dengan buah *ruthab* emas jatuh ke tepi aliran air + perbandingan `1 Jan = Awal Senat Romawi` vs `Panen Ruthab = Musim Panas (Agu–Sep)`.
  * Saat narator menyebut Syaikh Al-Maraghi, munculkan `<KitabReferenceCard />` untuk `sampul_maraghi.jpg` + `ss_maraghi_16_45.png` (label: `Tafsir Al-Maraghi, Juz 16, Hlm. 45`).

### Scene 4 — Lahirnya Kalender Hijriah
* **Segmen Narasi:** *"Lalu, kenapa Islam punya kalender sendiri... dimulai dari bulan Muharram."*
* **Visual (Teks Arab + SVG ref `04_hilal_hijriah.png` + Kitab Card):**
  * Label: `QS. AT-TAUBAH: 36`
  * Teks Arab (`Amiri`, sembunyikan subtitle bawah saat dibacakan):
    `إِنَّ عِدَّةَ الشُّهُورِ عِندَ اللَّهِ اثْنَا عَشَرَ شَهْرًا فِي كِتَابِ اللَّهِ`
  * Ilustrasi SVG hilal emas di atas siluet masjid Madinah + alur `Musyawarah Umar r.a.` ──▶ `Patokan Hijrah` ──▶ `1 Muharram`.
  * Saat narator menyebut musyawarah Khalifah Umar r.a., tampilkan `<KitabReferenceCard />` untuk `sampul_fathul_bari.jpg` + `ss_fathul_bari_11_511.png` (label: `Fath Al-Bari, Juz 11, Hlm. 511–512`).

### Scene 5 — Pohon Tasyjir Fikih (Ibadah vs Muamalah)
* **Segmen Narasi:** *"Nah, pertanyaan yang paling sering muncul... hitungannya jelas dan terukur."*
* **Visual (Full Programmatic SVG Tasyjir + 2 Kitab Card):**
  * Node Induk: **`Hukum Kalender Masehi`** *(Mazhab Syafi'i)*
  * Cabang Kiri: **`Ranah Ibadah`** ──▶ *Puasa, Haji, Zakat, Iddah* ──▶ Badge **`WAJIB HIJRIAH`** (`#3A5A40`)
  * Cabang Kanan: **`Ranah Muamalah`** ──▶ *Administrasi, Kerja, Bisnis* ──▶ Badge **`BOLEH & SAH`** (`#3A5A40`)
  * Saat nama Imam An-Nawawi dan Imam Ar-Ramli disebut, tampilkan secara bergantian (atau berdampingan rapi di bawah cabang tasyjir) `<KitabReferenceCard />` untuk `sampul_majmu.jpg` + `ss_majmu_12_187.png` dan `sampul_nihayah.jpg` + `ss_nihayah_4_191.png`.

### Scene 6 — Garis Batas Tasyabbuh
* **Segmen Narasi:** *"Namun, ada satu garis batas... itulah yang harus dihindari."*
* **Visual (Teks Arab + SVG ref `05_batas_tasyabbuh.png` + Kitab Card):**
  * Label: `HR. ABU DAWUD`
  * Teks Arab (`Amiri`, sembunyikan subtitle bawah saat dibacakan):
    `مَنْ تَشَبَّهَ بِقَوْمٍ فَهُوَ مِنْهُمْ`
  * Ilustrasi SVG timbangan keadilan & kompas klasik + pemisah tegas: `Administrasi & Teknis (Mubah)` **|** `Ritual & Syiar Agama Lain (Haram)`.
  * Saat nama Syaikh Ibrahim Al-Bajuri disebut, tampilkan `<KitabReferenceCard />` untuk `sampul_bajuri.jpg` + `ss_bajuri_2_234.png`.

### Scene 7 — Peluang Emas Ibadah di Waktu Orang Lain Lalai
* **Segmen Narasi:** *"Justru, di momen-momen pergantian tahun... tertolaknya musibah."*
* **Visual (Teks Arab + SVG ref `06_ibadah_malam.png` + Kitab Card):**
  * Label: `HR. MUSLIM`
  * Teks Arab (`Amiri`, sembunyikan subtitle bawah saat dibacakan):
    `الْعِبَادَةُ فِي الْهَرْجِ كَهِجْرَةٍ إِلَيَّ`
  * Ilustrasi SVG lentera bercahaya, mushaf di atas rehal, tasbih, dan bulan sabit.
  * 3 node ringkas: `Dicintai Allah` • `Menjaga Ikhlas` • `Penolak Musibah`.
  * Saat nama Ibnu Rajab Al-Hanbali dan *Latha'if Al-Ma'arif* disebut, tampilkan `<KitabReferenceCard />` untuk `sampul_lathaif.jpg` + `ss_lathaif_52.png`.

### Scene 8 — Ending Card (Ringkasan & Barisan Sampul Kitab)
* **Segmen Narasi:** *"Jadi, yuk kita sikapi dengan bijak... semakin dekat kepada Allah."*
* **Visual (SVG Ringkasan + Miniatur 6 Sampul Kitab):**
  * 4 poin ringkasan vertikal dengan ikon centang emas `#B38B4D`:
    1. Pakai Masehi sebatas administrasi & muamalah
    2. Jaga kalender Hijriah untuk seluruh ibadah
    3. Hindari *tasyabbuh* & hura-hura
    4. Hidupkan waktu lalai dengan zikir & ketaatan
  * Barisan horizontal rapi 6 miniatur sampul kitab (opsional: 7 bersama `sampul_muslim.jpg`) di atas footer rujukan tipis.

---

## 6. Struktur Folder Proyek
```text
public/audio/
└── tahun baru.wav             # Audio utama asli (378,47 dtk, tidak diubah)

public/sejarah-masehi/
├── transcript.json            # Dibuat di langkah awal via transcribe.py
└── kitab/
    ├── sampul_maraghi.jpg     # ✅ 417×587
    ├── ss_maraghi_16_45.png   # ✅ 450×1024 (crop via scan.cjs)
    ├── sampul_fathul_bari.jpg # ✅ 330×475
    ├── ss_fathul_bari_11_511.png # ✅ 450×1024 (crop via scan.cjs)
    ├── sampul_majmu.jpg       # ✅ 500×736
    ├── ss_majmu_12_187.png    # ✅ 450×1024 (crop via scan.cjs)
    ├── sampul_nihayah.jpg     # ✅ 297×448
    ├── ss_nihayah_4_191.png   # ✅ 450×1024 (crop via scan.cjs)
    ├── sampul_bajuri.jpg      # ✅ 721×1024
    ├── ss_bajuri_2_234.png    # ✅ 450×1024 (crop via scan.cjs)
    ├── sampul_lathaif.jpg     # ✅ 387×516
    ├── ss_lathaif_52.png      # ✅ 450×1024 (crop via scan.cjs)
    └── sampul_muslim.jpg      # ✅ 250×352 (opsional untuk Scene 7)

src/videos/SejarahMasehi/
├── PRD.md
├── index.tsx                  # Komposisi utama SejarahMasehi
├── constants.ts               # Warna, timing scene, daftar kitab & SFX
├── components/
│   ├── KitabReferenceCard.tsx # Sampul + SS kitab + RTL steady highlighter
│   ├── ProgressiveSubtitle.tsx
│   ├── ArabicVerseBox.tsx
│   └── TasyjirTree.tsx        # Animasi cabang garis SVG (strokeDashoffset)
├── svg/
│   ├── RomawiJulianSvg.tsx
│   ├── KoreksiOrbitSvg.tsx
│   ├── KurmaRuthabSvg.tsx
│   ├── HilalHijriahSvg.tsx
│   ├── BatasTasyabbuhSvg.tsx
│   └── IbadahMalamSvg.tsx
├── scenes/
│   ├── Scene0Hook.tsx
│   ├── Scene1Romawi.tsx
│   ├── Scene2Gregorius.tsx
│   ├── Scene3Kurma.tsx
│   ├── Scene4Hijriah.tsx
│   ├── Scene5TasyjirFikih.tsx
│   ├── Scene6Tasyabbuh.tsx
│   ├── Scene7IbadahLalai.tsx
│   └── Scene8Ending.tsx
└── references/                # ✅ 6 gambar referensi monoline (tidak di-bundle)
    ├── 01_romawi_julian.png
    ├── 02_koreksi_orbit.png
    ├── 03_kurma_ruthab.png
    ├── 04_hilal_hijriah.png
    ├── 05_batas_tasyabbuh.png
    └── 06_ibadah_malam.png
```
