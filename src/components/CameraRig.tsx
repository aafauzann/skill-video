import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ZoomKeyframe } from "../data/scenes";

export interface CameraRigProps {
  keyframes: ZoomKeyframe[];
  children: React.ReactNode;
}

/**
 * CameraRig — Auto-Zoom & Pan sinematik bergaya Screen Studio.
 * Menggunakan spring() dengan damping tinggi (200) & stiffness (110)
 * tanpa overshoot berlebihan, mengarah tepat ke (focalX%, focalY%).
 */
export const CameraRig: React.FC<CameraRigProps> = ({ keyframes, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let scale = 1;
  let focalX = 50;
  let focalY = 50;

  if (keyframes.length > 0) {
    scale = keyframes[0].scale;
    focalX = keyframes[0].focalX;
    focalY = keyframes[0].focalY;

    for (let i = 1; i < keyframes.length; i++) {
      const prev = keyframes[i - 1];
      const curr = keyframes[i];
      if (frame < curr.startFrame) break;

      const dur = Math.max(1, curr.endFrame - curr.startFrame);
      const progress = spring({
        frame: frame - curr.startFrame,
        fps,
        config: { damping: 200, stiffness: 110, mass: 1 },
        durationInFrames: dur,
      });

      scale = interpolate(progress, [0, 1], [prev.scale, curr.scale]);
      focalX = interpolate(progress, [0, 1], [prev.focalX, curr.focalX]);
      focalY = interpolate(progress, [0, 1], [prev.focalY, curr.focalY]);
    }
  }

  // Geser layar agar titik (focalX%, focalY%) berpindah ke tengah viewport saat zoom > 1.0
  const rawTx = (50 - focalX) * (scale - 1);
  const rawTy = (50 - focalY) * (scale - 1);

  // Batasi agar tepi gambar tidak pernah keluar membentuk celah kosong di dalam bezel HP
  const maxPan = ((scale - 1) / (2 * scale)) * 100 * scale;
  const tx = Math.max(-maxPan, Math.min(maxPan, rawTx));
  const ty = Math.max(-maxPan, Math.min(maxPan, rawTy));

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${tx}%, ${ty}%) scale(${scale})`,
          transformOrigin: "50% 50%",
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
};
