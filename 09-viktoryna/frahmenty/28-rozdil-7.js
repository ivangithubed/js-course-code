// Розділ 7. localStorage та JSON. Фрагмент файлу script.js — окремо не запускається.

function showResult() {
  const { questions, answers } = state;
  const total = questions.length;
  const score = countScore(questions, answers);
  const percent = countPercent(score, total);
  const best = saveBest(score, percent);
  showScore(score, total, percent);
  byId("best").textContent = `Найкращий: ${best.percent}%`;
  showMistakes(findMistakes(questions, answers));
  byId("app").hidden = true;
  byId("result").hidden = false;
}
