# Animasi karakter SVG untuk video edukasi 2D

Usulan pelengkap 2d-edukasi.md di Skill-video, cabang main. Dokumen ini menentukan perilaku animasi yang akan dibuat di Remotion. Contoh waktu dan sudut adalah titik awal untuk uji visual.

## 1. Sasaran uji pertama

Buat adegan 12 detik dengan dua tokoh, satu jam dinding dan satu buku catatan. Penonton harus dapat mengenali siapa yang berbicara, ke mana ia melihat dan benda apa yang ia maksud meski audio dimatikan. Gunakan gaya editorial, palet dan tipografi PRD induk. Uji pada 1080 × 1920, 30 fps, 360 frame. Untuk episode penuh, ikuti rekaman final dan sepakati pemotongan jika melampaui target 60 detik.

## 2. Contoh adegan Tahun Baru

Dialog berikut merupakan contoh untuk menguji gerak. Sesuaikan tanda waktu dengan rekaman yang dipilih sebelum produksi.

| Detik | Gambar dan dialog | Gerak yang terlihat |
|---|---|---|
| 0–2 | Jam dinding mendekati pukul dua belas. Terdengar suara A, “Sudah mau ganti tahun?” | Jarum detik melangkah tiap 30 frame. Kamera membuka ke dua tokoh. |
| 2–5 | A bertanya, “Kamu bikin target apa?” | Mata A beralih dari jam ke B, lalu kepala mengikuti. Telapak tangan A terbuka ke arah B. |
| 5–9 | B menjawab, “Aku mau baca dua halaman setiap habis Subuh.” | B melirik buku lalu menunjuknya tepat pada kata “halaman”. A menutup mulut dan mengangguk sekali. |
| 9–12 | A bertanya, “Kalau kamu, mau mulai dari apa?” | A menatap kamera. B menarik tangan. Tahan komposisi akhir selama 15 frame jika suara sudah selesai. |

Tempatkan jam di tengah atas, wajah di sepertiga kiri dan kanan, serta buku di antara keduanya. Sisakan bidang teks di bawah buku. Batas elemen penting adalah x 80–1000 dan y 160–1640. Uji dalam tampilan 360 × 640 agar telunjuk dan judul buku tetap mudah dibedakan.

## 3. Gambar dan susunan karakter

- Gambar acuan tiap tokoh memuat pose depan, tiga perempat dan samping. Kunci proporsi wajah, bentuk kerudung atau peci, warna pakaian dan ketebalan garis. Saat berubah sudut, pakai gambar sudut yang sesuai agar hidung dan telinga ikut berubah.
- Pakai SVG langsung di JSX untuk bagian yang bergerak. SVG eksternal cukup untuk properti statis. PNG transparan tetap boleh untuk tekstur atau aset lama yang sudah dipisah.
- Urutan dari belakang ke depan untuk pose tiga perempat adalah lengan jauh, kaki jauh, kaki dekat, badan, leher, kepala, penutup kepala depan dan lengan dekat. Jika tangan memegang buku, letakkan telapak di belakang buku dan jari di depannya.
- Kelompokkan kepala, alis kiri dan kanan, bola mata, kelopak, pupil, hidung serta mulut secara terpisah. Potong pupil dengan clipPath mengikuti bukaan mata. Awali ID setiap mask, gradient dan clipPath dengan ID tokoh dan kemunculannya di adegan.
- Tambahkan detail yang terbaca saat kamera dekat, seperti lipatan kain di siku, jahitan manset, bayangan di bawah dagu dan ruas ibu jari. Pada gambar jauh, hilangkan detail yang bergetar atau menyatu saat dikecilkan.

## 4. Sendi dan kontak

Gunakan satuan lokal SVG. Titik (0,0) tiap bagian berada di sendi pangkal. Geser ke posisi sendi induk, lalu putar kelompok anak. Contoh berikut memakai panjang lengan atas 110 dan lengan bawah 95 satuan.

