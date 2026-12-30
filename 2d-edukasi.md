# PRD — Proyek Animasi 2D (Remotion)

## 1. Informasi Proyek
- **Judul Video:** [Judul Proyek / Episode]
- **Tujuan:** Video edukasi animasi 2D vertikal siap tayang (YouTube Shorts / Instagram Reels).
- **Engine:** Remotion (React + TypeScript).
- **Target Output:** `out/final-video.mp4` (codec `h264`).

## 2. Spesifikasi Teknis & Safe Zone
- **Resolusi:** `1080 x 1920` (rasio 9:16).
- **Frame Rate:** `30 fps`.
- **Total Durasi:** `60 detik` (`1800 frames`).
- **Safe Zone (Area Aman Teks & Objek Utama):**
  - Margin Atas: `160px`
  - Margin Bawah: `280px` (hindari area tombol/caption platform)
  - Margin Kiri & Kanan: `80px`

## 3. Panduan Visual & Tipografi
- **Gaya Visual:** Editorial minimalis, bersih, kontras tinggi, tanpa efek neon atau drop shadow berlebihan.
- **Palet Warna:**
  - Latar Belakang Utama (`--bg`): `#F7F4EE` (warm off-white)
  - Teks Utama (`--text`): `#1E1D1B` (charcoal)
  - Aksen Utama (`--accent`): `#2C5E4F` (deep sage / sesuaikan kebutuhan)
  - Aksen Sekunder / Highlight (`--highlight`): `#C8A96B`
- **Tipografi (dari folder `public/fonts/`):**
  - Judul: `Georgia` / serif klasik
  - Body & Subtitle: `Inter`
  - Teks Arab (jika ada): `Amiri` (arah `rtl`)
- **Watermark:** Logo monogram kecil di pojok kanan bawah dengan `opacity: 0.35`, tetap berada di atas *safe zone* bawah.

## 4. Struktur Folder Proyek
```text
project-root/
├── PRD.md                     # Dokumen ini (acuan utama /plan)
├── SKILL.md                   # Aturan teknis koding Remotion untuk agen
├── package.json
├── remotion.config.ts
├── public/
│   ├── audio/
│   │   └── voiceover.mp3      # Narasi utama / TTS
│   ├── sfx/
│   │   ├── pop.mp3            # Efek muncul elemen
│   │   └── whoosh.mp3         # Efek transisi scene
│   ├── images/
│   │   ├── bg-paper.png       # Tekstur latar belakang
│   │   ├── scene1-obj.svg     # Aset vektor (diutamakan SVG)
│   │   └── character/         # Layer PNG transparan terpisah
│   │       ├── badan.png
│   │       └── tangan.png
│   ├── fonts/
│   │   └── Amiri-Regular.ttf
│   └── data/
│       └── transcript.json    # Timestamp per kalimat/kata
└── src/
    ├── Root.tsx               # Registrasi <Composition/>
    ├── index.ts
    ├── config/
    │   └── theme.ts           # Konstanta warna, font, safe zone
    ├── components/
    │   ├── Background.tsx     # Latar & tekstur halus
    │   ├── Subtitle.tsx       # Subtitle progresif per kata
    │   └── Watermark.tsx
    └── scenes/
        ├── Scene01Intro.tsx
        ├── Scene02Main.tsx
        └── Scene03Outro.tsx
