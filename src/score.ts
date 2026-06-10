// 楽譜レンダリングと音声プレビュー(abcjs)。
// 注意: abcjs は CJS のため default import のみを使う(research/11 の検証結果)。
import abcjs from "abcjs";
import "abcjs/abcjs-audio.css";

export function renderScore(abc: string): abcjs.TuneObject {
  const visual = abcjs.renderAbc("score", abc, {
    responsive: "resize",
    add_classes: true,
    staffwidth: 980,
    wrap: { minSpacing: 1.6, maxSpacing: 2.7, preferredMeasuresPerLine: 4 },
  });
  return visual[0];
}

export function setupAudio(visualObj: abcjs.TuneObject): void {
  const audioEl = document.querySelector<HTMLDivElement>("#audio")!;
  if (!abcjs.synth.supportsAudio()) {
    audioEl.textContent = "このブラウザは Web Audio に対応していません。";
    return;
  }
  const synthControl = new abcjs.synth.SynthController();
  synthControl.load("#audio", null, {
    displayPlay: true,
    displayProgress: true,
    displayRestart: true,
    displayLoop: true,
    displayWarp: true,
  });
  // userAction=false: バッファ生成は再生ボタン押下まで遅延され、
  // AudioContext のユーザー操作要件を満たす。
  void synthControl.setTune(visualObj, false, {
    chordsOff: true,
    program: 52, // choir aahs
  });
}
