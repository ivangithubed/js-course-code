// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 3. Promise: стани та результат

console.log("1. до Promise");
const payment = new Promise((resolve, reject) => {
  console.log("2. executor");
  resolve("оплачено");
});
console.log("3. після Promise");
payment.then((status) => console.log("4. " + status));

// Очікуваний вивід у консолі:
// 1. до Promise
// 2. executor
// 3. після Promise
// 4. оплачено
