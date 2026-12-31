import React from "react";
import { Easing, Img, interpolate, staticFile, useVideoConfig } from "remotion";
import { KitabAsset, SM_COLORS } from "../constants";

/** Reusable classical leather-gold typographic book cover for kitabs without uploaded cover JPG. */
export const TypoKitabCover: React.FC<{
  bg: string;
  arabicTitle?: string;
  title: string;
  author: string;
  compact?: boolean;
}> = ({ bg, arabicTitle, title, author, compact = false }) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      backgroundColor: bg,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "space-between",
      padding: compact ? "10px 8px" : "22px 16px",
      textAlign: "center",
      position: "relative",
      boxSizing: "border-box",
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: compact ? 5 : 10,
        border: `1.5px solid ${SM_COLORS.gold}`,
        borderRadius: 4,
        pointerEvents: "none",
      }}
    />
    <div style={{ width: compact ? 20 : 40, height: 2, backgroundColor: SM_COLORS.gold, marginTop: compact ? 4 : 10 }} />
    <div style={{ display: "flex", flexDirection: "column", gap: compact ? 4 : 10, zIndex: 1 }}>
      {arabicTitle && (
        <div
          style={{
            fontFamily: "Amiri, serif",
            fontSize: compact ? 15 : 28,
            fontWeight: 700,
            color: "#F3D999",
            direction: "rtl",
            lineHeight: 1.4,
          }}
        >
          {arabicTitle}
        </div>
      )}
      <div
        style={{
          fontFamily: "Georgia, Lora, serif",
          fontSize: compact ? 10 : 18,
          fontWeight: 700,
          color: "#FDFCF9",
          lineHeight: 1.2,
        }}
      >
        {title}
      </div>
    </div>
    <div
      style={{
        fontFamily: "Plus Jakarta Sans, sans-serif",
        fontSize: compact ? 7.5 : 13,
        color: "#E8CFA0",
        marginBottom: compact ? 4 : 8,
        lineHeight: 1.2,
      }}
    >
      {author}
    </div>
  </div>
);

interface KitabReferenceCardProps {
  kitab: KitabAsset;
  absTimeSec: number;
  enterSec: number;
  exitSec?: number;
}

/**
 * V2 Full-Width Mobile (968px) Profil Besar:
 * Supports both real cover JPGs and authentic leather-gold typographic covers ("typo:<hex>").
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

  const popIn = interpolate(f, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const glide = interpolate(f, [26, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const cardIn = interpolate(f, [36, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const fadeOut =
    exitSec !== undefined
      ? interpolate(absTimeSec, [exitSec - 0.35, exitSec], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  if (fadeOut <= 0.01) return null;

  const coverLeft = interpolate(glide, [0, 1], [(1080 - 420) / 2, 68]);
  const coverTop = interpolate(glide, [0, 1], [540, 412]);
  const coverW = interpolate(glide, [0, 1], [420, 162]);
  const coverH = interpolate(glide, [0, 1], [600, 232]);

  const maxW = 936;
  const maxH = 500;
  const aspect = kitab.scanWidth / kitab.scanHeight;
  const scanW = Math.min(maxW, maxH * aspect);
  const scanH = scanW / aspect;
  const paperTop = 530;
  const paperH = Math.max(760, Math.round(scanH + 400));
  const scanTop = Math.round(paperTop + 178 + (paperH - 365 - scanH) / 2);

  const isTypo = kitab.coverSrc.startsWith("typo:");

  return (
    <div style={{ position: "absolute", inset: 0, opacity: fadeOut, zIndex: 25 }}>
      {/* Double-framed cream manuscript card */}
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
            fontSize: 40,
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

      {/* Full-width crisp scan + #FFDC36 RTL stabilo */}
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
          style={{ width: "100%", height: "100%", display: "block", objectFit: "contain" }}
        />
        {kitab.highlights.map((hl, idx) => {
          const dur = hl.durationSec ?? 0.75;
          const safeStart = Math.max(hl.triggerSec, enterSec + 1.65);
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

      {/* Takeaway caption capsule */}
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

      {/* Animated hero cover: center -> top-left dock */}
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
        {isTypo ? (
          <TypoKitabCover
            bg={kitab.coverSrc.slice(5)}
            arabicTitle={kitab.arabicTitle}
            title={kitab.title}
            author={kitab.author}
            compact={glide > 0.5}
          />
        ) : (
          <Img
            src={staticFile(kitab.coverSrc)}
            alt={kitab.title}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        )}
      </div>
    </div>
  );
};
