// Розділ 6. Таймер: setInterval та замикання. Фрагмент файлу script.js — окремо не запускається.

makeTimer(
  3,
  (left) => console.log(left),
  () => console.log("час вийшов")
);
