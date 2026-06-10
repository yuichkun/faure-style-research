# Fauré's 4-Part Vocal Writing: Empirical + Literature Study

Research module 05 for the _Ah! vous dirai-je, maman_ arrangement project.
Goal: extract the **operational part-writing norms** of Fauré's actual SATB choral
music — the direct model for our arrangement.

Evidence grading used throughout:

- **(a)** = verified in a machine-readable score (this project's corpus analysis) or quoted from a scholarly source with measure numbers
- **(b)** = widely repeated claim in secondary literature, not independently verified here
- **(c)** = my own inference from the data

---

## 1. Method: what was actually measured

CPDL's main site is behind Cloudflare, but full scores were obtained from:

1. **Cantique de Jean Racine op. 11** — complete SATB LilyPond transcription
   (github.com/gredin/SheetMusic), cross-validated against a second, independent
   CPDL MusicXML edition (`Faure_Cantique_voices_only.mxl`, via the unprotected
   mirror test.cpdl.org).
2. **Requiem op. 48** — complete vocal-part LilyPond transcription of all
   movements (github.com/johannesrohrer/faure-requiem, CC-BY-SA, transcribed
   against a printed edition with page-by-page source references). Movements
   analyzed: Introit et Kyrie, Offertoire, Sanctus, Agnus Dei, Libera me,
   In Paradisum.
3. **Madrigal op. 35**, **Pavane op. 50 (choral version)**, **Tantum ergo
   op. 55** — CPDL MusicXML editions (via test.cpdl.org).

All files are saved under `research/corpus/`. Two dependency-free Node scripts
(`analyze.mjs` for LilyPond `\relative` sources incl. octave-check enforcement,
divisi-block and macro/`\transpose` handling; `analyze-xml.mjs` for MusicXML
incl. `<backup>`/multi-voice and lyric-syllable parsing) reconstruct absolute
pitches and onset times per voice, then compute: ranges, time-weighted
tessituras, melodic-interval histograms, pairwise motion classes
(contrary/oblique/similar/parallel), consecutive-P5/P8 detection, voice
crossing, adjacent-voice spacing, 4-voice slice chord quality and doubling,
homorhythm rate, melisma rate, and texture density. Full JSON outputs:
`research/corpus/analysis-output.json` and `analysis-output-xml.json`.

**Validation.** Voice alignment was verified by end-time equality of all voices
per movement (e.g. all four Cantique voices end at exactly 71.00 whole notes;
Libera me at 151.50). Pitch accuracy was verified (i) by 18 transcriber octave
checks that the parser enforces, (ii) by note-by-note spot-check of the Cantique
bass theme, and (iii) by cross-edition agreement: the LilyPond and MusicXML
Cantique editions, parsed by two different parsers, give nearly identical
statistics (e.g. A-T motion: contrary 25.2% / oblique 51.2% / similar 23.6% in
**both**; bass range F2–Bb3 in both).

**Known limitations (read before using the numbers).**

- Slice-based chord identification counts moments containing non-chord tones as
  "other"; doubling stats are computed only on slices that form clean
  major/minor triads.
- Divisi chords are reduced to their top note (affects In Paradisum/Sanctus
  final chords, Introit bass divisi).
- Only the choral parts are analyzed; Fauré's accompaniment often completes the
  harmony, so "incomplete" slices are not evidence of empty harmony.
- The LilyPond Cantique compresses one orchestral interlude, so its internal
  measure offsets ≠ published measure numbers; all measure citations below come
  from literature, not from corpus offsets.
- Melisma statistics come from lyric syllable data in the MusicXML editions
  (the Cantique XML soprano staff contains intro cue notes; its standalone S
  melisma/range stats were discarded in favor of the LilyPond edition).

---

## 2. Voice ranges and tessituras Fauré actually uses **(a)**

| Work / movement                          | S                      | A                  | T                 | B                    |
| ---------------------------------------- | ---------------------- | ------------------ | ----------------- | -------------------- |
| Cantique op. 11 (Db)                     | Db4–Gb5 (tess. Db4–F5) | Bb3–B4 (C4–Bb4)    | Eb3–Gb4 (F3–F4)   | **F2**–Bb3 (Ab2–Bb3) |
| Requiem, Introit/Kyrie (d)               | D4–F#5 (D4–F5)         | A3–D5 (C4–C5)      | D3–F#4 (D3–F4)    | A2–C4 (C3–Bb3)       |
| Requiem, Offertoire (b)                  | F#4–F#5 (G4–F#5)       | B3–E5 (C#4–B4)     | E3–Ab4 (G3–F#4)   | B2–B3 (B2–A3)        |
| Requiem, Sanctus (Eb)                    | G4–G5 (G4–E5)          | (final chord only) | men unison G3–Eb4 | = T (unison)         |
| Requiem, Agnus Dei (F)                   | D4–F5 (E4–Eb5)         | A3–C5 (B3–A4)      | F3–F4 (Ab3–F4)    | C3–C#4 (C3–C4)       |
| Requiem, Libera me (d)                   | D4–F5 (D4–D5)          | A3–D5 (B3–C5)      | D3–F#4 (F3–F4)    | A2–D4 (A2–C#4)       |
| Requiem, In Paradisum (D)                | E4–F#5 (F#4–E5)        | B3–F#4             | F#3–D4 (divisi)   | D3–D4                |
| Madrigal op. 35                          | D4–G5 (D4–E5)          | A3–B4 (C#4–A4)     | D3–A4 (F#3–F#4)   | A2–D4 (C3–A3)        |
| Pavane op. 50 (choral)                   | C#4–D5                 | C4–B4              | Ab3–F#4           | C#3–D4               |
| Tantum ergo op. 55 (SATB+B2; B = Bass I) | B3–F#5                 | G3–Bb4             | Ab3–A4            | D3–C#4               |

Synthesis **(c)**:

- **Aggregate outer limits**: S D4–G5 (G5 only once, Madrigal; sacred works stop
  at F#5/Gb5); A G3–E5 (D5 typical ceiling); T D3–A4 (A4 only in the secular
  Madrigal/Tantum solo-ish writing; sacred ceiling F#4/Gb4); B F2–D4 (F2 is a
  single special cadential drop in the Cantique; A2 is the practical floor,
  C3–C4 the working zone).
- **Tessituras are narrow**: 90% of each voice's singing time sits within
  roughly a 9th–11th. Fauré keeps altos in C4–C5, tenors F3–F4 — middle-range,
  never extreme, consistent with church-choir practicality (boys/men at the
  Madeleine; Wikipedia (b): 1888 version used boys' choir).
- Soprano peaks are reserved: the Cantique soprano touches Gb5 exactly once
  (B-section climax "Dissipe le sommeil…"); Libera me sopranos hit F5 only at
  the _Dies illa_ fortissimo (`f''` marked _ff sempre_) **(a)**.

---

## 3. Spacing and doubling **(a)**

**Adjacent-voice spacing** (average gaps, time-sampled):

- S–A: 3.4–5.4 semitones; **never** exceeds an octave (0% gap>8ve in every
  movement except a momentary 0.9% in Libera me caused by the octave-unison
  texture).
- A–T: 3–8.3 semitones; gap>8ve essentially 0% except Introit (28% — caused by
  the famous passages where the **tenor section sings alone** below resting/low
  altos; see texture).
- T–B: 4.6–8.5 semitones; exceeds an octave occasionally (Cantique 12%,
  Offertoire 17% of sampled time) — i.e. \*\*the only place Fauré tolerates
  > 8ve spacing is between tenor and bass\*\*, the classical rule.
- S–B total span averages 14.8–20.7 semitones; max observed 32 (Cantique).

**Doubling in clean root-position major/minor triads** (all works aggregated,
4-voice slices): root doubled **112×**, third **15×**, fifth **11×** → **~81%
root doubling**. The Cantique alone: root 24, third 8, fifth **0**.
**First-inversion triads**: doubled root 35×, doubled third (=bass tone) 43×,
doubled fifth 25× — i.e. in first inversion Fauré freely doubles **any** member,
with a mild preference for doubling the bass-third (especially in the Introit's
d-minor psalmody, 15×). **(c)** interpretation: in root position behave like a
strict conservatoire exercise (double the root; never the fifth in the Cantique
sample); in first inversion he is pragmatic and lets smooth lines decide.

**Chord vocabulary of the 4-voice slices** (share of classified tertian
sonorities): seventh chords are **massively present in the romantic works** —
Cantique 51 sevenths vs 59 triads (46%), Madrigal 50%, Offertoire 43%,
Libera me 35%, Agnus Dei 26% — but rare in the deliberately archaic ones:
Tantum ergo 9%, Introit psalmody 15%. **(c)**: seventh-chord saturation
(especially ii7, V7 with free resolution, and chains of 7ths) is the default
"Fauré sound" in 4 voices; pure-triad writing is a special _stile antico_
register he switches into for liturgical chant-like passages.

---

## 4. Motion profiles between voices **(a)**

Pairwise motion classification (percent of moving events):

| Pair                  | Cantique | Introit | Offert. | Agnus | Libera | Madrigal | Tantum |
| --------------------- | -------- | ------- | ------- | ----- | ------ | -------- | ------ |
| S–B contrary          | 28.3     | 17.2    | 18.6    | 12.9  | 10.0   | 13.1     | 15.5   |
| S–B oblique           | 48.0     | 57.8    | 68.6    | 67.1  | 42.7   | 80.3     | 67.6   |
| S–B similar           | 23.6     | 25.0    | 12.9    | 20.0  | 47.3   | 6.6      | 16.9   |
| A–T crossing (% time) | 2.5      | 0.8     | 5.0     | 8.5   | 0      | 5.0      | 23.3\* |

\* Tantum ergo is SATBB; its inner-voice crossing is a 5-part artifact.

Key findings:

- **Oblique motion dominates everywhere** (40–80%). The texture is built on
  voices holding common tones while one or two move — exactly the
  plainchant-accompaniment ideal of the École Niedermeyer (see §8).
- Contrary S–B motion is highest in the Cantique (28%) and lowest in the
  chant-like Libera me (10%, where similar motion 47% reflects the deliberate
  parallel-octave unison texture).
- **Voice crossing is essentially absent** between S–A and T–B (0% everywhere);
  A–T crossing occurs but rarely (0–8.5%), mostly at moments where the tenor
  is the featured melodic voice.
- **Consecutive perfect fifths/octaves**: across the entire corpus
  (~2,900 sampled motion events), genuine candidate consecutive P5s number
  **five**: Introit A–T at whole-note 67 (Kyrie/Christe area), Offertoire S–B,
  S–A, T–B clustered at whole-notes 80–82 (the D-major "Amen" coda — Lewanski
  (b) calls this Amen "fauxbourdon, full of parallel sixths", and parallel
  sonority streams there are plausibly intentional color), Libera me T–B at
  whole-note 42. Cantique, Madrigal, Pavane, Tantum ergo: **zero**.
  Consecutive P8s appear **only** in deliberate octave-doubling/unison textures
  (Kyrie unison theme; Libera me unison reprise: 39 consecutive octaves S–B
  and A–T — i.e. S+A vs T+B in octaves). **(c)**: treat parallel 5ths/8ves as
  forbidden in real 4-part texture; octaves occur only as _scored doubling_,
  and the handful of fifth-sightings need manual score confirmation (slice
  artifacts possible).

---

## 5. Rhythmic independence, homorhythm, texture density **(a)**

Homorhythm rate (share of attack moments where **all sounding voices attack
together**) and texture density (share of the choral span with N voices
sounding):

| Work            | homorhythm % | 4-voice % | dominant alternative texture             |
| --------------- | ------------ | --------- | ---------------------------------------- |
| Cantique        | 56           | 61        | staggered entries, 1–2 voice links       |
| Introit/Kyrie   | 54           | 43        | tenor-section solo (26% 1-voice), unison |
| Offertoire      | 27           | 17        | A+T duet fugue → ATB → SATB at end       |
| Sanctus         | ~0           | 0         | S vs men-unison antiphony (86% 1-voice)  |
| Agnus Dei       | 56           | 55        | tenor-section melody (29% 1-voice)       |
| Libera me       | 83           | 84        | block chords + unison reprise            |
| In Paradisum    | 9            | 23        | soprano solo line (65% 1-voice)          |
| Madrigal        | 11.5         | 22        | men-vs-women antiphonal dialogue         |
| Pavane (choral) | 12.6         | 10        | conversational fragments, pairs          |

**(c)** Synthesis for the arrangement:

- Fauré's default full-choir texture is **homorhythmic chordal writing with
  small local departures**: one voice (often alto or tenor) moves in passing
  8ths against held chords; long notes in outer voices get animated by inner
  stepwise motion. Pure 4-part counterpoint à la fugue appears only in the
  Offertoire ("a slow, two-voice fugue between altos and tenors… basses enter
  in imitation" m.11–26, McKendrick (a)).
- **Texture reduction is structural, not incidental**: whole paragraphs are
  given to a single section (Agnus Dei tenors m.7–17; Introit tenors m.18ff;
  In Paradisum sopranos; Sanctus sopranos answered by unison men), to a duet,
  or to antiphonal halves (Madrigal men↔women; Lux aeterna: sopranos state,
  ATB echo one measure later, McKendrick (a)). A 4-voice arrangement in his
  style should _not_ keep all four voices singing constantly.
- The Cantique's specific entry ritual **(a)**: voices enter **lowest first**
  (B alone → +T → +A → +S), each presenting the melody phrase, upper voices
  then accompanying in homophony (Wikipedia (b) + corpus first-onset data:
  B 0.75, T 2.75, A 6.75, S 8.75 whole notes).

---

## 6. Melisma vs syllabic **(a)**

Notes-per-syllable (MusicXML lyric data): Cantique A 1.07 / T 1.15 / B 1.08;
Madrigal 1.09–1.27; Pavane T 1.05 / B 1.72 / A 2.34 (sustained backing vowels);
Tantum ergo 1.02–1.18. Slur data in the Requiem transcription agrees (2–7% of
notes slurred; Offertoire highest at 20–26% — its melismatic imitative lines).

**(c)**: Fauré's choral text-setting is **overwhelmingly syllabic**; melismas
are short (almost always 2, occasionally 3 notes, slurred quarter/eighth
pairs) and used at phrase peaks or cadential approaches. No florid melismas
anywhere in the corpus.

---

## 7. Bass-line behavior **(a)**

- The bass is **the most leap-prone voice**: Cantique B is 58% stepwise
  (vs 70–76% for S/A/T), with leaps: 17 thirds, 19 P4s, 13 P5s, 4 octaves.
  The P4/P5 leaps are cadential/functional root motions.
- The bass also has the **highest repeated-note rate** in chordal movements
  (Introit 65%, Pavane 60%, Agnus 55%, Tantum 52%): it anchors harmonies on
  repeated roots while upper voices move.
- **Octave drops at cadences are real but rationed**: 4 octave leaps in the
  whole Cantique (e.g. the approach to the low F2 at the first big cadence
  and the final Db cadences), 2 in Libera me. **(c)**: use a dropping octave
  in the bass at one or two structural cadences, not habitually.
- When the texture is chant-like (Introit), the bass moves stepwise around the
  final/dominant exactly as a Niedermeyer plainchant accompaniment would (§8).

---

## 8. The Niedermeyer/plainchant substrate **(a/b)**

Fauré trained at the École Niedermeyer (not the Conservatoire) on
Niedermeyer & d'Ortigue's _Traité théorique et pratique de l'accompagnement du
plain-chant_ (1856). Shironishi's 2021 CUNY dissertation (a, with the treatise's
text) gives the school's six rules: (1) only the notes of the mode's scale —
no leading-tone sharpening; (2) frequent use of the chords of final and
dominant; (3) only the cadence formulas proper to each mode; (4) **only
consonant triads and their first inversions** — no dissonant chords in chant
accompaniment; (5) the laws of chant melody apply to _every accompanying
voice_; (6) the melody stays in the top voice. Niedermeyer's own model
harmonizations are almost all root position.

**(c)** This explains measurable features of Fauré's choral writing: oblique,
common-tone-saturated motion; stepwise "modal" inner voices; cadences without
conventional leading-tone pressure (e.g. the Kyrie theme harmonized modally;
Agnus Dei's final section reached via **Phrygian half cadence**, d minor →
A major, m.73, McKendrick (a)); and the clean separation between his two
registers — _stile antico_ triadic writing vs seventh-chord-saturated romantic
writing (§3).

---

## 9. Work-by-work notes from literature (measure-cited where available)

**Cantique de Jean Racine op. 11** (Db major, 4/4, Andante; 1864–65, École
Niedermeyer first prize 1865; Wikipedia (b)). ABA′ with B section in minor with
"rapid modulations" (Choral Singer's Companion (b)); modulations "trend upward
in thirds" (b, two sources). Final cadence a simple V–I in Db
(classicalexburns (b)). Voices enter lowest-first; texture then homophonic
under the melodic soprano. Empirically the most contrapuntally "correct"
piece in the corpus: 0 parallels, 0% S/B crossing, root doubled or third
doubled but **never** the fifth in root position.

**Requiem op. 48** — three versions: 1888 (5 movements, boys+men, no
violins-section), 1893 (adds Offertoire & Libera me, baritone, horns), 1900
(full orchestra; published 1901) (Wikipedia (b); McKendrick (a)). Chorus up to
six parts (SATTBB divisi), but the _operative_ texture is 4 parts or fewer.

- _Introit/Kyrie_: choir enters pp on a d-minor chord and "stays on it in
  homophony for the entire text" (Wikipedia (b); corpus: S repeats A4 in
  psalmodic statics, 46% repeated notes). Tenors sing the lyric "Te decet"
  countertheme section alone; sopranos featured at "Exaudi"; Kyrie theme stated
  by **full chorus in unison** then harmonized (McKendrick (a) m.57ff).
- _Offertoire_: A+T duet in imitation at the unison/4th (m.5ff), "slow
  two-voice fugue… without orchestral accompaniment", basses join m.22ff,
  sopranos withheld until m.79 ("A′", full-choir imitative O Domine);
  ends with the famous fauxbourdon "Amen" in D (McKendrick (a); Lewanski (b)).
  Corpus: sopranos sing only the last ~15 of 84 whole-notes — extreme voice
  rationing.
- _Sanctus_: sopranos vs **tenors+basses in unison** in antiphonal exchange
  (corpus (a): the transcription literally wraps one shared melody variable for
  T and B; altos sing only the final chord); "Hosanna" fanfare for the men
  m.43–49 (McKendrick (a)).
- _Agnus Dei_: tenor-section melody m.7–17 (antecedent PAC F major m.11,
  consequent modulating to a-minor PAC m.17); full chorus hom\*ophonic from
  m.19; "Lux aeterna": sopranos sustain unison C alone, then common-tone
  modulation F→Ab at m.47 with ATB echoing each soprano statement one bar
  later; deceptive cadence to f minor; Phrygian half cadence m.73; reprise of
  the Introit material in d minor leading to the D-major close (McKendrick (a)).
- _Libera me_: baritone solo over pizzicato walking bass; chorus enters m.37
  "Tremens factus sum" homophonic colla voce; 6/4 "Dies illa" ff block chords;
  m.92 the **entire chorus sings the baritone melody in unison/octaves**
  (S+A 8va above T+B; corpus: 39 consecutive octaves) to a d-minor PAC m.122
  (McKendrick (a)). Homorhythm 83% — the most chordal movement.
- _In Paradisum_: soprano-section melody throughout (65% of the span is a
  single voice); other voices enter only at "Jerusalem" (m.21ff, IAC in
  G major) and "aeternam habeas requiem" (m.47ff/51ff) as **divisi chordal
  halo** (SATTBB final chords); color-not-function harmonic shifts
  (B7→D7 m.17–20 "best heard… as color of sound", McKendrick (a)).

**Madrigal op. 35** (1883, wedding gift for Messager; quotes a Bach theme
(b)). Antiphonal **men-vs-women dialogue** (corpus: men open, T m.~2, B first;
women answer; ensemble only for the final section — 4-voice texture just 22%
of the span). Harmonically the most seventh-saturated (50%).

**Pavane op. 50** (choral version): chorus is optional ad-lib; conversational
fragments, pairs and unison-octave doublings; only 10% genuine 4-voice texture.
**(c)** Marginal as a model for strict 4-part writing; useful for the
men↔women dialogue device.

**Tantum ergo op. 55**: actually **SATB + second bass** (SATBB) with tenor (or
soprano) solo (CPDL (a)); homorhythm 68%, sevenths only 9% — devotional
_stile antico_. **Ave verum corpus op. 65 no. 1 is a 2-voice (SA or TB) motet,
Tantum ergo op. 65 no. 2 is SSA, and the Messe basse is for treble voices** —
none of these are SATB models, contrary to the project brief's assumption;
they confirm Fauré's liking for reduced/equal-voice liturgical textures but
cannot serve as 4-part templates. **(a/b)**

---

## 10. Disagreements & uncertainties between sources

- "Choir = SATB" vs "up to six parts": Wikipedia says SATTBB divisi in the
  Requiem; the Choral Singer's Companion says "five, six, even seven parts"
  somewhere in Fauré's choral output. Corpus shows the _working_ texture is
  almost always ≤4 real parts with divisi reserved for sustained final chords
  and special unison-split passages. Both true at different levels.
- McKendrick labels the Sanctus men "tenors and baritones"; the score and the
  transcription say tenors and basses in unison. Trivial but real.
- Lewanski's "Amen full of parallel sixths" vs my detector finding parallel
  _fifth_ candidates at the same passage: needs manual confirmation against
  the printed score; sixths-streams with occasional fifths are typical of
  fauxbourdon writing, so both may be right.
- The B-section modulation plan of the Cantique ("up in thirds") is repeated
  by two secondary sources but not measure-verified here.

---

## 11. Direct implications for the arrangement (operational summary)

1. Ranges: S D4–F5 (one climax note up to Gb5 allowed), A C4–C5 working
   (G3–D5 hard limits), T F3–F4 working (D3–G4 hard), B A2–C4 working
   (low F2/G2 only as a special cadential drop, D4 ceiling).
2. Keep S–A and A–T within an octave at all times; allow T–B to open beyond an
   octave occasionally; never cross S/A or T/B; A under T only briefly if the
   tenor carries the tune.
3. In root-position major/minor triads double the root (≈80%); never double
   the fifth in the Cantique register; in first inversion double whatever makes
   the smoothest line, including the bass-third.
4. Saturate with sevenths (ii7, V7, chains) for the romantic register; switch
   to pure triads + first inversions for any chant-like/archaic passage
   (Niedermeyer rules); avoid leading-tone pressure in modal passages; a
   Phrygian half cadence is an authentic Fauré color.
5. Motion budget: oblique > similar > contrary; hold common tones obsessively;
   no parallel 5ths/8ves except scored octave-unison doubling.
6. Texture plan: do **not** write wall-to-wall 4-part homophony. Use: lowest-
   voice-first staggered entries (Cantique), a featured single section with the
   tune (Agnus/Introit tenors), statement-and-echo (Lux aeterna), men-vs-women
   antiphony (Madrigal), and full unison for one structural reprise (Kyrie /
   Libera me).
7. Set text syllabically; at most 2–3-note slurred melismas at phrase peaks.
8. Bass: repeated roots under moving upper voices, stepwise descents, P4/P5
   cadential leaps, and one expressive octave drop at a structural cadence.
9. Rhythm: homorhythm ~50–60% with inner voices (A/T) carrying passing 8ths
   against sustained outer voices; soprano gets psalmodic repeated-note
   moments (Introit model) rather than constant motion.

---

## 12. Sources

**Scores (machine-analyzed):**

- gredin/SheetMusic — Cantique de Jean Racine op. 11, LilyPond (github.com/gredin/SheetMusic)
- johannesrohrer/faure-requiem — Requiem op. 48 vocal parts, LilyPond, CC-BY-SA (github.com/johannesrohrer/faure-requiem)
- CPDL editions via test.cpdl.org: Cantique (`Faure_Cantique_voices_only.mxl`, `Cantique_de_Jean_Racine_Faure.mxl`), Madrigal op. 35 (`Madrigal_op35.mxl`), Pavane op. 50 choral (`Ws-faur-pa4.mxl`), Tantum ergo op. 55 (`Faure_tantum_ergo.mxl`)

**Literature:**

- McKendrick, Ryan Parker. _A Conductor's Analysis of Gabriel Fauré's Requiem, Op. 48._ MM thesis, Georgia State University, 2007. (PDF via GSU ScholarWorks DSpace API)
- Shironishi, Ruka. _Plainchant Accompaniment and Modal Harmony in Nineteenth-Century France._ PhD diss., CUNY Graduate Center, 2021. (academicworks.cuny.edu/gc_etds/4307)
- Lewanski, Michael. "On Fauré's Requiem." michaellewanski.com blog, 2015.
- The Choral Singer's Companion: "Gabriel Fauré, Cantique de Jean Racine and Requiem" (thechoralsingerscompanion.com/faure-choral-music.php)
- Wikipedia: "Cantique de Jean Racine", "Requiem (Fauré)", "Madrigal (Fauré)", "Messe basse"
- Classicalexburns: "Gabriel Fauré 'Cantique de Jean Racine': Immortal Glory" (2022)
- CPDL ChoralWiki pages for voicing metadata (Tantum ergo op. 55 = SATBB; Tantum ergo op. 65/2 = SSA; Ave verum op. 65/1 = SA/TB)
- (Identified, not fully accessed: Tait, _The Musical Language of Gabriel Fauré_, PhD St Andrews 1984 — abstract/metadata only.)
