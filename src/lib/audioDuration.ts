/**
 * Parses the exact duration (in seconds) of a PCM/WAV file from its ArrayBuffer.
 * Scans RIFF chunks properly so files with extra metadata chunks (LIST, INFO, etc.)
 * still report the exact audio duration.
 */
export const parseWavDurationSeconds = (buffer: ArrayBuffer): number => {
  const view = new DataView(buffer);
  if (view.byteLength < 12) {
    throw new Error("Invalid WAV file: buffer too small.");
  }

  const readTag = (offset: number): string =>
    String.fromCharCode(
      view.getUint8(offset),
      view.getUint8(offset + 1),
      view.getUint8(offset + 2),
      view.getUint8(offset + 3)
    );

  if (readTag(0) !== "RIFF" || readTag(8) !== "WAVE") {
    throw new Error("Invalid WAV file: missing RIFF/WAVE header.");
  }

  let byteRate = 0;
  let audioFormat = 0;
  let numChannels = 0;
  let sampleRate = 0;
  let bitsPerSample = 0;
  let dataSize = 0;
  let offset = 12;

  while (offset + 8 <= view.byteLength) {
    const chunkId = readTag(offset);
    const chunkSize = view.getUint32(offset + 4, true);
    const chunkDataStart = offset + 8;

    if (chunkId === "fmt " && chunkSize >= 16 && chunkDataStart + 16 <= view.byteLength) {
      audioFormat = view.getUint16(chunkDataStart, true);
      numChannels = view.getUint16(chunkDataStart + 2, true);
      sampleRate = view.getUint32(chunkDataStart + 4, true);
      byteRate = view.getUint32(chunkDataStart + 8, true);
      bitsPerSample = view.getUint16(chunkDataStart + 14, true);
    } else if (chunkId === "data") {
      dataSize = Math.min(chunkSize, Math.max(0, view.byteLength - chunkDataStart));
      break;
    }

    // Chunks are word-aligned (padded to an even byte boundary)
    offset = chunkDataStart + chunkSize + (chunkSize % 2);
  }

  // Some exported PCM WAV files (e.g. TTS exports) store a mismatched header byteRate.
  // For uncompressed PCM (audioFormat === 1), compute it directly from sample specs.
  const effectiveByteRate =
    audioFormat === 1 && sampleRate > 0 && numChannels > 0 && bitsPerSample > 0
      ? sampleRate * numChannels * (bitsPerSample / 8)
      : byteRate;

  if (effectiveByteRate <= 0 || dataSize <= 0) {
    throw new Error("Invalid WAV file: missing fmt or data chunk.");
  }

  return dataSize / effectiveByteRate;
};

/**
 * Fetches a WAV asset URL (e.g., staticFile("audio/amar-1.wav"))
 * and returns its exact duration in seconds.
 */
export const getWavDurationInSeconds = async (src: string): Promise<number> => {
  const response = await fetch(src);
  if (!response.ok) {
    throw new Error(`Failed to fetch audio asset ${src}: HTTP ${response.status}`);
  }
  const arrayBuffer = await response.arrayBuffer();
  return parseWavDurationSeconds(arrayBuffer);
};
