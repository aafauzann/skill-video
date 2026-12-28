import React from "react";
import { Easing, Img, interpolate, staticFile, useVideoConfig } from "remotion";
import { HighlightRect, HUSHUN_V2_COLORS } from "../hushunV2Scenes";

export interface KitabCameraHighlightProps {
  image: string;
  highlights: HighlightRect[];
  absTimeSec: number;
  /** Header judul di luar area gambar halaman kitab */
  headerTitle?: string;
  /** Opsional cover kecil (tinggi ~56px) di samping judul pada bar header atas */
  coverImage?: string;
  /** Opsional pill keterangan di bawah gambar halaman kitab (tidak menimpa teks Arab) */
  footerBadge?: string;
  /** Lebar bingkai (default 93% / ~1004px) */
  widthPct?: number;
  /** Tinggi maksimum area gambar halaman */
  maxImageHeight?: number;
  /** Opasitas keseluruhan kartu */
  opacity?: number;
}

const toFrame = (sec: number, fps: number) => Math.round(sec * fps);

/**
 * <KitabCameraHighlight /> — Halaman kitab UTUH DIAM (tanpa zoom/pan) dalam
 * Flexbox vertikal 3 bagian terpisah agar tidak ada elemen menutupi huruf Arab:
 *   1. Header bar atas (cover kecil opsional + judul & halaman)
 *   2. Gambar halaman kitab utuh 100% + overlay stabilo kuning RTL (multiply)
 *   3. Footer pill bawah (marginTop: 14px, di luar area gambar)
 */
export const KitabCameraHighlight: React.FC<KitabCameraHighlightProps> = ({
  image,
  highlights,
  absTimeSec,
  headerTitle,
  coverImage,
  footerBadge,
  widthPct = 93,
  maxImageHeight = 960,
  opacity = 1,
}) => {
  const { fps } = useVideoConfig();
  const absFrame = toFrame(absTimeSec, fps);

  return (
    <div
      style={{
        width: `${widthPct}%`,
        maxWidth: 1010,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity,
        pointerEvents: "none",
      }}
    >
      {/* 1. Bar Header Atas Bingkai (di luar area teks Arab) */}
      {(headerTitle || coverImage) && (
        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            gap: 16,
            marginBottom: 12,
            paddingLeft: 4,
          }}
        >
          {coverImage && (
            <Img
              src={staticFile(coverImage)}
              style={{
                height: 56,
                width: "auto",
                borderRadius: 6,
                border: `1.5px solid ${HUSHUN_V2_COLORS.border}`,
                boxShadow: "0 4px 12px rgba(24, 24, 24, 0.16)",
              }}
            />
          )}
          {headerTitle && (
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 22,
                fontWeight: 700,
                color: HUSHUN_V2_COLORS.ink,
                letterSpacing: "-0.01em",
              }}
            >
              {headerTitle}
            </div>
          )}
        </div>
      )}

      {/* 2. Area Gambar Halaman Kitab (UTUH DIAM, 100% bersih + stabilo RTL) */}
      <div
        style={{
          width: "100%",
          borderRadius: 14,
          overflow: "hidden",
          backgroundColor: "#FFFFFF",
          border: `1.8px solid ${HUSHUN_V2_COLORS.border}`,
          boxShadow: "0 16px 42px rgba(30, 30, 30, 0.14)",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            maxHeight: maxImageHeight,
            lineHeight: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div style={{ position: "relative", width: "100%" }}>
            <Img
              src={staticFile(image)}
              style={{
                width: "100%",
                height: "auto",
                maxHeight: maxImageHeight,
                objectFit: "contain",
                display: "block",
              }}
            />
            {highlights.map((hl, i) => {
              const p = interpolate(
                absFrame,
                [toFrame(hl.startSec, fps), toFrame(hl.endSec, fps)],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                }
              );
              if (p <= 0.01) return null;
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: `${hl.leftPct}%`,
                    top: `${hl.topPct}%`,
                    width: `${hl.widthPct}%`,
                    height: `${hl.heightPct}%`,
                    backgroundColor: "rgba(255, 224, 102, 0.50)",
                    mixBlendMode: "multiply",
                    borderRadius: 4,
                    transformOrigin: "right center",
                    transform: `scaleX(${p})`,
                    zIndex: 20,
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Footer / Pill Bawah Bingkai (marginTop: 14px, di luar area gambar) */}
      {footerBadge && (
        <div
          style={{
            marginTop: 14,
            padding: "11px 28px",
            borderRadius: 999,
            backgroundColor: "rgba(255, 252, 245, 0.96)",
            border: `1.5px solid ${HUSHUN_V2_COLORS.border}`,
            boxShadow: "0 8px 20px rgba(30, 30, 30, 0.08)",
            fontFamily: "Inter, sans-serif",
            fontSize: 23,
            fontWeight: 600,
            color: HUSHUN_V2_COLORS.ink,
            textAlign: "center",
          }}
        >
          {footerBadge}
        </div>
      )}
    </div>
  );
};
