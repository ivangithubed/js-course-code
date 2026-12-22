// Розділ 7. localStorage та JSON. Фрагмент файлу script.js — окремо не запускається.

function saveBest(score, percent) {
  const best = loadBest();
  if (!best || score > best.score) {
    const record = { score, percent };
    const text = JSON.stringify(record);
    localStorage.setItem("quizBest", text);
    return record;
  }
  return best;
}
