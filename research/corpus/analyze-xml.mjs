// MusicXML companion to analyze.mjs (no npm deps; regex/string parsing).
// Extracts per-(part,voice) event lines from partwise MusicXML and reuses the
// shared stats engine. Adds lyric-based melisma measurement (notes per syllable).
// Usage: node analyze-xml.mjs

import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { voiceStats, pairAnalysis, sliceAnalysis, textureDensity, nameOf } from "./analyze.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const STEP_SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

function tag(xml, name) {
  const m = new RegExp(`<${name}[^>]*>([^<]*)</${name}>`).exec(xml);
  return m ? m[1] : null;
}

// returns { partName -> { voiceNum -> [events] } }
function parseMusicXML(xml) {
  // part-list: id -> name
  const idName = {};
  const plMatches = xml.matchAll(/<score-part id="([^"]+)">([\s\S]*?)<\/score-part>/g);
  for (const m of plMatches) idName[m[1]] = tag(m[2], "part-name")?.trim() || m[1];

  const out = {};
  const partMatches = xml.matchAll(/<part id="([^"]+)">([\s\S]*?)<\/part>/g);
  for (const pm of partMatches) {
    const pname = idName[pm[1]];
    const lines = {}; // voice -> events
    let divisions = 1;
    let t = 0; // whole notes
    const body = pm[2];
    // walk top-level elements in order
    const elems = body.matchAll(
      /<(note|backup|forward|attributes)( [^>]*)?>([\s\S]*?)<\/\1>|<(measure)[^>]*>/g,
    );
    for (const em of elems) {
      const kind = em[1] || em[4];
      const inner = em[3] || "";
      if (kind === "measure") continue;
      if (kind === "attributes") {
        const d = tag(inner, "divisions");
        if (d) divisions = parseInt(d, 10);
        continue;
      }
      const durDiv = parseInt(tag(inner, "duration") || "0", 10);
      const dur = durDiv / divisions / 4; // whole notes
      if (kind === "backup") {
        t -= dur;
        continue;
      }
      if (kind === "forward") {
        t += dur;
        continue;
      }
      // note
      const isChord = /<chord\s*\/>/.test(inner);
      const isRest = /<rest\s*\/?\s*[^>]*>/.test(inner) || /<rest\/>/.test(inner);
      const isGrace = /<grace/.test(inner);
      const voice = tag(inner, "voice") || "1";
      lines[voice] ??= [];
      const evs = lines[voice];
      if (isGrace) continue;
      if (isRest) {
        t += dur;
        continue;
      }
      const step = tag(inner, "step");
      const alter = parseInt(tag(inner, "alter") || "0", 10);
      const octave = parseInt(tag(inner, "octave") || "4", 10);
      const midi = 12 * (octave + 1) + STEP_SEMI[step] + alter;
      const tieStop = /<tie type="stop"\s*\/>/.test(inner);
      const hasLyric = /<lyric/.test(inner);
      const syllabic = tag(inner, "syllabic"); // begin/middle/end/single
      if (isChord) {
        const last = evs[evs.length - 1];
        if (last && Math.abs(last.start + last.dur - t) < 1e-9) {
          // chord with previous note: keep top pitch
          if (midi > last.midi) {
            last.divisi = [...(last.divisi || [last.midi]), midi];
            last.midi = midi;
          } else {
            last.divisi = [...(last.divisi || [last.midi]), midi];
          }
        }
        continue; // chord notes do not advance time
      }
      evs.push({ start: t, dur, midi, tieFrom: tieStop, hasLyric, syllabic, inSlur: false });
      t += dur;
    }
    // merge ties per voice
    for (const v of Object.keys(lines)) {
      const merged = [];
      for (const e of lines[v]) {
        const last = merged[merged.length - 1];
        if (
          e.tieFrom &&
          last &&
          last.midi === e.midi &&
          Math.abs(last.start + last.dur - e.start) < 1e-9
        ) {
          last.dur += e.dur;
        } else merged.push({ ...e });
      }
      lines[v] = merged;
    }
    // a part may appear twice (e.g., same name); keep first occurrence name-unique
    out[pname] = out[pname] || lines;
  }
  return out;
}

