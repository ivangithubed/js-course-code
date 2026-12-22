// Розділ 5. Бали та помилки: reduce та filter. Фрагмент файлу script.js — окремо не запускається.

function showMistakes(mistakes) {
  byId("mistakes").innerHTML = "";
  mistakes.forEach((question) => {
    const item = document.createElement("li");
    item.textContent = question.text;
    byId("mistakes").append(item);
  });
}
