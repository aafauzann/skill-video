import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ALJAM3_COLORS } from "../data/scenes";

/**
 * TroubleshootCard — Kartu panduan animasi Google Light Mode untuk Scene 6
 * ("Solusi jika tombol + / menu konektor kustom tidak muncul").
 * 1. Simulasi mengetik `myaccount.google.com/language` di address bar
 * 2. Dropdown bahasa terbuka -> `English (United Kingdom)` terpilih dengan centang hijau
 * 3. Animasi ikon Reload kembali ke Gemini Web -> tombol `+` muncul
 */
export const TroubleshootCard: React.FC<{ fontFamily: string }> = ({
  fontFamily,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({
    frame,
    fps,
    config: { damping: 24, stiffness: 100 },
    durationInFrames: 24,
  });

  const urlText = "myaccount.google.com/language";
  const typedCount = Math.floor(
    interpolate(frame, [16, 115], [0, urlText.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const shownUrl = urlText.slice(0, typedCount);

  const dropdownIn =
    frame >= 120
      ? spring({
          frame: frame - 120,
          fps,
          config: { damping: 24, stiffness: 110 },
        })
      : 0;

  const checkIn =
    frame >= 200
      ? spring({
          frame: frame - 200,
          fps,
          config: { damping: 18, stiffness: 140 },
        })
      : 0;

  const reloadIn =
    frame >= 265
      ? spring({
          frame: frame - 265,
          fps,
          config: { damping: 22, stiffness: 110 },
        })
      : 0;

  const reloadSpin = interpolate(frame, [275, 330], [0, 360], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const plusPop =
    frame >= 330
      ? spring({
          frame: frame - 330,
          fps,
          config: { damping: 14, stiffness: 160 },
        })
      : 0;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "rgba(247, 245, 240, 0.72)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 36px",
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: "100%",
          backgroundColor: "#FFFFFF",
          borderRadius: 28,
          border: `1.5px solid ${ALJAM3_COLORS.border}`,
          padding: "30px 26px",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.14)",
          display: "flex",
          flexDirection: "column",
          gap: 20,
          fontFamily,
          opacity: cardIn,
          transform: `translateY(${interpolate(cardIn, [0, 1], [24, 0])}px) scale(${interpolate(cardIn, [0, 1], [0.95, 1])})`,
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: ALJAM3_COLORS.googleBlue,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Solusi Cepat
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 800,
              color: ALJAM3_COLORS.ink,
              lineHeight: 1.25,
            }}
          >
            Tombol + Tidak Muncul?
          </div>
        </div>

        {/* 1. Simulasi Address Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: "#F1F3F4",
            borderRadius: 999,
            padding: "12px 18px",
            border: "1.5px solid #DADCE0",
          }}
        >
          <span style={{ fontSize: 16, color: ALJAM3_COLORS.googleBlue }}>🔒</span>
          <span
            style={{
              fontSize: 17,
              fontWeight: 600,
              color: ALJAM3_COLORS.ink,
              whiteSpace: "nowrap",
              overflow: "hidden",
            }}
          >
            {shownUrl}
            <span
              style={{
                display: "inline-block",
                width: 2,
                height: "0.95em",
                backgroundColor: ALJAM3_COLORS.googleBlue,
                marginLeft: 2,
                verticalAlign: "-0.12em",
                opacity: frame < 120 ? 1 : 0,
              }}
            />
          </span>
        </div>

        {/* 2. Dropdown Bahasa */}
        <div
          style={{
            borderRadius: 18,
            border: "1.5px solid #DADCE0",
            overflow: "hidden",
            opacity: dropdownIn,
            transform: `scale(${interpolate(dropdownIn, [0, 1], [0.95, 1])})`,
          }}
        >
          <div
            style={{
              padding: "10px 16px",
              backgroundColor: "#F8F9FA",
              fontSize: 14,
              fontWeight: 700,
              color: ALJAM3_COLORS.muted,
              borderBottom: "1px solid #E8EAED",
            }}
          >
            Bahasa Utama (Preferred Language)
          </div>
          <div
            style={{
              padding: "12px 16px",
              fontSize: 17,
              color: ALJAM3_COLORS.muted,
              borderBottom: "1px solid #F1F3F4",
              textDecoration: checkIn > 0.3 ? "line-through" : "none",
              opacity: checkIn > 0.3 ? 0.55 : 1,
            }}
          >
            Bahasa Indonesia
          </div>
          <div
            style={{
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor:
                checkIn > 0.1 ? "rgba(24, 128, 56, 0.08)" : "#FFFFFF",
              fontSize: 18,
              fontWeight: 700,
              color:
                checkIn > 0.1 ? ALJAM3_COLORS.success : ALJAM3_COLORS.ink,
            }}
          >
            <span>English (United Kingdom)</span>
            <span
              style={{
                display: "inline-flex",
                width: 28,
                height: 28,
                borderRadius: 999,
                backgroundColor: ALJAM3_COLORS.success,
                color: "#FFFFFF",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                fontWeight: 800,
                transform: `scale(${checkIn})`,
              }}
            >
              ✓
            </span>
          </div>
        </div>

        {/* 3. Reload -> Tombol + Muncul */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 18px",
            borderRadius: 16,
            backgroundColor: "#F8F9FA",
            border: "1.5px solid #E8EAED",
            opacity: reloadIn,
            transform: `translateY(${interpolate(reloadIn, [0, 1], [10, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 999,
                backgroundColor: "#E8F0FE",
                color: ALJAM3_COLORS.googleBlue,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                fontWeight: 800,
                transform: `rotate(${reloadSpin}deg)`,
              }}
            >
              ↻
            </div>
            <span
              style={{
                fontSize: 17,
                fontWeight: 600,
                color: ALJAM3_COLORS.ink,
              }}
            >
              Muat ulang Gemini Web
            </span>
          </div>

          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              backgroundColor: ALJAM3_COLORS.googleBlue,
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
              boxShadow: "0 4px 14px rgba(26, 115, 232, 0.35)",
              transform: `scale(${plusPop})`,
            }}
          >
            +
          </div>
        </div>
      </div>
    </div>
  );
};
