// Розділ 7. localStorage та JSON. Фрагмент файлу script.js — окремо не запускається.

function showScore(score, total, percent) {
  const text = `${score} з ${total} (${percent}%)`;
  byId("score").textContent = text;
}
