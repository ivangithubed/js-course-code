// Розділ 7. localStorage та JSON. Фрагмент файлу script.js — окремо не запускається.

function loadBest() {
  const text = localStorage.getItem("quizBest");
  return text ? JSON.parse(text) : null;
}
