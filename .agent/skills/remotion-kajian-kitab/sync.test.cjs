"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { findPhrase, verifyAnchors, audioToVideoSec } = require("./sync.cjs");

const sampleWords = [
  { word: "Kalau", start: 0.0, end: 0.2 },
  { word: "logika", start: 12.62, end: 13.0 },
  { word: "fisika", start: 13.16, end: 13.5 },
  { word: "inilah", start: 13.54, end: 13.9 },
  { word: "hukum", start: 106.74, end: 107.1 },
  { word: "kelembaban", start: 107.24, end: 107.8 },
  { word: "Mu", start: 183.42, end: 183.55 },
  { word: "Jisat.", start: 183.6, end: 183.9 },
  { word: "Jadi,", start: 262.04, end: 262.32 },
  { word: "Hukum", start: 265.78, end: 266.06 },
  { word: "kelembaman", start: 266.06, end: 266.6 },
  { word: "Sementara", start: 270.18, end: 270.6 },
];

test("findPhrase matches Whisper spelling variants and merged tokens", () => {
  const inertia = findPhrase(sampleWords, "hukum kelembaman");
  assert.equal(inertia.start, 106.74);

  const mukjizat = findPhrase(sampleWords, "mukjizat");
  assert.equal(mukjizat.start, 183.42);
  assert.equal(mukjizat.end, 183.9);
});

test("audioToVideoSec shifts post-cut timestamps and flags cut interior", () => {
  const cut = { cutEnd: 261.6, resumeStart: 265.65, removed: 4.05 };
  assert.equal(audioToVideoSec(100, cut), 100);
  assert.equal(audioToVideoSec(262.04, cut), null);
  assert.equal(Number(audioToVideoSec(265.78, cut).toFixed(2)), 261.73);
  assert.equal(Number(audioToVideoSec(270.18, cut).toFixed(2)), 266.13);
});

test("verifyAnchors passes aligned triggers and catches early/late drift", () => {
  const cut = { cutEnd: 261.6, resumeStart: 265.65, removed: 4.05 };
  const okReport = verifyAnchors(
    sampleWords,
    [
      { label: "Hook", phrase: "logika fisika", triggerSec: 12.62 },
      { label: "Closing 2", phrase: "sementara", triggerSec: 266.13 },
    ],
    { maxDrift: 0.25, cut }
  );
  assert.equal(okReport.ok, true);

  const badReport = verifyAnchors(
    sampleWords,
    [
      { label: "Too Early", phrase: "logika fisika", triggerSec: 10.2 },
      { label: "In Cut", phrase: "jadi", triggerSec: 262.04 },
      { label: "Missing", phrase: "tidak ada di audio", triggerSec: 5 },
    ],
    { maxDrift: 0.25, cut }
  );
  assert.equal(badReport.ok, false);
  assert.equal(badReport.results[0].status, "DRIFT");
  assert.equal(badReport.results[0].direction, "TERLALU CEPAT");
  assert.equal(badReport.results[1].status, "CUT");
  assert.equal(badReport.results[2].status, "MISSING");
});

test("verifyAnchors warns when kitab highlight starts before cover glide ends", () => {
  const report = verifyAnchors(
    sampleWords,
    [
      {
        label: "Kitab HL",
        phrase: "hukum kelembaman",
        triggerSec: 106.74,
        sceneStartSec: 106.0,
        kind: "kitab-highlight",
      },
    ],
    { maxDrift: 0.25 }
  );
  assert.equal(report.ok, true);
  assert.equal(report.results[0].warnings.length, 1);
});
