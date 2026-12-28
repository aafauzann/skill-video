import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {stripTypeScriptTypes} from "node:module";

async function load(path) {
  const source = readFileSync(new URL(path, import.meta.url), "utf8");
  return import("data:text/javascript," + encodeURIComponent(stripTypeScriptTypes(source)));
}

const {validateCaptions, verifiedWords} = await load("../src/components/subtitleTiming.ts");
const cue = {startSec: 1, endSec: 2, segments: [{text:"Air mengalir."}]};
const words = [
  {text:"Air", startSec:1, endSec:1.3},
  {text:"mengalir.", startSec:1.45, endSec:2},
];
assert.equal(verifiedWords(cue), null);
assert.equal(verifiedWords({...cue, words}), words);
for (const bad of [[], words.slice(1), words.toReversed(),
  [words[0], {...words[1], startSec:1.2}],
  [words[0], {...words[1], text:"diam."}],
  [words[0], {...words[1], endSec:NaN}]]) {
  assert.equal(verifiedWords({...cue, words:bad}), null);
  assert.throws(() => validateCaptions([{...cue, words:bad}], 2));
}
assert.throws(() => validateCaptions([cue, cue], 3));
assert.throws(() => validateCaptions([cue], 1.9));

// Load the actual scene data without requiring Remotion or Part 1's palette.
const path = new URL("../src/data/mukjizat-pangan-air-part2.ts", import.meta.url);
const source = readFileSync(path, "utf8").replace(/^import .*part1";/m, "const MUKJIZAT_COLORS = {};");
const {MUKJIZAT2_SCENES: scenes, MUKJIZAT2_AUDIO_DURATION_SEC: duration} =
  await import("data:text/javascript," + encodeURIComponent(stripTypeScriptTypes(source)));
const cues = scenes.flatMap(s => s.subtitles);
validateCaptions(cues, duration);
for (const scene of scenes) {
  for (const c of scene.subtitles)
    assert.ok(c.startSec >= scene.startSec && c.endSec <= scene.endSec);
}
const at = t => cues.find(c => c.startSec <= t && t < c.endSec)?.segments[0].text;
assert.equal(at(10), undefined);
assert.match(at(10.6), /^Pertama/);
assert.match(at(70.1), /^Sedangkan/);
assert.match(at(137), /^Lalu/);
assert.match(at(145), /pernah merasakan/);
assert.equal(at(146.1), undefined);
assert.match(at(146.7), /^Simak/);
console.log("OK", cues.length, "frasa,", scenes.length, "adegan");

const {part2Letters} = await load("../src/scenes/mukjizatPart2Letters.ts");
assert.equal(part2Letters.length, cues.length);
for (const [i, {text, times}] of part2Letters.entries()) {
  const c = cues[i];
  assert.equal(text.replaceAll("\n", " "), c.segments.map(s => s.text).join(""));
  assert.ok(text.split("\n").length <= 2);
  assert.equal(times.length, text.match(/[\p{L}\p{N}-]/gu).length);
  assert.equal(times[0], c.startSec);
  assert.ok(times.at(-1) < c.endSec);
  let previous = -1;
  for (const time of times) {
    const frame = Math.ceil(time * 30 - 1e-8);
    assert.ok(frame > previous, "Duplicate or reversed letter at cue " + i);
    previous = frame;
  }
}
console.log("OK", part2Letters.length, "frasa per huruf");

const {hybridCaptions, overviewWindows, showingOverview, revealAt} =
  await load("../src/scenes/mukjizatPart2Timing.ts");
validateCaptions(hybridCaptions, duration);
assert.equal(hybridCaptions.length, cues.length);
assert.equal(hybridCaptions.flatMap(c => c.words).length, 292);
for (const [i, c] of hybridCaptions.entries()) {
  assert.equal(c.segments[0].text.replaceAll("\n", " "), cues[i].segments.map(s => s.text).join(""));
  assert.equal(Math.round(100 * (cues[i].startSec - c.startSec)), 10);
  assert.equal(c.words[0].startSec, c.startSec);
  assert.equal(c.words.at(-1).endSec, c.endSec);
}
for (const [i, [start, end]] of overviewWindows.entries()) {
  const word = hybridCaptions.find(c => c.startSec === start)?.words[0].text;
  assert.equal(word, ["Pertama,", "Kedua,", "Ketiga,", "Keempat,"][i]);
  assert.equal(showingOverview(start), true);
  assert.equal(showingOverview(end), false);
  assert.equal(revealAt(start - 0.001, start), 0);
  assert.ok(revealAt(start, start) > 0);
}
for (let f = 0; f < Math.round(duration * 30); f++) {
  const t = f / 30;
  if (!showingOverview(t)) {
    assert.equal(scenes.filter(s => s.startFrame <= f && f < s.startFrame + s.durationInFrames).length, 1);
  }
  const visible = hybridCaptions.filter(c => c.startSec <= t && t < c.endSec);
  assert.ok(visible.length <= 1);
  for (const c of visible) {
    assert.equal(c.words.filter(w => w.startSec <= t && t < w.endSec).length, 1);
  }
}
console.log("OK Hybrid F4, 292 kata, empat cabang, 4479 frame");
