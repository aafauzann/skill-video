import { interpolate } from "remotion";

export const drawProgress = (
  absTimeSec: number,
  startSec: number,
  durationSec = 1.1
): number =>
  interpolate(absTimeSec, [startSec, startSec + durationSec], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const dashStyle = (length: number, p: number) => ({
  strokeDasharray: length,
  strokeDashoffset: length * (1 - p),
});