```tsx
<g transform={`translate(72 35) rotate(${shoulder})`}>
  <UpperArm />
  <g transform={`translate(0 110) rotate(${elbow})`}>
    <Forearm />
    <g transform={`translate(0 95) rotate(${wrist})`}>
      <Hand pose="point" />
    </g>
  </g>
</g>
```

Bentuk ujung lengan saling menutup di siku. Periksa pose tekuk maksimum dengan latar kontras. Untuk menunjuk, tentukan posisi ujung jari pada buku di koordinat adegan, ubah ke koordinat badan, lalu sesuaikan bahu dan siku. Bila target di luar jangkauan, dekatkan badan atau pindahkan buku. Pertahankan panjang tulang.

| Bagian | Titik putar dan perilaku |
|---|---|
| Kepala | Pangkal leher. Anggukan awal 4–8°, lalu kembali dengan perlambatan. |
| Lengan | Bahu membawa siku dan pergelangan. Tangan menyusul 2–3 frame setelah lengan mulai bergerak. |
| Jari | Siapkan pose santai, terbuka, menunjuk dan menggenggam. Ganti pose saat bergerak menuju target. |
| Kaki | Panggul membawa lutut dan pergelangan. Saat bertumpu, kunci telapak pada posisi lantai. |
| Kain | Ujung kain mengikuti badan dengan jeda 2–4 frame. Batasi ayunan agar tidak menembus lengan. |

## 5. Wajah dan suara

1. Siapkan audio final dan tandai awal serta akhir ucapan masing-masing tokoh. Simpan waktu dalam milidetik. Untuk setiap batas gunakan round(ms × fps / 1000), dengan akhir interval eksklusif.
2. Buat bentuk mulut diam, rapat M/B/P, terbuka A, melebar I/E, membulat O/U, serta bibir bawah menyentuh gigi untuk F/V. Gunakan penanda bunyi bila tersedia. Jika hanya ada waktu per kata, gunakan intensitas audio untuk bukaan kasar dan koreksi kata yang terlihat jelas secara manual.
3. Saat tidak berbicara, kembalikan wajah ke ekspresi mendengar. Jika kedua suara bertumpuk, gunakan penanda terpisah. Untuk narasi di luar layar, biarkan mulut kedua tokoh diam.
4. Gerakkan pupil 2–4 frame sebelum kepala. Satu kedipan awal dapat memakai 2 frame menutup, 1 tertutup dan 3 membuka. Atur jadwal berbeda untuk setiap tokoh. Saat terkejut, naikkan alis dan buka mata sebelum respons verbal.
5. Tampilkan subtitle mengikuti kata yang terdengar, maksimal dua baris. Untuk efek per huruf, selesaikan kata sebelum kata berikut mulai. Tampilkan kata Arab secara utuh dengan Amiri dan arah RTL agar sambungan huruf terjaga.

## 6. Data dan implementasi Remotion

Contoh penanda lokal untuk bagian jawaban B. Angka ini ilustratif dan perlu disesuaikan setelah rekaman tersedia.

```json
{
  "speaker": "B",
  "startMs": 5000,
  "endMs": 9000,
  "text": "Aku mau baca dua halaman setiap habis Subuh.",
  "cues": [
    {"atMs": 5900, "action": "look", "target": "book"},
    {"atMs": 6200, "action": "reach", "target": "book"},
    {"atMs": 6600, "action": "point", "target": "book"},
    {"atMs": 7400, "action": "release", "target": "book"}
  ]
}
```

- Pisahkan komponen Character, Face, Arm, Hand dan Props dari data pose. Komponen adegan mengatur kamera dan posisi tokoh. Simpan perubahan ekspresi, arah mata dan gestur sebagai jalur waktu terpisah.
- Gunakan useCurrentFrame dan useVideoConfig. Jika memakai Sequence, konversikan waktu terhadap awal adegan satu kali. Hitung pose dari frame saat ini agar lompat langsung ke frame tertentu menghasilkan gambar yang sama.
- Gunakan interpolasi terbatas pada awal dan akhir gerak. Untuk gerak menunjuk, tahan kontak dari frame 198 sampai 221. Mulai tarik tangan pada frame 222. Gerakkan kamera bersama seluruh dunia adegan dan pertahankan teks pada lapisan layar.
- Hindari Math.random saat render. Tetapkan waktu kedip dan gerak kecil dalam data agar hasil dapat diulang.

