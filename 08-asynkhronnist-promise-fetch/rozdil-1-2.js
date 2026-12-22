// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 1. Стек викликів та блокування

function waitSync(ms) {
  const start = Date.now();
  while (Date.now() - start < ms) {}
}
console.log("запит відправлено");
waitSync(2000);
console.log("відповідь отримано");

// Очікуваний вивід у консолі:
// запит відправлено
// відповідь отримано
