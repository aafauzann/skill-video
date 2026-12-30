import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";

interface EarthTextureData {
  width: number;
  height: number;
  data: Uint8ClampedArray;
}

let cachedTexture: EarthTextureData | null = null;
let texturePromise: Promise<EarthTextureData> | null = null;

const loadEarthTexture = (): Promise<EarthTextureData> => {
  if (cachedTexture) {
    return Promise.resolve(cachedTexture);
  }
  if (texturePromise) {
    return texturePromise;
  }

  texturePromise = new Promise<EarthTextureData>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const off = document.createElement("canvas");
        off.width = img.naturalWidth;
        off.height = img.naturalHeight;
        const ctx = off.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas 2D context unavailable"));
          return;
        }
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, off.width, off.height);
        cachedTexture = {
          width: off.width,
          height: off.height,
          data: imageData.data,
        };
        resolve(cachedTexture);
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => reject(new Error("Failed to load earth_realistic_equirect.jpg"));
    img.src = staticFile("images/hushun/earth_realistic_equirect.jpg");
  });

  return texturePromise;
};

// Arah cahaya matahari (normalisasi) & vektor setengah untuk kilau laut
const LX = -0.38;
const LY = 0.28;
const LZ = 0.88;
const H_LEN = Math.hypot(LX, LY, LZ + 1);
const HX = LX / H_LEN;
const HY = LY / H_LEN;
const HZ = (LZ + 1) / H_LEN;

export interface RealisticEarthProps {
  /** Ukuran tampilan CSS dalam piksel */
  size: number;
  /** Resolusi internal canvas (default: clamp size agar tajam dan cepat di CPU) */
  resolution?: number;
  /** Bujur tengah yang menghadap kamera (derajat; ~112° = Indonesia/Australia/Asia) */
  lonDeg: number;
  /** Kemiringan lintang menuju kamera (derajat; positif = belahan utara condong ke depan) */
  tiltDeg?: number;
  /** Kemiringan poros tampilan dalam derajat (default: 0 atau 12° saat berputar) */
  axisRollDeg?: number;
  /** Kekuatan halo atmosfer biru di tepi globe (0..1) */
  atmosphere?: number;
}

/**
 * Globe Bumi realistis berbasis tekstur satelit 2:1 (earth_realistic_equirect.jpg)
 * yang diproyeksikan secara ortografis 3D di <canvas> CPU murni (tanpa WebGL),
 * lengkap dengan bayangan siang/malam Lambertian, kilau laut, dan rim atmosfer biru.
 */
