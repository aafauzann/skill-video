#!/usr/bin/env node
"use strict";

/**
 * sync.cjs — Alat bantu sinkronisasi audio ↔ tasyjir / diagram / stabilo kitab
 * untuk skill `remotion-kajian-kitab`.
 *
 * Pemakaian:
 *   node sync.cjs dump <subtitles.json> [fromSec] [toSec] [--cut=cutEnd:resumeStart]
 *   node sync.cjs find <subtitles.json> <phrase1> [phrase2 ...] [--cut=cutEnd:resumeStart]
 *   node sync.cjs verify <subtitles.json> <anchors.json> [--max-drift=0.35] [--cut=cutEnd:resumeStart]
 *
 * Format subtitles.json yang didukung:
 *   - Whisper word list: [{ "word": "Kalau", "start": 0.0, "end": 0.18 }, ...]
 *   - Cue word list:     [{ "text": "Kalau", "startSec": 0.0, "endSec": 0.18 }, ...]
 *   - Object dengan array `words` atau `captions` berisi `words`.
 */

const fs = require("node:fs");

const SPELLING_EQUIV = [
  [/kelembaban/g, "kelembaman"],
  [/mu\s*jisat|mu\s*jizat|mucizat/g, "mukjizat"],
  [/bukan\s*kajika/g, "bukankahjika"],
  [/kedaratan/g, "kedaratan"],
  [/science/g, "sains"],
  [/astronomy/g, "astronomi"],
  [/yus[ah]a|yusa/g, "yusya"],
  [/al\s*hus[nu]l?|al\s*husun/g, "alhushun"],
  [/al\s*jisir|al\s*jisr/g, "aljisr"],
  [/al\s*qazali|al\s*ghozali|al\s*ghazali/g, "alghazali"],
  [/harokah|harakah/g, "harakah"],
  [/istimror|istimar/g, "istimrar"],
  [/rewayat/g, "riwayat"],
  [/sahih/g, "shahih"],
  [/hidaya(?!h)/g, "hidayah"],
  [/kehanjuran/g, "kehancuran"],
  [/taqdir/g, "takdir"],
  [/sunat\s*allah/g, "sunnatullah"],
  [/penggecualian/g, "pengecualian"],
  [/sallallahu/g, "shallallahu"],
  [/alayhi/g, "alaihi"],
  [/kahendak/g, "kehendak"],
  [/melayankan/g, "melainkan"],
  [/peridaran/g, "peredaran"],
];

