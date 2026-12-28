import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import { MUKJIZAT_COLORS, MukjizatVisualType } from "../../data/mukjizat-pangan-air-part1";

const HADIS_BOOKS_TIMED = [
  { name: "Shahih al-Bukhari", triggerSec: 37.0 },
  { name: "Shahih Muslim", triggerSec: 38.2 },
  { name: "Sunan Abi Daud", triggerSec: 39.4 },
  { name: "Sunan at-Tirmidzi", triggerSec: 40.7 },
  { name: "Sunan an-Nasa'i", triggerSec: 42.1 },
];

interface MukjizatVisualProps {
  visual: MukjizatVisualType;
  localFrame: number;
  absTimeSec: number;
  fontFamily: string;
  serifFont: string;
}

/**
 * Ilustrasi vektor editorial & kartu infografis animasi minimalis
 * (tinta arang #1E1E1E, terracotta #B85D43, slate blue #4A5D6E)
 * di atas kertas krem #F5EFE6.
 */
export const MukjizatVisual: React.FC<MukjizatVisualProps> = ({
  visual,
  localFrame,
  absTimeSec,
  fontFamily,
  serifFont,
}) => {
  const { fps } = useVideoConfig();

  const appear = spring({
    frame: Math.max(0, localFrame - 6),
    fps,
    config: { damping: 18, stiffness: 90, mass: 0.9 },
  });

  if (visual === "hook") {
    const pulse = Math.sin(localFrame * 0.08) * 6;
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
          opacity: appear,
          transform: `scale(${0.95 + 0.05 * appear})`,
        }}
      >
        <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
          <div
            style={{
              backgroundColor: MUKJIZAT_COLORS.paperCard,
              border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
              borderTop: `4px solid ${MUKJIZAT_COLORS.secondary}`,
              borderRadius: 20,
              padding: "30px 36px",
              width: 390,
              textAlign: "center",
              boxShadow: "0 12px 32px rgba(30,30,30,0.06)",
            }}
          >
            <svg width="88" height="88" viewBox="0 0 88 88" style={{ marginBottom: 14 }}>
              <path
                d="M44 12 C44 12 20 42 20 56 C20 69.25 30.75 80 44 80 C57.25 80 68 69.25 68 56 C68 42 44 12 44 12 Z"
                fill="rgba(74, 93, 110, 0.22)"
                stroke={MUKJIZAT_COLORS.secondary}
                strokeWidth="2.5"
              />
              <path
                d="M34 56 C34 62 39 67 44 68"
                fill="none"
                stroke={MUKJIZAT_COLORS.ink}
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.6"
              />
              <circle cx="44" cy={56 + pulse * 0.4} r="3" fill={MUKJIZAT_COLORS.secondary} />
            </svg>
            <div style={{ fontFamily: serifFont, fontSize: 54, fontWeight: 700, color: MUKJIZAT_COLORS.secondary }}>
              1.500
            </div>
            <div style={{ fontFamily, fontSize: 24, fontWeight: 600, color: MUKJIZAT_COLORS.inkMuted, marginTop: 6 }}>
              Orang Minum & Berwudu
            </div>
          </div>

          <div
            style={{
              backgroundColor: MUKJIZAT_COLORS.paperCard,
              border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
              borderTop: `4px solid ${MUKJIZAT_COLORS.accent}`,
              borderRadius: 20,
              padding: "30px 36px",
              width: 390,
              textAlign: "center",
              boxShadow: "0 12px 32px rgba(30,30,30,0.06)",
            }}
          >
            <svg width="88" height="88" viewBox="0 0 88 88" style={{ marginBottom: 14 }}>
              <path
                d="M16 44 H72 C72 62 60 72 44 72 C28 72 16 62 16 44 Z"
                fill="rgba(184, 93, 67, 0.20)"
                stroke={MUKJIZAT_COLORS.accent}
                strokeWidth="2.5"
              />
              <path d="M12 44 H76" stroke={MUKJIZAT_COLORS.ink} strokeWidth="2.5" strokeLinecap="round" />
              <path
                d={`M32 ${34 + pulse * 0.3} Q36 ${24 + pulse * 0.3} 32 ${18 + pulse * 0.3}`}
                fill="none"
                stroke={MUKJIZAT_COLORS.accent}
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d={`M44 ${32 - pulse * 0.25} Q48 ${22 - pulse * 0.25} 44 ${14 - pulse * 0.25}`}
                fill="none"
                stroke={MUKJIZAT_COLORS.accent}
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d={`M56 ${34 + pulse * 0.3} Q60 ${24 + pulse * 0.3} 56 ${18 + pulse * 0.3}`}
                fill="none"
                stroke={MUKJIZAT_COLORS.accent}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <div style={{ fontFamily: serifFont, fontSize: 54, fontWeight: 700, color: MUKJIZAT_COLORS.accent }}>
              1.000
            </div>
            <div style={{ fontFamily, fontSize: 24, fontWeight: 600, color: MUKJIZAT_COLORS.inkMuted, marginTop: 6 }}>
              Pasukan Makan Kenyang
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visual === "materialisme") {
    const tilt = Math.sin(localFrame * 0.05) * 4;
    return (
      <div
        style={{
          backgroundColor: MUKJIZAT_COLORS.paperCard,
          border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
          borderRadius: 24,
          padding: "44px 48px",
          width: 840,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          boxShadow: "0 12px 34px rgba(30,30,30,0.06)",
          opacity: appear,
        }}
      >
        <svg width="360" height="190" viewBox="0 0 360 190">
          {/* Tiang neraca */}
          <line x1="180" y1="30" x2="180" y2="162" stroke={MUKJIZAT_COLORS.ink} strokeWidth="3" />
          <path d="M126 162 H234" stroke={MUKJIZAT_COLORS.ink} strokeWidth="4" strokeLinecap="round" />
          <circle cx="180" cy="30" r="7" fill={MUKJIZAT_COLORS.accent} />
          {/* Palang miring halus */}
          <g transform={`rotate(${tilt} 180 30)`}>
            <line x1="66" y1="30" x2="294" y2="30" stroke={MUKJIZAT_COLORS.ink} strokeWidth="3" strokeLinecap="round" />
            {/* Sisi kiri: Ketiadaan */}
            <line x1="66" y1="30" x2="46" y2="96" stroke={MUKJIZAT_COLORS.inkMuted} strokeWidth="1.5" />
            <line x1="66" y1="30" x2="86" y2="96" stroke={MUKJIZAT_COLORS.inkMuted} strokeWidth="1.5" />
            <path d="M36 96 Q66 116 96 96 Z" fill="rgba(74,93,110,0.22)" stroke={MUKJIZAT_COLORS.secondary} strokeWidth="2" />
            <circle cx="66" cy="76" r="14" fill="none" stroke={MUKJIZAT_COLORS.secondary} strokeWidth="2" strokeDasharray="4 4" />
            {/* Sisi kanan: Materi */}
            <line x1="294" y1="30" x2="274" y2="96" stroke={MUKJIZAT_COLORS.inkMuted} strokeWidth="1.5" />
            <line x1="294" y1="30" x2="314" y2="96" stroke={MUKJIZAT_COLORS.inkMuted} strokeWidth="1.5" />
            <path d="M264 96 Q294 116 324 96 Z" fill="rgba(184,93,67,0.25)" stroke={MUKJIZAT_COLORS.accent} strokeWidth="2" />
            <rect x="279" y="64" width="30" height="30" rx="4" fill={MUKJIZAT_COLORS.accent} opacity="0.85" />
          </g>
        </svg>
        <div style={{ display: "flex", justifyContent: "space-between", width: "100%", padding: "0 24px" }}>
          <div style={{ textAlign: "center", width: 260 }}>
            <div style={{ fontFamily, fontSize: 22, fontWeight: 700, color: MUKJIZAT_COLORS.secondary, letterSpacing: "0.08em" }}>
              ASUMSI MATERIALIS
            </div>
            <div style={{ fontFamily: serifFont, fontSize: 30, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 6 }}>
              “Dari Tiada → Mustahil”
            </div>
          </div>
          <div style={{ width: 1.5, backgroundColor: MUKJIZAT_COLORS.paperBorder }} />
          <div style={{ textAlign: "center", width: 260 }}>
            <div style={{ fontFamily, fontSize: 22, fontWeight: 700, color: MUKJIZAT_COLORS.accent, letterSpacing: "0.08em" }}>
              PRINSIP AKIDAH
            </div>
            <div style={{ fontFamily: serifFont, fontSize: 30, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 6 }}>
              “Dalam Kuasa Allah”
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visual === "hadis-list") {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          width: 780,
          marginTop: 220,
        }}
      >
        {HADIS_BOOKS_TIMED.map((item, idx) => {
          const reveal = interpolate(
            absTimeSec,
            [item.triggerSec - 0.12, item.triggerSec + 0.3],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            }
          );
          const isActive = absTimeSec >= item.triggerSec - 0.12;
          return (
            <div
              key={item.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                backgroundColor: MUKJIZAT_COLORS.paperCard,
                border: `1.5px solid ${isActive ? MUKJIZAT_COLORS.accent : MUKJIZAT_COLORS.paperBorder}`,
                borderLeft: `6px solid ${isActive ? MUKJIZAT_COLORS.accent : MUKJIZAT_COLORS.secondary}`,
                borderRadius: 16,
                padding: "18px 30px",
                boxShadow: isActive
                  ? "0 10px 26px rgba(184,93,67,0.14)"
                  : "0 4px 12px rgba(30,30,30,0.03)",
                opacity: Math.max(0.22, reveal),
                transform: `translateX(${interpolate(reveal, [0, 1], [16, 0])}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: serifFont,
                  fontSize: 30,
                  fontWeight: 700,
                  color: MUKJIZAT_COLORS.accent,
                  minWidth: 46,
                }}
              >
                0{idx + 1}
              </span>
              <span
                style={{
                  fontFamily,
                  fontSize: 30,
                  fontWeight: 700,
                  color: MUKJIZAT_COLORS.ink,
                }}
              >
                {item.name}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  if (visual === "zaura") {
    return (
      <div
        style={{
          backgroundColor: MUKJIZAT_COLORS.paperCard,
          border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
          borderTop: `4px solid ${MUKJIZAT_COLORS.secondary}`,
          borderRadius: 24,
          padding: "44px 52px",
          width: 780,
          textAlign: "center",
          boxShadow: "0 14px 36px rgba(30,30,30,0.07)",
          opacity: appear,
          transform: `translateY(${interpolate(appear, [0, 1], [18, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: MUKJIZAT_COLORS.secondary,
            textTransform: "uppercase",
          }}
        >
          Lokasi • Zaura, Madinah
        </div>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 108,
            fontWeight: 700,
            color: MUKJIZAT_COLORS.secondary,
            lineHeight: 1.05,
            margin: "18px 0 8px",
          }}
        >
          ±300
        </div>
        <div style={{ fontFamily, fontSize: 32, fontWeight: 600, color: MUKJIZAT_COLORS.ink }}>
          Sahabat Berwudu Bersama
        </div>
        <div
          style={{
            width: 100,
            height: 2,
            backgroundColor: MUKJIZAT_COLORS.rule,
            margin: "24px auto 18px",
          }}
        />
        <div style={{ fontFamily: serifFont, fontSize: 26, fontStyle: "italic", color: MUKJIZAT_COLORS.inkMuted }}>
          Pengulangan nyata di luar Hudaibiyah
        </div>
      </div>
    );
  }

  if (visual === "khandaq") {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 24,
          width: 820,
          opacity: appear,
        }}
      >
        <div style={{ display: "flex", gap: 24 }}>
          <div
            style={{
              flex: 1,
              backgroundColor: MUKJIZAT_COLORS.paperCard,
              border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
              borderTop: `4px solid ${MUKJIZAT_COLORS.accent}`,
              borderRadius: 20,
              padding: "30px 28px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: serifFont, fontSize: 58, fontWeight: 700, color: MUKJIZAT_COLORS.accent }}>
              1
            </div>
            <div style={{ fontFamily, fontSize: 25, fontWeight: 600, color: MUKJIZAT_COLORS.ink, marginTop: 6 }}>
              Anak Kambing Kecil
            </div>
          </div>
          <div
            style={{
              flex: 1,
              backgroundColor: MUKJIZAT_COLORS.paperCard,
              border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
              borderTop: `4px solid ${MUKJIZAT_COLORS.accent}`,
              borderRadius: 20,
              padding: "30px 28px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: serifFont, fontSize: 58, fontWeight: 700, color: MUKJIZAT_COLORS.accent }}>
              2,5 kg
            </div>
            <div style={{ fontFamily, fontSize: 25, fontWeight: 600, color: MUKJIZAT_COLORS.ink, marginTop: 6 }}>
              Gandum (1 Sha')
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: MUKJIZAT_COLORS.accent,
            borderRadius: 20,
            padding: "30px 36px",
            textAlign: "center",
            color: "#F9F4EC",
            boxShadow: "0 14px 34px rgba(184,93,67,0.28)",
          }}
        >
          <div style={{ fontFamily, fontSize: 22, fontWeight: 600, letterSpacing: "0.18em", opacity: 0.9 }}>
            NAMUN YANG DIPANGGIL NABI
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 66, fontWeight: 700, marginTop: 6 }}>
            ±1.000 Pasukan
          </div>
        </div>
      </div>
    );
  }

  if (visual === "thalhah-tabuk") {
    const showTabuk = interpolate(absTimeSec, [114.2, 114.9], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 26, width: 820, opacity: appear }}>
        <div
          style={{
            backgroundColor: MUKJIZAT_COLORS.paperCard,
            border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
            borderLeft: `6px solid ${MUKJIZAT_COLORS.accent}`,
            borderRadius: 20,
            padding: "32px 38px",
            boxShadow: "0 10px 28px rgba(30,30,30,0.06)",
          }}
        >
          <div style={{ fontFamily, fontSize: 21, fontWeight: 700, letterSpacing: "0.16em", color: MUKJIZAT_COLORS.accent }}>
            RUMAH ABU THALHAH
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 44, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 8 }}>
            70–80 Sahabat Kenyang
          </div>
          <div style={{ fontFamily, fontSize: 26, color: MUKJIZAT_COLORS.inkMuted, marginTop: 6 }}>
            Dari beberapa potong roti jelai saja.
          </div>
        </div>

        <div
          style={{
            backgroundColor: MUKJIZAT_COLORS.paperCard,
            border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
            borderLeft: `6px solid ${MUKJIZAT_COLORS.secondary}`,
            borderRadius: 20,
            padding: "32px 38px",
            boxShadow: "0 10px 28px rgba(30,30,30,0.06)",
            opacity: Math.max(0.28, showTabuk),
            transform: `translateY(${interpolate(showTabuk, [0, 1], [16, 0])}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 21, fontWeight: 700, letterSpacing: "0.16em", color: MUKJIZAT_COLORS.secondary }}>
            PERANG TABUK
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 44, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 8 }}>
            Seluruh Wadah Terisi Penuh
          </div>
          <div style={{ fontFamily, fontSize: 26, color: MUKJIZAT_COLORS.inkMuted, marginTop: 6 }}>
            Berawal dari sisa bekal yang sangat sedikit.
          </div>
        </div>
      </div>
    );
  }

  if (visual === "penutup") {
    return (
      <div
        style={{
          backgroundColor: MUKJIZAT_COLORS.paperCard,
          border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
          borderTop: `5px solid ${MUKJIZAT_COLORS.accent}`,
          borderRadius: 24,
          padding: "46px 50px",
          width: 820,
          textAlign: "center",
          boxShadow: "0 16px 42px rgba(30,30,30,0.08)",
          opacity: appear,
          transform: `translateY(${interpolate(appear, [0, 1], [18, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.22em",
            color: MUKJIZAT_COLORS.accent,
            textTransform: "uppercase",
          }}
        >
          Rujukan Pembahasan Selanjutnya
        </div>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 54,
            fontWeight: 700,
            color: MUKJIZAT_COLORS.ink,
            margin: "18px 0 12px",
            lineHeight: 1.2,
          }}
        >
          Al-Hushun al-Hamidiyyah
        </div>
        <div style={{ fontFamily, fontSize: 28, fontWeight: 600, color: MUKJIZAT_COLORS.secondary }}>
          Syaikh Husain al-Jisr
        </div>
        <div
          style={{
            width: 110,
            height: 2,
            backgroundColor: MUKJIZAT_COLORS.rule,
            margin: "28px auto 22px",
          }}
        />
        <div style={{ fontFamily: serifFont, fontSize: 32, fontStyle: "italic", color: MUKJIZAT_COLORS.ink, lineHeight: 1.45 }}>
          “Mengapa kalangan materialis tetap menolak mukjizat — dan bagaimana jawaban telaknya?”
        </div>
        <div
          style={{
            marginTop: 28,
            display: "inline-block",
            backgroundColor: MUKJIZAT_COLORS.accent,
            color: "#FAF5ED",
            fontFamily,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "0.14em",
            padding: "14px 36px",
            borderRadius: 999,
          }}
        >
          LANJUT KE BAGIAN 2 →
        </div>
      </div>
    );
  }

  return null;
};
