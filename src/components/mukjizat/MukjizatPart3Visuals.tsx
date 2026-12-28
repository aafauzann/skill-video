import React from "react";
import { spring, useVideoConfig } from "remotion";
import { MUKJIZAT_COLORS } from "../../data/mukjizat-pangan-air-part1";
import { Mukjizat3VisualType } from "../../data/mukjizat-pangan-air-part3";

interface Props {
  visual: Mukjizat3VisualType;
  localFrame: number;
  fontFamily: string;
  serifFont: string;
}

const cardBase: React.CSSProperties = {
  backgroundColor: MUKJIZAT_COLORS.paperCard,
  border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
  borderRadius: 22,
  boxShadow: "0 14px 36px rgba(30, 30, 30, 0.08)",
};

/**
 * Komponen Tasyjir, bagan perbandingan, dan kartu editorial untuk
 * Mukjizat Pangan & Air Bagian 3 (Penutup Seri Al-Hushun al-Hamidiyyah).
 */
export const MukjizatPart3Visual: React.FC<Props> = ({
  visual,
  localFrame,
  fontFamily,
  serifFont,
}) => {
  const { fps } = useVideoConfig();

  const enter = (delayFrames = 6) =>
    spring({
      frame: Math.max(0, localFrame - delayFrames),
      fps,
      config: { damping: 18, stiffness: 95, mass: 0.9 },
    });

  // 1. Tasyjir 2 Pertanyaan Tersisa
  if (visual === "tasyjir-dua-tanya") {
    const rootP = enter(4);
    const items = [
      {
        no: "01",
        tag: "Syubhat Sulap",
        label: "Hanya Ilusi Massal?",
        sub: "Mungkinkah ribuan saksi terkena tipuan mata?",
        color: MUKJIZAT_COLORS.secondary,
      },
      {
        no: "02",
        tag: "Syubhat Lapar",
        label: "Mengapa Nabi Lapar?",
        sub: "Kenapa mukjizat tak dipakai setiap hari?",
        color: MUKJIZAT_COLORS.accent,
      },
    ];

    return (
      <div
        style={{
          width: "100%",
          maxWidth: 920,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            ...cardBase,
            borderTop: `5px solid ${MUKJIZAT_COLORS.accent}`,
            padding: "22px 44px",
            textAlign: "center",
            opacity: rootP,
            transform: `scale(${0.92 + 0.08 * rootP})`,
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 20,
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
              fontSize: 36,
              fontWeight: 700,
              color: MUKJIZAT_COLORS.ink,
              marginTop: 6,
            }}
          >
            Mustahil Logika vs Kebiasaan Alam
          </div>
        </div>

        <svg width="820" height="72" viewBox="0 0 820 72" style={{ overflow: "visible" }}>
          <line x1="410" y1="0" x2="410" y2="34" stroke={MUKJIZAT_COLORS.accent} strokeWidth="3" opacity={rootP} />
          <line x1="215" y1="34" x2="605" y2="34" stroke={MUKJIZAT_COLORS.accent} strokeWidth="3" opacity={rootP} />
          <line x1="215" y1="34" x2="215" y2="72" stroke={MUKJIZAT_COLORS.secondary} strokeWidth="3" opacity={enter(18)} />
          <line x1="605" y1="34" x2="605" y2="72" stroke={MUKJIZAT_COLORS.accent} strokeWidth="3" opacity={enter(26)} />
        </svg>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 26,
            width: "100%",
          }}
        >
          {items.map((it, idx) => {
            const p = enter(18 + idx * 12);
            return (
              <div
                key={it.no}
                style={{
                  ...cardBase,
                  borderTop: `5px solid ${it.color}`,
                  padding: "30px 28px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 14,
                  opacity: p,
                  transform: `translateY(${(1 - p) * 22}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      backgroundColor:
                        idx === 0 ? "rgba(74, 93, 110, 0.14)" : "rgba(184, 93, 67, 0.14)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: serifFont,
                      fontSize: 26,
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
                      fontSize: 19,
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
                    fontSize: 32,
                    fontWeight: 700,
                    color: MUKJIZAT_COLORS.ink,
                    lineHeight: 1.2,
                  }}
                >
                  {it.label}
                </div>
                <div
                  style={{
                    fontFamily,
                    fontSize: 22,
                    color: MUKJIZAT_COLORS.inkMuted,
                    lineHeight: 1.4,
                  }}
                >
                  {it.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. Tuduhan Sulap Gugur oleh Kenyataan Fisik
  if (visual === "bagan-sulap-gugur") {
    const p1 = enter(6);
    const p2 = enter(26);
    return (
      <div
        style={{
          width: "100%",
          maxWidth: 880,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          marginTop: 190,
        }}
      >
        <div
          style={{
            ...cardBase,
            width: "100%",
            padding: "28px 36px",
            borderLeft: `6px solid ${MUKJIZAT_COLORS.secondary}`,
            opacity: p1,
            transform: `translateY(${(1 - p1) * 18}px)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontFamily, fontSize: 20, fontWeight: 700, color: MUKJIZAT_COLORS.secondary, letterSpacing: "0.12em" }}>
              TUDUHAN SULAP / ILUSI
            </div>
            <div style={{ fontFamily: serifFont, fontSize: 32, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 6 }}>
              Hanya menipu penglihatan sesaat
            </div>
          </div>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              backgroundColor: "rgba(184, 93, 67, 0.14)",
              color: MUKJIZAT_COLORS.accent,
              fontFamily,
              fontSize: 34,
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
            padding: "32px 38px",
            borderTop: `5px solid ${MUKJIZAT_COLORS.accent}`,
            textAlign: "center",
            opacity: p2,
            transform: `translateY(${(1 - p2) * 18}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 20, fontWeight: 700, color: MUKJIZAT_COLORS.accent, letterSpacing: "0.12em" }}>
            KENYATAAN FISIK DI GURUN
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 44, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 10 }}>
            1.500 Orang
          </div>
          <div style={{ fontFamily, fontSize: 26, color: MUKJIZAT_COLORS.inkMuted, marginTop: 8 }}>
            Hilang dahaganya di tengah terik gurun panas
          </div>
        </div>
      </div>
    );
  }

  // 3. Bukti Fisik: Air Diminum & Makanan Dimakan Nyata
  if (visual === "bagan-bukti-fisik") {
    const cards = [
      {
        badge: "FAKTA 01 • AIR",
        big: "1.500 Orang",
        title: "Benar-Benar Diminum",
        desc: "Dahaga di padang pasir benar-benar hilang",
        color: MUKJIZAT_COLORS.secondary,
      },
      {
        badge: "FAKTA 02 • PANGAN",
        big: "1.000 Tentara",
        title: "Benar-Benar Dimakan",
        desc: "Kelaparan 3 hari berubah menjadi kenyang",
        color: MUKJIZAT_COLORS.accent,
      },
    ];
    return (
      <div
        style={{
          width: "100%",
          maxWidth: 920,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 26,
          marginTop: 200,
        }}
      >
        {cards.map((c, idx) => {
          const p = enter(8 + idx * 14);
          return (
            <div
              key={c.badge}
              style={{
                ...cardBase,
                borderTop: `6px solid ${c.color}`,
                padding: "30px 26px",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 12,
                opacity: p,
                transform: `translateY(${(1 - p) * 20}px)`,
              }}
            >
              <div style={{ fontFamily, fontSize: 19, fontWeight: 700, color: c.color, letterSpacing: "0.12em" }}>
                {c.badge}
              </div>
              <div style={{ fontFamily: serifFont, fontSize: 40, fontWeight: 700, color: MUKJIZAT_COLORS.ink }}>
                {c.big}
              </div>
              <div style={{ height: 1.5, backgroundColor: MUKJIZAT_COLORS.paperBorder, width: "100%" }} />
              <div style={{ fontFamily, fontSize: 24, fontWeight: 700, color: MUKJIZAT_COLORS.ink }}>
                {c.title}
              </div>
              <div style={{ fontFamily, fontSize: 21, color: MUKJIZAT_COLORS.inkMuted, lineHeight: 1.35 }}>
                {c.desc}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // 4. Mengapa Nabi Tetap Lapar? Dunia = Negeri Ikhtiar
  if (visual === "pertanyaan-lapar") {
    const p1 = enter(6);
    const p2 = enter(24);
    return (
      <div
        style={{
          width: "100%",
          maxWidth: 880,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          marginTop: 190,
        }}
      >
        <div
          style={{
            ...cardBase,
            width: "100%",
            padding: "26px 34px",
            borderLeft: `6px solid ${MUKJIZAT_COLORS.secondary}`,
            textAlign: "center",
            opacity: p1,
            transform: `translateY(${(1 - p1) * 16}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 20, fontWeight: 700, color: MUKJIZAT_COLORS.secondary, letterSpacing: "0.12em" }}>
            PERTANYAAN
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 32, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 8 }}>
            “Mengapa mukjizat tak dipakai setiap kali lapar?”
          </div>
        </div>

        <div
          style={{
            ...cardBase,
            width: "100%",
            padding: "32px 38px",
            borderTop: `6px solid ${MUKJIZAT_COLORS.accent}`,
            textAlign: "center",
            opacity: p2,
            transform: `translateY(${(1 - p2) * 16}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 20, fontWeight: 700, color: MUKJIZAT_COLORS.accent, letterSpacing: "0.12em" }}>
            JAWABAN
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 40, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 8 }}>
            Negeri Ikhtiar & Ujian
          </div>
          <div style={{ fontFamily, fontSize: 24, color: MUKJIZAT_COLORS.inkMuted, marginTop: 8 }}>
            Dunia tempat manusia berproses, berusaha, dan diuji
          </div>
        </div>
      </div>
    );
  }

  // 5. 3 Ajaran Utama Kenabian
  if (visual === "tasyjir-ajaran") {
    const pillars = [
      { no: "01", title: "Kesabaran", sub: "Menghadapi kekurangan dengan lapang dada" },
      { no: "02", title: "Kerja Keras", sub: "Menempuh sebab & usaha yang halal" },
      { no: "03", title: "Tawakal", sub: "Menyandarkan hasil akhir hanya kepada Allah" },
    ];
    return (
      <div
        style={{
          width: "100%",
          maxWidth: 880,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div
          style={{
            ...cardBase,
            borderTop: `5px solid ${MUKJIZAT_COLORS.secondary}`,
            padding: "22px 30px",
            textAlign: "center",
            opacity: enter(4),
          }}
        >
          <div style={{ fontFamily, fontSize: 20, fontWeight: 700, color: MUKJIZAT_COLORS.secondary, letterSpacing: "0.12em" }}>
            MISI KENABIAN
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 32, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 6 }}>
            Bukan Menghapus Hukum Usaha Manusia
          </div>
        </div>

        {pillars.map((it, idx) => {
          const p = enter(14 + idx * 10);
          const col = idx === 1 ? MUKJIZAT_COLORS.accent : MUKJIZAT_COLORS.secondary;
          return (
            <div
              key={it.no}
              style={{
                ...cardBase,
                borderLeft: `6px solid ${col}`,
                padding: "24px 30px",
                display: "flex",
                alignItems: "center",
                gap: 22,
                opacity: p,
                transform: `translateY(${(1 - p) * 18}px)`,
              }}
            >
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 16,
                  backgroundColor:
                    idx === 1 ? "rgba(184, 93, 67, 0.14)" : "rgba(74, 93, 110, 0.14)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: serifFont,
                  fontSize: 28,
                  fontWeight: 700,
                  color: col,
                  flexShrink: 0,
                }}
              >
                {it.no}
              </div>
              <div>
                <div style={{ fontFamily: serifFont, fontSize: 32, fontWeight: 700, color: MUKJIZAT_COLORS.ink }}>
                  {it.title}
                </div>
                <div style={{ fontFamily, fontSize: 22, color: MUKJIZAT_COLORS.inkMuted, marginTop: 4 }}>
                  {it.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // 6. Mukjizat Terukur vs Alat Pintas
  if (visual === "bagan-terukur") {
    const p1 = enter(6);
    const p2 = enter(22);
    return (
      <div
        style={{
          width: "100%",
          maxWidth: 920,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 26,
        }}
      >
        <div
          style={{
            ...cardBase,
            borderTop: `6px solid ${MUKJIZAT_COLORS.accent}`,
            padding: "36px 26px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 14,
            opacity: p1,
            transform: `translateY(${(1 - p1) * 18}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 20, fontWeight: 700, color: MUKJIZAT_COLORS.accent, letterSpacing: "0.12em" }}>
            ✓ PERAN MUKJIZAT
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 36, fontWeight: 700, color: MUKJIZAT_COLORS.ink, lineHeight: 1.2 }}>
            Hadir Terukur di Momen Penting
          </div>
          <div style={{ fontFamily, fontSize: 22, color: MUKJIZAT_COLORS.inkMuted }}>
            Sebagai bukti nyata kebenaran kenabian
          </div>
        </div>

        <div
          style={{
            ...cardBase,
            borderTop: `6px solid ${MUKJIZAT_COLORS.secondary}`,
            padding: "36px 26px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 14,
            opacity: p2,
            transform: `translateY(${(1 - p2) * 18}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 20, fontWeight: 700, color: MUKJIZAT_COLORS.secondary, letterSpacing: "0.12em" }}>
            × BUKAN
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 36, fontWeight: 700, color: MUKJIZAT_COLORS.ink, lineHeight: 1.2 }}>
            Alat Pintas Sehari-hari
          </div>
          <div style={{ fontFamily, fontSize: 22, color: MUKJIZAT_COLORS.inkMuted }}>
            Tidak menggantikan usaha & sunnatullah
          </div>
        </div>
      </div>
    );
  }

  // 7. Hierarki Sunnatullah vs Kuasa Sang Pencipta
  if (visual === "bagan-sunnatullah") {
    const p1 = enter(6);
    const p2 = enter(24);
    return (
      <div
        style={{
          width: "100%",
          maxWidth: 880,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          marginTop: 180,
        }}
      >
        <div
          style={{
            ...cardBase,
            width: "100%",
            borderTop: `6px solid ${MUKJIZAT_COLORS.accent}`,
            padding: "30px 36px",
            textAlign: "center",
            opacity: p2,
            transform: `translateY(${(1 - p2) * 16}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 20, fontWeight: 700, color: MUKJIZAT_COLORS.accent, letterSpacing: "0.14em" }}>
            DI ATAS HUKUM ALAM • PENGECUALIAN
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 38, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 8 }}>
            Kuasa Sang Pencipta (Mukjizat)
          </div>
          <div style={{ fontFamily, fontSize: 22, color: MUKJIZAT_COLORS.inkMuted, marginTop: 6 }}>
            Sepenuhnya berada dalam kehendak dan kekuasaan Allah
          </div>
        </div>

        <svg width="60" height="44" viewBox="0 0 60 44">
          <line x1="30" y1="0" x2="30" y2="34" stroke={MUKJIZAT_COLORS.accent} strokeWidth="3.5" />
          <polygon points="20,28 40,28 30,42" fill={MUKJIZAT_COLORS.accent} />
        </svg>

        <div
          style={{
            ...cardBase,
            width: "100%",
            borderLeft: `6px solid ${MUKJIZAT_COLORS.secondary}`,
            padding: "26px 34px",
            textAlign: "center",
            opacity: p1,
            transform: `translateY(${(1 - p1) * 16}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 20, fontWeight: 700, color: MUKJIZAT_COLORS.secondary, letterSpacing: "0.14em" }}>
            KONDISI NORMAL
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 34, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 6 }}>
            Sunnatullah (Hukum Alam)
          </div>
          <div style={{ fontFamily, fontSize: 22, color: MUKJIZAT_COLORS.inkMuted, marginTop: 6 }}>
            Aturan kebiasaan yang ditetapkan oleh Sang Pencipta
          </div>
        </div>
      </div>
    );
  }

  // 8. Menempatkan Aturan di Atas Pembuatnya
  if (visual === "bagan-aturan") {
    const p = enter(8);
    return (
      <div
        style={{
          ...cardBase,
          width: "100%",
          maxWidth: 880,
          padding: "46px 44px",
          borderTop: `7px solid ${MUKJIZAT_COLORS.accent}`,
          borderBottom: `2px solid ${MUKJIZAT_COLORS.paperBorder}`,
          textAlign: "center",
          opacity: p,
          transform: `scale(${0.94 + 0.06 * p})`,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 22,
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
            fontSize: 42,
            fontWeight: 700,
            lineHeight: 1.32,
            color: MUKJIZAT_COLORS.ink,
            marginTop: 20,
          }}
        >
          “Menolak mukjizat dengan dalih hukum alam sama saja menempatkan{" "}
          <span style={{ color: MUKJIZAT_COLORS.accent }}>aturan</span> di atas{" "}
          <span style={{ color: MUKJIZAT_COLORS.secondary }}>Pembuat aturannya</span>.”
        </div>
      </div>
    );
  }

  // 10. Outro Ringkasan & Tautan Video Penuh
  if (visual === "outro-penutup") {
    const p = enter(8);
    return (
      <div
        style={{
          ...cardBase,
          width: "100%",
          maxWidth: 860,
          padding: "40px 42px",
          borderTop: `6px solid ${MUKJIZAT_COLORS.accent}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 18,
          opacity: p,
          transform: `translateY(${(1 - p) * 20}px)`,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.16em",
            color: MUKJIZAT_COLORS.secondary,
            textTransform: "uppercase",
          }}
        >
          Rujukan Utama • Tamat
        </div>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 44,
            fontWeight: 700,
            color: MUKJIZAT_COLORS.ink,
          }}
        >
          Al-Hushun al-Hamidiyyah
        </div>
        <div
          style={{
            fontFamily,
            fontSize: 25,
            fontWeight: 600,
            color: MUKJIZAT_COLORS.accent,
          }}
        >
          Syekh Husain al-Jisr
        </div>
        <div
          style={{
            width: 80,
            height: 2,
            backgroundColor: MUKJIZAT_COLORS.paperBorder,
            margin: "6px 0",
          }}
        />
        <div
          style={{
            fontFamily,
            fontSize: 24,
            color: MUKJIZAT_COLORS.inkMuted,
            lineHeight: 1.45,
          }}
        >
          Tonton pembahasan lengkapnya pada video penuh di tautan terkait.
        </div>
      </div>
    );
  }

  return null;
};