function normToken(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

function canonFlat(raw) {
  let s = normToken(raw);
  for (const [re, rep] of SPELLING_EQUIV) {
    s = s.replace(re, rep);
  }
  return s;
}

function loadWords(filePath) {
  const raw = JSON.parse(fs.readFileSync(filePath, "utf8"));
  let arr = [];
  if (Array.isArray(raw)) {
    if (raw.length > 0 && Array.isArray(raw[0].words)) {
      arr = raw.flatMap((c) => c.words);
    } else {
      arr = raw;
    }
  } else if (Array.isArray(raw.words)) {
    arr = raw.words;
  } else if (Array.isArray(raw.captions)) {
    arr = raw.captions.flatMap((c) => c.words || []);
  }
  const merged = [];
  for (const item of arr) {
    const text = String(item.word ?? item.text ?? "").trim();
    const start = Number(item.start ?? item.startSec);
    const end = Number(item.end ?? item.endSec);
    if (!text || !Number.isFinite(start) || !Number.isFinite(end)) continue;
    if (text.startsWith("-") && merged.length > 0) {
      merged[merged.length - 1].word += text;
      merged[merged.length - 1].end = end;
      continue;
    }
    merged.push({ word: text, start, end });
  }
  return merged;
}

function parseCutFlag(args) {
  const cutArg = args.find((a) => a.startsWith("--cut="));
  if (!cutArg) return null;
  const [, val] = cutArg.split("=");
  const [cutEnd, resumeStart] = val.split(":").map(Number);
  if (!Number.isFinite(cutEnd) || !Number.isFinite(resumeStart) || resumeStart <= cutEnd) {
    throw new Error(`Format --cut tidak valid: ${val} (gunakan --cut=cutEnd:resumeStart)`);
  }
  return { cutEnd, resumeStart, removed: resumeStart - cutEnd };
}

function audioToVideoSec(audioSec, cut) {
  if (!cut) return audioSec;
  if (audioSec < cut.cutEnd) return audioSec;
  if (audioSec < cut.resumeStart) return null; // Di dalam segmen yang dipotong
  return audioSec - cut.removed;
}

function findPhrase(words, phrase, options = {}) {
  const tokens = phrase
    .split(/\s+/)
    .map(normToken)
    .filter(Boolean);
  if (tokens.length === 0) return null;

  const targetFlat = canonFlat(tokens.join(""));
  const afterSec = Number.isFinite(options.afterSec) ? options.afterSec : -Infinity;
  const beforeSec = Number.isFinite(options.beforeSec) ? options.beforeSec : Infinity;

  const normWords = words.map((w) => normToken(w.word));

  // Cari kecocokan pada gabungan karakter setelah normalisasi ejaan Whisper (tahan split/merge kata).
  for (let i = 0; i < words.length; i++) {
    if (words[i].start < afterSec || words[i].start > beforeSec) continue;
    let joined = "";
    for (let j = i; j < Math.min(words.length, i + tokens.length + 4); j++) {
      joined += normWords[j];
      const canonJoined = canonFlat(joined);
      if (canonJoined === targetFlat) {
        return {
          start: words[i].start,
          end: words[j].end,
          matched: words
            .slice(i, j + 1)
            .map((w) => w.word)
            .join(" "),
          index: i,
        };
      }
      if (canonJoined.length > targetFlat.length + 3) break;
    }
  }
  return null;
}

function verifyAnchors(words, anchors, options = {}) {
  const maxDrift = Number.isFinite(options.maxDrift) ? options.maxDrift : 0.35;
  const cut = options.cut ?? null;
  const coverGlideSec = Number.isFinite(options.coverGlideSec) ? options.coverGlideSec : 1.87;
  const results = [];
  let hasError = false;

  for (const anchor of anchors) {
    const {
      label,
      phrase,
      triggerSec,
      afterSec,
      beforeSec,
      sceneStartSec,
      kind,
      maxDrift: localMaxDrift,
    } = anchor;
    const allowed = Number.isFinite(localMaxDrift) ? localMaxDrift : maxDrift;
    const hit = findPhrase(words, phrase, { afterSec, beforeSec });
    if (!hit) {
      hasError = true;
      results.push({ label, phrase, triggerSec, status: "MISSING", message: "Frasa tidak ditemukan di transkrip" });
      continue;
    }
    const videoStart = audioToVideoSec(hit.start, cut);
    if (videoStart === null) {
      hasError = true;
      results.push({ label, phrase, triggerSec, status: "CUT", audioStart: hit.start, message: "Frasa berada di dalam segmen audio yang dipotong" });
      continue;
    }
    const drift = triggerSec - videoStart;
    const absDrift = Math.abs(drift);
    const warnings = [];
    if (kind === "kitab-highlight" && Number.isFinite(sceneStartSec) && triggerSec < sceneStartSec + coverGlideSec) {
      warnings.push(`Mulai sebelum animasi sampul kitab selesai (${(sceneStartSec + coverGlideSec).toFixed(2)}s)`);
    }
    const ok = absDrift <= allowed;
    if (!ok) hasError = true;
    results.push({
      label,
      phrase,
      matched: hit.matched,
      audioStart: Number(hit.start.toFixed(2)),
      videoStart: Number(videoStart.toFixed(2)),
      triggerSec: Number(triggerSec.toFixed(2)),
      drift: Number(drift.toFixed(2)),
      allowed,
      status: ok ? "OK" : "DRIFT",
      direction: drift < 0 ? "TERLALU CEPAT" : drift > 0 ? "TERLAMBAT" : "TEPAT",
      warnings,
    });
  }

  return { ok: !hasError, results };
}

function cmdDump(words, args, cut) {
  const nums = args.filter((a) => !a.startsWith("--")).map(Number);
  const fromSec = Number.isFinite(nums[0]) ? nums[0] : 0;
  const toSec = Number.isFinite(nums[1]) ? nums[1] : Infinity;

  let line = "";
  let lineStart = null;
  let lastEnd = 0;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (w.end < fromSec) continue;
    if (w.start > toSec) break;
    if (lineStart === null) lineStart = w.start;
    const vStart = audioToVideoSec(w.start, cut);
    const stamp =
      cut && vStart !== null && Math.abs(vStart - w.start) > 0.01
        ? `${w.start.toFixed(2)}|v${vStart.toFixed(2)}`
        : w.start.toFixed(2);
    line += `${w.word}[${stamp}] `;
    lastEnd = w.end;
    const endClause = /[.?!,]$/.test(w.word.trim());
    if (endClause || i === words.length - 1 || w.start - lineStart > 7) {
      const vLineStart = audioToVideoSec(lineStart, cut);
      const prefix =
        cut && vLineStart === null
          ? `[DIPOTONG ${lineStart.toFixed(2)}->${lastEnd.toFixed(2)}]`
          : `${lineStart.toFixed(2).padStart(6)} -> ${lastEnd.toFixed(2).padStart(6)}`;
      console.log(`${prefix} : ${line}`);
      line = "";
      lineStart = null;
    }
  }
  if (line) {
    console.log(`${lineStart.toFixed(2).padStart(6)} -> ${lastEnd.toFixed(2).padStart(6)} : ${line}`);
  }
}

