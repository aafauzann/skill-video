---
name: seri-ammar
description: Gunakan untuk membuat atau merevisi seri video vertikal Ammar bin Yasir (Amar bin Yasir), termasuk lanjutan episode, ilustrasi seri Bilal, subtitle besar, teks Arab satu baris dan kartu Bersambung.
---

# Seri Ammar bin Yasir

Ikuti versi akhir Part 1 dan Part 2. Jika pengguna meminta revisi satu bagian, pertahankan bagian lain dari versi terbaru. Gunakan aturan berikut untuk gaya seri ini.

## Narasi dan sinkronisasi

1. Dahulukan rekaman yang dipilih atau diunggah pengguna. Dengarkan awal, tengah, kutipan Arab dan kalimat terakhir. Periksa durasi dengan ffprobe. Part 1 final memakai **amar 1.wav** sepanjang 142,45 detik, dibuka dengan “Sebelum ada Perang Badar”. Versi 80,91 detik berbeda isi. Part 2 memakai **amar 2.wav** sepanjang 81,35 detik.
2. Buat timeline dari rekaman final. Gunakan waktu per kata Whisper bila tersedia. Jika tidak, dengarkan per potongan dan cocokkan dengan jeda dari FFmpeg silencedetect. Jangan meregangkan timeline rekaman lain.
3. Munculkan frasa pengantar lebih dahulu, lalu kata utama tepat saat diucapkan. Tahan frasa yang sudah diucapkan sampai kalimat berganti. Periksa nama, angka, lafaz Arab, awal dan akhir suara. Pertahankan suara asli sampai suku kata terakhir. Jangan tambahkan musik atau narasi baru tanpa permintaan.

## Ilustrasi dan kontinuitas

- Gunakan 1080 × 1920, 30 fps. Pilih gambar sesuai peristiwa dari unggahan pengguna, public/images/ammar/part1/ dan public/scenes/. Periksa isi gambar sebelum menetapkan tokoh. Gunakan gerak kamera lembut dan transisi silang sekitar 10 frame di jeda narasi.
- Saat tokoh lama kembali, gunakan aset asli. Untuk Bilal, gunakan public/images/bilal/part1/06-iman-tak-tergoyahkan.png dan 02-batu-besar-dada.png sesuai adegan. Untuk Abu Bakar gunakan 07-abu-bakar-melintas.png dari folder yang sama.
- Tambahkan ilustrasi jika adegan belum terwakili. Jadikan gambar yang sudah disetujui sebagai referensi wajah, usia, pakaian, tinta sepia dan cat air hangat. Saat narasi menyebut Rasulullah ﷺ, gunakan suasana tempat tanpa menggambar sosok beliau.
- Pakai monogram MN asli di kanan bawah melalui src/components/WatermarkOverlay.tsx atau aset MN. Hindari watermark ganda.

## Subtitle besar untuk HP

Acuan berikut memakai piksel desain untuk kanvas 1080 × 1920. Di libass, mulai dengan ukuran ASS sekitar 1,26 kali ukuran desain Plus Jakarta Sans. Ukur ulang hasil render.

| Elemen | Font | Ukuran desain | Warna |
|---|---|---:|---|
| Judul pembuka | Plus Jakarta Sans ExtraBold 800 | 94 | #FFF9EC |
| Label part | Plus Jakarta Sans Bold 700 | 35 | #FDF9F0 |
| Frasa pengantar | Plus Jakarta Sans SemiBold 600 | 60 | #FDF9F0 |
| Kata utama | Plus Jakarta Sans ExtraBold 800 | 91–108 | #F7D36C |
| Rujukan | Plus Jakarta Sans Medium 500 | 32–37 | #FDF9F0 |
| Lafaz Arab | Amiri Bold 700 | sekitar 110 atau ASS 192–194 | #FFF9EC |

