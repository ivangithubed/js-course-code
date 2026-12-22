// Розділ 4. Відповідь за кліком. Фрагмент файлу script.js — окремо не запускається.

byId("options").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) {
    choose(Number(button.dataset.index));
  }
});
