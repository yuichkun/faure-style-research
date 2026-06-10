# 07 — Micro-analyses of key Fauré mélodies: recurring harmonic schemata

**Purpose.** Extract, song by song, the concrete harmonic behaviors of ten canonical Fauré mélodies, then distill the RECURRING SCHEMATA (opening gambits, sequence types, climax formulas, ending formulas, voice-leading fingerprints) for deployment in a strict 4-voice SATB-texture arrangement of "Ah! vous dirai-je, maman."

**Method & evidence levels.** Every claim below is tagged:

- **(a) score-verified** — I rendered and read the actual scores (IMSLP first editions / Outremontaises typesets) page by page, and/or extracted note data programmatically from OpenScore Lieder Corpus MusicXML files (GitHub: OpenScore/Lieder), including AugmentedNet machine Roman-numeral analyses (`analysis_automatic.rntxt`) for two songs. Machine RN readings are cross-checked against my own reading of the rendered pages and against published prose analyses; where the machine output is idiosyncratic I say so.
- **(b) published-source** — claim found in a cited publication (Rabinovitch in _Intégral_ 36; Greer in _Theory and Practice_ 16; Redfern's monograph on _Après un rêve_; Leotsakos's "Harmonic Sculpture" study; the ZGMTH study of Fauré's counterpoint; Graham Johnson's Hyperion commentaries, which condense his book _Gabriel Fauré: The Songs and Their Poets_; Bilodeau's BCU dissertation on Fauré's rhythm/prosody).
- **(c) my inference** — informed reading not directly confirmed in (a) or (b); uncertainty flagged.

**Original keys** (verified against the Digital Fauré Songs Edition key list, which marks original keys with an asterisk; this resolves several contradictions found in commercial sheet-music sites):

| Song                   | Op.  | Original key | Meter | Tempo                           |
| ---------------------- | ---- | ------------ | ----- | ------------------------------- |
| Lydia                  | 4/2  | **F major**  | 4/4   | Andante                         |
| Après un rêve          | 7/1  | **C minor**  | 3/4   | Andantino                       |
| Au bord de l'eau       | 8/1  | **C♯ minor** | 6/8   | Andante quasi allegretto        |
| Nell                   | 18/1 | **G♭ major** | 3/4   | Andante, quasi allegretto       |
| Les berceaux           | 23/1 | **B♭ minor** | 12/8  | Andante ♩.=58                   |
| Le secret              | 23/3 | **D♭ major** | 2/4   | Adagio                          |
| Les roses d'Ispahan    | 39/4 | **D major**  | 2/4   | Andantino                       |
| Clair de lune          | 46/2 | **B♭ minor** | 3/4   | Andantino quasi allegretto ♩=78 |
| En sourdine            | 58/2 | **E♭ major** | 4/4   | Andante moderato                |
| Le parfum impérissable | 76/1 | **E major**  | 3/4   | Andante molto moderato ♩=60     |

Note the disagreements I had to settle: sheet-music vendors variously claim G major or E major as "original" for _Les roses d'Ispahan_ (it is D major — confirmed by the key list and by the OpenScore MusicXML, 2 sharps); a Hyperion-page summary garbled _Le secret_'s key (original is D♭ — confirmed by the Hamelle score, 5 flats).

---

## 1. Après un rêve, Op. 7 No. 1 (C minor, 3/4, Andantino) — DEEP