export const RealisticEarth: React.FC<RealisticEarthProps> = ({
  size,
  resolution,
  lonDeg,
  tiltDeg = 8,
  axisRollDeg = 0,
  atmosphere = 1,
}) => {
  const res = resolution ?? Math.min(440, Math.max(64, Math.round(size)));
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [texture, setTexture] = useState<EarthTextureData | null>(() => cachedTexture);

  useEffect(() => {
    if (cachedTexture) {
      return;
    }
    let cancelled = false;
    let released = false;
    const handle = delayRender("Load realistic Earth satellite texture");
    const release = () => {
      if (!released) {
        released = true;
        continueRender(handle);
      }
    };

    loadEarthTexture()
      .then((tex) => {
        if (!cancelled) {
          setTexture(tex);
        }
      })
      .catch(() => {
        // Tetap lepas delayRender agar render tidak hang
      })
      .finally(release);

    return () => {
      cancelled = true;
      release();
    };
  }, []);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !texture) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const imgData = ctx.createImageData(res, res);
    const out = imgData.data;
    const texW = texture.width;
    const texH = texture.height;
    const tex = texture.data;

    const R = res / 2;
    const radius = R * 0.96; // sisakan margin tipis untuk anti-alias tepi
    const lonRad = (lonDeg * Math.PI) / 180;
    const tiltRad = (tiltDeg * Math.PI) / 180;
    const cosT = Math.cos(tiltRad);
    const sinT = Math.sin(tiltRad);
    const invTwoPi = 1 / (Math.PI * 2);
    const invPi = 1 / Math.PI;

    for (let py = 0; py < res; py++) {
      const ny = -(py + 0.5 - R) / radius;
      const ny2 = ny * ny;
      for (let px = 0; px < res; px++) {
        const nx = (px + 0.5 - R) / radius;
        const r2 = nx * nx + ny2;
        if (r2 > 1.0) continue;

        const r = Math.sqrt(r2);
        const nz = Math.sqrt(1.0 - r2);

        // Rotasi lintang agar belahan bumi utara / Indonesia menghadap elok ke kamera
        const ty = ny * cosT + nz * sinT;
        const tz = -ny * sinT + nz * cosT;

        const lat = Math.asin(Math.max(-1, Math.min(1, ty)));
        const lon = Math.atan2(nx, tz) + lonRad;

        let u = (lon * invTwoPi + 0.5) % 1;
        if (u < 0) u += 1;
        const v = Math.max(0, Math.min(0.9999, 0.5 - lat * invPi));

        const tx = Math.min(texW - 1, Math.floor(u * texW));
        const tyIdx = Math.min(texH - 1, Math.floor(v * texH));
        const sIdx = (tyIdx * texW + tx) * 4;

        let sr = tex[sIdx];
        let sg = tex[sIdx + 1];
        let sb = tex[sIdx + 2];

        // Pencahayaan 3D Lambertian halus
        const ndotl = Math.max(0, nx * LX + ny * LY + nz * LZ);
        const shade = 0.42 + 0.68 * ndotl;

        // Kilau spekular matahari khusus di area laut biru
        const isOcean = sb > sr + 14 && sb > sg + 4;
        const spec = isOcean
          ? Math.pow(Math.max(0, nx * HX + ny * HY + nz * HZ), 16) * 58
          : 0;

        // Efek atmosfer biru Fresnel di pinggir bola
        const rim = Math.pow(1 - nz, 3.0) * 0.62 * atmosphere;

        sr = sr * shade + spec + 95 * rim;
        sg = sg * shade + spec + 185 * rim;
        sb = sb * shade + spec * 1.05 + 255 * rim;

        // Anti-aliasing tepi bola halus
        const edgeAlpha = r > 0.985 ? Math.max(0, (1.0 - r) / 0.015) : 1.0;

        const dIdx = (py * res + px) * 4;
        out[dIdx] = Math.min(255, Math.max(0, sr));
        out[dIdx + 1] = Math.min(255, Math.max(0, sg));
        out[dIdx + 2] = Math.min(255, Math.max(0, sb));
        out[dIdx + 3] = Math.round(edgeAlpha * 255);
      }
    }

    ctx.putImageData(imgData, 0, 0);
  }, [texture, res, lonDeg, tiltDeg, atmosphere]);

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        borderRadius: "50%",
        flexShrink: 0,
        boxShadow:
          atmosphere > 0
            ? `0 0 ${Math.round(size * 0.065)}px rgba(72, 152, 224, ${0.34 * atmosphere}), 0 ${Math.round(size * 0.03)}px ${Math.round(size * 0.07)}px rgba(15, 35, 62, 0.24)`
            : undefined,
        transform: axisRollDeg ? `rotate(${axisRollDeg.toFixed(2)}deg)` : undefined,
      }}
    >
      <canvas
        ref={canvasRef}
        width={res}
        height={res}
        style={{
          width: size,
          height: size,
          display: "block",
          borderRadius: "50%",
        }}
      />
      {/* Cincin atmosfer halus */}
      {atmosphere > 0 && (
        <div
          style={{
            position: "absolute",
            inset: Math.round(size * 0.018),
            borderRadius: "50%",
            border: `${Math.max(1, Math.round(size * 0.004))}px solid rgba(165, 220, 255, ${0.55 * atmosphere})`,
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};
