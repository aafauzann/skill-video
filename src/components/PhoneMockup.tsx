import React from "react";
import { ALJAM3_COLORS, BrandTheme } from "../data/scenes";

export interface PhoneMockupProps {
  stepLabel: string;
  brand: BrandTheme;
  /** Indeks langkah aktif (0-based) untuk progress indicator */
  stepIndex: number;
  totalSteps: number;
  fontFamily: string;
  children: React.ReactNode;
}

/**
 * PhoneMockup — Bingkai smartphone modern minimalis (light editorial theme)
 * dengan Step Pill & indikator progres di bagian atas.
 */
export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  stepLabel,
  brand,
  stepIndex,
  totalSteps,
  fontFamily,
  children,
}) => {
  const accent =
    brand === "google" ? ALJAM3_COLORS.googleBlue : ALJAM3_COLORS.terracotta;
  const progressPct = Math.min(100, Math.round(((stepIndex + 1) / totalSteps) * 100));

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: 108,
        pointerEvents: "none",
      }}
    >
      {/* Step Pill & Progress Bar */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          marginBottom: 28,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 26px",
            borderRadius: 999,
            backgroundColor: "#FFFFFF",
            border: `1.5px solid ${ALJAM3_COLORS.border}`,
            boxShadow: "0 6px 20px rgba(0, 0, 0, 0.06)",
            fontFamily,
            fontSize: 24,
            fontWeight: 700,
            color: ALJAM3_COLORS.ink,
            letterSpacing: "-0.01em",
          }}
        >
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: 999,
              backgroundColor: accent,
            }}
          />
          {stepLabel}
        </div>

        {/* Garis progres tipis */}
        <div
          style={{
            width: 240,
            height: 5,
            borderRadius: 999,
            backgroundColor: "rgba(30, 30, 30, 0.08)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: "100%",
              borderRadius: 999,
              backgroundColor: accent,
            }}
          />
        </div>
      </div>

      {/* Bingkai Smartphone Modern Minimalis */}
      <div
        style={{
          position: "relative",
          width: 636,
          height: 1320,
          borderRadius: 56,
          padding: 16,
          background: "linear-gradient(145deg, #2C3036 0%, #1C1F24 100%)",
          boxShadow:
            "0 36px 80px rgba(24, 24, 28, 0.20), 0 10px 24px rgba(24, 24, 28, 0.12), inset 0 0 0 1.5px rgba(255, 255, 255, 0.10)",
        }}
      >
        {/* Layar Smartphone */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            borderRadius: 42,
            overflow: "hidden",
            backgroundColor: "#FFFFFF",
          }}
        >
          {children}

          {/* Kamera punch-hole super halus di tengah atas */}
          <div
            style={{
              position: "absolute",
              top: 12,
              left: "50%",
              width: 14,
              height: 14,
              marginLeft: -7,
              borderRadius: 999,
              backgroundColor: "rgba(20, 22, 26, 0.85)",
              zIndex: 60,
              pointerEvents: "none",
            }}
          />
        </div>
      </div>
    </div>
  );
};