**Sources:** (a) Outremontaises typeset (IMSLP #129941), pages 1 and 4 read directly; OpenScore rntxt; (b) Redfern, _Music through the Microscope_ vol. 5; Leotsakos; Hyperion/Johnson.

**Form** (b): modified strophic, A (mm. 1–16, m. 1 = intro) – A′ (17–30) – B (30–48); verse 3 is "an ecstatic diversion," functionally an extended coda.

**Opening gambit** (a/b): one bar of bare repeated C-minor quaver chords, `pp`, **bass tacet**; voice enters m. 2 on 5̂ (G). Bass enters m. 3 with dotted-half octaves on C — a **tonic pedal under changing upper harmony**. The first harmonic event (m. 2–3): C minor melts into an **F-major dominant-ninth sonority (IV7/9 with A♮ — Dorian ♯6 in C minor)**. Redfern: "the demure C minor triad melds effortlessly into the F 7/9, the major chord offering an exotic sonority which typifies the harmonic idiom of the song." Leotsakos reads mm. 1–9 as a **circle-of-fifths bass organized around 9th chords**, each chord "reaching ahead" with one common tone retained ("shadow" of the previous chord). The machine rntxt corroborates applied-dominant chaining: m3 `V7/bVII` (= B♭7), m4 `V7/III` (= E♭'s dominant), m5–6 applied chords on VI/III, m7–8 `V7`, m9 `i`.

**Voice-leading engine** (b, score-confirmed): Redfern documents that from m. 2 beat 3 through m. 5 **every voice of the 3–4 part texture is in conjunct descending motion**; suspensions (E♭/G held over the barline against B♭/D falling to A♮/C) create "contrapuntally defined dissonance"; the E♭ of the F7 chord falls D–C–B♭ as "a heterophonic version of the melody."

**Tonal plan** (a): verse 2 repeats verse 1's material to m. 26, then deflects: **mm. 26–28 Neapolitan region** (D♭ harmonies; rntxt m27 reads VI6 in F minor = D♭6) resolving not darkly but into a **blazing parallel-major arrival: m. 28 = C MAJOR** (`C: I` in the rntxt) on "splendeurs inconnues, lueurs divines" — modal mixture as word-painting. Verse 3 (mm. 29–34) runs an **incomplete cycle of fifths** (Redfern's heading; rntxt shows F minor → A♭: V7 mm. 33–34, i.e., the ♭VI region) under "Hélas, hélas, triste réveil des songes."

**Climax** (a/b): Redfern: **harmonic speed accelerates to one chord per crotchet in verse 3** (m. 30 to end) — climax is made by harmonic-rhythm acceleration, not just register; the vocal peak (f, m. 41, "radieuse") coincides with the fastest harmony.

**Ending** (a): mm. 42–48 "returning to the tonic": V7 (mm. 45–46) → i (m. 47–48). No Picardy third. The repeated-chord texture **continues after the harmony stops moving** — a tonic-pedal fade, `pp`. Redfern: "a true sense of tonal repose is only achieved in the final seven bars."

**Leotsakos's harmonic inventory** (b): half-diminished 7ths (iiø7 m. 6), dominant 9ths (mm. 3–5), dominant minor 9ths (m. 5), augmented triads (mm. 6, 16), 4–3 suspensions (m. 5); **leading tone avoided in mm. 2 and 7** (modal ambiguity); mm. 14–15 melody approaches an E♭-minor cadence and resolves to E♭ major.

## 2. Lydia, Op. 4 No. 2 (F major, 4/4, Andante) — DEEP

**Sources:** (a) IMSLP #527691 score read page-by-page + OpenScore MusicXML note extraction (41 bars total); (b) Johnson/Hyperion; Bilodeau; Greer 1991 (context).

**Opening gambit** (a): mm. 1–2, piano alone: a minim chord on beat 2 then **five identical repeated crotchet tonic chords** (F–A–C; bass F2–F3), _sempre dolce_, dolce-staccato dots under a slur. Voice enters m. 3 on 1̂: **F–G–A stepwise ascent** ("Ly-di-a") over a **tonic pedal**; the piano doubles the vocal line heterophonically while inner voices walk A–B♭–C.

**The Lydian fingerprint** (a/b): m. 4, the stressed syllable "jou(es)" lands on **B♮ — ♯4̂ — as a half note on beat 2** (metrically displaced; Bilodeau notes Fauré's syncopated placement of poetic stress). Harmonically the B♮ is double-functioning: locally a **Lydian inflection over the F pedal**, structurally the leading tone of a **tonicization of C major (V)** that controls mm. 4–7. Johnson: "An ancient Greek atmosphere is created partly by use of the Lydian mode, the sharpened fourth of the scale." m. 5 intensifies chromatically (E♭ and G♯ accidentals against B♮ in adjacent voices — applied/augmented-sixth colors), m. 6 = V7 (C–E–G–B♭), m. 7 = ii7 (D–F–A–C) with B♮ passing, m. 8 = V6/5 → resolution. **The exotic modal note and the functional applied dominant are the same note** — this is the schema to copy.
**Mode-mixture at the cadence** (a): m. 36, on "mourir" (death), the harmony darkens to **B♭–D♭ = minor iv** before the final tonic — a one-chord mixture event placed exactly on the dark word.

**Ending** (a): voice ends m. 37 on 1̂ (F4, "toujours"); the postlude (mm. 37–41) **rises**: inner voices climb over the F pedal with **B♮ recalled** (m. 37), then mm. 38–40 run **parallel ascending tenths/sixths streams** (C–E/D–F/E–G/F–A; then a third lower; then dominant-9th/13th saturation) — a fauxbourdon-like ascent over the pedal — and the final sonority (m. 41) is **F4–A4–F5: tonic with the third on top, no fifth**. Johnson calls it "a marvellous postlude… ethereal dissolution."

## 3. Le secret, Op. 23 No. 3 (D♭ major, 2/4, Adagio) — DEEP

**Sources:** (a) Hamelle first-edition pages (IMSLP #24115) read directly; (b) Johnson/Hyperion; Bilodeau.

**Opening gambit** (a/b): piano alone, m. 1: **slow crotchet chords** (two per 2/4 bar), `p sempre`, before the voice's "Je veux que le matin l'ignore." Johnson: "the vocal line… is preceded by four crotchet chords. The second chord introduces a Gregorian flavour" — i.e., the second chord is a **modal (non-dominant) neighbor chord** within the tonic field. Chromatic inflections (♮ accidentals) appear already in mm. 3–4 as inner-voice motion, not as modulation. Bilodeau: the accompaniment is "fluid harmonies with the consistent rhythmic support of steady crotchet chords," and "constant harmonic changes and chord inversions ensure that recitation is directed towards its prosodic goals" — i.e., **harmonic rhythm = the declamation's engine** while the surface rhythm never changes.

**Middle stanza = enharmonic pivot** (a): stanza 2 ("Je veux que le jour le proclame," più f) swings the 5-flat texture into **sharp-key notation (E-major/A-major region) — D♭ reread as C♯** — the page is suddenly saturated with ♯/𝄪 accidentals; the climax "Comme un grain d'encens il l'enflamme" (f) re-pivots through flat-side spellings (double-flats visible) back toward D♭, and the f collapses to p within a bar. **Day = sharp side, night/secret = home flat key.**

**Ending** (a): stanza 3 ("Je veux que le couchant l'oublie") returns to the opening chordal texture `pp sempre`; one brief mf–f swell ("Et l'emporte avec mon amour"), then "Aux plis de sa robe pâlie" dies to `pp al fine`; the postlude is 3 bars of half-note chords over a **plagal-flavored bass descent to D♭**, fermata on a quiet root-position tonic. (c) The penultimate sonority reads as ii6/5 or IV over G♭→D♭ — quiet plagal close; I could not resolve every accidental at print resolution.

## 4. Clair de lune, Op. 46 No. 2 (B♭ minor, 3/4, Andantino quasi allegretto) — DEEP

**Sources:** (a) Outremontaises typeset (IMSLP #129960), all 5 pages read; (b) Johnson/Hyperion; Wikipedia (Ravel quote); Bilodeau ch. 4.

**Opening gambit** (a): a **twelve-bar piano introduction** — a self-sufficient minuet (the subtitle is "(Menuet)"): RH carries the tune in quavers, LH supplies offbeat broken chords; B♭ minor with A♮ leading tones and early leanings to D♭ (relative major); _sempre dolce_ at m. 5.

**Voice–piano dissociation — the signature** (a/b): the voice enters at m. 12 **mid-phrase of the piano's minuet, on a quarter-note pickup F4 ("Votre âme…"), p over pp** — singing a **different, freer cantilena that never takes over the piano's tune**. Johnson (after Ravel): "after the celebrated twelve-bar introduction, voice and piano perform a nonchalant pas de deux"; Ravel noted how "the phrase 'mode mineur' strays into the major key." Texturally: **two independent melodic strata over one harmonic floor** — directly portable to SATB (e.g., soprano cantilena vs. alto/tenor minuet figure).

**Episode** (a): at "Au calme clair de lune triste et beau" (m. 39, _espressivo e dolce_), the texture liquefies into continuous pedaled arpeggios, `pp` (m. 38) — section in the major mediant region (key signature unchanged; accidentals do the work). (c) I read the goal as D♭; print resolution leaves the exact chord path uncertain.

**Ending** (a): the voice finishes ("…sveltes parmi les marbres," m. 56); the **piano postlude resumes the minuet** (_dolce_) as if the singer had merely visited; final bars are quiet chords, **B♭ minor, no Picardy**, fermata.

## 5. Les berceaux, Op. 23 No. 1 (B♭ minor, 12/8, Andante ♩.=58) — MEDIUM

**Sources:** (a) Hamelle first edition pages 1–2 read; (b) Johnson/Hyperion.

**Opening gambit** (a): one bar of piano alone: the rocking **berceuse/barcarolle figure** — LH low bass + arching quaver arpeggio, RH syncopated answering arc, `p sempre`. Voice enters m. 2 in long values ("Le long du Quai…"), narrow range, stepwise.

**Metric elasticity** (a): at the end of strophe 1 ("Que la main des femmes balance"), **a single 6/8 bar is inserted into the 12/8 flow, then 12/8 resumes** — a half-bar contraction to fit the prosody. Fauré treats the notated meter as elastic in whole/half-bar units while the quaver pulse never changes.

**Climax** (a/b): strophe 2 builds by `crescendo poco a poco` ("Mais viendra le jour des adieux" — applied-chord accidentals: E♮, A♮) through `cresc. molto` to **f sempre at "Tentent les horizons qui leurrent!"** — the vocal summit is a **held G♭5** (♭6̂ of B♭ minor as the melodic apex — (c) the chord beneath reads as G♭-rooted/VI-region) followed by an **accented, stepwise-descending bass** discharging the energy. Johnson: vocal range spans a 13th, low A♭ to high F. Strophe 3 returns `pp` subito to the opening rocking music — climax is framed by immediate restoration.

## 6. Nell, Op. 18 No. 1 (G♭ major, 3/4, Andante quasi allegretto) — LIGHT (literature only)

**Sources:** (b) Johnson/Hyperion. No public-domain score I could verify directly in-session.

Johnson's technical observations: piano in **rippling semiquavers where "each group of four semiquavers forms a new chord, sometimes two"** — i.e., harmonic rhythm of 1–2 chords per beat under a serene melody, "diatonic harmony enriched by the church modes," and a **descending LH bass line creating "a perfect mingling of harmony and concealed, or rather implied, counterpoint."** The Fauré paradox named explicitly: "extraordinary combination of seraphic peacefulness and harmonic restlessness." (c) My inference for the arrangement: Nell's lesson is _maximal chord turnover at minimal dynamic level, rationalized by a stepwise bass_.

## 7. Au bord de l'eau, Op. 8 No. 1 (C♯ minor, 6/8, Andante quasi allegretto) — MEDIUM

**Sources:** (a) Choudens first edition (IMSLP #24104) pages 1 and 4 read; (b) Johnson/Hyperion.

**Opening gambit** (a): one bar of piano alone: **homorhythmic dotted-crotchet chords** (two per 6/8 bar) — not arpeggios; the "water" is in the harmony's drift, not figuration. Voice enters m. 2: Johnson: "an upward leap followed by a spiralling descent of ingratiating melody rich in harmonic implications." A **double sharp (F𝄪) appears within the first three bars** (a), i.e., an applied leading tone to V (G♯) — chromatic tonicization begins almost immediately, at `p`.

**Process** (b): "two ascending themes interleaved with the principal idea," falling phrases evoking ebb and flow; "music of sublime drift" — sequence by interleaved modules rather than literal transposition chains.

**Ending** (a): the final page repeats "Sentir l'amour devant tout ce qui passe, Ne point passer!" twice, `p` → `pp`; the postlude floats an 8va echo figure above the final chords. Accidentals in the closing systems indicate **ending on a C♯ chord with raised third (Picardy; C♯ major)** — (c) confidence ~80% at print resolution: the E♯s are visible but smudgy. The "do not pass away" text gets the one luminous major ending in this minor-mode list.

## 8. Les roses d'Ispahan, Op. 39 No. 4 (D major, 2/4, Andantino) — DEEP (machine-verified)

**Sources:** (a) OpenScore MusicXML (81 bars), programmatic note extraction of mm. 1–8 and 77–81; (b) Johnson/Hyperion.

**Opening gambit** (a, extracted pitches): bass D2–A2–A3 every bar (**tonic pedal, 8 bars**). Above it:

- m. 1: F♯ + D–E–D inner undulation = **I with added-9th neighbor**;
- m. 2: F♯ + C♯–D–C♯ = **I△7 oscillation**;
- m. 3: D–E–G–B + C♯ = **ii7 (Em7) colors over the D pedal**;
- mm. 4–5: I arpeggio + E–G–A–B figures = ii7/V11 shimmer over the pedal;
- mm. 6–8: plain I plus neighbor ii7.

So: **eight bars prolonging I purely by neighbor-chord "breathing" (I ↔ I△7 ↔ ii7) over an unmoving pedal** — Johnson's "counter-melody, like a third voice, between the thumbs" is precisely this inner D–E–D / C♯–D–C♯ line.

**Ending** (a, extracted): m. 77: I (with C♯ inner line); **m. 78: C♮ enters over the D pedal → V7/IV**; mm. 79–80: **bass moves to G (IV) carrying B–C♯–B and F♯–A — IV with added 7th/9th colors**; m. 81: final D2–D3 + A3–D4–F♯4. That is a **decorated plagal cadence: I → I♭7(=V7/IV) → IV(add7/9) → I**, the canonical Fauré close, machine-verified note-by-note.

**Form note** (b): Johnson — Fauré sets stanzas 1, 2, 4, 6; the "Ô Leïlah!" strophe is the affective core that "saves the song from oriental pastiche."

## 9. En sourdine, Op. 58 No. 2 (E♭ major, 4/4, Andante moderato) — DEEP (machine-verified)

**Sources:** (a) OpenScore MusicXML + AugmentedNet rntxt (46 bars); (b) Leotsakos; Johnson (context).

**Opening gambit** (a, extracted pitches): two identical bars of pure E♭ arpeggio (E♭2–B♭2–E♭3–G3–G4–E♭4–B♭3–G3, harp-like, two arcs per bar). Then the tonic **"unfurls" sevenths over its own pedal**:

- m. 3: I → **ii7 over the E♭ pedal** (F–A♭–C–E♭ above E♭2);
- m. 4: **I△7** (D♮ enters) → **I7 with D♭ = V7/IV** (rntxt: `m4 … b3 V7/IV`).

Four bars, one bass note, four qualities of tonic: triad → ii7-over-pedal → major 7th → dominant 7th leaning to IV. The rntxt confirms the sequel: m. 5 `vi6`, m. 6 `I64 … viiø65/V`, m. 8 `viio7/ii` — **half-diminished and diminished applied chords as the default pre-dominants**.

**Middle excursion** (a, rntxt mm. 17–33): E♭ → D♭ (ii6/5–V7 cycles, mm. 18–20) → B♭ minor (m. 24, with **Ger7**) → G♭ (m. 27, with **It6**) → C♭ (m. 28) → A♭ → **It6 in E♭ (m. 32) → V (m. 33) → I**. A flat-side spiral of third- and fifth-related keys, stitched by augmented sixths, landing home for "Voix de notre désespoir, le rossignol chantera" — (b) Leotsakos adds that this song admits **whole-tone fragments** into the harmonic vocabulary (1891, proto-impressionist).

**Ending** (a, rntxt mm. 41–46): I6 → I with one V2/IV color (m. 42), then **four final bars of unbroken tonic** — the nightingale coda over a tonic pedal; no structural dominant in the last five bars.

## 10. Le parfum impérissable, Op. 76 No. 1 (E major, 3/4, Andante molto moderato) — MEDIUM

**Sources:** (a) Hamelle score (IMSLP #24129), all 3 pages read; (b) Johnson/Hyperion; Sobaskie 2003 (metadata/abstract only — paywalled).

**Opening gambit** (a/b): one bar, `pp`: **a tenth-spanning E-major chord struck three times, mezzo-staccato, dotted rhythm** — Johnson: "a preparation for the way in which rare and recherché harmonies will be measured out"; the LH tenths "suggest the strumming of… an oriental harp."

**Process** (a/b): the voice declaims in even crotchets/quavers; chromatic inner lines appear by m. 5 (courtesy-marked ♯s), and at the first mf ("Sur le sable qui brûle…") the E-major texture is invaded by **♮/♭ accidentals — an abrupt flat-side (♭VI-region) shading** that retreats as fast as it came. Johnson's structural observation is the key one: **"the constant returning to the home key at important cadences acknowledges the presence of the perfume's bass-note"** — radical local harmony, conservative cadential anchoring. The climax ("Puisque par la blessure ouverte de mon cœur," f, triplets) passes through the remotest harmony of the song and is immediately reined back (meno f → p).

**Ending** (a): "Mon cœur est embaumé d'une odeur immortelle" — final f subsides through p to `pp`; closing bars are **half-note chords over a low E, quiet plagal-tinged tonic affirmation** ((c) on the exact penultimate chord). Sobaskie (2003, abstract) situates this opus at the threshold of the late style: "textural minimalism, diffused tonality… while the principle of allusion… remains fundamental."

---

# SYNTHESIS — RECURRING SCHEMATA ACROSS THE TEN SONGS

## A. Opening gambits

**A1. Tonic-pedal "unfurling."** The piece begins with 1–12 bars prolonging I over a stationary bass while the upper voices add/subtract sevenths and neighbor chords: En sourdine I→ii7/ped→I△7→I7(V7/IV) (a); Les roses d'Ispahan I↔I△7↔ii7 over D pedal for 8 bars (a); Lydia 5 repeated tonic chords then lines over F pedal (a); Après un rêve C pedal under i→IV9 (a/b); Le parfum's thrice-struck tonic tenth (a). **The first "event" is a quality-change of the tonic, not a progression away from it.**

**A2. The piano (texture) precedes the voice by 1–12 bars,** establishing an unchanging rhythmic stream: 1 bar (Après un rêve, Au bord de l'eau, Les berceaux, Le parfum, Le secret), 2 bars (Lydia, En sourdine), 12 bars (Clair de lune). For SATB: establish the accompanimental stratum (e.g., ATB homorhythm) before the tune enters.

**A3. Early lean toward IV (or the Dorian/♭7 inflection of I).** The first chromatic note tends to be ♭7̂ of the key (or ♮6̂ in minor), converting I into V7/IV: Après un rêve m. 2–3 (A♮ in C minor → F9) (a/b); En sourdine m. 4 (D♭) (a); Les roses m. 78 echoes it at the close (a). Subdominant-side gravity from the outset.

**A4. Modal scale-degree as structural pun.** Lydia's B♮ (♯4̂) is simultaneously Lydian color and the leading tone of V (a) — the modal note doubles as an applied dominant. Le secret's "Gregorian-flavoured" second chord (b) is the diatonic-modal counterpart. (Greer 1991 (b) generalizes: Fauré's mixture draws on Lydian/Phrygian/♭III usages where the borrowed chord either _prolongs_ tonic/dominant contrapuntally or becomes a _structural_ mediant; his Example 2: ♭III as tonic prolongation via common tone + chromatic 3̂-inflection + bass third-motion, soprano ♭5̂–8̂ substituting for 5–6.)

**A5. Oscillation openings with a third-related chord.** Greer's analysis of Les présents, Op. 46 No. 1 (b): a 2-bar ostinato alternating F (I) and A♭6 (♭III in first inversion to avoid parallels), four times, before the voice; ZGMTH (b) finds the same I→VI6 ("5–6 shift") opening across Nocturnes 2, 3, 4, 5, 6, 10, 13. An SATB-ready alternative to A1.

## B. Sequence / progression types

**B1. Circle of fifths in 7th/9th chords with one common tone per move** (Après un rêve mm. 2–8 and the "incomplete cycle" mm. 29–34 (a/b); Leotsakos's "harmonic arm reaching out… with remnants of at least one common tone"). The chain is always **clothed in stepwise voice-leading**, never block root motion.

**B2. Total conjunct descent.** Passages where _every_ voice moves down by step across 3–4 bars, dissonances created and resolved purely contrapuntally (Après un rêve mm. 2–5, Redfern (b), score-visible (a)).

**B3. Up-a-fourth/down-a-third bass with suspensions** (Rabinovitch (b), Requiem "Libera me" mm. 18–25) producing "subtle shifts in perceived tonal orientation" — the _moto del basso_ type Fauré prefers when he does sequence literally.

**B4. Parallel 6/3 (fauxbourdon) streams,** especially in postludes and late works: Lydia postlude mm. 38–40 (a); ZGMTH on late Nocturnes: "simplified counterpoint using parallel thirds, fourths, sixths" (b).

**B5. Rule-of-the-octave reinterpretation (Rabinovitch's master schema) (b):** Fauré harmonizes bass scale-degree segments with non-standard sonorities — **6/3 chords substituting on 5̂ (iii6 where V is expected), ø7 on 4̂ and 2̂, seventh chords on all unstable degrees** — so that a bass note can be re-heard as a different degree of another key (D as 5̂ of G becomes 3̂ of B minor). This is the engine of his "rapid tonicizations" and lingering ambiguity.

## C. Middle-section / modulation formulas

**C1. Enharmonic pivot for the contrasting stanza.** Le secret: D♭ → notated sharp keys (E/A region) for the "day" stanza → re-pivot home (a). The mechanic: respell the tonic or its third enharmonically (D♭=C♯), move by common tone.

**C2. Flat-side spiral stitched by augmented sixths.** En sourdine mm. 17–33: E♭→D♭→b♭→G♭→C♭→A♭→**It6→V→I** (a, rntxt). Ger/It sixths are the standard re-entry hinges.

**C3. Parallel-mode blaze.** Minor-key songs flip to the parallel major at the textual epiphany: Après un rêve m. 28 C major on "splendeurs inconnues" (a); Clair de lune's "mode mineur straying into the major" (b). Usually brief; the home minor resumes.

**C4. ♭VI / Neapolitan region as the far point.** Après un rêve mm. 26–28 N6 (D♭ in C minor), mm. 33–34 A♭ (♭VI) (a/b); Les berceaux climax on ♭6̂ melodic apex (a). The dark/far place is flatward, almost never sharpward, in the minor-key songs.

## D. Climax formulas

**D1. Climax = fastest harmonic rhythm + melodic apex + farthest key, simultaneously** (Après un rêve: chord-per-crotchet + f + ♭VI region (a/b)).

**D2. f is instantly retracted.** Le secret: f → p within one bar (a); Le parfum: f → meno f → pp (a); Les berceaux: f sempre then subito pp reprise (a). Dynamic peaks are spikes, not plateaus.

**D3. The melodic peak note is a tendency tone** — ♭6̂ (Les berceaux G♭ (a)), or the modal ♯4̂ (Lydia's B♮ at phrase peaks (a)) — not a triumphant 1̂ or 5̂.

## E. Ending formulas

**E1. Plagal/subdominant cadence, often decorated:** Les roses d'Ispahan **I→V7/IV→IV(add7/9)→I** (a, machine-verified); Lydia minor-iv mixture (B♭–D♭) at m. 36 before the final F (a); Le secret quiet plagal-flavored descent (a/c); Rabinovitch's general "Fauré-style plagal cadence" = **ii6/5–I with optional ♭7̂ melodic neighbor and Picardy third** (b).

**E2. Tonic-pedal coda: harmony stops before the music does.** Après un rêve final 7 bars (a/b); En sourdine final 4–6 bars pure I (a); Les roses (a). The texture keeps rippling over a closed harmony.

**E3. Postlude completes/recalls the argument**: Lydia's postlude re-states the Lydian B♮ and ascends to an F–A–F sonority, third on top (a); Clair de lune's postlude resumes the minuet as if the voice were incidental (a); Au bord de l'eau floats an 8va echo (a).

**E4. Mode of ending:** minor songs may end minor (Après un rêve, Clair de lune (a)) or take a Picardy lift when the text earns it (Au bord de l'eau "Ne point passer!" → C♯ major, (a/c ~80%)). Major songs end pp; the loud ending does not exist in this corpus.

## F. Voice-leading fingerprints (the part-writing rulebook hiding in the songs)

1. **≥1 common tone or stepwise motion in every voice at virtually every chord change** (Leotsakos's "shadow"; Redfern's "conjunct harmonic motion") (b, score-consistent).
2. **Inner-voice chromatic/diatonic neighbor lines animate static harmony** (Ispahan's thumb-line D–E–D/C♯–D–C♯ (a); Nell's "implied counterpoint" (b)).
3. **ø7 chords are the default pre-dominant and applied chord** (iiø7, viiø6/5/V, viiø4/3 saturate the rntxt analyses (a); Rabinovitch (b)).
4. **Leading tone is freely omitted or flattened in melodic lines** (Après un rêve mm. 2, 7 (b)); the dominant often appears as V7 only at structural cadences.
5. **6/3 substitution on the dominant bass** (iii6 for V) for "disorienting" half-light (Rabinovitch (b)).
6. **The bass is a melody**: descending stepwise basses (Nell (b)), motivic basses (Les présents' E♭–D–C echoed by the singer in retrograde, Greer (b)), pedals elsewhere.
7. **Suspensions and 9ths placed so that dissonance resolves into the _next_ chord's third** (Redfern mm. 2–4 (b)).
8. **Parallel-fifth avoidance via first-inversion spacing** in oscillation figures (Greer on Les présents' A♭6 (b)) — directly applicable to SATB.
9. **Metric elasticity at phrase seams** — inserted half-length bar (Les berceaux 6/8-in-12/8 (a)); displaced stress onto beat 2 (Lydia (a/b)).
10. **One rhythmic stream per song**: chords (Le secret, Au bord de l'eau), semiquaver ripples (Nell), arpeggio arcs (En sourdine), minuet (Clair de lune) — the texture never changes mid-song except at one marked episode (Clair de lune m. 38; Les berceaux climax).

## G. What this means for "Ah! vous dirai-je, maman" (pointers, not composition)

(c) The tune's phrase structure (AABA-like 6-phrase symmetry) maps naturally onto: A1/A2 opening (tonic pedal with unfurling sevenths under phrase 1), B1 circle-of-fifths with 9ths or B5 RO-reinterpretation under the "up a step" middle phrases, C1/C2 enharmonic or flat-spiral middle for the repeated phrase pair, D1–D3 single-spike climax on a ♭6̂ or ♯4̂ apex, E1+E2 ii6/5–I plagal close over a tonic pedal with a rising postlude-style final phrase. Every chord change should pass the F1 common-tone/stepwise test; pre-dominants should default to ø7; the bass line should alternate pedal-spans with melodic stepwise descents.

---

## Source register

**Directly consulted and load-bearing:**

- Gilad Rabinovitch, "Reimagining Fauré's Harmony," _Intégral_ 36 (2023). https://theory.esm.rochester.edu/integral/36-2023/rabinovitch/
- Taylor Greer, "Modal Sensibility in Gabriel Fauré's Harmonic Language," _Theory and Practice_ 16 (1991), 127–142. PDF via U. Oregon.
- Nick Redfern, _Gabriel Fauré: Après un rêve — A Musical Analysis_ (Cloud Factory, 2015), sample PDF.
- Stephanie Leotsakos, "'Harmonic Sculpture' in Fauré Art Song" (Après un rêve & En sourdine).
- ZGMTH article on Fauré's counterpoint (13 Nocturnes; Damschroder 5–6 shift; openings I→VI6). https://www.gmth.de/zeitschrift/artikel/1215.aspx
- Denis Bilodeau, _Gabriel Fauré and l'organisation du mouvement_ (PhD diss., Birmingham City University) — prosody/rhythm; Lydia, Le secret details.
- Graham Johnson, Hyperion _Fauré: The Complete Songs_ commentaries (Lydia, Le secret, Les berceaux, Au bord de l'eau, Nell, Les roses d'Ispahan, Le parfum impérissable).
- Digital Fauré Songs Edition, key list PDF (original keys).
- Scores: IMSLP #527691 (Lydia), #129941 (Après un rêve), #24115 (Op. 23), #129960 (Clair de lune), #24129 (Op. 76), #24104 (Au bord de l'eau).
- OpenScore Lieder Corpus (github.com/OpenScore/Lieder): MusicXML + AugmentedNet rntxt for Après un rêve, En sourdine; MusicXML for Les roses d'Ispahan, Lydia.
- J. W. Sobaskie, "The Emergence of Gabriel Fauré's Late Musical Style and Technique," _Journal of Musicological Research_ 22/3 (2003) — abstract/metadata only (paywalled).

**Known but not obtainable in-session (flagged for follow-up):** Sobaskie's full text; Edward Phillips, "Smoke, Mirrors and Prisms: Tonal Contradiction in Fauré," _Music Analysis_ 12/1 (1993); Greer's Yale dissertation; Darryl White, _Tonal Layers in the Music of Gabriel Fauré_ (U. Arizona, PDF exists at hdl.handle.net/10150/630220); Françoise Gervais's harmonic study (cited by Greer).

**Caveats.** AugmentedNet rntxt files are machine analyses — used here only where they agree with score reading or published prose. My score-image readings at 110–300 dpi are reliable for keys, meters, dynamics, accidental density, texture, and bass contours; individual inner-voice pitches marked (c) where uncertain. Nell rests on (b) only.
