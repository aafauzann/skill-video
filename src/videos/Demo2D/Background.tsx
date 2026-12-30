import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { DEMO2D_COLORS } from "./theme";

/**
 * Latar editorial warm off-white (#F7F4EE) dengan tekstur kertas halus
 * dari aset public/images/bg_kertas_kosong.jpg (tanpa filter SVG berat agar render CI cepat).
 */
export const Background: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: DEMO2D_COLORS.bg,
        overflow: "hidden",
      }}
    >
      <Img
        src={staticFile("images/bg_kertas_kosong.jpg")}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.42,
          mixBlendMode: "multiply",
          pointerEvents: "none",
        }}
      />

      {/* Bingkai garis tipis editorial di luar konten, tidak mengganggu safe zone */}
      <div
        style={{
          position: "absolute",
          top: 44,
          right: 44,
          bottom: 44,
          left: 44,
          border: `1px solid ${DEMO2D_COLORS.border}`,
          opacity: 0.65,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