## 7. Syarat lulus uji

- [ ] Render cuplikan H.264 sepanjang 360 frame. Periksa frame 0, 59, 60, 149, 150, 197, 198, 221, 222, 269, 270 dan 359.
- [ ] Saat menunjuk, jarak ujung jari ke titik sasaran maksimal 6 piksel pada video 1080p. Tidak ada celah siku atau jari menembus buku.
- [ ] Periksa awal dan akhir setiap giliran bicara pada kecepatan 0,5×. Target selisih gerak mulut dan suara maksimal 2 frame. Periksa juga penutupan bibir saat M/B/P.
- [ ] Putar tanpa suara. Pastikan penonton bisa membedakan pembicara, pendengar dan sasaran gerak.
- [ ] Periksa tampilan ponsel. Wajah, tangan yang menunjuk, buku dan subtitle tidak saling menutupi. Teks Arab tetap tersambung.
- [ ] Render frame 198 dua kali, langsung dan dalam rangkaian. Posisi serta ekspresi harus sama. Catat koreksi per frame sebelum melanjutkan ke episode penuh.

## 8. Identitas pembicara dan arah pandang

Pada contoh Tahun Baru, A adalah santri berbaju hijau dengan peci hitam. B adalah santri berbaju merah dengan kacamata. Pertahankan ID tokoh sekalipun posisi layar bertukar atau kamera berpindah. Untuk episode lain, tetapkan pasangan ID dan ciri tokoh sebelum membuat penanda dialog.

| Frame pada 30 fps, termasuk kedua batas | Tokoh dan dialog | Respons lawan bicara |
|---|---|---|
| 0–59 | A melihat jam lalu bertanya, “Sudah mau ganti tahun?” | B memperhatikan A. |
| 60–149 | A menoleh ke B, “Kamu bikin target apa?” | B mendengarkan dengan bibir tertutup. |
| 150–269 | B menjawab, “Aku mau baca dua halaman setiap habis Subuh.” | A menutup mulut dan mengangguk. Setelah B selesai, A mulai mengalihkan pandangan ke kamera. |
| 270–359 | A menatap kamera sejak awal kata “Kalau” dan bertanya, “Kalau kamu, mau mulai dari apa?” | B tersenyum dengan bibir tertutup sepanjang pertanyaan. |

Rentang di tabel menunjukkan giliran dalam storyboard. Bibir hanya membentuk bunyi pada bagian yang diucapkan. Jika rekaman mengubah waktu pergantian, geser penanda gerak dan subtitle bersama suara. Pertahankan A sebagai pembicara penutup.

## 9. Sinkronisasi mulut, suara dan subtitle

1. Simpan satu catatan untuk setiap ucapan yang memuat ID ucapan, ID pembicara, waktu mulai dan selesai, kata beserta waktunya, serta penanda bentuk bibir. Gunakan catatan yang sama untuk memilih tokoh, menyorot kata dan mengatur tatapan. Pisahkan dua bagian subtitle dari satu kalimat tanpa mengganti ID pembicara.
2. Hitung waktu dalam frame satu kali sesuai bagian 5. Setiap interval mencakup awal dan mengecualikan akhir. Pada setiap frame, pilih hanya penanda milik tokoh yang sedang digambar. Jika penanda kosong atau berada di luar giliran, kembalikan bibir ke posisi istirahat. Jangan meneruskan bentuk mulut terakhir ke tokoh berikutnya.
3. Saat jeda antarklausa, pertahankan ekspresi wajah tanpa gerak mengunyah. Pendengar boleh tersenyum, berkedip atau mengangguk. Kunci bukaan bibir pendengar di nol. Jangan gunakan kedipan, anggukan, efek suara, musik atau durasi tampil subtitle untuk memicu mulut.
4. Ikuti bunyi yang terdengar. Untuk “kamu”, buka pada /a/, rapatkan kedua bibir pada /m/, lalu bulatkan pada /u/. Untuk “apa”, tutup bibir pada /p/ di antara dua /a/. Pertahankan penutupan meski interpolasi gerak atau intensitas suara di sekitarnya tinggi.
5. Bila audio belum tersedia, tandai suku kata dan jeda secara manual untuk pratinjau. Hindari siklus buka-tutup berulang. Setelah audio tersedia, cocokkan penanda dengan rekaman setiap tokoh. Tandai sinkronisasi audio sebagai belum diuji sampai rekaman dan render diperiksa bersama.
6. Jika dua tokoh sengaja berbicara bersamaan, catat bagian yang tumpang tindih secara eksplisit dan gunakan jalur suara masing-masing. Dalam contoh Tahun Baru tidak ada dialog bersamaan. Jika ID tidak dikenal atau dua giliran bertabrakan tanpa penanda, laporkan ID ucapan dan frame bermasalah sebelum render final.

