import { overviewWindows, revealAt } from "../../scenes/mukjizatPart2Timing";
import React from "react";
import { Easing, Img, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import { Mukjizat2VisualType } from "../../data/mukjizat-pangan-air-part2";
import { MUKJIZAT_COLORS } from "../../data/mukjizat-pangan-air-part1";

interface Props {
  visual: Mukjizat2VisualType;
  localFrame: number;
  absTimeSec: number;
  fontFamily: string;
  serifFont: string;
  arabicFont: string;
}

const cardBase: React.CSSProperties = {
  backgroundColor: MUKJIZAT_COLORS.paperCard,
  border: `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
  borderRadius: 22,
  boxShadow: "0 14px 36px rgba(30, 30, 30, 0.08)",
};

/**
 * Komponen Tasyjir (pohon klasifikasi), Bagan alur logika, dan ilustrasi SVG editorial
 * untuk Mukjizat Pangan & Air Bagian 2.
 */
export const MukjizatPart2Visual: React.FC<Props> = ({
  visual,
  localFrame,
  absTimeSec,
  fontFamily,
  serifFont,
  arabicFont,
}) => {
  const { fps } = useVideoConfig();

  const enter = (delayFrames = 6) =>
    spring({
      frame: Math.max(0, localFrame - delayFrames),
      fps,
      config: { damping: 18, stiffness: 95, mass: 0.9 },
    });

  // 1. Tasyjir 4 Syubhat Materialis
  const show = (start: number) => revealAt(absTimeSec, start);

  if (visual === "tasyjir-syubhat") {
    const items = [
      { no: "01", label: "Kekekalan Materi", sub: "Tak bisa dari tiada" },
      { no: "02", label: "Sebab–Akibat Mutlak", sub: "Tak boleh dilanggar" },
      { no: "03", label: "Trik Sulap / Ilusi", sub: "Tipuan mata massal" },
      { no: "04", label: "Nabi Tetap Lapar", sub: "Mengapa tidak dipakai?" },
    ];
    const rootP = enter(4);
    const [left, right] = overviewWindows.map(([start]) => show(start));

    return (
      <div
        style={{
          width: "100%",
          maxWidth: 1000,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0,
        }}
      >
        {/* Node akar */}
        <div
          style={{
            ...cardBase,
            borderTop: `6px solid ${MUKJIZAT_COLORS.accent}`,
            padding: "26px 52px",
            textAlign: "center",
            opacity: rootP,
            transform: `scale(${0.92 + 0.08 * rootP})`,
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: MUKJIZAT_COLORS.accent,
              textTransform: "uppercase",
            }}
          >
            Tasyjir Keberatan
          </div>
          <div
            style={{
              fontFamily: serifFont,
              fontSize: 46,
              fontWeight: 700,
              color: MUKJIZAT_COLORS.ink,
              marginTop: 6,
            }}
          >
            4 Syubhat terhadap Mukjizat
          </div>
        </div>

        {/* Garis cabang SVG */}
        <svg width="880" height="80" viewBox="0 0 880 80" style={{ overflow: "visible" }}>
          <line
            x1="440"
            y1="0"
            x2="440"
            y2="38"
            stroke={MUKJIZAT_COLORS.accent}
            strokeWidth="3.5"
            opacity={left}
          />
          <line
            x1="220"
            y1="38"
            x2="440"
            y2="38"
            stroke={MUKJIZAT_COLORS.accent}
            strokeWidth="3.5"
            opacity={left}
          />
          <line x1="440" y1="38" x2="660" y2="38" stroke={MUKJIZAT_COLORS.accent} strokeWidth="3.5" opacity={right} />
          <line
            x1="220"
            y1="38"
            x2="220"
            y2="80"
            stroke={MUKJIZAT_COLORS.accent}
            strokeWidth="3.5"
            opacity={left}
          />
          <line
            x1="660"
            y1="38"
            x2="660"
            y2="80"
            stroke={MUKJIZAT_COLORS.accent}
            strokeWidth="3.5"
            opacity={right}
          />
        </svg>

        {/* Grid 2x2 cabang */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 26,
            width: "100%",
          }}
        >
          {items.map((it, idx) => {
            const p = show(overviewWindows[idx][0]);
            const isOdd = idx % 2 === 0;
            return (
              <div
                key={it.no}
                style={{
                  ...cardBase,
                  borderLeft: `6px solid ${
                    isOdd ? MUKJIZAT_COLORS.secondary : MUKJIZAT_COLORS.accent
                  }`,
                  padding: "30px 28px",
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  opacity: p,
                  transform: `translateY(${(1 - p) * 20}px)`,
                }}
              >
                <div
                  style={{
                    width: 66,
                    height: 66,
                    borderRadius: 16,
                    backgroundColor: isOdd
                      ? "rgba(74, 93, 110, 0.14)"
                      : "rgba(184, 93, 67, 0.14)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: serifFont,
                    fontSize: 34,
                    fontWeight: 700,
                    color: isOdd
                      ? MUKJIZAT_COLORS.secondary
                      : MUKJIZAT_COLORS.accent,
                    flexShrink: 0,
                  }}
                >
                  {it.no}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily,
                      fontSize: 31,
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
                      fontSize: 25,
                      color: MUKJIZAT_COLORS.inkMuted,
                      marginTop: 6,
                    }}
                  >
                    {it.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. Syubhat 1: Kekekalan Materi
  if (visual === "syubhat-1") {
    const p1 = show(14.75);
    const p2 = show(18.92);
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 26,
          width: "100%",
          maxWidth: 880,
          marginTop: 280,
        }}
      >
        <div
          style={{
            ...cardBase,
            width: "100%",
            padding: "28px 36px",
            borderTop: `5px solid ${MUKJIZAT_COLORS.secondary}`,
            textAlign: "center",
            opacity: p1,
            transform: `translateY(${(1 - p1) * 18}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 22, fontWeight: 700, color: MUKJIZAT_COLORS.secondary }}>
            ASUMSI MATERIALIS
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 38, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 8 }}>
            Ketiadaan ⇏ Benda Baru
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
            width: "100%",
            opacity: p2,
            transform: `translateY(${(1 - p2) * 18}px)`,
          }}
        >
          <div style={{ ...cardBase, padding: "24px 26px", textAlign: "center" }}>
            <div style={{ fontFamily: serifFont, fontSize: 44, fontWeight: 700, color: MUKJIZAT_COLORS.accent }}>
              1 Panci
            </div>
            <div style={{ fontFamily, fontSize: 23, color: MUKJIZAT_COLORS.inkMuted, marginTop: 6 }}>
              → 1.000 Orang Kenyang
            </div>
          </div>
          <div style={{ ...cardBase, opacity: show(22.27), padding: "24px 26px", textAlign: "center" }}>
            <div style={{ fontFamily: serifFont, fontSize: 44, fontWeight: 700, color: MUKJIZAT_COLORS.secondary }}>
              Sela Jari
            </div>
            <div style={{ fontFamily, fontSize: 23, color: MUKJIZAT_COLORS.inkMuted, marginTop: 6 }}>
              → Ratusan Liter Air
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. Syubhat 2: Kausalitas Mutlak
  if (visual === "syubhat-2") {
    const p = enter(6);
    const shake = Math.sin(localFrame * 0.14) * 3;
    return (
      <div
        style={{
          ...cardBase,
          padding: "36px 40px",
          width: "100%",
          maxWidth: 880,
          borderTop: `5px solid ${MUKJIZAT_COLORS.accent}`,
          opacity: p,
          transform: `translateY(${(1 - p) * 20}px)`,
          marginTop: 220,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              padding: "20px 34px",
              borderRadius: 16,
              backgroundColor: "rgba(74,93,110,0.12)",
              border: `2px solid ${MUKJIZAT_COLORS.secondary}`,
              fontFamily: serifFont,
              fontSize: 34,
              fontWeight: 700,
              color: MUKJIZAT_COLORS.ink,
            }}
          >
            SEBAB
          </div>
          <svg width="96" height="44" viewBox="0 0 96 44">
            <line
              x1="6"
              y1="22"
              x2="78"
              y2="22"
              stroke={MUKJIZAT_COLORS.accent}
              strokeWidth="4"
            />
            <polygon points="74,10 92,22 74,34" fill={MUKJIZAT_COLORS.accent} />
            <circle cx={44 + shake} cy="22" r="8" fill={MUKJIZAT_COLORS.paper} stroke={MUKJIZAT_COLORS.ink} strokeWidth="3" />
          </svg>
          <div
            style={{
              padding: "20px 34px",
              borderRadius: 16,
              backgroundColor: "rgba(184,93,67,0.12)",
              border: `2px solid ${MUKJIZAT_COLORS.accent}`,
              fontFamily: serifFont,
              fontSize: 34,
              fontWeight: 700,
              color: MUKJIZAT_COLORS.ink,
            }}
          >
            AKIBAT
          </div>
        </div>
        <div
          style={{
            fontFamily,
            fontSize: 26,
            fontWeight: 600,
            color: MUKJIZAT_COLORS.inkMuted,
            textAlign: "center",
            marginTop: 26,
          }}
        >
          Dianggap hukum besi yang <span style={{ color: MUKJIZAT_COLORS.accent, fontWeight: 700 }}>tidak boleh dilanggar</span>
        </div>
      </div>
    );
  }

  // 4. Syubhat 3: Trik Sulap / Ilusi Massal (Custom editorial SVG)
  if (visual === "syubhat-3") {
    const p = enter(6);
    const wave = Math.sin(localFrame * 0.08) * 6;
    return (
      <div
        style={{
          ...cardBase,
          padding: "40px 44px",
          width: "100%",
          maxWidth: 860,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          borderTop: `5px solid ${MUKJIZAT_COLORS.secondary}`,
          opacity: p,
          transform: `scale(${0.94 + 0.06 * p})`,
        }}
      >
        <svg width="260" height="200" viewBox="0 0 260 200">
          {/* Cermin / bingkai ilusi */}
          <ellipse
            cx="130"
            cy="100"
            rx="94"
            ry="66"
            fill="rgba(74,93,110,0.08)"
            stroke={MUKJIZAT_COLORS.secondary}
            strokeWidth="2.5"
            strokeDasharray="8 6"
          />
          <ellipse
            cx="130"
            cy="100"
            rx={68 + wave * 0.5}
            ry={44 + wave * 0.3}
            fill="none"
            stroke={MUKJIZAT_COLORS.accent}
            strokeWidth="2.5"
            opacity="0.7"
          />
          {/* Mata simbol persepsi / ilusi */}
          <path
            d="M66 100 Q130 48 194 100 Q130 152 66 100 Z"
            fill="#FFFDF8"
            stroke={MUKJIZAT_COLORS.ink}
            strokeWidth="3.5"
          />
          <circle cx="130" cy="100" r="20" fill="rgba(184,93,67,0.22)" stroke={MUKJIZAT_COLORS.accent} strokeWidth="3" />
          <circle cx="130" cy="100" r="8" fill={MUKJIZAT_COLORS.ink} />
          {/* Garis coret diagonal tanda tuduhan */}
          <line x1="78" y1="150" x2="182" y2="50" stroke={MUKJIZAT_COLORS.accent} strokeWidth="4" strokeLinecap="round" strokeDasharray="6 6" />
        </svg>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 38,
            fontWeight: 700,
            color: MUKJIZAT_COLORS.ink,
            textAlign: "center",
          }}
        >
          “Hanya Trik Sulap?”
        </div>
        <div
          style={{
            fontFamily,
            fontSize: 25,
            color: MUKJIZAT_COLORS.inkMuted,
            textAlign: "center",
            lineHeight: 1.4,
          }}
        >
          Menuduh kesaksian ribuan sahabat sebagai <strong style={{ color: MUKJIZAT_COLORS.accent }}>ilusi massal</strong>
        </div>
      </div>
    );
  }

  // 5. Syubhat 4: Mengapa Nabi Tetap Lapar? (Custom SVG mangkuk kosong + tanda tanya)
  if (visual === "syubhat-4") {
    const p = enter(6);
    return (
      <div
        style={{
          ...cardBase,
          padding: "36px 42px",
          width: "100%",
          maxWidth: 860,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          borderTop: `5px solid ${MUKJIZAT_COLORS.accent}`,
          opacity: p,
          transform: `translateY(${(1 - p) * 20}px)`,
          marginTop: 180,
        }}
      >
        <svg width="240" height="160" viewBox="0 0 240 160">
          {/* Mangkuk sederhana */}
          <path
            d="M44 74 H196 C192 122 162 138 120 138 C78 138 48 122 44 74 Z"
            fill="rgba(184,93,67,0.12)"
            stroke={MUKJIZAT_COLORS.ink}
            strokeWidth="3.5"
          />
          <ellipse cx="120" cy="74" rx="76" ry="14" fill="#FFFDF8" stroke={MUKJIZAT_COLORS.ink} strokeWidth="3.5" />
          {/* Tanda tanya tipis di atas mangkuk */}
          <text
            x="120"
            y="48"
            textAnchor="middle"
            fontFamily={serifFont}
            fontSize="54"
            fontWeight="700"
            fill={MUKJIZAT_COLORS.accent}
          >
            ?
          </text>
        </svg>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 36,
            fontWeight: 700,
            color: MUKJIZAT_COLORS.ink,
            textAlign: "center",
          }}
        >
          Mengapa Tetap Merasakan Lapar?
        </div>
        <div
          style={{
            fontFamily,
            fontSize: 24,
            color: MUKJIZAT_COLORS.inkMuted,
            textAlign: "center",
          }}
        >
          Padahal mukjizat memperbanyak makanan nyata adanya
        </div>
      </div>
    );
  }

  // 6. Intro Jawaban Syaikh Husain al-Jisr (Cover kitab tampil gagah)
  if (visual === "aljisr-intro") {
    const p = enter(4);
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          opacity: p,
          transform: `scale(${0.92 + 0.08 * p})`,
        }}
      >
        <div
          style={{
            width: 390,
            height: 560,
            borderRadius: 16,
            overflow: "hidden",
            border: "3px solid #D4B475",
            boxShadow: "0 24px 60px rgba(20, 15, 10, 0.28)",
            backgroundColor: "#1E1610",
          }}
        >
          <Img
            src={staticFile("images/cover_husun.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <div
          style={{
            ...cardBase,
            padding: "18px 36px",
            textAlign: "center",
            borderLeft: `5px solid ${MUKJIZAT_COLORS.accent}`,
          }}
        >
          <div style={{ fontFamily: serifFont, fontSize: 32, fontWeight: 700, color: MUKJIZAT_COLORS.ink }}>
            Syaikh Husain Afandi al-Jisr
          </div>
          <div style={{ fontFamily, fontSize: 22, color: MUKJIZAT_COLORS.secondary, fontWeight: 600, marginTop: 4 }}>
            Kitab Al-Hushun al-Hamidiyyah
          </div>
        </div>
      </div>
    );
  }

  // 7. Tasyjir UTAMA: Muhal 'Aqli vs Muhal 'Adi
  if (visual === "tasyjir-muhal") {
    const pRoot = enter(4);
    const pLeft = show(57.17);
    const pRight = show(59.15);
    const highlightLeft = absTimeSec >= 62.14 && absTimeSec < 69.92;
    const highlightRight = absTimeSec >= 69.92;

    return (
      <div
        style={{
          width: "100%",
          maxWidth: 1000,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0,
        }}
      >
        {/* Akar */}
        <div
          style={{
            ...cardBase,
            borderTop: `6px solid ${MUKJIZAT_COLORS.accent}`,
            padding: "26px 56px 20px",
            textAlign: "center",
            opacity: pRoot,
            transform: `scale(${0.92 + 0.08 * pRoot})`,
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: MUKJIZAT_COLORS.accent,
              marginBottom: 16,
            }}
          >
            PEMBAGIAN MUSTAHIL
          </div>
          <div
            style={{
              fontFamily: arabicFont,
              fontSize: 54,
              fontWeight: 700,
              color: MUKJIZAT_COLORS.ink,
              direction: "rtl",
              unicodeBidi: "isolate",
              lineHeight: 1.85,
            }}
          >
            الْفَرْقُ بَيْنَ الْمُسْتَحِيلَيْنِ
          </div>
        </div>

        {/* Konektor cabang */}
        <svg width="860" height="80" viewBox="0 0 860 80">
          <line x1="430" y1="0" x2="430" y2="38" stroke={MUKJIZAT_COLORS.ink} strokeWidth="3.5" opacity={pLeft} />
          <line x1="210" y1="38" x2="430" y2="38" stroke={MUKJIZAT_COLORS.ink} strokeWidth="3.5" opacity={pLeft} />
          <line x1="430" y1="38" x2="650" y2="38" stroke={MUKJIZAT_COLORS.ink} strokeWidth="3.5" opacity={pRight} />
          <line x1="210" y1="38" x2="210" y2="80" stroke={MUKJIZAT_COLORS.secondary} strokeWidth="4" opacity={pLeft} />
          <line x1="650" y1="38" x2="650" y2="80" stroke={MUKJIZAT_COLORS.accent} strokeWidth="4" opacity={pRight} />
        </svg>

        {/* Dua Kolom Tasyjir */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 26,
            width: "100%",
            alignItems: "stretch",
          }}
        >
          {/* Kiri: Muhal Aqli */}
          <div
            style={{
              ...cardBase,
              border: highlightLeft
                ? `3.5px solid ${MUKJIZAT_COLORS.secondary}`
                : `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
              borderTop: `7px solid ${MUKJIZAT_COLORS.secondary}`,
              padding: "32px 28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 16,
              opacity: pLeft,
              boxShadow: highlightLeft
                ? "0 22px 48px rgba(74, 93, 110, 0.24), 0 8px 18px rgba(30, 30, 30, 0.1)"
                : "0 14px 36px rgba(30, 30, 30, 0.08)",
              transform: `translateY(${(1 - pLeft) * 20}px) scale(${highlightLeft ? 1.02 : 1})`,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ fontFamily, fontSize: 22, fontWeight: 700, color: MUKJIZAT_COLORS.secondary, letterSpacing: "0.06em" }}>
                1. MUSTAHIL SECARA AKAL
              </div>
              <div style={{ fontFamily: arabicFont, fontSize: 44, fontWeight: 700, color: MUKJIZAT_COLORS.ink, direction: "rtl", unicodeBidi: "isolate", textAlign: "right", lineHeight: 1.75 }}>
                المستحيل العقلي
              </div>
              <div style={{ height: 1.5, backgroundColor: MUKJIZAT_COLORS.paperBorder }} />
              <div style={{ opacity: show(64.52), fontFamily, fontSize: 27, fontWeight: 700, color: MUKJIZAT_COLORS.ink, lineHeight: 1.25 }}>
                Mengandung kontradiksi logika
              </div>
              <div style={{ opacity: show(65.55), fontFamily, fontSize: 25, color: MUKJIZAT_COLORS.inkMuted, lineHeight: 1.45 }}>
                Contoh: <strong style={{ color: MUKJIZAT_COLORS.ink }}>1 benda</strong> berada di <strong style={{ color: MUKJIZAT_COLORS.ink }}>2 tempat</strong> pada waktu yang sama.
              </div>
            </div>
            <div
              style={{
                opacity: show(65.55),
                marginTop: 10,
                padding: "16px 18px",
                borderRadius: 14,
                backgroundColor: "rgba(74,93,110,0.14)",
                fontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: MUKJIZAT_COLORS.secondary,
                textAlign: "center",
              }}
            >
              ✕ Mustahil Terjadi
            </div>
          </div>

          {/* Kanan: Muhal Adi */}
          <div
            style={{
              ...cardBase,
              border: highlightRight
                ? `3.5px solid ${MUKJIZAT_COLORS.accent}`
                : `1.5px solid ${MUKJIZAT_COLORS.paperBorder}`,
              borderTop: `7px solid ${MUKJIZAT_COLORS.accent}`,
              padding: "32px 28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 16,
              opacity: pRight,
              boxShadow: highlightRight
                ? "0 22px 48px rgba(184, 93, 67, 0.24), 0 8px 18px rgba(30, 30, 30, 0.1)"
                : "0 14px 36px rgba(30, 30, 30, 0.08)",
              transform: `translateY(${(1 - pRight) * 20}px) scale(${highlightRight ? 1.02 : 1})`,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ fontFamily, fontSize: 22, fontWeight: 700, color: MUKJIZAT_COLORS.accent, letterSpacing: "0.06em" }}>
                2. MUSTAHIL KEBIASAAN
              </div>
              <div style={{ fontFamily: arabicFont, fontSize: 44, fontWeight: 700, color: MUKJIZAT_COLORS.ink, direction: "rtl", unicodeBidi: "isolate", textAlign: "right", lineHeight: 1.75 }}>
                المستحيل العادي
              </div>
              <div style={{ height: 1.5, backgroundColor: MUKJIZAT_COLORS.paperBorder }} />
              <div style={{ opacity: show(69.92), fontFamily, fontSize: 27, fontWeight: 700, color: MUKJIZAT_COLORS.ink, lineHeight: 1.25 }}>
                Tanpa kontradiksi logika
              </div>
              <div style={{ opacity: show(69.92), fontFamily, fontSize: 25, color: MUKJIZAT_COLORS.inkMuted, lineHeight: 1.45 }}>
                Contoh: <strong style={{ color: MUKJIZAT_COLORS.ink }}>air dari jari</strong> & <strong style={{ color: MUKJIZAT_COLORS.ink }}>makanan berlipat</strong>.
              </div>
            </div>
            <div
              style={{
                opacity: show(69.92),
                marginTop: 10,
                padding: "16px 18px",
                borderRadius: 14,
                backgroundColor: "rgba(184,93,67,0.16)",
                fontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: MUKJIZAT_COLORS.accent,
                textAlign: "center",
              }}
            >
              ✓ Boleh bagi Qudrah Allah
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 8. Bagan Kausalitas Ahlussunnah
  if (visual === "bagan-kausalitas") {
    const p1 = show(81.88);
    const p2 = show(85.16);
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          width: "100%",
          maxWidth: 980,
        }}
      >
        <div
          style={{
            ...cardBase,
            width: "100%",
            padding: "36px 42px",
            borderLeft: `7px solid ${MUKJIZAT_COLORS.secondary}`,
            opacity: p1,
            transform: `translateX(${(1 - p1) * -22}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 24, fontWeight: 700, color: MUKJIZAT_COLORS.secondary }}>
            SEBAB–AKIBAT (SUNNATULLAH)
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 42, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 8 }}>
            Kebiasaan yang Allah Tetapkan
          </div>
        </div>

        <div style={{ fontFamily: serifFont, fontSize: 50, color: MUKJIZAT_COLORS.accent, opacity: p2 }}>
          ↓
        </div>

        <div
          style={{
            ...cardBase,
            width: "100%",
            padding: "36px 42px",
            borderLeft: `7px solid ${MUKJIZAT_COLORS.accent}`,
            backgroundColor: "#FFFDF8",
            opacity: p2,
            transform: `translateX(${(1 - p2) * 22}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 24, fontWeight: 700, color: MUKJIZAT_COLORS.accent }}>
            BUKAN HUKUM YANG MENGIKAT TUHAN
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 42, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 8 }}>
            Allah Berkuasa Menyelisihi Kebiasaan
          </div>
        </div>
      </div>
    );
  }

  // 9. Bagan Sains Kimia: Udara -> Air
  if (visual === "bagan-kimia") {
    const p = show(106.29);
    const arrowDraw = interpolate(absTimeSec, [106.29, 107.79], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return (
      <div
        style={{
          ...cardBase,
          padding: "30px 42px",
          width: "100%",
          maxWidth: 980,
          marginTop: 460,
          opacity: p,
          transform: `translateY(${(1 - p) * 24}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div style={{ textAlign: "center", flex: 1 }}>
            <div style={{ fontFamily: serifFont, fontSize: 42, fontWeight: 700, color: MUKJIZAT_COLORS.ink }}>
              Udara (Gas)
            </div>
            <div style={{ fontFamily: arabicFont, fontSize: 36, color: MUKJIZAT_COLORS.secondary, direction: "rtl", lineHeight: 1.7 }}>
              الْهَوَاء
            </div>
          </div>

          <svg width="190" height="44" viewBox="0 0 190 44">
            <line
              x1="8"
              y1="22"
              x2={8 + 158 * arrowDraw}
              y2="22"
              stroke={MUKJIZAT_COLORS.accent}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {arrowDraw > 0.85 && (
              <polygon points="158,8 184,22 158,36" fill={MUKJIZAT_COLORS.accent} />
            )}
          </svg>

          <div style={{ textAlign: "center", flex: 1 }}>
            <div style={{ fontFamily: serifFont, fontSize: 42, fontWeight: 700, color: MUKJIZAT_COLORS.secondary }}>
              Air (Cair)
            </div>
            <div style={{ fontFamily: arabicFont, fontSize: 36, color: MUKJIZAT_COLORS.accent, direction: "rtl", lineHeight: 1.7 }}>
              الْمَاءُ
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 10. Bagan Perbandingan Logika: Ahli Kimia vs Sang Pencipta
  if (visual === "bagan-logika") {
    const p1 = show(115.17);
    const p2 = show(122.38);
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 26,
          width: "100%",
          maxWidth: 980,
        }}
      >
        <div
          style={{
            ...cardBase,
            width: "100%",
            padding: "36px 40px",
            borderTop: `6px solid ${MUKJIZAT_COLORS.secondary}`,
            opacity: p1,
            transform: `translateY(${(1 - p1) * 18}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 24, fontWeight: 700, color: MUKJIZAT_COLORS.secondary }}>
            MANUSIA (ILMU TERBATAS)
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 40, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 10 }}>
            Ahli Kimia Mampu Mencairkan Udara
          </div>
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 28,
            fontWeight: 700,
            color: MUKJIZAT_COLORS.accent,
            letterSpacing: "0.08em",
            opacity: p2,
          }}
        >
          APALAGI ↓↓
        </div>

        <div
          style={{
            ...cardBase,
            width: "100%",
            padding: "38px 40px",
            borderTop: `7px solid ${MUKJIZAT_COLORS.accent}`,
            backgroundColor: "#FFFDF8",
            textAlign: "center",
            opacity: p2,
            transform: `scale(${0.92 + 0.08 * p2})`,
          }}
        >
          <div style={{ fontFamily, fontSize: 24, fontWeight: 700, color: MUKJIZAT_COLORS.accent }}>
            QUDRAH MUTLAK
          </div>
          <div style={{ fontFamily: serifFont, fontSize: 44, fontWeight: 700, color: MUKJIZAT_COLORS.ink, marginTop: 10 }}>
            Sang Pencipta Udara, Air & Ahli Kimia
          </div>
          <div style={{ fontFamily: arabicFont, fontSize: 46, fontWeight: 700, color: MUKJIZAT_COLORS.secondary, direction: "rtl", unicodeBidi: "isolate", marginTop: 14, lineHeight: 1.8 }}>
            فَمَا بَالُكَ بِقُدْرَةِ خَالِقِ الْهَوَاءِ وَالْمَاءِ؟
          </div>
        </div>
      </div>
    );
  }

  // 11. Teaser Bagian 3
  if (visual === "teaser-part3") {
    const p1 = show(140.24);
    const p2 = show(146.52);
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          width: "100%",
          maxWidth: 980,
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
          }}
        >
          <div style={{ fontFamily, fontSize: 32, fontWeight: 700, color: MUKJIZAT_COLORS.ink }}>
            1. Membantah tuduhan <span style={{ color: MUKJIZAT_COLORS.accent }}>sulap massal</span>
          </div>
        </div>
        <div
          style={{
            ...cardBase,
            width: "100%",
            padding: "32px 40px",
            borderLeft: `7px solid ${MUKJIZAT_COLORS.accent}`,
            opacity: show(142.95),
            transform: `translateY(${(1 - p1) * 18}px)`,
          }}
        >
          <div style={{ fontFamily, fontSize: 32, fontWeight: 700, color: MUKJIZAT_COLORS.ink }}>
            2. Mengapa Nabi tetap pernah <span style={{ color: MUKJIZAT_COLORS.accent }}>merasakan lapar</span>?
          </div>
        </div>

        <div
          style={{
            marginTop: 22,
            padding: "22px 48px",
            borderRadius: 999,
            backgroundColor: MUKJIZAT_COLORS.accent,
            color: "#FFFDF8",
            fontFamily,
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: "0.06em",
            boxShadow: "0 14px 32px rgba(184, 93, 67, 0.36)",
            opacity: p2,
            transform: `scale(${0.92 + 0.08 * p2})`,
          }}
        >
          SIMAK PENUTUPNYA DI BAGIAN 3 →
        </div>
      </div>
    );
  }

  return null;
};