function melismaStats(events) {
  // notes that carry a new syllable (syllabic begin/single, or any lyric)
  let sungNotes = 0;
  let newSyllables = 0;
  for (const e of events) {
    sungNotes++;
    if (
      e.hasLyric &&
      (e.syllabic === "begin" ||
        e.syllabic === "single" ||
        e.syllabic === "end" ||
        e.syllabic === "middle" ||
        e.syllabic === null)
    )
      newSyllables++;
  }
  if (!sungNotes || !newSyllables) return null;
  return {
    notes_per_syllable: Math.round((sungNotes / newSyllables) * 100) / 100,
    pct_notes_without_own_syllable:
      Math.round(((sungNotes - newSyllables) / sungNotes) * 1000) / 10,
  };
}

const corpus = [
  {
    title: "Cantique de Jean Racine (CPDL voices-only ed., cross-validation)",
    file: "cantique_cpdl_voices_x/Faure_Cantique_voices_only.xml",
    map: { S: ["S.", "1"], A: ["S.", "2"], T: ["S.", "3"], B: ["S.", "4"] },
  },
  {
    title: "Madrigal, Op. 35 (CPDL ed.)",
    file: "madrigal_op35_x/Madrigal_op35 - Conducteur - 01 Madrigal op.35.xml",
    // Tenor encoded without octave-transposing clef in this edition: shift -12
    map: { S: ["Soprano", "1"], A: ["Alto", "1"], T: ["Tenor", "1", -12], B: ["Bass", "1"] },
  },
  {
    title: "Pavane, Op. 50 choral version (CPDL ed.)",
    file: "pavane_op50_choral_x/Ws-faur-pa4.musicxml",
    map: {
      S: ["Soprano Alto", "1"],
      A: ["Soprano Alto", "2"],
      T: ["Tenor Bass", "1"],
      B: ["Tenor Bass", "2"],
    },
  },
  {
    title: "Tantum ergo, Op. 55 (SATB+B2, CPDL ed.; B = Bass I)",
    file: "tantum_ergo_op55_x/Faure_tantum_ergo.xml",
    map: { S: ["Soprano", "1"], A: ["Alto", "1"], T: ["Tenor", "1"], B: ["Bass I", "1"] },
  },
];

const report = {};
for (const piece of corpus) {
  const xml = readFileSync(join(here, piece.file), "utf8");
  const parts = parseMusicXML(xml);
  const voices = {};
  for (const [vn, [pname, vnum, shift]] of Object.entries(piece.map)) {
    const part = parts[pname];
    if (!part || !part[vnum] || !part[vnum].length) {
      console.error(
        `!! ${piece.title}: ${pname} voice ${vnum} missing. Parts: ${Object.keys(parts).join("|")}`,
      );
      continue;
    }
    voices[vn] = shift ? part[vnum].map((e) => ({ ...e, midi: e.midi + shift })) : part[vnum];
    const evs = voices[vn];
    process.stderr.write(
      `${piece.title} ${vn}: ${evs.length} notes, first ${evs[0].start.toFixed(2)}, end ${(evs[evs.length - 1].start + evs[evs.length - 1].dur).toFixed(2)}\n`,
    );
  }
  const entry = { voices: {}, melisma: {}, pairs: {}, slices: null, texture: null };
  for (const [vn, evs] of Object.entries(voices)) {
    entry.voices[vn] = voiceStats(evs);
    entry.melisma[vn] = melismaStats(evs);
  }
  if (voices.S && voices.B) entry.pairs["S-B"] = pairAnalysis(voices.S, voices.B);
  if (voices.S && voices.A) entry.pairs["S-A"] = pairAnalysis(voices.S, voices.A);
  if (voices.A && voices.T) entry.pairs["A-T"] = pairAnalysis(voices.A, voices.T);
  if (voices.T && voices.B) entry.pairs["T-B"] = pairAnalysis(voices.T, voices.B);
  entry.slices = sliceAnalysis(voices);
  entry.texture = textureDensity(voices);
  report[piece.title] = entry;
}
console.log(JSON.stringify(report, null, 1));
