# 11 — Web-App Engineering: Score Rendering + Audio Preview for the Fauré SATB Arrangement

**Scope.** Engineering research for the Vite web app that must (1) render a strict 4-voice SATB arrangement on two staves (grand-staff / choral short-score style) in the browser, (2) synthesize audio playback with no native software installed, and (3) expose machine-readable per-voice pitch/duration data so a Node-side test can run voice-leading validation (parallel fifths/octaves, spacing, range checks).

**Verification environment.** This project (`/Users/yuichkun/Desktop/faure-style`) already has `abcjs@6.6.3` in `package.json` dependencies with `node_modules` populated. Every abcjs claim below marked **[verified-local]** was confirmed by reading the installed package source/types or by executing a Node script against the installed package on 2026-06-10. Claims from documentation pages are marked **[doc]**; claims I infer are marked **[inference]**.

**Bottom line first: use abcjs.** One ABC text string is simultaneously (a) the engraving source, (b) the playback source, and (c) a parseable structure with exact MIDI pitches + onsets per voice for the validator. OSMD has better engraving but its audio story is broken (official player is sponsor-gated, the community player is unmaintained since 2021), and MusicXML generation/parsing adds a second representation to maintain. VexFlow 5 + Tone.js is a multi-day build (manual layout + manual scheduling + your own note model) for no benefit here.

---

## 1. Candidate A: abcjs 6.6.3 — deep verification

### 1.1 Package facts

- Latest published version is **6.6.3** (April 24, 2024) — confirmed both on the GitHub releases page and `registry.npmjs.org/abcjs/latest`. The installed copy matches. **[verified-local + doc]**
- License MIT. ~2.3k GitHub stars. Last release is >2 years old as of mid-2026 — maintenance is slow but the library is stable and feature-complete for this use case. **[doc]**
- Module format: **CommonJS** (`"main": "index.js"`, no `"type"` field, no `"exports"` map in package.json). **[verified-local]**
- TypeScript: **bundled types** at `types/index.d.ts`, declared as `declare module 'abcjs' { ...named exports... }` with **no `export default`**. **[verified-local]**
- The absence of an `"exports"` field means deep imports like `import 'abcjs/abcjs-audio.css'` are allowed by Vite/Node resolution (no export-map gating). **[verified-local + inference]**

### 1.2 Import-style gotcha (dev/build mismatch risk)

`index.js` builds its export object partly **dynamically**:

```js
// node_modules/abcjs/index.js (actual source)
var abcjs = {};
Object.keys(tuneBook).forEach(function (key) {
  abcjs[key] = tuneBook[key]; // <-- parseOnly, renderAbc-adjacent APIs arrive HERE
});
abcjs.renderAbc = require("./src/api/abc_tunebook_svg"); // static assignment
```

`parseOnly` is defined in `src/api/abc_tunebook.js` and only reaches the package export through the dynamic `forEach` copy. **[verified-local]** Consequence **[inference]**: named imports (`import { parseOnly } from "abcjs"`) depend on the bundler's CJS named-export static analysis; esbuild (Vite dev) resolves them as runtime property accesses and works, but Rollup's commonjs plugin (Vite production build) may fail to statically detect dynamically-assigned names. **Rule: always use the default import** — `import abcjs from "abcjs"` — which maps to the whole `module.exports` object under every interop scheme. This is also the import style the official getting-started docs show. Verified working in plain Node ESM (`node` 'import abcjs from "abcjs"' executed successfully against the installed package). **[verified-local]**

TypeScript note: the d.ts has no default export, so `import abcjs from "abcjs"` type-checks only with `esModuleInterop: true` (implies `allowSyntheticDefaultImports`) — standard in Vite TS templates. **[inference from verified d.ts]**

### 1.3 SATB on two staves: `%%score {(S A) (T B)}` — verified

ABC standard semantics (ABC v2.0/v2.1 §11, abcm2ps): inside `%%score`, **parentheses** merge voices onto one staff, **braces** connect staves with a piano-style curly brace, **brackets** with a bracket; `|` between groups draws continuous barlines through the system. **[doc]**

Executed against installed abcjs 6.6.3 **[verified-local]**:

```abc
X:1
M:4/4
L:1/4
Q:1/4=80
K:F
%%score {(S A) (T B)}
V:S clef=treble name="S"
V:A clef=treble name="A"
V:T clef=bass name="T"
V:B clef=bass name="B"
[V:S] F F c c | d2 c2 |
[V:A] C C F =E | F2 E2 |
[V:T] A,2 A,G, | B,A, G,2 |
[V:B] F,2 A,,C, | B,,F,, C,2 |
```

`abcjs.parseOnly(abc)` produced: `lines[0].staff.length === 2`; `staff[0] = { voices: [S[], A[]], clef: {type:"treble", clefPos:4}, key, brace, title, meter }`; `staff[1].voices.length === 2` (T, B on bass clef); zero warnings. So the canonical choral short-score layout — S+A sharing the treble staff with opposing stems, T+B sharing the bass staff, joined by a brace — is fully supported. Stem direction is emitted automatically as `{el_type:"stem", direction:"up"}` / `"down"` elements at the head of each voice when two voices share a staff. **[verified-local]**

### 1.4 Notation feature checklist (all executed, not just read about)

All of the following were round-tripped through `parseOnly` with the expected structures **[verified-local]**:

| Feature                    | ABC syntax                                             | Parsed representation                                               |
| -------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------- |
| Clefs                      | `V:T clef=bass`                                        | `staff.clef = {type:"bass",...}`                                    |
| Key signature              | `K:F`                                                  | `key: {root:"F", accidentals:[{acc:"flat",note:"B"}]}`              |
| Explicit accidental        | `_B`, `=B`, `^c`                                       | `pitches[0].accidental: "flat"\|"natural"\|"sharp"`                 |
| Courtesy accidental        | write it explicitly: `=E` even when redundant          | parser keeps it; engraver always draws explicitly-typed accidentals |
| Tie (incl. across barline) | `_B- \| B2`                                            | `startTie:{}` on first pitch, `endTie:true` on second               |
| Slur                       | `(G A)`                                                | `startSlur:[{label:101}]` / `endSlur:[101]` on pitches              |
| Dynamics                   | `!p!`, `!f!` (also `!pp!`…`!ff!`, `!crescendo(!` etc.) | `decoration:["p"]` on the note element                              |
| Tempo                      | `Q:1/4=80`                                             | `tune.getBpm() === 80`; renders as metronome text                   |
| Meter                      | `M:4/4`                                                | `tune.getMeterFraction() → {num:4, den:4}`                          |

Courtesy-accidental caveat: abcjs's parser whitelist includes a `!courtesy!` decoration name, but I found **no rendering logic for it anywhere in `src/write/`** — so don't rely on parenthesized courtesy accidentals; just write the redundant accidental explicitly (`=E`), which renders unconditionally. **[verified-local: grep of parse settings + absence in write/]**

### 1.5 Rendering API

`abcjs.renderAbc(target, abcString, options) → TuneObjectArray` **[verified types + doc]**. Useful options (names/defaults from docs.abcjs.net/visual/render-abc-options.html) **[doc]**:

- `responsive: "resize"` — SVG scales with container width.
- `staffwidth` (default 740), `scale` (default 1).
- `add_classes: true` — every glyph gets identifying CSS classes (needed for cursor highlighting during playback).
- `wrap: {minSpacing, maxSpacing, preferredMeasuresPerLine}` — automatic line breaking; for a 12-bar theme + variations, `preferredMeasuresPerLine: 4` gives clean 3-system pages. Note: when using `wrap` you must also pass `staffwidth`.
- `clickListener(abcElem, ...)` — note-level click callbacks; `selectTypes` to limit.
- `oneSvgPerLine: true` — one SVG per system, easier CSS/pagination.
- `format: {...}` — any `%%directive` as JS object instead of in the ABC text.

**`renderAbc` requires a DOM** — calling it in plain Node throws `ReferenceError: document is not defined` (executed and confirmed). `parseOnly` is the DOM-free API. For tests, run validation through `parseOnly`/`setUpAudio` in a plain `node` environment; only rendering tests would need happy-dom/jsdom. **[verified-local]**

### 1.6 Audio synthesis API (browser)

Architecture **[doc, cross-checked against installed src/synth/]**: `CreateSynth` (buffer builder) + `SynthController` (transport widget with play/pause/progress/warp/loop) + optional `CursorControl` (callbacks for score cursor).