## 10. Uji tambahan sebelum persetujuan

- [ ] Periksa seluruh 360 frame. Jumlah frame dengan kedua mulut berbicara bersamaan harus nol. Saat jeda, kedua mulut beristirahat.
- [ ] Bandingkan frame 149/150 dan 269/270. Pastikan tokoh sebelumnya sudah berhenti berbicara. Tokoh berikutnya mulai sesuai bunyi pertamanya.
- [ ] Putar ulang bagian “Kalau kamu” tanpa suara dan tanpa subtitle. Pastikan A sudah menatap penonton, artikulasinya terbaca dan bibir B tetap tertutup. Periksa penutupan /m/ pada “kamu” dan /p/ pada “apa” pada kecepatan 0,5×.
- [ ] Uji rekaman final dengan suara. Ukur selisih gerak bibir terhadap awal dan akhir bunyi, maksimal dua frame sesuai bagian 7. Jika meleset, koreksi penanda ucapan yang terdampak dan periksa ulang dua giliran di sekitarnya.
- [ ] Setelah perubahan durasi, pemotongan audio atau perpindahan kamera, ulangi uji pergantian pembicara. Rekam hasil per ucapan sebagai lulus, gagal atau belum diuji.

## 11. Latar luar ruang yang luas

Contoh adegan mandiri ini mengikuti seorang santri mengendarai sepeda motor menuju masjid selepas hujan menjelang Subuh. Durasi uji 15 detik pada 30 fps. Adegan ini dapat digunakan terpisah dari dialog Tahun Baru. Pertahankan gaya gambar, proporsi dan identitas tokoh dari bagian sebelumnya.

### Tata ruang

Buat panorama sepanjang tiga lebar layar sebagai titik awal. Pada proyek vertikal 1080 × 1920, siapkan area gambar 3240 × 1920 dengan tambahan ruang di tepi untuk gerak kamera. Tampilkan sebagian panorama melalui kamera vertikal. Sisakan ruang di depan motor agar penonton melihat tujuan perjalanannya.

| Bidang | Isi gambar | Gerakan saat kamera mengikuti motor ke kanan |
|---|---|---|
| Sangat jauh | Langit biru tua yang mulai terang, awan tipis, bukit | Hampir diam. Awan bergeser perlahan. |
| Jauh | Atap kampung, menara, kubah dan pepohonan di balik masjid | Bergeser pelan. Menara tetap terlihat sebagai penanda arah. |
| Tengah | Rumah, pagar, gang kecil, tiang listrik, pohon dan lampu jalan | Bergeser sesuai posisi sepanjang jalan. Bukaan di antara pohon memperlihatkan halaman masjid. |
| Jalan | Aspal lembap, tambalan, bahu jalan, selokan, motor dan genangan | Ban, bayangan dan permukaan jalan memakai koordinat yang sama. |
| Dekat | Rumpun rumput, batu, daun basah dan sebagian batang pohon | Melintas lebih cepat di tepi gambar. Jaga wajah, roda dan arah perjalanan tetap terbaca. |

