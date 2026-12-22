// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 7. Паралельні операції та Promise.all

const delay = (ms, value) =>
  new Promise((resolve) =>
    setTimeout(resolve, ms, value));
Promise.all([
  delay(300, "каталог"),
  delay(100, "кошик"),
  delay(200, "профіль"),
]).then((parts) => console.log(parts));

// Очікуваний вивід у консолі:
// ["каталог", "кошик", "профіль"]
