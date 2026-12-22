// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 5. Мікрозадачі та порядок виконання

console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve()
  .then(() => console.log("3"))
  .then(() => console.log("4"));
console.log("5");

// Очікуваний вивід у консолі:
// 1
// 5
// 3
// 4
// 2
