import React from "react";
import { Easing, Img, interpolate, staticFile, useVideoConfig } from "remotion";
import { KitabAsset, SM_COLORS } from "../constants";

interface KitabReferenceCardProps {
  kitab: KitabAsset;
  absTimeSec: number;
  enterSec: number;
  exitSec?: number;
}

/**
 * V2 Full-Width Mobile (968px) Profil Besar — following remotion-kajian-kitab V2:
 * 1) Cover opens LARGE in the center (420×600) so the audience immediately sees the book.
 * 2) Cover smoothly glides & shrinks to top-left corner hanging over the frame.
 * 3) Double-framed cream manuscript card (1004px wide) fades in with FULL-WIDTH (936px)
 *    sharp authentic scan, bright #FFDC36 multiply RTL stabilo, and big italic caption!
 */
export const KitabReferenceCard: React.FC<KitabReferenceCardProps> = ({
  kitab,
  absTimeSec,
  enterSec,
  exitSec,
}) => {
  const { fps } = useVideoConfig();
  if (absTimeSec < enterSec - 0.05) return null;

  const t = absTimeSec - enterSec;
  const f = t * fps;

  // Phase 1: cover pops in big at center (0..0.4s), holds (0.4..0.95s), glides top-left (0.95..1.65s)
  const popIn = interpolate(f, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const glide = interpolate(f, [28, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Manuscript card appears cleanly as cover finishes gliding into place
  const cardIn = interpolate(f, [40, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const fadeOut =
    exitSec !== undefined
      ? interpolate(absTimeSec, [exitSec - 0.4, exitSec], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  if (fadeOut <= 0.01) return null;

  // Interpolate cover rect: center hero -> hanging top-left corner
  const coverLeft = interpolate(glide, [0, 1], [(1080 - 420) / 2, 68]);
  const coverTop = interpolate(glide, [0, 1], [540, 412]);
  const coverW = interpolate(glide, [0, 1], [420, 162]);
  const coverH = interpolate(glide, [0, 1], [600, 232]);

  // Fit scan cleanly inside 936×520 max box, preserving exact aspect ratio & crisp ink
  const maxW = 936;
  const maxH = 500;
  const aspect = kitab.scanWidth / kitab.scanHeight;
  const scanW = Math.min(maxW, maxH * aspect);
  const scanH = scanW / aspect;
  const paperTop = 530;
  const paperH = Math.max(760, Math.round(scanH + 400));
  const scanTop = Math.round(paperTop + 178 + (paperH - 365 - scanH) / 2);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: fadeOut,
        zIndex: 25,
      }}
    >
      {/* Full-width double-framed cream manuscript card */}
      <div
        style={{
          position: "absolute",
          left: 38,
          top: paperTop,
          width: 1004,
          height: paperH,
          backgroundColor: SM_COLORS.paperCard,
          borderRadius: 24,
          border: `2.5px solid ${SM_COLORS.gold}`,
          boxShadow: "0 22px 54px rgba(30, 29, 27, 0.16)",
          opacity: cardIn,
          transform: `translateY(${interpolate(cardIn, [0, 1], [28, 0])}px)`,
          padding: 10,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 16,
            border: `1.5px solid rgba(200, 169, 107, 0.55)`,
            backgroundColor: "#FFFFFF",
          }}
        />
      </div>

      {/* Header beside docked cover */}
      <div
        style={{
          position: "absolute",
          left: 258,
          top: paperTop + 28,
          right: 68,
          opacity: cardIn,
          transform: `translateX(${interpolate(cardIn, [0, 1], [16, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: SM_COLORS.goldDeep,
            marginBottom: 6,
          }}
        >
          RUJUKAN KITAB ASLI • {kitab.label}
        </div>
        <div
          style={{
            fontFamily: "Georgia, Lora, serif",
            fontSize: 42,
            fontWeight: 700,
            color: SM_COLORS.primary,
            lineHeight: 1.15,
          }}
        >
          {kitab.title}
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
            fontSize: 24,
            fontWeight: 500,
            color: SM_COLORS.primaryMuted,
          }}
        >
          {kitab.author}
        </div>
      </div>

      {/* HUGE full-width crisp Arabic scan with bright #FFDC36 RTL stabilo */}
      <div
        style={{
          position: "absolute",
          left: Math.round((1080 - scanW) / 2),
          top: scanTop,
          width: scanW,
          height: scanH,
          opacity: cardIn,
          backgroundColor: "#FFFFFF",
          borderRadius: 10,
          overflow: "hidden",
          boxShadow: "0 6px 18px rgba(30, 29, 27, 0.06)",
        }}
      >
        <Img
          src={staticFile(kitab.scanSrc)}
          alt={kitab.title}
          style={{
            width: "100%",
            height: "100%",
            display: "block",
            objectFit: "contain",
          }}
        />
        {kitab.highlights.map((hl, idx) => {
          const dur = hl.durationSec ?? 0.75;
          // Never sweep highlighter before the card finishes revealing
          const safeStart = Math.max(hl.triggerSec, enterSec + 1.85);
          const p = interpolate(absTimeSec, [safeStart, safeStart + dur], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });
          if (p <= 0) return null;
          return (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: `${hl.left}%`,
                top: `${hl.top}%`,
                width: `${hl.width}%`,
                height: `${hl.height}%`,
                backgroundColor: SM_COLORS.stabilo,
                mixBlendMode: "multiply",
                borderRadius: 4,
                transformOrigin: "right center",
                transform: `scaleX(${p})`,
                pointerEvents: "none",
              }}
            />
          );
        })}
      </div>

      {/* Translated takeaway capsule at bottom of manuscript frame */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: paperTop + paperH - 166,
          minHeight: 122,
          display: "flex",
          alignItems: "center",
          padding: "18px 26px",
          backgroundColor: SM_COLORS.paperBase,
          borderRadius: 14,
          borderLeft: `7px solid ${SM_COLORS.sage}`,
          boxShadow: "0 4px 12px rgba(30, 29, 27, 0.05)",
          opacity: cardIn,
        }}
      >
        <div
          style={{
            fontFamily: "Georgia, Lora, serif",
            fontStyle: "italic",
            fontSize: 28,
            lineHeight: 1.42,
            color: SM_COLORS.primary,
          }}
        >
          {kitab.caption}
        </div>
      </div>

      {/* Animated hero cover: center -> glides & docks top-left */}
      <div
        style={{
          position: "absolute",
          left: coverLeft,
          top: coverTop,
          width: coverW,
          height: coverH,
          borderRadius: 12,
          overflow: "hidden",
          border: `3.5px solid ${SM_COLORS.gold}`,
          backgroundColor: "#FFFFFF",
          boxShadow:
            glide < 0.5
              ? "0 30px 64px rgba(30, 29, 27, 0.34)"
              : "0 14px 32px rgba(30, 29, 27, 0.25)",
          opacity: interpolate(popIn, [0, 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          transform: `scale(${interpolate(popIn, [0, 1], [0.82, 1])}) rotate(${interpolate(glide, [0, 1], [0, -2])}deg)`,
          zIndex: 30,
        }}
      >
        <Img
          src={staticFile(kitab.coverSrc)}
          alt={kitab.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
    </div>
  );
};
