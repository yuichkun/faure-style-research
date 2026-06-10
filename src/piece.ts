// « Ah ! vous dirai-je, maman » — réalisation dans le style de Gabriel Fauré
// 4声体(SATB)、A♭長調、4/4 Andante quasi allegretto
// 形式: 序奏2小節 + 第1ストローフ12小節 + 第2ストローフ12小節 + コーダ4小節 = 30小節
// 旋律(chant donné)はソプラノ(m3-14, m17-26)とテノール(m15-16)に置かれ、音高は無改変。

export const abcSource = `X:1
T:« Ah ! vous dirai-je, maman »
C:réalisation dans le style de Gabriel Fauré
M:4/4
L:1/8
Q:"Andante quasi allegretto" 1/4=66
%%score {(S A) (T B)}
V:S clef=treble name="S."
V:A clef=treble name="A."
V:T clef=bass name="T."
V:B clef=bass name="B."
K:Ab
[V:S] z8 | z8 | !p!A2 A2 e2 e2 | f2 f2 e4 | d3 d c2 c2 | B2 B2 A4 | e2 e2 d2 d2 | c2 c2 B4 | e2 e2 d2 d2 | c2 c2 B4 | A2 A2 e2 e2 | f2 f2 e4 | d2 d2 c2 c2 | B2 B2 A4 | z8 | z8 | !p!d3 d c2 c2 | B2 B2 A4 | e2 e2 d2 d2 | c2 c2 B4 | !<(!e2 e2 d2 d2 | c2 c2 !<)!B4 | !f!A3 A e2 e2 | f2 f2 !>(!e4!>)! | !p!d2 d2 c2 c2 | B2 B2 A4 | !pp!c4 d4- | d4 c4 | d4 c4- | !fermata!c8 |]
[V:A] z8 | C8 | D4 E4 | A2 B A G4 | F8- | F4 E4 | F8 | D8 | E4 _G4 | A6 G2 | F4 _G4 | A4 F4- | F4 E4 | D6 C2 | C4 B,2 C2 | D4 C4 | F8- | F4 E4 | F8 | A4 G4 | _G4 B4 | A8 | D4 E4 | A6 G2 | A2 G2 A4 | G4 E4- | E4 F4- | F4 E4 | _F4 E4- | E8 |]
[V:T] !p!E,2 F,2 G,2 A,2 | A,4 _G,4 | F,2 G,2 A,4 | C8 | A,8 | G,4 A,4- | A,8 | G,4 _G,4- | _G,4 B,4- | B,4 =D2 E2 | C4 _C4- | _C4 =C4 | B,2 A,2 G,4- | G,4 A,4 | "^dolce"A,3 A, E2 E2 | F2 F2 E4 | A,6 B,2 | A,8 | C4 D4 | E4 F4 | E4 _F4 | E4 D4 | A,4 _G,4 | B,8 | A,8 | D6 C2 | A,8 | B,6 A,2 | B,6 A,2- | A,8 |]
[V:B] !p!A,,4 A,,4 | A,,4 A,,4 | D,4 C,4 | F,4 C,4 | D,8- | D,4 C,4 | F,4 B,,4 | E,4 B,,4 | _C,4 _G,4 | D,4 B,,2 E,2 | F,4 E,4 | D,8- | D,4 E,4- | E,4 A,,4- | A,,8- | A,,8- | A,,4 D,4- | D,4 C,4 | A,,2 C,2 B,,4 | C,4 D,4 | _C,4 D,4 | =F,6 E,2 | _F,4 _C,4 | D,4 E,4 | F,8- | F,2 E,2 A,,4- | A,,8- | A,,8- | A,,8- | A,,8 |]
`;