Untuk perjalanan menyamping, coba faktor pergeseran kamera 0,05 untuk langit, 0,25 untuk kampung jauh, 0,65 untuk pagar di belakang jalan, 1 untuk jalan dan 1,25 untuk rumput terdekat. Hitung posisi layar dari posisi objek dikurangi perpindahan kamera dikali faktor bidangnya. Terapkan satu transformasi pada objek yang saling menempel. Saat memasuki halaman, gunakan sudut kamera baru agar masjid terlihat lebih dekat dan letak gerbang tetap masuk akal.

### Contoh urutan gambar

| Detik | Kamera dan aksi | Detail yang memperlihatkan gerak |
|---|---|---|
| 0–3 | Pandangan luas dari tepi jalan. Masjid tampak di kanan jauh. Santri berhelm memasuki gambar dari kiri. | Sorot lampu depan menyapu rumput dan aspal sebelum roda terlihat. |
| 3–7 | Kamera mengikuti dari samping. Motor berada sekitar sepertiga kiri layar. | Batang pohon melintas di tepi. Bayangan pengendara berubah arah saat melewati lampu jalan. |
| 7–9 | Kamera rendah di sisi jalan, mengarah ke roda dan genangan dangkal. | Pantulan lampu terputus oleh ban depan. Ban belakang menimbulkan riak kedua. |
| 9–12 | Pandangan tiga perempat dari belakang. Gerbang dan serambi terlihat melalui celah pohon. | Lampu rem menguat. Sorot depan berbelok mengikuti setang menuju halaman. |
| 12–15 | Kamera melambat lalu berhenti di area parkir. Santri berhenti dan menurunkan satu kaki. | Roda berhenti, suspensi kembali tenang, lampu depan padam setelah mesin dimatikan. Cahaya serambi tetap menyala. |

## 12. Motor, pengendara dan kamera

- Pisahkan roda, pelek, jari-jari, sepatbor, garpu depan, rangka, jok, setang, spion, knalpot, lampu dan pengendara. Putar setiap roda pada porosnya. Pertahankan posisi sepatbor terhadap garpu.
- Untuk tampak samping, sudut putaran dalam radian sama dengan jarak tempuh dibagi radius ban. Gunakan satuan yang sama dan arah putar sesuai arah perjalanan. Hitung dari jarak di jalan sebelum pergeseran kamera. Saat dekat, beri satu tanda kecil pada pelek untuk memeriksa selip.
- Pertahankan kedua telapak tangan pada setang, pinggul di jok dan kaki pada pijakan selama berkendara. Gunakan helm dengan tali terpasang. Ketika mengerem, badan sedikit condong dan garpu depan memendek. Saat berhenti, pindahkan beban ke kaki yang menapak.
- Bila melewati tambalan, gerakkan roda depan terlebih dahulu. Roda belakang merespons setelah menempuh jarak antarsumbu. Redam gerak rangka dan kepala. Jangan mengguncang seluruh latar untuk meniru suspensi.
- Saat kamera berganti, cocokkan arah perjalanan, kecepatan, letak lampu dan sisi gerbang. Gunakan ilustrasi tiga perempat untuk tikungan. Jaga garis horizon dan titik hilang jalan konsisten dalam satu pengambilan gambar.

## 13. Cahaya lampu dan bayangan

Gunakan cahaya langit yang sejuk sebagai dasar, lampu jalan kuning hangat dan cahaya lembut dari serambi. Sisakan perbedaan terang antara sumber cahaya, benda yang tersinari dan lingkungan agar detail dinding, pakaian serta daun tetap terlihat.

| Sumber | Penerapan SVG | Perubahan selama adegan |
|---|---|---|
| Lampu jalan | Inti terang kecil, lingkar cahaya dengan radialGradient dan elips lembut pada aspal | Tiang dan bidang terang tetap di lokasi yang sama. Wajah, helm dan bahu menjadi lebih terang saat melintas. |
| Lampu depan | Gradien memanjang mengikuti sumbu lampu, dibatasi mask pada jalan dan permukaan yang terkena | Arah mengikuti garpu depan. Sorot memendek saat mencapai tembok dan tertutup oleh benda padat. |
| Lampu belakang | Cahaya merah kecil dan pantulan pendek di aspal basah | Intensitas naik ketika mengerem lalu turun ketika rem dilepas. |
| Masjid | Cahaya dari pintu, jendela dan lampu serambi | Pilar memotong bidang terang. Cahaya menimpa anak tangga, lantai dan sisi motor yang menghadap masjid. |

