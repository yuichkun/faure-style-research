import { expect, test } from "vite-plus/test";
import { abcSource } from "../src/piece.ts";
import {
  extractVoices,
  findCrossings,
  findHiddenPerfectsOuter,
  findMelodicViolations,
  findParallelPerfects,
  findRangeViolations,
  findSpacingViolations,
} from "../src/validate.ts";

const voices = extractVoices(abcSource);

test("4声部が抽出され、全声部が30小節(全音符30個分)で終わる", () => {
  expect(voices).toHaveLength(4);
  for (const v of voices) {
    const end = Math.max(...v.map((n) => n.end));
    expect(end).toBeCloseTo(30, 5);
  }
});

test("P1a: 平行5度・平行8度なし", () => {
  expect(findParallelPerfects(voices)).toEqual([]);
});

test("P1b: 外声間の隠伏5度・8度(ソプラノ跳躍)なし", () => {
  expect(findHiddenPerfectsOuter(voices)).toEqual([]);
});

test("P2: 全声部が実証コーパス由来の声域内", () => {
  expect(findRangeViolations(voices)).toEqual([]);
});

test("P3: S–A / A–T の間隔が1オクターヴ以内", () => {
  expect(findSpacingViolations(voices)).toEqual([]);
});

test("P4: 声部交差なし(テノール主題の m15–16 の A/T を除く)", () => {
  expect(findCrossings(voices)).toEqual([]);
});

test("P6: 三全音跳躍・過大跳躍なし", () => {
  expect(findMelodicViolations(voices)).toEqual([]);
});