- Pertahankan gaya seri Bilal dengan huruf besar versi revisi Ammar. Gunakan gradasi gelap lembut dan bayangan tipis untuk kontras. Tampilkan judul sekitar 2,6 detik dan label part di kiri atas.
- Cari ruang kosong pada awal, tengah dan akhir gerakan kamera. Utamakan kiri atas (x 76) atau kanan atas (x 995, rata kanan). Pusat dua baris sekitar y 260 dan 367. Jika langit lapang gunakan tengah atas. Jika ada kepala, sorban atau objek penting, pindahkan ke bawah sekitar y 1390 dan 1497. Jaga jarak dari antarmuka Shorts. Jangan menempatkan seluruh subtitle di bawah.
- Batasi lebar sekitar 890–910 px. Pecah kalimat panjang pada jeda makna agar font tetap besar. Jangan memindahkan posisi di tengah satu frasa.
- Gunakan Amiri untuk Arab dan simbol ﷺ. Atur RTL, unicode-bidi isolate, letter-spacing 0 dan line-height 1,85–1,9. Periksa harakat, arah tanda baca dan sambungan huruf. Doa pendek tetap satu baris dengan kemunculan bertahap dari kanan. Untuk hadis panjang tampilkan satu frasa per waktu pada baris yang sama. Tampilkan terjemahan ketika dibacakan. Hindari pengulangan dengan transliterasi di bawah.
- Cocokkan redaksi dan sumber dengan suara. Contoh Part 2 menyebut Khabbab dalam riwayat Mujahid. Jangan pasangkan daftar tersebut dengan redaksi Ibnu Mas’ud yang menyebut al-Miqdad. Sampaikan kepada pengguna jika ada perbedaan atau rujukan belum dapat diverifikasi.

## Kartu penutup gaya Bilal

Untuk episode bersambung, mulai transisi silang sekitar 0,32 detik menjelang ajakan terakhir. Biarkan suara berlanjut. Ganti ilustrasi, label part dan subtitle biasa dengan kartu kertas krem bertekstur, lipatan tipis dan monogram MN di kanan bawah. Hindari bingkai hitam. Lihat src/components/bilal/BilalPart1EndCard.tsx sebagai acuan.

Gunakan tinta cokelat tua dan rata tengah. Berikut posisi pusat vertikal dan ukuran ASS pada hasil Part 1.

| Isi | Y | Ukuran ASS |
|---|---:|---|
| Bersambung… | 725 | 84 ExtraBold |
| Like & Subscribe untuk kelanjutan kisah Ammar bin Yasir | 821 | 44 Medium, dua baris |
| Garis pemisah selebar 224 px | 906 | tebal 2 px |
| KITAB SUMBER RUJUKAN | 965 | 33 Bold, jarak huruf 4 |
| Daftar kitab dengan judul tebal dan pengarang lebih ringan | 1037, 1103, 1169 | 39 |

Isi daftar sesuai episode. Part 1 memakai Shahih al-Bukhari no. 3660, As-Sirah an-Nabawiyyah karya Ibnu Hisyam dan Ath-Thabaqat al-Kubra karya Ibnu Sa’ad. Periksa kembali sumber setiap episode. Jika daftar panjang, sesuaikan tata letak dan waktu baca. Pertahankan kartu sekitar dua detik setelah suara selesai, lalu redupkan. Untuk episode terakhir sesuaikan ajakan dengan akhir seri.

## Pemeriksaan akhir

- Periksa pratinjau pada lebar 360 px, terutama kalimat terpanjang, kepala tokoh, harakat, sumber dan penutup. Pastikan renderer memuat bobot Plus Jakarta Sans yang benar dan Amiri Bold.
- Dengarkan awal, pergantian adegan, kutipan Arab dan akhir sambil melihat gambar. Koreksi waktu per frasa bila terlambat.
- Ekspor MP4 H.264, yuv420p, AAC, faststart. Cek resolusi dan durasi audio serta video dengan ffprobe. Jeda akhir kartu boleh membuat video lebih panjang dari narasi. Simpan revisi sebagai berkas baru.
