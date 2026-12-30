import React from "react";
import { Img, staticFile } from "remotion";
import { DEMO2D_SAFE_ZONE } from "./theme";

/**
 * Watermark monogram kecil pojok kanan bawah sesuai 2d-edukasi.md:
 * opacity 0.35 dan tetap berada di atas safe zone bawah (280px).
 */
export const Watermark: React.FC = () => {
  return (
    <Img
      src={staticFile("images/watermark-mn-dark.png")}
      alt=""
      style={{
        position: "absolute",
        right: DEMO2D_SAFE_ZONE.right,
        bottom: DEMO2D_SAFE_ZONE.bottom + 12,
        width: 54,
        height: "auto",
        opacity: 0.35,
        pointerEvents: "none",
        zIndex: 20,
      }}
    />
  );
};
