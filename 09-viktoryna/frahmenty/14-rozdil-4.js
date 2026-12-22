// Розділ 4. Відповідь за кліком. Фрагмент файлу script.js — окремо не запускається.

byId("next").addEventListener("click", () => {
  state.index += 1;
  byId("next").hidden = true;
  if (state.index < state.questions.length) {
    openQuestion();
  } else {
    showResult();
  }
});
