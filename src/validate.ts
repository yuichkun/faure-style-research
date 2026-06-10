// 声部進行の機械検証器。
// abcjs の parseOnly → setUpAudio() で各声部の MIDI ピッチとオンセット(全音符単位)を抽出し、
// docs/style-rulebook.md の絶対規則(P 群)を機械チェックする。
import abcjs from "abcjs";

export type NoteEv = {
  pitch: number;
  start: number;
  end: number;
  startChar: number;
};

export const VOICE_NAMES = ["S", "A", "T", "B"] as const;

// 実証コーパス(research/05)で校正した声域のハード上下限(MIDI)
export const HARD_RANGES: Record<string, [number, number]> = {
  S: [62, 78], // D4–G♭5
  A: [55, 74], // G3–D5
  T: [50, 67], // D3–G4
  B: [41, 62], // F2–D4
};

type TrackNote = {
  cmd: string;
  pitch: number;
  start: number;
  duration: number;
  startChar: number;
};

export function extractVoices(abc: string): NoteEv[][] {
  const tune = abcjs.parseOnly(abc)[0];
  const audio = tune.setUpAudio({});
  return audio.tracks.map((track) =>
    (track.filter((e: { cmd: string }) => e.cmd === "note") as TrackNote[]).map((n) => ({
      pitch: n.pitch,
      start: n.start,
      end: n.start + n.duration,
      startChar: n.startChar,
    })),
  );
}

// 全音符単位の時刻 t (4/4 なら 1 小節 = 1.0)を小節番号(1 始まり)へ
export function barOf(t: number): number {
  return Math.floor(t) + 1;
}

function soundingAt(voice: NoteEv[], t: number): NoteEv | undefined {
  return voice.find((n) => n.start <= t && t < n.end);
}

function allOnsets(voices: NoteEv[][]): number[] {
  return [...new Set(voices.flat().map((n) => n.start))].sort((a, b) => a - b);
}

export type Issue = { rule: string; detail: string; bar: number };

// P1a: 平行5度・8度(ユニゾン含む)。両声部が新しい音高へ同時に動き、完全音程種が保たれる場合。
export function findParallelPerfects(voices: NoteEv[][]): Issue[] {
  const issues: Issue[] = [];
  const onsets = allOnsets(voices);
  for (let a = 0; a < voices.length; a++) {
    for (let b = a + 1; b < voices.length; b++) {
      for (let i = 1; i < onsets.length; i++) {
        const t0 = onsets[i - 1];
        const t1 = onsets[i];
        const pa = soundingAt(voices[a], t0);
        const pb = soundingAt(voices[b], t0);
        const ca = soundingAt(voices[a], t1);
        const cb = soundingAt(voices[b], t1);
        if (!pa || !pb || !ca || !cb) continue;
        const prevInt = Math.abs(pa.pitch - pb.pitch) % 12;
        const curInt = Math.abs(ca.pitch - cb.pitch) % 12;
        const bothMoved =
          ca.start === t1 && cb.start === t1 && ca.pitch !== pa.pitch && cb.pitch !== pb.pitch;
        if (!bothMoved) continue;
        if (prevInt === curInt && (curInt === 7 || curInt === 0)) {
          issues.push({
            rule: curInt === 7 ? "P1a 平行5度" : "P1a 平行8度",
            detail: `${VOICE_NAMES[a]}–${VOICE_NAMES[b]}: ${pa.pitch}/${pb.pitch} → ${ca.pitch}/${cb.pitch}`,
            bar: barOf(t1),
          });
        }
      }
    }
  }
  return issues;
}

// P1b: 外声間の隠伏(並達)5度・8度 — 類似進行で完全音程に到達し、ソプラノが順次でない場合。
export function findHiddenPerfectsOuter(voices: NoteEv[][]): Issue[] {
  const issues: Issue[] = [];
  const s = voices[0];
  const b = voices[voices.length - 1];
  const onsets = allOnsets([s, b]);
  for (let i = 1; i < onsets.length; i++) {
    const t0 = onsets[i - 1];
    const t1 = onsets[i];
    const ps = soundingAt(s, t0);
    const pb = soundingAt(b, t0);
    const cs = soundingAt(s, t1);
    const cb = soundingAt(b, t1);
    if (!ps || !pb || !cs || !cb) continue;
    const sMoved = cs.start === t1 && cs.pitch !== ps.pitch;
    const bMoved = cb.start === t1 && cb.pitch !== pb.pitch;
    if (!sMoved || !bMoved) continue;
    const dirS = Math.sign(cs.pitch - ps.pitch);
    const dirB = Math.sign(cb.pitch - pb.pitch);
    if (dirS !== dirB) continue; // 反行・斜行は対象外
    const curInt = Math.abs(cs.pitch - cb.pitch) % 12;
    const prevInt = Math.abs(ps.pitch - pb.pitch) % 12;
    if ((curInt === 7 || curInt === 0) && prevInt !== curInt) {
      const sStep = Math.abs(cs.pitch - ps.pitch) <= 2;
      if (!sStep) {
        issues.push({
          rule: curInt === 7 ? "P1b 隠伏5度(外声)" : "P1b 隠伏8度(外声)",
          detail: `S跳躍 ${ps.pitch}→${cs.pitch}, B ${pb.pitch}→${cb.pitch}`,
          bar: barOf(t1),
        });
      }
    }
  }
  return issues;
}

