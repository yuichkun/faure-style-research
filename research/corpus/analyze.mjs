// Empirical analysis of Fauré choral part-writing from LilyPond sources.
// No npm dependencies. Parses \relative-mode LilyPond voice variables,
// reconstructs absolute pitches + onset times, and reports:
//   - per-voice ranges and time-weighted tessitura
//   - melodic interval histograms (stepwise vs leap behavior)
//   - pairwise motion classification (contrary/oblique/similar/parallel)
//   - consecutive perfect 5th/8ve detection between all voice pairs
//   - voice crossing, spacing between adjacent voices
//   - 4-voice slice chord quality + doubling stats (root-position triads etc.)
//   - homorhythm rate, melisma rate (notes under slurs), texture density
// Usage: node analyze.mjs

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

// ---------- pitch tables ----------
const LETTER_SEMITONE = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const LETTERS = ["c", "d", "e", "f", "g", "a", "b"];

// Dutch (LilyPond default) note names -> { letter, alter }
function dutchNote(tok) {
  const m = /^([a-g])(isis|eses|is|es|s)?$/.exec(tok);
  if (!m) return null;
  let alter = 0;
  if (m[2] === "is") alter = 1;
  else if (m[2] === "isis") alter = 2;
  else if (m[2] === "es" || m[2] === "s")
    alter = -1; // as, es
  else if (m[2] === "eses") alter = -2;
  return { letter: m[1], alter };
}

// Italian note names -> { letter, alter }
const ITAL = { do: "c", re: "d", mi: "e", fa: "f", sol: "g", la: "a", si: "b" };
function italianNote(tok) {
  const m = /^(do|re|mi|fa|sol|la|si)(bb|dd|b|d)?$/.exec(tok);
  if (!m) return null;
  let alter = 0;
  if (m[2] === "d") alter = 1;
  else if (m[2] === "dd") alter = 2;
  else if (m[2] === "b") alter = -1;
  else if (m[2] === "bb") alter = -2;
  return { letter: ITAL[m[1]], alter };
}

function midiOf(letter, alter, octave) {
  // octave per LilyPond absolute: c' = C4 -> octave 4. midi C4 = 60.
  return 12 * (octave + 1) + LETTER_SEMITONE[letter] + alter;
}
function nameOf(midi) {
  const N = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];
  return N[((midi % 12) + 12) % 12] + (Math.floor(midi / 12) - 1);
}

