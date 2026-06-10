// @vitest-environment happy-dom
// 楽譜レンダリングのヘッドレス検証: ABC ソースがパーサ警告なしで SVG に描画されること。
import abcjs from "abcjs";
import { expect, test } from "vite-plus/test";
import { abcSource } from "../src/piece.ts";

test("ABC ソースがパーサ警告なしで解析される", () => {
  const tunes = abcjs.parseOnly(abcSource);
  expect(tunes).toHaveLength(1);
  expect(tunes[0].warnings ?? []).toEqual([]);
});

test("renderAbc が4声2段の SVG を描画する", () => {
  const el = document.createElement("div");
  el.id = "paper";
  document.body.appendChild(el);
  const visual = abcjs.renderAbc(el, abcSource, { add_classes: true });
  expect(visual).toHaveLength(1);
  const svg = el.querySelector("svg");
  expect(svg).not.toBeNull();
  // 音符が実際に描かれている(30小節 × 4声 → ノートヘッドが大量にあるはず)
  const notes = el.querySelectorAll(".abcjs-note");
  expect(notes.length).toBeGreaterThan(200);
  // 大譜表: 各システムに2段(treble/bass)
  const staves = el.querySelectorAll(".abcjs-staff");
  expect(staves.length).toBeGreaterThanOrEqual(2);
});

test("setUpAudio が4トラックの MIDI データを生成する", () => {
  const tune = abcjs.parseOnly(abcSource)[0];
  const audio = tune.setUpAudio({});
  expect(audio.tracks).toHaveLength(4);
  expect(audio.totalDuration).toBeGreaterThan(0);
});
