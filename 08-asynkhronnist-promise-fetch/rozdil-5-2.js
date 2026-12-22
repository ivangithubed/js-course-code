// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 5. Мікрозадачі та порядок виконання

setTimeout(() => {
  console.log("завдання 1");
  Promise.resolve().then(() => console.log("мікро 1"));
}, 0);
setTimeout(() => {
  console.log("завдання 2");
  Promise.resolve().then(() => console.log("мікро 2"));
}, 0);

// Очікуваний вивід у консолі:
// завдання 1
// мікро 1
// завдання 2
// мікро 2