// ---------- LilyPond cleanup ----------
function cleanBody(src) {
  let s = src;
  s = s.replace(/%[^\n]*/g, " ");
  s = s.replace(/\\key\s+[a-z]+\s*\\(major|minor)/g, " ");
  s = s.replace(/\\clef\s+"[^"]*"/g, " ").replace(/\\clef\s+[\w_]+/g, " ");
  s = s.replace(/\\time\s+\d+\/\d+/g, " ");
  s = s.replace(/\\mark\s*\\default/g, " ");
  s = s.replace(/#'\([^)]*\)/g, " "); // scheme pairs (contain parens!)
  s = s.replace(/#'[\w-]+/g, " ");
  s = s.replace(/##[tf]/g, " ");
  s = s.replace(/#-?[\d.]+/g, " ");
  s = s.replace(/#"[^"]*"/g, " ");
  s = s.replace(/"[^"]*"/g, " ");
  s = s.replace(/<>/g, " ");
  s = s.replace(/[-^_]?\\[a-zA-Z]+/g, " "); // \p \breathe \tweak \tag ^\f ...
  s = s.replace(/[-^_]?\\[<>!()]/g, " "); // \< \! \( \)
  s = s.replace(/[-^_][.>^+!_-]/g, " "); // articulation shorthands
  s = s.replace(/\|/g, " ");
  return s;
}

// ---------- tokenizer / event builder ----------
function parseVoice(body, refPitch, lang, splices = {}) {
  const noteFn = lang === "italiano" ? italianNote : dutchNote;
  const clean = cleanBody(body);
  const toks =
    clean.match(/<<|>>|<|>|\{|\}|\(|\)|~|[a-zA-Z]+[',]*(?:=[',]*)?|\*\d+(?:\/\d+)?|\d+\.*|\./g) ||
    [];

  // reference pitch e.g. "g'" or "do''"
  const rm = /^([a-z]+)([',]*)$/.exec(refPitch.trim());
  const rp = noteFn(rm[1]);
  let prev = {
    letterIdx: LETTERS.indexOf(rp.letter),
    octave: 3 + (rm[2].match(/'/g) || []).length - (rm[2].match(/,/g) || []).length,
  };

  let t = 0; // time in whole notes
  let lastDur = 1 / 4;
  const events = []; // {start, dur, midi, tieFrom, inSlur}
  let slurDepth = 0;
  let pendingTie = false;
  let i = 0;

  function readDuration(startIdx) {
    // returns [durationWholeNotes or null, nextIdx]
    let j = startIdx;
    let dur = null;
    const dm = /^(\d+)(\.*)$/.exec(toks[j] || "");
    if (dm) {
      const base = 1 / parseInt(dm[1], 10);
      let d = base;
      let add = base;
      for (let k = 0; k < dm[2].length; k++) {
        add /= 2;
        d += add;
      }
      dur = d;
      j++;
    }
    const mm = /^\*(\d+)(?:\/(\d+))?$/.exec(toks[j] || "");
    if (mm) {
      const mult = parseInt(mm[1], 10) / (mm[2] ? parseInt(mm[2], 10) : 1);
      dur = (dur ?? lastDur) * mult;
      j++;
    }
    return [dur, j];
  }

  function placeRelative(np, marks, check) {
    // LilyPond relative rule: target letter placed within a 4th of prev
    let diff = LETTERS.indexOf(np.letter) - prev.letterIdx;
    let oct = prev.octave;
    if (diff > 3) oct -= 1;
    if (diff < -3) oct += 1;
    let pos = LETTERS.indexOf(np.letter);
    oct += (marks.match(/'/g) || []).length - (marks.match(/,/g) || []).length;
    if (check !== undefined) {
      const want = 3 + (check.match(/'/g) || []).length - (check.match(/,/g) || []).length;
      if (want !== oct) {
        process.stderr.write(
          `octave-check correction: ${np.letter}${marks} rel=${oct} check=${want}\n`,
        );
        oct = want;
      }
    }
    prev = { letterIdx: pos, octave: oct };
    return midiOf(np.letter, np.alter, oct);
  }

  function skipToMatching(open, close, startIdx) {
    let depth = 1;
    let j = startIdx;
    while (j < toks.length && depth > 0) {
      if (toks[j] === open) depth++;
      else if (toks[j] === close) depth--;
      j++;
    }
    return j;
  }

  // simultaneous-block state: when we enter << {first voice} ... >>,
  // we parse the first braced group and skip the rest (second divisi voice).
  const simulStack = [];
  while (i < toks.length) {
    const tok = toks[i];
    if (splices[tok]) {
      const seg = splices[tok];
      for (const e of seg.events) {
        events.push({ ...e, start: t + e.start, midi: e.midi + seg.semitones });
      }
      t += seg.totalDur;
      i++;
      continue; // relative state stale; following octave check corrects it
    }
    if (tok === "<<") {
      // find the first '{' after this and parse its contents; remember to skip after '}'
      i++;
      while (i < toks.length && toks[i] !== "{") i++;
      if (i < toks.length) {
        simulStack.push(true);
        i++; // enter first group
      }
      continue;
    }
    if (tok === "{") {
      simulStack.push(false);
      i++;
      continue;
    }
    if (tok === "}") {
      const wasSimul = simulStack.pop();
      i++;
      if (wasSimul) {
        // skip remainder of << ... >>
        let depth = 1;
        while (i < toks.length && depth > 0) {
          if (toks[i] === "<<") depth++;
          else if (toks[i] === ">>") depth--;
          i++;
        }
      }
      continue;
    }
    if (tok === ">>") {
      i++;
      continue;
    }
    if (tok === "(") {
      slurDepth++;
      i++;
      continue;
    }
    if (tok === ")") {
      slurDepth = Math.max(0, slurDepth - 1);
      i++;
      continue;
    }
    if (tok === "~") {
      pendingTie = true;
      i++;
      continue;
    }
    if (tok === "<") {
      // chord: collect notes until '>'
      i++;
      const chordMidis = [];
      let firstState = null;
      while (i < toks.length && toks[i] !== ">") {
        const nm = /^([a-z]+)([',]*)(?:=([',]*))?$/.exec(toks[i]);
        if (nm) {
          const np = noteFn(nm[1]);
          if (np) {
            chordMidis.push(placeRelative(np, nm[2], nm[3]));
            if (firstState === null) firstState = { ...prev };
          }
        }
        i++;
      }
      i++; // consume '>'
      if (firstState) prev = firstState; // LilyPond: note after chord is relative to chord's FIRST note
      let [dur, ni] = readDuration(i);
      i = ni;
      if (dur == null) dur = lastDur;
      else lastDur = dur;
      // top note = melodic line of this voice (divisi). record top.
      const midi = Math.max(...chordMidis);
      events.push({
        start: t,
        dur,
        midi,
        tieFrom: pendingTie,
        inSlur: slurDepth > 0,
        divisi: chordMidis,
      });
      pendingTie = false;
      t += dur;
      continue;
    }
    if (/^[rRs]$/.test(tok)) {
      let [dur, ni] = readDuration(i + 1);
      i = ni;
      if (dur == null) dur = lastDur;
      else if (tok !== "R") lastDur = dur; // R*N keeps lastDur semantics anyway
      t += dur;
      pendingTie = false;
      continue;
    }
    const nm = /^([a-z]+)([',]*)(?:=([',]*))?$/.exec(tok);
    if (nm) {
      const np = noteFn(nm[1]);
      if (np) {
        const midi = placeRelative(np, nm[2], nm[3]);
        let [dur, ni] = readDuration(i + 1);
        i = ni;
        if (dur == null) dur = lastDur;
        else lastDur = dur;
        events.push({ start: t, dur, midi, tieFrom: pendingTie, inSlur: slurDepth > 0 });
        pendingTie = false;
        t += dur;
        continue;
      }
    }
    i++; // unknown token
  }

  // merge ties
  const merged = [];
  for (const e of events) {
    const last = merged[merged.length - 1];
    if (
      e.tieFrom &&
      last &&
      last.midi === e.midi &&
      Math.abs(last.start + last.dur - e.start) < 1e-9
    ) {
      last.dur += e.dur;
    } else {
      merged.push({ ...e });
    }
  }
  merged.totalDur = t;
  return merged;
}

// ---------- per-voice stats ----------
function voiceStats(events) {
  if (!events.length) return null;
  const midis = events.map((e) => e.midi);
  const lo = Math.min(...midis);
  const hi = Math.max(...midis);
  // time-weighted distribution for tessitura
  const wt = new Map();
  let total = 0;
  for (const e of events) {
    wt.set(e.midi, (wt.get(e.midi) || 0) + e.dur);
    total += e.dur;
  }
  const sorted = [...wt.entries()].sort((a, b) => a[0] - b[0]);
  function pct(p) {
    let acc = 0;
    for (const [m, w] of sorted) {
      acc += w;
      if (acc >= p * total) return m;
    }
    return sorted[sorted.length - 1][0];
  }
  // melodic intervals (adjacent events, no rest in between)
  const hist = {};
  let steps = 0,
    leaps = 0,
    repeats = 0,
    all = 0;
  let up = 0,
    down = 0;
  for (let i = 1; i < events.length; i++) {
    const a = events[i - 1],
      b = events[i];
    if (Math.abs(a.start + a.dur - b.start) > 1e-9) continue; // rest between
    const iv = b.midi - a.midi;
    const ai = Math.abs(iv);
    hist[ai] = (hist[ai] || 0) + 1;
    all++;
    if (ai === 0) repeats++;
    else {
      if (ai <= 2) steps++;
      else leaps++;
      if (iv > 0) up++;
      else down++;
    }
  }
  const moving = steps + leaps;
  // melisma: notes inside slurs
  const slurred = events.filter((e) => e.inSlur).length;
  return {
    range: `${nameOf(lo)}–${nameOf(hi)} (${lo}–${hi})`,
    span_semitones: hi - lo,
    tessitura_5_95: `${nameOf(pct(0.05))}–${nameOf(pct(0.95))}`,
    intervals_total: all,
    repeat_pct: r(repeats / all),
    step_pct_of_moving: r(steps / moving),
    leap_pct_of_moving: r(leaps / moving),
    leap_breakdown: leapBreakdown(hist),
    up_vs_down: `${up}/${down}`,
    slurred_note_pct: r(slurred / events.length),
    n_notes: events.length,
  };
}
function leapBreakdown(hist) {
  const out = {};
  const cat = (k) =>
    k <= 2
      ? null
      : k <= 4
        ? "3rd"
        : k === 5
          ? "P4"
          : k === 6
            ? "TT"
            : k === 7
              ? "P5"
              : k <= 9
                ? "6th"
                : k <= 11
                  ? "7th"
                  : k === 12
                    ? "8ve"
                    : ">8ve";
  for (const [k, v] of Object.entries(hist)) {
    const c = cat(+k);
    if (c) out[c] = (out[c] || 0) + v;
  }
  return out;
}
const r = (x) => Math.round(x * 1000) / 10; // percent, 1 decimal

// ---------- pairwise + slice analysis ----------
function sampleAt(events, t) {
  // return event sounding at time t (start <= t < start+dur)
  for (const e of events) {
    if (e.start - 1e-9 <= t && t < e.start + e.dur - 1e-9) return e;
  }
  return null;
}

function pairAnalysis(upper, lower) {
  const onsets = [...new Set([...upper, ...lower].map((e) => e.start))].sort((a, b) => a - b);
  let contrary = 0,
    oblique = 0,
    similar = 0,
    parallelExact = 0,
    staticBoth = 0;
  const par5 = [],
    par8 = [];
  let crossings = 0,
    samples = 0,
    gapSum = 0,
    gapMax = -1,
    gapOverOctave = 0;
  let prevT = null,
    prevU = null,
    prevL = null;
  for (const t of onsets) {
    const u = sampleAt(upper, t);
    const l = sampleAt(lower, t);
    if (u && l) {
      samples++;
      const gap = u.midi - l.midi;
      if (gap < 0) crossings++;
      gapSum += gap;
      gapMax = Math.max(gapMax, gap);
      if (gap > 12) gapOverOctave++;
      if (prevU != null && prevL != null) {
        const dU = u.midi - prevU;
        const dL = l.midi - prevL;
        if (dU === 0 && dL === 0) staticBoth++;
        else if (dU === 0 || dL === 0) oblique++;
        else if (Math.sign(dU) !== Math.sign(dL)) contrary++;
        else {
          similar++;
          if (dU === dL) parallelExact++;
          const ivPrev = (prevU - prevL) % 12;
          const ivNow = (u.midi - l.midi) % 12;
          if (ivPrev === 7 && ivNow === 7) par5.push(t);
          if (ivPrev === 0 && ivNow === 0 && u.midi - l.midi > 0) par8.push(t);
        }
      }
      prevU = u.midi;
      prevL = l.midi;
    } else {
      prevU = null;
      prevL = null;
    }
    prevT = t;
  }
  const moves = contrary + oblique + similar;
  return {
    moves,
    contrary_pct: r(contrary / moves),
    oblique_pct: r(oblique / moves),
    similar_pct: r(similar / moves),
    parallel_exact_pct_of_similar: similar ? r(parallelExact / similar) : 0,
    consecutive_P5: par5.map((t) => t.toFixed(2)),
    consecutive_P8: par8.map((t) => t.toFixed(2)),
    crossing_pct_of_samples: r(crossings / samples),
    avg_gap_semitones: Math.round((gapSum / samples) * 10) / 10,
    max_gap: gapMax,
    gap_over_octave_pct: r(gapOverOctave / samples),
  };
}

function sliceAnalysis(voices) {
  // voices: {S, A, T, B} event arrays
  const all = Object.values(voices).flat();
  const onsets = [...new Set(all.map((e) => e.start))].sort((a, b) => a - b);
  let n4 = 0,
    slices = 0;
  let triads = { major: 0, minor: 0, dim: 0, aug: 0 };
  let sevenths = 0,
    other = 0,
    incomplete = 0;
  const doubling = {
    rootPos: { root: 0, third: 0, fifth: 0 },
    firstInv: { root: 0, third: 0, fifth: 0 },
    secondInv: { root: 0, third: 0, fifth: 0 },
  };
  let homoAttacks = 0,
    attackMoments = 0;
  let unisonOctaveSlices = 0;
  for (const t of onsets) {
    const cur = {};
    let sounding = 0,
      attacking = 0;
    for (const [k, evs] of Object.entries(voices)) {
      const e = sampleAt(evs, t);
      cur[k] = e;
      if (e) {
        sounding++;
        if (Math.abs(e.start - t) < 1e-9) attacking++;
      }
    }
    if (attacking > 0) {
      attackMoments++;
      if (attacking === sounding && sounding >= 3) homoAttacks++;
    }
    if (sounding === 4) {
      n4++;
      slices++;
      const midis = ["S", "A", "T", "B"].map((k) => cur[k].midi);
      const pcs = midis.map((m) => ((m % 12) + 12) % 12);
      const uniq = [...new Set(pcs)].sort((a, b) => a - b);
      if (uniq.length === 1) unisonOctaveSlices++;
      // chord ID
      const id = identifyChord(uniq);
      if (id && id.kind === "triad") {
        triads[id.quality]++;
        // doubling: which pc appears twice
        const counts = {};
        for (const pc of pcs) counts[pc] = (counts[pc] || 0) + 1;
        const doubledPc = Object.entries(counts).find(([, c]) => c >= 2)?.[0];
        if (doubledPc != null && (id.quality === "major" || id.quality === "minor")) {
          const bassPc = pcs[3];
          const member =
            +doubledPc === id.root
              ? "root"
              : +doubledPc === (id.root + (id.quality === "major" ? 4 : 3)) % 12
                ? "third"
                : "fifth";
          const pos =
            bassPc === id.root
              ? "rootPos"
              : bassPc === (id.root + (id.quality === "major" ? 4 : 3)) % 12
                ? "firstInv"
                : "secondInv";
          doubling[pos][member]++;
        }
      } else if (id && id.kind === "seventh") sevenths++;
      else if (uniq.length <= 2) incomplete++;
      else other++;
    }
  }
  return {
    four_voice_slices: n4,
    chord_quality: {
      ...triads,
      sevenths,
      other,
      incomplete_or_unison: incomplete,
      unison_octave_slices: unisonOctaveSlices,
    },
    doubling,
    homorhythm_pct_of_attacks: r(homoAttacks / attackMoments),
  };
}

function identifyChord(uniq) {
  // try each pc as root
  for (const root of uniq) {
    const rel = uniq.map((p) => (p - root + 12) % 12).sort((a, b) => a - b);
    const key = rel.join(",");
    if (key === "0,4,7") return { kind: "triad", quality: "major", root };
    if (key === "0,3,7") return { kind: "triad", quality: "minor", root };
    if (key === "0,3,6") return { kind: "triad", quality: "dim", root };
    if (key === "0,4,8") return { kind: "triad", quality: "aug", root };
    if (["0,4,7,10", "0,3,7,10", "0,4,7,11", "0,3,6,10", "0,3,6,9"].includes(key))
      return { kind: "seventh", root };
  }
  return null;
}

function textureDensity(voices) {
  const all = Object.values(voices).flat();
  if (!all.length) return null;
  const start = Math.min(...all.map((e) => e.start));
  const end = Math.max(...all.map((e) => e.start + e.dur));
  const boundaries = new Set();
  for (const e of all) {
    boundaries.add(e.start);
    boundaries.add(e.start + e.dur);
  }
  const bs = [...boundaries].sort((a, b) => a - b).filter((t) => t >= start && t <= end);
  const dist = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
  for (let i = 1; i < bs.length; i++) {
    const mid = (bs[i - 1] + bs[i]) / 2;
    const dur = bs[i] - bs[i - 1];
    let sounding = 0;
    for (const evs of Object.values(voices)) if (sampleAt(evs, mid)) sounding++;
    dist[sounding] += dur;
  }
  const total = end - start;
  const out = {};
  for (const k of Object.keys(dist)) out[`${k}_voices_pct`] = r(dist[k] / total);
  return out;
}

// ---------- corpus configuration ----------
const corpus = [
  {
    title: "Cantique de Jean Racine, Op. 11 (Db major, 4/4)",
    file: "cantique_de_jean_racine.ly",
    lang: "italiano",
    voices: {
      S: ["notesA", "do''"],
      A: ["notesB", "la'"],
      T: ["notesC", "do'"],
      B: ["notesD", "do'"],
    },
  },
  {
    title: "Requiem: Introit et Kyrie (D minor)",
    file: "introitetkyrie.ily",
    lang: "dutch",
    voices: {
      S: ["IntroitEtKyrieSopranos"],
      A: ["IntroitEtKyrieAltos"],
      T: ["IntroitEtKyrieTenors"],
      B: ["IntroitEtKyrieBasses"],
    },
  },
  {
    title: "Requiem: Offertoire (B minor)",
    file: "offertoire.ily",
    lang: "dutch",
    voices: {
      S: ["OffertoireSopranos"],
      A: ["OffertoireAltos"],
      T: ["OffertoireTenors"],
      B: ["OffertoireBasses"],
    },
  },
  {
    // NOTE: in the Sanctus, tenors and basses sing the SAME line in unison
    // (transcription: SanctusBassesA wraps SanctusTenorsA). Altos sing only
    // the final chord. We analyze the unison men's line as "T".
    title: "Requiem: Sanctus (Eb major) [T = unison men's line; B doubles T in unison]",
    file: "sanctus.ily",
    lang: "dutch",
    voices: { S: ["SanctusSopranos"], T: ["SanctusTenorsA"] },
  },
  {
    title: "Requiem: Agnus Dei (F major)",
    file: "agnusdei.ily",
    lang: "dutch",
    voices: {
      S: ["AgnusDeiSopranos"],
      A: ["AgnusDeiAltos"],
      T: ["AgnusDeiTenors"],
      B: ["AgnusDeiBasses"],
    },
  },
  {
    // The unison reprise "Libera me, Domine..." (all voices sing LiberaMeMainMelody,
    // S+A an octave above T+B) is spliced in via macro expansion below.
    title: "Requiem: Libera me (D minor)",
    file: "liberame.ily",
    lang: "dutch",
    voices: {
      S: ["LiberaMeSopranos"],
      A: ["LiberaMeAltos"],
      T: ["LiberaMeTenors"],
      B: ["LiberaMeBasses"],
    },
    splices: [
      {
        marker: "zsplicup",
        pattern: /\\transpose\s+d\s+d'\s*\\LiberaMeMainMelody/g,
        var: "LiberaMeMainMelody",
        semitones: 12,
      },
      {
        marker: "zspliczero",
        pattern: /\\LiberaMeMainMelody/g,
        var: "LiberaMeMainMelody",
        semitones: 0,
      },
    ],
  },
  {
    title: "Requiem: In Paradisum (D major)",
    file: "inparadisum.ily",
    lang: "dutch",
    voices: {
      S: ["InParadisumSopranos"],
      A: ["InParadisumAltos"],
      T: ["InParadisumTenors"],
      B: ["InParadisumBasses"],
    },
  },
];

function extractVar(src, name) {
  const re = new RegExp(name + String.raw`\s*=\s*(?:\\relative\s+([a-z][a-z]*[',]*)?\s*)?\{`);
  const m = re.exec(src);
  if (!m) return null;
  let i = m.index + m[0].length;
  let depth = 1;
  let body = "";
  while (i < src.length && depth > 0) {
    const ch = src[i];
    if (ch === "{") depth++;
    if (ch === "}") depth--;
    if (depth > 0) body += ch;
    i++;
  }
  return { ref: m[1] || "f", body };
}

export { voiceStats, pairAnalysis, sliceAnalysis, textureDensity, nameOf };

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop());
const report = {};
for (const piece of isMain ? corpus : []) {
  const src = readFileSync(join(here, piece.file), "utf8");
  const voices = {};
  const spliceMap = {};
  for (const sp of piece.splices || []) {
    const ex = extractVar(src, sp.var);
    const evs = parseVoice(ex.body, ex.ref, piece.lang);
    spliceMap[sp.marker] = { events: evs, totalDur: evs.totalDur, semitones: sp.semitones };
  }
  for (const [vn, [varName, refOverride]] of Object.entries(piece.voices)) {
    const ex = extractVar(src, varName);
    if (!ex) {
      console.error(`!! ${piece.title}: variable ${varName} not found`);
      continue;
    }
    let body = ex.body;
    for (const sp of piece.splices || []) body = body.replace(sp.pattern, ` ${sp.marker} `);
    voices[vn] = parseVoice(body, refOverride || ex.ref, piece.lang, spliceMap);
    const evs = voices[vn];
    if (evs.length) {
      const last = evs[evs.length - 1];
      process.stderr.write(
        `${piece.title} ${vn}: ${evs.length} notes, first onset ${evs[0].start.toFixed(2)}, end ${(last.start + last.dur).toFixed(2)} whole notes\n`,
      );
    }
  }
  const entry = { voices: {}, pairs: {}, slices: null, texture: null };
  for (const [vn, evs] of Object.entries(voices)) entry.voices[vn] = voiceStats(evs);
  if (voices.S && voices.B) entry.pairs["S-B"] = pairAnalysis(voices.S, voices.B);
  if (voices.S && voices.A) entry.pairs["S-A"] = pairAnalysis(voices.S, voices.A);
  if (voices.A && voices.T) entry.pairs["A-T"] = pairAnalysis(voices.A, voices.T);
  if (voices.T && voices.B) entry.pairs["T-B"] = pairAnalysis(voices.T, voices.B);
  entry.slices = sliceAnalysis(voices);
  entry.texture = textureDensity(voices);
  report[piece.title] = entry;
}

if (isMain) console.log(JSON.stringify(report, null, 1));
