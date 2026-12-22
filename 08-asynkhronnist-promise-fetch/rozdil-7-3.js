// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 7. Паралельні операції та Promise.all

// Підготовка (у відео цих даних не видно в кадрі):
const okIn = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
const failIn = (ms, text) => new Promise((_, reject) => setTimeout(reject, ms, new Error(text)));

Promise.race([okIn(200, "кеш"), failIn(100, "збій")])
  .then((value) => console.log("race:", value))
  .catch((error) => console.log("race:", error.message));
Promise.any([
  failIn(50, "сервер 1"), okIn(150, "сервер 2"),
]).then((value) => console.log("any:", value));
Promise.any([failIn(60, "а"), failIn(70, "б")])
  .catch((error) => {
    console.log(error.name, error.errors.length);
  });

// Очікуваний вивід у консолі:
// AggregateError 2
// race: збій
// any: сервер 2
