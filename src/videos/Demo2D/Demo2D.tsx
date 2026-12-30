import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Background } from "./Background";
import { Subtitle } from "./Subtitle";
import { DEMO2D_COLORS, DEMO2D_SCENES } from "./theme";
import { Watermark } from "./Watermark";
import { Scene01Intro } from "./scenes/Scene01Intro";
import { Scene02HukumDalil } from "./scenes/Scene02HukumDalil";
import { Scene03Struktur } from "./scenes/Scene03Struktur";
import { Scene04Tingkatan } from "./scenes/Scene04Tingkatan";
import { Scene05Ketentuan } from "./scenes/Scene05Ketentuan";
import { Scene06Outro } from "./scenes/Scene06Outro";

/**
 * Komposisi Demo2D — Dalil & Tata Cara Shalat Gerhana Matahari (60 detik / 1800 frame @ 30 fps).
 * Terisolasi penuh di src/videos/Demo2D/ agar tidak menimpa ShalatGerhana atau file lama.
 *
 * CATATAN AUDIO VOICEOVER:
 * File public/audio/voiceover.wav di repo saat ini berisi audio WuduIdzar (51,25 detik),
 * bukan audio Shalat Gerhana. Oleh karena itu <Audio> voiceover dikomentari dulu sampai
 * file narasi Shalat Gerhana asli ditambahkan (mis. public/audio/shalat-gerhana-2d.mp3).
 */
export const Demo2D: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: DEMO2D_COLORS.bg }}>
      <Background />

      {/*
       * TODO: Aktifkan setelah file voiceover Shalat Gerhana asli dimasukkan ke public/audio/.
       * <Audio src={staticFile("audio/shalat-gerhana-2d.mp3")} volume={1.0} />
       */}

      {/* Adegan 01 – 06 (total 1800 frame, tanpa celah hitam) */}
      <Sequence
        name="01. Pembuka"
        from={DEMO2D_SCENES.intro.from}
        durationInFrames={DEMO2D_SCENES.intro.durationInFrames}
      >
        <Scene01Intro />
      </Sequence>

      <Sequence
        name="02. Hukum & Dalil"
        from={DEMO2D_SCENES.hukumDalil.from}
        durationInFrames={DEMO2D_SCENES.hukumDalil.durationInFrames}
      >
        <Scene02HukumDalil />
      </Sequence>

      <Sequence
        name="03. Struktur 1 Rakaat"
        from={DEMO2D_SCENES.struktur.from}
        durationInFrames={DEMO2D_SCENES.struktur.durationInFrames}
      >
        <Scene03Struktur />
      </Sequence>

      <Sequence
        name="04. 3 Tingkatan"
        from={DEMO2D_SCENES.tingkatan.from}
        durationInFrames={DEMO2D_SCENES.tingkatan.durationInFrames}
      >
        <Scene04Tingkatan />
      </Sequence>

      <Sequence
        name="05. Ketentuan Penting"
        from={DEMO2D_SCENES.ketentuan.from}
        durationInFrames={DEMO2D_SCENES.ketentuan.durationInFrames}
      >
        <Scene05Ketentuan />
      </Sequence>

      <Sequence
        name="06. Penutup"
        from={DEMO2D_SCENES.outro.from}
        durationInFrames={DEMO2D_SCENES.outro.durationInFrames}
      >
        <Scene06Outro />
      </Sequence>

      {/* SFX lembut memakai aset .wav yang sudah ada di public/audio/sfx/ */}
      <Sequence from={DEMO2D_SCENES.hukumDalil.from} durationInFrames={30}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={DEMO2D_SCENES.struktur.from} durationInFrames={30}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={DEMO2D_SCENES.tingkatan.from} durationInFrames={30}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={DEMO2D_SCENES.ketentuan.from} durationInFrames={30}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={DEMO2D_SCENES.outro.from} durationInFrames={30}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.18} />
      </Sequence>

      <Sequence from={DEMO2D_SCENES.intro.from + 36} durationInFrames={20}>
        <Audio src={staticFile("audio/sfx/pop.wav")} volume={0.15} />
      </Sequence>
      <Sequence from={DEMO2D_SCENES.ketentuan.from + 30} durationInFrames={30}>
        <Audio src={staticFile("audio/sfx/centang.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={DEMO2D_SCENES.ketentuan.from + 116} durationInFrames={30}>
        <Audio src={staticFile("audio/sfx/centang.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={DEMO2D_SCENES.ketentuan.from + 202} durationInFrames={30}>
        <Audio src={staticFile("audio/sfx/centang.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={DEMO2D_SCENES.outro.from + 48} durationInFrames={45}>
        <Audio src={staticFile("audio/sfx/cling.wav")} volume={0.18} />
      </Sequence>

      <Subtitle />
      <Watermark />
    </AbsoluteFill>
  );
};
