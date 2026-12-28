---
name: remotion-kajian-kitab
description: Panduan membuat video edukasi vertikal Remotion (1080×1920) bertema kajian Islam, akidah, dan hadis yang menampilkan scan ibarot kitab asli (crop rapat, tajam, lebar hampir full-width), animasi cover kitab mengecil ke atas lalu transisi keluar ibarot, efek stabilo kuning kanan-ke-kiri, dan pemilihan ilustrasi variatif dari seluruh folder public/images/. Gunakan saat pengguna meminta membuat video kajian/dalil/kitab dari file audio dan screenshot halaman atau sampul kitab.
---
# Remotion Kajian Kitab (Cover Kitab → Ibarot Tajam + Stabilo RTL)

Gunakan skill ini saat membuat video edukasi vertikal (Reels/Shorts/TikTok, `1080×1920`, `30 fps`) di repo `Skill-video` dari file audio narasi dan rujukan kitab asli.

## 1. Cari Gambar di Seluruh `public/images/` (Jangan Terpaku Satu Folder)
- **Wajib** telusuri **seluruh** subfolder di `public/images/` (mis. `hijrah/`, `bilal/part1..part5/`, `ammar/`, `hushun/`, serta file root `public/images/`).
- Pilih ilustrasi yang paling **relevan secara naratif** dan **variatif** untuk tiap adegan (mis. tenda/kambing untuk kisah jamuan, pasukan di lembah untuk kisah perang, suasana kota Madinah untuk riwayat di Madinah, bekal unta untuk perjalanan, matahari terbit di oasis untuk penutup).
- Pertahankan opacity gambar latar cukup terlihat (`~0.88` untuk adegan ilustrasi, `~0.55` untuk adegan scan kitab) dengan lapisan krem tipis (`rgba(245, 239, 230, 0.24–0.52)`) agar ilustrasi tetap hidup dan teks tetap tajam terbaca.

## 2. Olah Scan Halaman Kitab Asli (Crop Rapat, Tajam & Lebar)
Saat pengguna mengunggah tangkapan layar halaman kitab (mis. dari aplikasi PDF / browser):
1. **Buang seluruh UI/chrome browser dan pinggiran putih berlebih.** Potong (*crop*) rapat langsung ke paragraf *ibarot* inti (+ sedikit judul bab bila relevan).
2. **Pertajam tulisan Arab** menggunakan Python Pillow sebelum disimpan ke `public/images/<nama>/`:
   ```python
   from PIL import Image, ImageEnhance, ImageFilter

   im = Image.open(src).convert("L")
   w, h = im.size
   crop = im.crop((int(w * l), int(h * t), int(w * r), int(h * b)))
   crop = ImageEnhance.Contrast(crop).enhance(2.0)
   crop = crop.resize((crop.width * 3, crop.height * 3), Image.Resampling.LANCZOS)
   crop = crop.filter(ImageFilter.UnsharpMask(radius=1.4, percent=170, threshold=3))
   crop.convert("RGB").save(dst, quality=95)
   ```
3. **Verifikasi visual** hasil crop dengan `view_file` agar tidak ada huruf Arab yang terpotong di tepi kiri, kanan, atas, atau bawah.
4. **Perlebar tampilan kartu *ibarot*** hampir selebar kanvas `1080px`:
   - Margin kiri/kanan kecil (`left: 44, right: 44`).
   - `width: "100%"`, `maxWidth: 988`, padding tipis (`22px 18px 18px`).

## 3. Animasi Cover Kitab → Mengecil ke Atas → Transisi Keluar *Ibarot*
Saat narator menyebut kitab rujukan (mis. *Fath al-Bari* atau *Syarah Shahih Muslim*) dan foto sampul kitab tersedia:
1. **Fase Masuk (`0–14 frame`)**: Sampul kitab muncul tegas di tengah layar (`scale: 0.82 → 1.0`, bingkai emas `#D4B475`, bayangan dalam).
2. **Fase Mengecil ke Atas (`38–62 frame`)**: Sampul kitab **mengecil dan bergeser ke atas** (`scale: 1.0 → 0.34`, `translateY: 0 → -360px` atau `-395px` jika ada kartu kutipan Arab di bawahnya) menggunakan `Easing.inOut(Easing.cubic)`.
3. **Fase Keluar *Ibarot* (`48–68 frame`)**: Kartu scan *ibarot* (dan kartu kutipan Arab jika ada) meluncur muncul tepat di bawah sampul (`opacity: 0 → 1`, `translateY: 44 → 0`, `scale: 0.92 → 1.0`).

## 4. Efek Stabilo Kuning Kanan-ke-Kiri (`RTL`)
- Bungkus `<Img>` *ibarot* dalam `<div style={{ position: "relative", width: "100%", overflow: "hidden", backgroundColor: "#FFFFFF" }}>`.
- Tambahkan layer highlight per baris/frasa target dengan posisi persentase (`top`, `height`, `left`, `width`):
  - Warna stabilo: `rgba(255, 224, 61, 0.56)`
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
- **Subtitle**: Gunakan komponen `<Subtitle />` di zona aman bawah, selaras dengan transkrip audio.
- **Progress bar**: Garis tipis `height: 8` warna `#B85D43` di tepi atas.
- **Watermark wajib**: `<WatermarkOverlay tone="light-bg" opacity={0.35} />` di layer paling atas `<AbsoluteFill>`.

## 6. Alur Audio, Validasi & Render
1. Dengarkan/transkripsi audio asli (jangan hapus atau ubah file audio asli; salin ke nama bersih bila perlu).
2. Hitung durasi otomatis di `src/Root.tsx` menggunakan `calculateMetadata` + `getWavDurationInSeconds`.
3. Pisahkan file komposisi baru (jangan menimpa atau menghapus komposisi/workflow lama).
4. Jalankan `npx tsc --noEmit` dan pastikan **0 error**.
5. Commit & push ke branch `main`, lalu picu GitHub Actions workflow render MP4 (`gh workflow run ...`) dan bagikan tautan run/artifact kepada pengguna.