// P2: 声域
export function findRangeViolations(voices: NoteEv[][]): Issue[] {
  const issues: Issue[] = [];
  voices.forEach((voice, vi) => {
    const [lo, hi] = HARD_RANGES[VOICE_NAMES[vi]];
    for (const n of voice) {
      if (n.pitch < lo || n.pitch > hi) {
        issues.push({
          rule: "P2 声域",
          detail: `${VOICE_NAMES[vi]}: MIDI ${n.pitch}(許容 ${lo}–${hi})`,
          bar: barOf(n.start),
        });
      }
    }
  });
  return issues;
}

// P3: 間隔 — S–A ≤ 1オクターヴ、A–T ≤ 1オクターヴ(T–B は制限なし)
export function findSpacingViolations(voices: NoteEv[][]): Issue[] {
  const issues: Issue[] = [];
  const onsets = allOnsets(voices);
  for (const t of onsets) {
    const s = soundingAt(voices[0], t);
    const a = soundingAt(voices[1], t);
    const tn = soundingAt(voices[2], t);
    if (s && a && s.pitch - a.pitch > 12) {
      issues.push({
        rule: "P3 間隔 S–A",
        detail: `${s.pitch - a.pitch} 半音`,
        bar: barOf(t),
      });
    }
    if (a && tn && a.pitch - tn.pitch > 12) {
      issues.push({
        rule: "P3 間隔 A–T",
        detail: `${a.pitch - tn.pitch} 半音`,
        bar: barOf(t),
      });
    }
  }
  return issues;
}

// P4: 声部交差。A–T はテノールが主旋律を担う小節(15–16)のみ許容(コーパス実証の例外)。
export function findCrossings(
  voices: NoteEv[][],
  tenorTuneBars: [number, number] = [15, 16],
): Issue[] {
  const issues: Issue[] = [];
  const onsets = allOnsets(voices);
  for (const t of onsets) {
    const bar = barOf(t);
    const s = soundingAt(voices[0], t);
    const a = soundingAt(voices[1], t);
    const tn = soundingAt(voices[2], t);
    const b = soundingAt(voices[3], t);
    if (s && a && s.pitch < a.pitch) {
      issues.push({ rule: "P4 交差 S/A", detail: `${s.pitch} < ${a.pitch}`, bar });
    }
    if (a && tn && a.pitch < tn.pitch) {
      const licensed = bar >= tenorTuneBars[0] && bar <= tenorTuneBars[1];
      if (!licensed) {
        issues.push({ rule: "P4 交差 A/T", detail: `${a.pitch} < ${tn.pitch}`, bar });
      }
    }
    if (tn && b && tn.pitch < b.pitch) {
      issues.push({ rule: "P4 交差 T/B", detail: `${tn.pitch} < ${b.pitch}`, bar });
    }
  }
  return issues;
}

// P6: 旋律線 — 三全音跳躍の禁止、跳躍幅の制限(上3声は6度まで、バスは8度まで)
export function findMelodicViolations(voices: NoteEv[][]): Issue[] {
  const issues: Issue[] = [];
  voices.forEach((voice, vi) => {
    const maxLeap = VOICE_NAMES[vi] === "B" ? 12 : 9;
    for (let i = 1; i < voice.length; i++) {
      // 休符を挟む場合(時間が連続しない)はフレーズ境界とみなし対象外
      if (Math.abs(voice[i].start - voice[i - 1].end) > 1e-9) continue;
      const leap = Math.abs(voice[i].pitch - voice[i - 1].pitch);
      if (leap === 6) {
        issues.push({
          rule: "P6 三全音跳躍",
          detail: `${VOICE_NAMES[vi]}: ${voice[i - 1].pitch}→${voice[i].pitch}`,
          bar: barOf(voice[i].start),
        });
      } else if (leap > maxLeap) {
        issues.push({
          rule: "P6 過大跳躍",
          detail: `${VOICE_NAMES[vi]}: ${leap} 半音`,
          bar: barOf(voice[i].start),
        });
      }
    }
  });
  return issues;
}

export function validateAll(abc: string): Issue[] {
  const voices = extractVoices(abc);
  return [
    ...findParallelPerfects(voices),
    ...findHiddenPerfectsOuter(voices),
    ...findRangeViolations(voices),
    ...findSpacingViolations(voices),
    ...findCrossings(voices),
    ...findMelodicViolations(voices),
  ];
}
