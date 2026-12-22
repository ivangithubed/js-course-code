// Розділ 4. Відповідь за кліком. Фрагмент файлу script.js — окремо не запускається.

function markAnswer(question, chosen) {
  const buttons = Array.from(byId("options").children);
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === question.correctIndex) {
      button.classList.add("correct");
    } else if (index === chosen) {
      button.classList.add("wrong");
    }
  });
}
