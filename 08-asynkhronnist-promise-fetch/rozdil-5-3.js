// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 5. Мікрозадачі та порядок виконання

console.log("A");
setTimeout(() => console.log("таймер"), 0);
queueMicrotask(() => {
  console.log("мікрозадача 1");
  queueMicrotask(() => console.log("мікрозадача 2"));
});
console.log("B");

// Очікуваний вивід у консолі:
// A
// B
// мікрозадача 1
// мікрозадача 2
// таймер