function main() {
  const [cmd, subFile, ...rest] = process.argv.slice(2);
  if (!cmd || !subFile) {
    console.error("Pemakaian: node sync.cjs <dump|find|verify> <subtitles.json> ...");
    process.exit(2);
  }
  const cut = parseCutFlag(rest);
  const words = loadWords(subFile);

  if (cmd === "dump") {
    cmdDump(words, rest, cut);
    return;
  }

  if (cmd === "find") {
    const phrases = rest.filter((a) => !a.startsWith("--"));
    let missing = 0;
    for (const phrase of phrases) {
      const hit = findPhrase(words, phrase);
      if (!hit) {
        missing++;
        console.log(`MISSING | "${phrase}"`);
        continue;
      }
      const v = audioToVideoSec(hit.start, cut);
      const vStr = v === null ? "CUT" : v.toFixed(2);
      console.log(`FOUND   | audio=${hit.start.toFixed(2)}..${hit.end.toFixed(2)}s | video=${vStr}s | "${hit.matched}" (cari: "${phrase}")`);
    }
    if (missing > 0) process.exit(1);
    return;
  }

  if (cmd === "verify") {
    const anchorFile = rest.find((a) => !a.startsWith("--"));
    if (!anchorFile) {
      console.error("Berikan file anchors.json untuk perintah verify.");
      process.exit(2);
    }
    const maxArg = rest.find((a) => a.startsWith("--max-drift="));
    const maxDrift = maxArg ? Number(maxArg.split("=")[1]) : 0.35;
    const anchors = JSON.parse(fs.readFileSync(anchorFile, "utf8"));
    const report = verifyAnchors(words, anchors, { maxDrift, cut });
    for (const r of report.results) {
      if (r.status === "OK") {
        const warn = r.warnings.length ? ` [WARN: ${r.warnings.join("; ")}]` : "";
        console.log(`OK      | ${r.label.padEnd(28)} | trig=${r.triggerSec.toFixed(2)}s | vid=${r.videoStart.toFixed(2)}s | drift=${r.drift >= 0 ? "+" : ""}${r.drift.toFixed(2)}s${warn}`);
      } else {
        console.log(`${r.status.padEnd(7)} | ${r.label.padEnd(28)} | trig=${r.triggerSec}s | ${r.message ?? `vid=${r.videoStart}s drift=${r.drift >= 0 ? "+" : ""}${r.drift}s (${r.direction}, batas ±${r.allowed}s)`}`);
      }
    }
    if (!report.ok) process.exit(1);
    return;
  }

  console.error(`Perintah tidak dikenal: ${cmd}`);
  process.exit(2);
}

if (require.main === module) {
  main();
}

module.exports = { loadWords, findPhrase, verifyAnchors, audioToVideoSec, normToken };
