import React from "react";
import { Img, staticFile } from "remotion";

export type WatermarkTone = "light-bg" | "dark-bg" | "auto";

export interface WatermarkOverlayProps {
  /**
   * Menyesuaikan warna watermark dengan latar belakang video:
   * - "light-bg": tinta gelap (#1E2A24) untuk latar terang/kertas krem
   * - "dark-bg": tinta terang (#F6F2E9) untuk latar gelap/malam
   * - "auto": otomatis kontras via mixBlendMode: "difference"
   */
  tone?: WatermarkTone;
  /** Tingkat opasitas watermark (default 0.25 / 25%) */
  opacity?: number;
  /** Lebar watermark dalam piksel (default 68px) */
  width?: number;
  /** Jarak dari tepi kanan (default 62px) */
  right?: number;
  /** Jarak dari tepi bawah (default 64px) */
  bottom?: number;
}

/**
 * Watermark monogram wajib untuk seluruh video render di repo Skill-video.
 * Letakkan di layer paling atas di dalam <AbsoluteFill> komposisi utama.
 */
export const WatermarkOverlay: React.FC<WatermarkOverlayProps> = ({
  tone = "auto",
  opacity = 0.25,
  width = 68,
  right = 62,
  bottom = 64,
}) => {
  const src =
    tone === "light-bg"
      ? staticFile("images/watermark-mn-dark.png")
      : staticFile("images/watermark-mn-light.png");

  return (
    <Img
      src={src}
      style={{
        position: "absolute",
        right,
        bottom,
        width,
        height: "auto",
        opacity,
        mixBlendMode: tone === "auto" ? "difference" : "normal",
        pointerEvents: "none",
      }}
    />
  );
};
