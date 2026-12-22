// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 7. Паралельні операції та Promise.all

const okIn = (ms, value) =>
  new Promise((resolve) =>
    setTimeout(resolve, ms, value));
const failIn = (ms, text) =>
  new Promise((_, reject) =>
    setTimeout(reject, ms, new Error(text)));
Promise.all([okIn(100, "а"), failIn(50, "збій")])
  .catch((error) => console.log("all:", error.message));
Promise.allSettled([okIn(100, "а"), failIn(50, "збій")])
  .then((all) => console.log(all.map((r) => r.status)));

// Очікуваний вивід у консолі:
// all: збій
// ["fulfilled", "rejected"]