Pisahkan bayangan sentuh dan bayangan jatuh. Bayangan sentuh paling gelap tepat di bawah kedua ban dan telapak kaki yang menapak. Bayangan jatuh memanjang menjauhi lampu. Saat motor mendekati tiang, bayangan memendek, kemudian memanjang ke sisi lain setelah motor melewatinya. Haluskan perubahan di bawah tiang. Jika dua lampu berdekatan, campurkan dua bayangan dengan bobot sesuai kekuatan cahaya masing-masing. Bayangan pohon dan pagar tetap terikat pada pangkalnya.

## 14. Vegetasi, permukaan basah dan genangan

- **Pohon dan rumput.** Buat variasi pohon peneduh, pisang dan semak di pinggir kampung. Bedakan bentuk tajuk, kerapatan daun dan ukuran rumpun. Kunci akar dan pangkal rumput. Gerakkan ujungnya mengikuti hembusan yang sama dengan sedikit jeda antarrumpun. Sesekali jatuhkan tetes air dari ujung daun.
- **Aspal basah.** Campurkan bagian kusam, bercak lembap dan genangan bertepi tidak beraturan. Gunakan kilau putus-putus pada permukaan kasar. Pada air yang tenang, tampilkan pantulan lampu, tiang, dedaunan atau sebagian motor sesuai sudut pandang.
- **Pantulan.** Buat grup gambar pantulan terpisah. Untuk tampak samping, balik objek terhadap garis kontaknya dengan tanah, lalu potong dengan clipPath berbentuk genangan. Untuk sudut miring, sesuaikan pantulan dengan perspektif jalan. Turunkan kontras dan pecah sorot lampu menjadi garis pendek saat air beriak. Hindari menggandakan teks dan elemen layar.
- **Kontak air.** Picu percikan ketika titik kontak ban memasuki batas genangan. Simpan pusat riak pada posisi benturan di jalan. Setiap ban memicu riaknya sendiri. Perbesar elips riak sambil menurunkan ketebalan dan kepekatannya. Arahkan tetes kecil ke samping dan belakang, lalu turunkan kembali mengikuti gravitasi. Sesuaikan tinggi percikan dengan laju motor dan kedalaman air.
- **Suara bila tersedia.** Selaraskan perubahan suara mesin dengan percepatan, percikan dengan tiap benturan ban, dan bunyi mesin padam dengan saat parkir. Turunkan suara latar saat ada dialog. Bunyi lingkungan tidak boleh menggerakkan bibir tokoh.

## 15. Pemeriksaan adegan luar ruang

- [ ] Putar adegan tanpa suara. Pastikan penonton dapat mengenali tujuan, arah perjalanan, saat motor mengerem dan saat motor berhenti.
- [ ] Bandingkan tiga frame sebelum, tepat di bawah dan sesudah lampu jalan. Bayangan berubah arah dengan halus, sementara kedua ban tetap menapak.
- [ ] Periksa kontak tiap roda dengan genangan pada kecepatan 0,5×. Riak tidak mendahului ban, pusatnya tetap di jalan dan pantulan tidak melampaui tepi air.
- [ ] Periksa frame sebelum dan sesudah tiap perpindahan kamera. Posisi tangan, helm, gerbang, arah cahaya dan kondisi jalan tetap konsisten.
- [ ] Periksa akhir adegan. Putaran roda berhenti bersamaan dengan laju motor. Setelah lampu depan padam, hilangkan sorot dan pantulannya serta pertahankan cahaya lingkungan.
- [ ] Render uji 450 frame untuk contoh 15 detik pada 30 fps. Periksa tampilan ponsel, terutama siluet pengendara, batas terang lampu dan keterbacaan subtitle. Jika render berat, batasi area filter SVG dan gunakan ulang bentuk daun melalui symbol dan use.
