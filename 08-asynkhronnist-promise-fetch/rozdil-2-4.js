// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 2. setTimeout та цикл подій

const timerId = setTimeout(() => {
  console.log("нагадування");
}, 500);
clearTimeout(timerId);

let ticks = 0;
const intervalId = setInterval(() => {
  ticks++;
  console.log("тік " + ticks);
  if (ticks === 3) clearInterval(intervalId);
}, 100);

// Очікуваний вивід у консолі:
// тік 1
// тік 2
// тік 3