- **Default soundfont URL** (from `src/synth/create-synth.js` line 17, actual source): `https://paulrosen.github.io/midi-js-soundfonts/FluidR3_GM/`. Alternate: `.../MusyngKite/`. **[verified-local]**
- **Per-note fetch pattern** (from `src/synth/load-note.js` line 14): `${soundFontUrl}${instrumentName}-mp3/${noteName}.mp3` — e.g. `acoustic_grand_piano-mp3/C4.mp3`. One HTTP request per distinct pitch per instrument, then cached in memory (`sounds-cache.js`). **[verified-local]**
- **Offline strategy**: copy the needed instrument folder(s) from the `paulrosen/midi-js-soundfonts` repo into `public/soundfonts/` and pass `soundFontUrl: "/soundfonts/"` in audioParams. Without this, playback requires network access at runtime. **[doc + verified-local file pattern; the docs explicitly say "You can supply your own sound fonts… get by without the network"]**
- **AudioContext unlock**: the docs state the AudioContext "must be created in the handler of a user action" — i.e. trigger `synth.init(...)`/`setTune(..., true, ...)` from a click handler, or call `abcjs.synth.registerAudioContext(ctx)` with a context you created+resumed on a user gesture. `SynthController.setTune(visualObj, userAction, audioParams)` with `userAction=false` defers buffer creation until the user presses play (the safe default for page-load wiring). **[doc]**
- **CSS**: the audio widget needs `abcjs-audio.css`, shipped at the package root. From npm the working specifier is `import "abcjs/abcjs-audio.css"` (the docs' bare `import 'abcjs-audio.css'` assumes a copied file). Works because there is no exports map. **[verified-local layout + inference]**
- Extras available: `synth.getMidiFile(source, {midiOutputType:"binary"|"encoded"|"link"})` for MIDI export, `synth.playEvent(...)` for click-a-note audition, `synth.supportsAudio()` feature check, `download()` for WAV. **[doc + verified types]**

### 1.7 Programmatic per-voice data for the voice-leading validator — verified shapes

Two complementary verified paths:

**Path 1 — notation-level (`parseOnly`):** `tune.lines[].staff[].voices[][]` arrays of elements:

```jsonc
// actual output, soprano voice element:
{
  "pitches": [{ "pitch": 3, "name": "F", "verticalPos": 3 }],
  "duration": 0.25, // fraction of a whole note
  "el_type": "note",
  "startChar": 164,
  "endChar": 167, // exact offsets into the ABC source string
}
```

`pitch` here is **diatonic steps from middle C** (C4=0, D4=1, … F4=3, B4=6; negatives below), _not_ MIDI, and does **not** bake in the key signature — accidentals appear separately as `accidental: "flat"|"natural"|"sharp"` and the key must be applied by you. Good for notation-aware checks (spelling, ties via `startTie`/`endTie`), awkward for interval math. **[verified-local]**

**Path 2 — MIDI-level (`tune.setUpAudio()`), the right one for parallel-fifth detection:**

```jsonc
// actual output shape
{
  "tempo": 80, "instrument": 0, "totalDuration": 3,
  "tracks": [ /* one track per V: voice, in declaration order S,A,T,B */
    [
      { "cmd": "text", "type": "name", "text": "S A" },
      { "cmd": "program", "channel": 0, "instrument": 0 },
      { "cmd": "note", "pitch": 65, "volume": 105, "start": 0,
        "duration": 0.25, "instrument": 0,
        "startChar": 164, "endChar": 167, "gap": 0 },
      ...
    ], ...
  ]
}
```

Verified properties that make this ideal for validation **[verified-local, all executed]**:

- `pitch` is a true **MIDI number** with key signature and explicit accidentals applied (F4→65, B♭4→70, `=B`→71, F2→41).
- `start` and `duration` are in **whole-note units** (quarter = 0.25), so cross-voice alignment is exact rational arithmetic at 0.25/0.125 granularity.
- **Ties are merged** into one sustained event (C4 tied whole+whole → single `{start:1, duration:2}`; quarter tied to half → `duration: 0.75`). This means repeated-note false positives from ties are impossible, and "parallel by oblique re-attack" cases are decidable.
- **Exactly one track per `V:` voice, in declaration order** — S=0, A=1, T=2, B=3.
- `startChar`/`endChar` point back into the ABC source string, so a validator can report "parallel 5th, S–T, m. 7" _and_ highlight the exact characters (or pass them to `clickListener`/selection APIs in the browser).
- Typed in the bundled d.ts: `setUpAudio(options: SynthOptions): AudioTracks`, `AudioTrackNoteItem = {cmd:'note', pitch, start, duration, volume, startChar, endChar, gap, instrument, endType?}`. All `SynthOptions` fields optional → `setUpAudio({})` type-checks. **[verified-local]**

**Working validator skeleton (executed pattern, Node-safe, no DOM):**

```ts
import abcjs from "abcjs";
import type { AudioTrackNoteItem } from "abcjs";

type NoteEv = { pitch: number; start: number; end: number; startChar: number };

export function extractVoices(abc: string): NoteEv[][] {
  const tune = abcjs.parseOnly(abc)[0];
  const audio = tune.setUpAudio({});
  return audio.tracks.map((track) =>
    (track.filter((e) => e.cmd === "note") as AudioTrackNoteItem[]).map((n) => ({
      pitch: n.pitch,
      start: n.start,
      end: n.start + n.duration,
      startChar: n.startChar,
    })),
  );
}

export function findParallelPerfects(voices: NoteEv[][]) {
  const issues: { kind: "P5" | "P8"; va: number; vb: number; at: number }[] = [];
  // collect every onset time across all voices
  const onsets = [...new Set(voices.flat().map((n) => n.start))].sort((a, b) => a - b);
  const at = (v: NoteEv[], t: number) => v.find((n) => n.start <= t && t < n.end);
  for (let a = 0; a < voices.length; a++)
    for (let b = a + 1; b < voices.length; b++) {
      for (let i = 1; i < onsets.length; i++) {
        const [pa, pb] = [at(voices[a], onsets[i - 1]), at(voices[b], onsets[i - 1])];
        const [ca, cb] = [at(voices[a], onsets[i]), at(voices[b], onsets[i])];
        if (!pa || !pb || !ca || !cb) continue;
        const prevInt = Math.abs(pa.pitch - pb.pitch) % 12;
        const curInt = Math.abs(ca.pitch - cb.pitch) % 12;
        const bothMoved =
          ca.start === onsets[i] &&
          cb.start === onsets[i] && // both re-attack…
          ca.pitch !== pa.pitch &&
          cb.pitch !== pb.pitch; // …to new pitches
        if (bothMoved && prevInt === curInt && (curInt === 7 || curInt === 0))
          issues.push({ kind: curInt === 7 ? "P5" : "P8", va: a, vb: b, at: onsets[i] });
      }
    }
  return issues;
}
```

(`% 12` folds compound intervals; refine per the style rulebook — e.g. also flag P12, unison handling, hidden fifths into perfect intervals in outer voices.) In this vite-plus project the test imports are `import { expect, test } from 'vite-plus/test'` and run via `vp test`; `parseOnly` needs no DOM so the default Node environment is fine. **[verified-local for the extraction; the detector logic is my code, inference]**

---

## 2. Candidate B: OpenSheetMusicDisplay (OSMD) + MusicXML

- Current release **1.9.9 (May 5, 2026)** per the GitHub repo; BSD-3-Clause; written in TypeScript with complete typings; renders MusicXML via VexFlow ("the missing link between MusicXML and VexFlow"). **[doc]**
- Engraving quality: generally regarded as the best of the three for conventional notation (it implements MusicXML layout semantics); SATB-on-two-staves is natively expressible in MusicXML (`<part>` with two staves or two parts × two voices). **[widely repeated claim; consistent with its design]**
- **Audio is the dealbreaker.** The README states audio playback is "work in progress, early access build available for GitHub sponsors" — i.e., **the official player is paywalled**, not on npm. The community package `osmd-audio-player` declares in its README "This project is no longer in active development"; last release **v0.7.0, December 30, 2021** — 4+ years stale against an OSMD that has moved through many 1.x releases since; version compatibility is undocumented. **[doc, both repos]**
- Additional cost **[inference]**: we'd have to _generate_ MusicXML (verbose XML, ~50 lines per measure for 4 voices) from some internal model, and separately re-parse it (or keep the model) for validation. That's two or three representations of the same score versus abcjs's one.

Verdict: best-looking output, worst playback story, highest representational overhead. Only worth it if engraving aesthetics outrank everything — and abcjs's output is fully adequate for an analysis/preview app.

## 3. Candidate C: VexFlow 5 + Tone.js

- VexFlow **5.0.0 released March 5, 2025** (stable, not beta), MIT, written in TypeScript, SVG/Canvas output, `npm install vexflow`. The `Factory`/`EasyScore`/`System` API can put multiple voices on multiple staves of a _single system_ concisely. **[doc]**
- **No audio whatsoever** in VexFlow. **[doc]**
- Tone.js: stable 14.7.39 (July 2020), actively developed `tone@next` (15.x) line; TypeScript; `PolySynth`/`Sampler` + `Transport` scheduling is straightforward. **[doc]**
- Effort analysis **[inference, grounded in the API surface]**: VexFlow is a _glyph-and-system_ engraver, not a _score_ engraver. For a multi-system piece you hand-roll: measure-to-line distribution, system breaks, courtesy clef/key restatement per system, ties split across system breaks (`StaveTie` pairs), beam grouping, and horizontal formatting per system (`Formatter`). Then you maintain your own note model, write a model→VexFlow lowering AND a model→Tone.js scheduler, plus the validator on the model. That's the contents of roughly half of what abcjs already ships. Days of work versus an afternoon; every Fauré-specific notation tweak costs double (visual + audio paths).

Verdict: maximum control, maximum cost, zero need for that control here.

## 4. Comparison matrix

| Criterion                          | abcjs 6.6.3                                 | OSMD 1.9.9                            | VexFlow 5 + Tone.js       |
| ---------------------------------- | ------------------------------------------- | ------------------------------------- | ------------------------- |
| Input format                       | ABC text (compact, diffable, hand-editable) | MusicXML (verbose, must be generated) | imperative API calls      |
| SATB 2-staff brace layout          | `%%score {(S A) (T B)}` — verified          | native MusicXML                       | manual per system         |
| Audio playback                     | built-in synth + transport widget           | sponsor-gated / dead community pkg    | build it yourself         |
| Per-voice MIDI data for validation | `setUpAudio()` — verified shape             | parse XML yourself                    | you already own the model |
| Node-side validation w/o DOM       | `parseOnly` — verified                      | OSMD needs DOM/headless setup         | model is yours            |
| TypeScript                         | bundled d.ts (no default export declared)   | first-class                           | first-class               |
| Maintenance                        | last release 2024-04 (slow, stable)         | active (2026-05)                      | active (2025-03)          |
| License                            | MIT                                         | BSD-3                                 | MIT                       |
| Integration effort                 | hours                                       | days (audio is the wall)              | many days                 |

## 5. Recommended implementation (abcjs, Vite + TypeScript)

```ts
// src/score.ts
import abcjs from "abcjs"; // DEFAULT import — see §1.2
import "abcjs/abcjs-audio.css"; // audio widget styles (deep import OK: no exports map)

export function renderScore(abc: string) {
  return abcjs.renderAbc("paper", abc, {
    responsive: "resize",
    add_classes: true, // enables cursor/selection styling
    staffwidth: 740,
    // wrap: { minSpacing: 1.5, maxSpacing: 2.7, preferredMeasuresPerLine: 4 },
  });
}

export function setupAudio(visualObj: abcjs.TuneObject) {
  if (!abcjs.synth.supportsAudio()) {
    document.querySelector("#audio")!.textContent = "Web Audio not supported";
    return;
  }
  const synthControl = new abcjs.synth.SynthController();
  synthControl.load("#audio", undefined, {
    displayPlay: true,
    displayProgress: true,
    displayRestart: true,
    displayLoop: true,
    displayWarp: true,
  });
  // userAction=false: buffer is built lazily on the user's first Play click,
  // which satisfies the AudioContext user-gesture requirement.
  synthControl.setTune(visualObj, false, {
    // offline option: copy FluidR3_GM/acoustic_grand_piano-mp3/ into public/soundfonts/
    // soundFontUrl: "/soundfonts/",
    chordsOff: true,
  });
}
```

```html
<div id="paper"></div>
<div id="audio"></div>
```

```ts
// app entry
import { renderScore, setupAudio } from "./score";
const visual = renderScore(abcSource);
setupAudio(visual[0]);
```

Validator test (run with `vp test`; pure Node, no DOM):

```ts
import { expect, test } from "vite-plus/test";
import { extractVoices, findParallelPerfects } from "../src/validate";
import { abcSource } from "../src/piece";

test("no parallel fifths or octaves between any voice pair", () => {
  expect(findParallelPerfects(extractVoices(abcSource))).toEqual([]);
});
```

### Gotchas (all from this research)

1. **Default import only** (`import abcjs from "abcjs"`); named imports of dynamically-copied APIs (`parseOnly`, `TimingCallbacks`, …) risk breaking in the Rollup production build even though they work in dev. **[verified export structure + inference]**
2. **`renderAbc` needs `document`** — never call it in a Node test; use `parseOnly`. **[verified-local]**
3. **Soundfont = network by default** (`https://paulrosen.github.io/midi-js-soundfonts/FluidR3_GM/`, one mp3 per pitch). Vendor the instrument folder under `public/` + `soundFontUrl` for offline/demo reliability. **[verified-local]**
4. **AudioContext gesture rule**: build/resume audio from a click (`setTune(..., false, ...)` + the widget's own Play button is the simplest compliant wiring). **[doc]**
5. **CSS path**: `abcjs/abcjs-audio.css`, not the docs' bare `abcjs-audio.css`. **[verified-local + inference]**
6. **`parseOnly` pitch ≠ MIDI** (diatonic steps, key signature not applied). Use `setUpAudio()` tracks for interval math. **[verified-local]**
7. **Courtesy accidentals**: write them explicitly (`=E`); `!courtesy!` parses but appears to have no engraver support. **[verified-local]**
8. **`setUpAudio` types** require an options arg — pass `{}`. **[verified-local d.ts]**
9. abcjs is CJS; Vite pre-bundles it fine, but if `optimizeDeps` is ever disabled/excluded for it, default-import interop is the only safe pattern (same as #1). **[inference]**
10. Voice→track order in `setUpAudio` follows `V:` declaration order (S,A,T,B if declared in that order) — declare voices once, in score order, and never reorder. **[verified-local]**

## 6. Sources

1. abcjs documentation root + getting started — https://docs.abcjs.net/ , https://docs.abcjs.net/overview/getting-started.html (fetched)
2. abcjs audio API — https://docs.abcjs.net/audio/synthesized-sound.html (fetched, incl. examples section)
3. abcjs visual options — https://docs.abcjs.net/visual/render-abc-options.html (fetched)
4. abcjs releases — https://github.com/paulrosen/abcjs/releases (fetched; latest 6.6.3, 2024-04-24)
5. npm registry metadata — https://registry.npmjs.org/abcjs/latest (fetched; version/types/exports fields)
6. **Installed package empirical verification** — `node_modules/abcjs@6.6.3`: executed `parseOnly`/`setUpAudio` scripts; read `index.js`, `types/index.d.ts`, `src/synth/create-synth.js`, `src/synth/load-note.js`, `src/parse/abc_parse_directive.js`, `src/api/abc_tunebook.js` (strongest evidence class in this report)
7. OSMD repo — https://github.com/opensheetmusicdisplay/opensheetmusicdisplay (fetched; v1.9.9, audio sponsor-gated)
8. osmd-audio-player — https://github.com/jimutt/osmd-audio-player (fetched; unmaintained, v0.7.0 2021-12-30)
9. VexFlow — https://github.com/vexflow/vexflow (fetched; 5.0.0, 2025-03-05, no audio)
10. Tone.js — https://github.com/Tonejs/Tone.js (fetched; stable 14.7.39, `tone@next` active)
11. ABC standard v2.1/v2.2 — https://abcnotation.com/wiki/abc:standard:v2.1 (fetched; ties/accidentals/V: syntax; %%score section truncated)
12. ABC v2.0 standard / abcm2ps / "Making Music with ABC 2" (Gonzato) — %%score grouping semantics via search: https://abcnotation.com/wiki/abc:standard:v2.0 , https://manpages.debian.org/unstable/abcm2ps/abcm2ps.1.en.html , https://abcplus.sourceforge.net/abcplus_en.pdf
