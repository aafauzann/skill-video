#!/usr/bin/env python3
"""
Transcribe audio narrations to word-level timestamps using faster-whisper.

Usage:
  python3 scripts/transcribe.py [audio_path] [output_json]

Defaults:
  audio_path:  public/audio/narasi.mp3 (falls back to public/audio/hushun-v2-narasi.wav)
  output_json: src/subtitles.json
"""

import json
import os
import sys
import wave
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel


def load_wav_16k(path: str) -> np.ndarray:
    """Pure-Python WAV loader + linear resample to 16 kHz mono float32 (no ffmpeg needed)."""
    with wave.open(path, "rb") as wf:
        channels = wf.getnchannels()
        sampwidth = wf.getsampwidth()
        framerate = wf.getframerate()
        nframes = wf.getnframes()
        raw = wf.readframes(nframes)

    if sampwidth == 2:
        data = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    elif sampwidth == 4:
        data = np.frombuffer(raw, dtype=np.int32).astype(np.float32) / 2147483648.0
    else:
        raise ValueError(f"Unsupported WAV sample width: {sampwidth}")

    if channels > 1:
        data = data.reshape(-1, channels).mean(axis=1)

    if framerate != 16000:
        target_len = int(len(data) * 16000 / framerate)
        old_idx = np.linspace(0, len(data) - 1, num=len(data))
        new_idx = np.linspace(0, len(data) - 1, num=target_len)
        data = np.interp(new_idx, old_idx, data).astype(np.float32)

    return data


def main() -> None:
    repo_root = Path(__file__).resolve().parent.parent
    default_audio = repo_root / "public" / "audio" / "narasi.mp3"
    fallback_audio = repo_root / "public" / "audio" / "hushun-v2-narasi.wav"

    audio_path = Path(sys.argv[1]) if len(sys.argv) > 1 else (
        default_audio if default_audio.exists() else fallback_audio
    )
    out_path = Path(sys.argv[2]) if len(sys.argv) > 2 else repo_root / "src" / "subtitles.json"

    if not audio_path.exists():
        raise FileNotFoundError(f"Audio file not found: {audio_path}")

    model_size = os.environ.get("WHISPER_MODEL", "small")
    language = os.environ.get("WHISPER_LANG", "id")

    print(f"Loading faster-whisper model='{model_size}' (int8, cpu)...")
    model = WhisperModel(model_size, device="cpu", compute_type="int8")

    # Pass numpy array for WAV so it works even without system ffmpeg;
    # MP3/M4A are passed by path so faster-whisper decodes via PyAV/ffmpeg.
    audio_input = load_wav_16k(str(audio_path)) if audio_path.suffix.lower() == ".wav" else str(audio_path)

    print(f"Transcribing {audio_path} (language={language}, word_timestamps=True)...")
    segments, info = model.transcribe(
        audio_input,
        language=None if language == "auto" else language,
        word_timestamps=True,
        vad_filter=False,
    )

    words_out = []
    for seg in segments:
        if not seg.words:
            continue
        for w in seg.words:
            token = w.word.strip()
            if not token:
                continue
            words_out.append(
                {
                    "word": token,
                    "start": round(float(w.start), 3),
                    "end": round(float(w.end), 3),
                }
            )

    out_path.parent.mkdir(parents=True, exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(words_out, f, ensure_ascii=False, indent=2)

    print(f"Done! Wrote {len(words_out)} words to {out_path} (detected={info.language})")


if __name__ == "__main__":
    main()
