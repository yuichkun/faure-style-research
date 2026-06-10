import "./style.css";
import { analysis } from "./analysis.ts";
import { essayHtml } from "./essay.ts";
import { abcSource } from "./piece.ts";
import { renderScore, setupAudio } from "./score.ts";

const app = document.querySelector<HTMLDivElement>("#app")!;

app.innerHTML = `
<header class="title-block">
  <p class="epigraph">« Ah ! vous dirai-je, maman »</p>
  <h1>きらきら星</h1>
  <p class="subtitle">ガブリエル・フォーレ様式による4声体の実施(réalisation)</p>
  <div class="rule"></div>
</header>

<section id="score-section">
  <h2>楽譜</h2>
  <div id="score" class="score-sheet"></div>
  <div id="audio" class="audio-controls"></div>
  <p class="audio-hint">▶ を押すと音声プレビューが再生されます(初回はサウンドフォント読込のため数秒かかります)。
    <a href="/ah-vous-dirai-je-maman-faure.mid" download>MIDI をダウンロード</a></p>
</section>

<section id="analysis-section">
  <h2>和声分析</h2>
  <div id="analysis"></div>
</section>

<section id="essay-section">
  <h2>様式ノート</h2>
  <div id="essay" class="essay"></div>
</section>

<footer class="colophon">
  réalisation dans le style de Gabriel Fauré — étude d'harmonie à quatre voix
</footer>
`;

const visual = renderScore(abcSource);
setupAudio(visual);

const analysisEl = document.querySelector<HTMLDivElement>("#analysis")!;
analysisEl.innerHTML = analysis
  .map(
    (item) => `
  <div class="analysis-item">
    <div class="bars">${item.bars}</div>
    <div class="rn">${item.rn}</div>
    <div class="comment">${item.comment}</div>
  </div>`,
  )
  .join("");

document.querySelector<HTMLDivElement>("#essay")!.innerHTML = essayHtml;
