import React from "react";
import { Img, spring, staticFile, useVideoConfig } from "remotion";
import { MUKJIZAT_COLORS } from "../../data/mukjizat-pangan-air-part1";
import { Mukjizat3VisualType } from "../../data/mukjizat-pangan-air-part3";

interface Props {
  visual: Mukjizat3VisualType;
  localFrame: number;
  absTimeSec: number;
  fontFamily: string;
  serifFont: string;
}

const cardBase: React.CSSProperties = {
  backgroundColor: MUKJIZAT_COLORS.paperCard,
  border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
  borderRadius: 24,
  boxShadow: "0 16px 40px rgba(30, 30, 30, 0.09)",
};

/**
 * Komponen Tasyjir, bagan perbandingan, dan kartu editorial (ukuran besar mobile-first)
 * untuk Mukjizat Pangan & Air Bagian 3.
 * Setiap kotak, garis penghubung, dan poin muncul tepat mengikuti waktu kata pemicu audio
 * (absTimeSec dari komposisi induk) dengan ruang tata letak tetap terjaga.
 */
export const MukjizatPart3Visual: React.FC<Props> = ({
  visual,
  absTimeSec,
  fontFamily,
  serifFont,
}) => {
  const { fps } = useVideoConfig();

  /** Muncul tepat saat absTimeSec >= triggerSec (0 sebelumnya agar tidak mendahului audio). */
  const revealAt = (triggerSec: number) => {
    const dt = absTimeSec - triggerSec;
    if (dt < 0) return 0;
    return spring({
      frame: Math.round(dt * fps),
      fps,
      config: { damping: 18, stiffness: 115, mass: 0.85 },
    });
  };

  // 1. Tasyjir 2 Pertanyaan Tersisa (Scene 01: 0.00 - 15.60s)
  if (visual === "tasyjir-dua-tanya") {
    const rootP = revealAt(0.1);
    const stemP = revealAt(6.1); // "dua pertanyaan"
    const branch1P = revealAt(8.28); // "Mungkinkah ribuan saksi itu hanya terkena sulap?"
    const branch2P = revealAt(11.87); // "Dan mengapa Nabi sendiri tetap pernah merasakan lapar?"
    const items = [
      {
        no: "01",
        tag: "Syubhat Sulap",
        label: "Hanya Ilusi Massal?",
        sub: "Mungkinkah ribuan saksi terkena tipuan mata?",
        color: MUKJIZAT_COLORS.secondary,
        p: branch1P,
      },
      {
        no: "02",
        tag: "Syubhat Lapar",
        label: "Mengapa Nabi Lapar?",
        sub: "Kenapa mukjizat tak dipakai setiap hari?",
        color: MUKJIZAT_COLORS.accent,
        p: branch2P,
      },
    ];

    return (
      <div
        style={{
          width: "100%",
          maxWidth: 970,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            ...cardBase,
            borderTop: `6px solid ${MUKJIZAT_COLORS.accent}`,
            padding: "28px 48px",
            textAlign: "center",
            opacity: rootP,
            transform: `scale(${0.94 + 0.06 * rootP})`,
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 23,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: MUKJIZAT_COLORS.accent,
              textTransform: "uppercase",
            }}
          >
            Setelah Akal Memisahkan
          </div>
          <div
            style={{
              fontFamily: serifFont,
              fontSize: 42,
              fontWeight: 700,
              color: MUKJIZAT_COLORS.ink,
              marginTop: 8,
            }}
          >
            Mustahil Logika vs Kebiasaan Alam
          </div>
        </div>

        <svg width="880" height="80" viewBox="0 0 880 80" style={{ overflow: "visible" }}>
          <line x1="440" y1="0" x2="440" y2="38" stroke={MUKJIZAT_COLORS.accent} strokeWidth="3.5" opacity={stemP} />
          <line x1="225" y1="38" x2="655" y2="38" stroke={MUKJIZAT_COLORS.accent} strokeWidth="3.5" opacity={Math.max(branch1P, branch2P)} />
          <line x1="225" y1="38" x2="225" y2="80" stroke={MUKJIZAT_COLORS.secondary} strokeWidth="3.5" opacity={branch1P} />
          <line x1="655" y1="38" x2="655" y2="80" stroke={MUKJIZAT_COLORS.accent} strokeWidth="3.5" opacity={branch2P} />
        </svg>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 28,
            width: "100%",
          }}
        >
          {items.map((it, idx) => (
            <div
              key={it.no}
              style={{
                ...cardBase,
                borderTop: `6px solid ${it.color}`,
                padding: "36px 32px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 16,
                opacity: it.p,
                transform: `translateY(${(1 - it.p) * 20}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 16,
                    backgroundColor:
                      idx === 0 ? "rgba(74, 93, 110, 0.14)" : "rgba(184, 93, 67, 0.14)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: serifFont,
                    fontSize: 30,
                    fontWeight: 700,
                    color: it.color,
                    flexShrink: 0,
                  }}
                >
                  {it.no}
                </div>
                <div
                  style={{
                    fontFamily,
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: it.color,
                    textTransform: "uppercase",
                  }}
                >
                  {it.tag}
                </div>
              </div>
              <div
                style={{
                  fontFamily: serifFont,
                  fontSize: 38,
                  fontWeight: 700,
                  color: MUKJIZAT_COLORS.ink,
                  lineHeight: 1.18,
                }}
              >
                {it.label}
              </div>
              <div
                style={{
                  fontFamily,
                  fontSize: 26,
                  color: MUKJIZAT_COLORS.inkMuted,
                  lineHeight: 1.38,
                }}
              >
                {it.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 2. Tuduhan Sulap Gugur oleh Kenyataan Fisik (Scene 02: 15.60 - 28.60s)
  if (visual === "bagan-sulap-gugur") {
    const p1 = revealAt(16.91); // "tuduhan sulap gugur oleh kenyataan fisik"
    const p2 = revealAt(24.45); // "dahaga 1.500 orang di tengah terik gurun"
    return (
      <div
        style={{
          width: "100%",
          maxWidth: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 26,
          marginTop: 220,
        }}
      >
        <div
          style={{
            ...cardBase,
            width: "100%",
            padding: "32px 40px",
            borderLeft: `7px solid ${MUKJIZAT_COLORS.secondary}`,
            opacity: p1,
            transform: `translateY(${(1 - p1) * 18}px)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontFamily, fontSize: 23, fontWeight: 700, color: MUKJIZAT_COLORS.secondary, letterSpacing: "0.12em" }}>
              TUDUHAN SULAP / ILUSI
            </div>
            <div style={{ fontFamily: serifFont, fontSize: 38, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 8 }}>
              Hanya menipu penglihatan sesaat
            </div>
          </div>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: "50%",
              backgroundColor: "rgba(184, 93, 67, 0.14)",
              color: MUKJIZAT_COLORS.accent,
              fontFamily,
              fontSize: 40,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            ×
          </div>
        </div>

        <div
          style={{
            ...cardBase,
            width: "100%",
            padding: "38px 42px",
            borderTop: `6px solid ${MUKJIZAT_COLORS.accent}`,
            textAlign: "center",
            opacity: p2,
            transform: `translateY(${(1 - p2) * 18}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 23, fontWeight: 700, color: MUKJIZAT_COLORS.accent, letterSpacing: "0.12em" }}>
            KENYATAAN FISIK DI GURUN
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 54, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 10 }}>
            1.500 Orang
          </div>
          <div style={{ fontFamily, fontSize: 30, color: MUKJIZAT_COLORS.inkMuted, marginTop: 8 }}>
            Hilang dahaganya di tengah terik gurun panas
          </div>
        </div>
      </div>
    );
  }

  // 3. Bukti Fisik: Air Diminum & Makanan Dimakan Nyata (Scene 03: 28.60 - 37.80s)
  if (visual === "bagan-bukti-fisik") {
    const pAir = revealAt(33.0); // "Air benar-benar diminum"
    const pPangan = revealAt(28.81); // "mengenyangkan 1.000 tentara"
    const cards = [
      {
        badge: "FAKTA 01 • AIR",
        big: "1.500 Orang",
        title: "Benar-Benar Diminum",
        desc: "Dahaga di padang pasir benar-benar hilang",
        color: MUKJIZAT_COLORS.secondary,
        p: pAir,
      },
      {
        badge: "FAKTA 02 • PANGAN",
        big: "1.000 Tentara",
        title: "Benar-Benar Dimakan",
        desc: "Kelaparan 3 hari berubah menjadi kenyang",
        color: MUKJIZAT_COLORS.accent,
        p: pPangan,
      },
    ];
    return (
      <div
        style={{
          width: "100%",
          maxWidth: 970,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 28,
          marginTop: 220,
        }}
      >
        {cards.map((c) => (
          <div
            key={c.badge}
            style={{
              ...cardBase,
              borderTop: `7px solid ${c.color}`,
              padding: "36px 28px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 14,
              opacity: c.p,
              transform: `translateY(${(1 - c.p) * 20}px)`,
            }}
          >
            <div style={{ fontFamily, fontSize: 22, fontWeight: 700, color: c.color, letterSpacing: "0.12em" }}>
              {c.badge}
            </div>
            <div style={{ fontFamily: serifFont, fontSize: 48, fontWeight: 700, color: MUKJIZAT_COLORS.ink }}>
              {c.big}
            </div>
            <div style={{ height: 2, backgroundColor: MUKJIZAT_COLORS.paperBorder, width: "100%" }} />
            <div style={{ fontFamily, fontSize: 28, fontWeight: 700, color: MUKJIZAT_COLORS.ink }}>
              {c.title}
            </div>
            <div style={{ fontFamily, fontSize: 24, color: MUKJIZAT_COLORS.inkMuted, lineHeight: 1.35 }}>
              {c.desc}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // 4. Mengapa Nabi Tetap Lapar? Dunia = Negeri Ikhtiar (Scene 04: 37.80 - 48.00s)
  if (visual === "pertanyaan-lapar") {
    const p1 = revealAt(39.18); // "mengapa Nabi tidak selalu memakai mukjizat..."
    const p2 = revealAt(45.49); // "negeri ikhtiar dan ujian"
    return (
      <div
        style={{
          width: "100%",
          maxWidth: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 26,
          marginTop: 220,
        }}
      >
        <div
          style={{
            ...cardBase,
            width: "100%",
            padding: "32px 38px",
            borderLeft: `7px solid ${MUKJIZAT_COLORS.secondary}`,
            textAlign: "center",
            opacity: p1,
            transform: `translateY(${(1 - p1) * 16}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 23, fontWeight: 700, color: MUKJIZAT_COLORS.secondary, letterSpacing: "0.12em" }}>
            PERTANYAAN
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 38, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 10 }}>
            “Mengapa mukjizat tak dipakai setiap kali lapar?”
          </div>
        </div>

        <div
          style={{
            ...cardBase,
            width: "100%",
            padding: "38px 42px",
            borderTop: `7px solid ${MUKJIZAT_COLORS.accent}`,
            textAlign: "center",
            opacity: p2,
            transform: `translateY(${(1 - p2) * 16}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 23, fontWeight: 700, color: MUKJIZAT_COLORS.accent, letterSpacing: "0.12em" }}>
            JAWABAN
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 48, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 10 }}>
            Negeri Ikhtiar & Ujian
          </div>
          <div style={{ fontFamily, fontSize: 28, color: MUKJIZAT_COLORS.inkMuted, marginTop: 8 }}>
            Dunia tempat manusia berproses, berusaha, dan diuji
          </div>
        </div>
      </div>
    );
  }

  // 5. 3 Ajaran Utama Kenabian (Scene 05: 48.00 - 57.40s)
  if (visual === "tasyjir-ajaran") {
    const headerP = revealAt(48.54); // "Nabi diutus bukan untuk menghapus hukum usaha manusia"
    const pillars = [
      { no: "01", title: "Kesabaran", sub: "Menghadapi kekurangan dengan lapang dada", t: 53.7 },
      { no: "02", title: "Kerja Keras", sub: "Menempuh sebab & usaha yang halal", t: 54.33 },
      { no: "03", title: "Tawakal", sub: "Menyandarkan hasil akhir hanya kepada Allah", t: 55.59 },
    ];
    return (
      <div
        style={{
          width: "100%",
          maxWidth: 960,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div
          style={{
            ...cardBase,
            borderTop: `6px solid ${MUKJIZAT_COLORS.secondary}`,
            padding: "28px 36px",
            textAlign: "center",
            opacity: headerP,
            transform: `translateY(${(1 - headerP) * 14}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 23, fontWeight: 700, color: MUKJIZAT_COLORS.secondary, letterSpacing: "0.12em" }}>
            MISI KENABIAN
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 38, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 6 }}>
            Bukan Menghapus Hukum Usaha Manusia
          </div>
        </div>

        {pillars.map((it, idx) => {
          const p = revealAt(it.t);
          const col = idx === 1 ? MUKJIZAT_COLORS.accent : MUKJIZAT_COLORS.secondary;
          return (
            <div
              key={it.no}
              style={{
                ...cardBase,
                borderLeft: `7px solid ${col}`,
                padding: "30px 36px",
                display: "flex",
                alignItems: "center",
                gap: 26,
                opacity: p,
                transform: `translateY(${(1 - p) * 18}px)`,
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 18,
                  backgroundColor:
                    idx === 1 ? "rgba(184, 93, 67, 0.14)" : "rgba(74, 93, 110, 0.14)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: serifFont,
                  fontSize: 32,
                  fontWeight: 700,
                  color: col,
                  flexShrink: 0,
                }}
              >
                {it.no}
              </div>
              <div>
                <div style={{ fontFamily: serifFont, fontSize: 38, fontWeight: 700, color: MUKJIZAT_COLORS.ink }}>
                  {it.title}
                </div>
                <div style={{ fontFamily, fontSize: 26, color: MUKJIZAT_COLORS.inkMuted, marginTop: 4 }}>
                  {it.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // 6. Mukjizat Terukur vs Alat Pintas (Scene 06: 57.40 - 67.00s)
  if (visual === "bagan-terukur") {
    const p1 = revealAt(58.74); // "mukjizat hadir secara terukur sebagai bukti kenabian"
    const p2 = revealAt(62.9); // "bukan sebagai alat pintas sehari-hari"
    return (
      <div
        style={{
          width: "100%",
          maxWidth: 970,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 28,
        }}
      >
        <div
          style={{
            ...cardBase,
            borderTop: `7px solid ${MUKJIZAT_COLORS.accent}`,
            padding: "42px 30px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 16,
            opacity: p1,
            transform: `translateY(${(1 - p1) * 18}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 23, fontWeight: 700, color: MUKJIZAT_COLORS.accent, letterSpacing: "0.12em" }}>
            ✓ PERAN MUKJIZAT
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 42, fontWeight: 700, color: MUKJIZAT_COLORS.ink, lineHeight: 1.18 }}>
            Hadir Terukur di Momen Penting
          </div>
          <div style={{ fontFamily, fontSize: 26, color: MUKJIZAT_COLORS.inkMuted }}>
            Sebagai bukti nyata kebenaran kenabian
          </div>
        </div>

        <div
          style={{
            ...cardBase,
            borderTop: `7px solid ${MUKJIZAT_COLORS.secondary}`,
            padding: "42px 30px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 16,
            opacity: p2,
            transform: `translateY(${(1 - p2) * 18}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 23, fontWeight: 700, color: MUKJIZAT_COLORS.secondary, letterSpacing: "0.12em" }}>
            × BUKAN
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 42, fontWeight: 700, color: MUKJIZAT_COLORS.ink, lineHeight: 1.18 }}>
            Alat Pintas Sehari-hari
          </div>
          <div style={{ fontFamily, fontSize: 26, color: MUKJIZAT_COLORS.inkMuted }}>
            Tidak menggantikan usaha & sunnatullah
          </div>
        </div>
      </div>
    );
  }

  // 7. Hierarki Sunnatullah vs Kuasa Sang Pencipta (Scene 07: 67.00 - 79.80s)
  if (visual === "bagan-sunnatullah") {
    const p1 = revealAt(68.43); // "hukum alam adalah sunnatullah dalam kondisi normal"
    const p2 = revealAt(73.99); // "mukjizat adalah pengecualian di bawah kuasa Sang Pencipta"
    return (
      <div
        style={{
          width: "100%",
          maxWidth: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          marginTop: 210,
        }}
      >
        <div
          style={{
            ...cardBase,
            width: "100%",
            borderTop: `7px solid ${MUKJIZAT_COLORS.accent}`,
            padding: "36px 40px",
            textAlign: "center",
            opacity: p2,
            transform: `translateY(${(1 - p2) * 16}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 23, fontWeight: 700, color: MUKJIZAT_COLORS.accent, letterSpacing: "0.14em" }}>
            DI ATAS HUKUM ALAM • PENGECUALIAN
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 44, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 10 }}>
            Kuasa Sang Pencipta (Mukjizat)
          </div>
          <div style={{ fontFamily, fontSize: 26, color: MUKJIZAT_COLORS.inkMuted, marginTop: 6 }}>
            Sepenuhnya berada dalam kehendak dan kekuasaan Allah
          </div>
        </div>

        <svg width="64" height="48" viewBox="0 0 64 48" style={{ opacity: p2 }}>
          <line x1="32" y1="0" x2="32" y2="36" stroke={MUKJIZAT_COLORS.accent} strokeWidth="4" />
          <polygon points="20,30 44,30 32,46" fill={MUKJIZAT_COLORS.accent} />
        </svg>

        <div
          style={{
            ...cardBase,
            width: "100%",
            borderLeft: `7px solid ${MUKJIZAT_COLORS.secondary}`,
            padding: "32px 38px",
            textAlign: "center",
            opacity: p1,
            transform: `translateY(${(1 - p1) * 16}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 23, fontWeight: 700, color: MUKJIZAT_COLORS.secondary, letterSpacing: "0.14em" }}>
            KONDISI NORMAL
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 40, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 8 }}>
            Sunnatullah (Hukum Alam)
          </div>
          <div style={{ fontFamily, fontSize: 26, color: MUKJIZAT_COLORS.inkMuted, marginTop: 6 }}>
            Aturan kebiasaan yang ditetapkan oleh Sang Pencipta
          </div>
        </div>
      </div>
    );
  }

  // 8. Menempatkan Aturan di Atas Pembuatnya (Scene 08: 79.80 - 87.60s)
  if (visual === "bagan-aturan") {
    const p = revealAt(80.05); // "Menolak mukjizat..."
    const pAturan = revealAt(83.89); // "aturan"
    const pPembuat = revealAt(85.07); // "Pembuat aturannya"
    return (
      <div
        style={{
          ...cardBase,
          width: "100%",
          maxWidth: 960,
          padding: "54px 48px",
          borderTop: `8px solid ${MUKJIZAT_COLORS.accent}`,
          borderBottom: `2px solid ${MUKJIZAT_COLORS.paperBorder}`,
          textAlign: "center",
          opacity: p,
          transform: `scale(${0.95 + 0.05 * p})`,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 25,
            fontWeight: 700,
            letterSpacing: "0.16em",
            color: MUKJIZAT_COLORS.accent,
            textTransform: "uppercase",
          }}
        >
          Kekeliruan Logika Materialis
        </div>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 48,
            fontWeight: 700,
            lineHeight: 1.3,
            color: MUKJIZAT_COLORS.ink,
            marginTop: 22,
          }}
        >
          “Menolak mukjizat dengan dalih hukum alam sama saja menempatkan{" "}
          <span style={{ color: pAturan > 0.1 ? MUKJIZAT_COLORS.accent : MUKJIZAT_COLORS.ink }}>
            aturan
          </span>{" "}
          di atas{" "}
          <span style={{ color: pPembuat > 0.1 ? MUKJIZAT_COLORS.secondary : MUKJIZAT_COLORS.ink }}>
            Pembuat aturannya
          </span>
          .”
        </div>
      </div>
    );
  }

  // 10. Outro Ringkasan & Sampul Kitab Rujukan Utama (Scene 10: 108.80 - 115.50s)
  if (visual === "outro-penutup") {
    const p = revealAt(109.55); // "Itulah ringkasan..."
    const pCover = revealAt(111.11); // "Syekh Husain al-Jisr"
    return (
      <div
        style={{
          ...cardBase,
          width: "100%",
          maxWidth: 940,
          padding: "46px 46px 44px",
          borderTop: `7px solid ${MUKJIZAT_COLORS.accent}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 20,
          opacity: p,
          transform: `translateY(${(1 - p) * 20}px)`,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "0.16em",
            color: MUKJIZAT_COLORS.secondary,
            textTransform: "uppercase",
          }}
        >
          Rujukan Utama • Tamat
        </div>

        {/* Gambar sampul kitab rujukan utama */}
        <div
          style={{
            width: 268,
            height: 386,
            borderRadius: 16,
            overflow: "hidden",
            border: "3px solid #D4B475",
            boxShadow: "0 22px 48px rgba(20, 15, 10, 0.3)",
            backgroundColor: "#14110D",
            marginTop: 6,
            marginBottom: 6,
            opacity: Math.max(0.2, pCover),
            transform: `scale(${0.92 + 0.08 * pCover})`,
          }}
        >
          <Img
            src={staticFile("images/cover_husun.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>

        <div
          style={{
            fontFamily: serifFont,
            fontSize: 50,
            fontWeight: 700,
            color: MUKJIZAT_COLORS.ink,
          }}
        >
          Al-Hushun al-Hamidiyyah
        </div>
        <div
          style={{
            fontFamily,
            fontSize: 30,
            fontWeight: 600,
            color: MUKJIZAT_COLORS.accent,
          }}
        >
          Syekh Husain al-Jisr
        </div>
        <div
          style={{
            fontFamily,
            fontSize: 25,
            color: MUKJIZAT_COLORS.inkMuted,
          }}
        >
          Scan cetak asli • Halaman 91
        </div>
      </div>
    );
  }

  return null;
};
