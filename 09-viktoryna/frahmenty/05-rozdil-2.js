// Розділ 2. Один об'єкт state та екран питання. Фрагмент файлу script.js — окремо не запускається.

function showQuestion(question) {
  byId("question").textContent = question.text;
  byId("options").innerHTML = "";
  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.dataset.index = index;
    byId("options").append(button);
  });
}
