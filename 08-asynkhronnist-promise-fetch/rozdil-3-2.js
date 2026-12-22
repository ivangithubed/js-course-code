// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 3. Promise: стани та результат

const stockCheck = new Promise((resolve, reject) => {
  resolve("є на складі");
  reject(new Error("немає на складі"));
  resolve("інше значення");
});
stockCheck
  .then((value) => console.log("значення:", value))
  .catch((err) => console.log("помилка:", err.message));

// Очікуваний вивід у консолі:
// значення: є на складі
