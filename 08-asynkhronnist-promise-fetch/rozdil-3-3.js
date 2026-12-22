// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 3. Promise: стани та результат

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
console.log("замовлення прийнято");
delay(300).then(() => console.log("минуло 300 мс"));
console.log("чекаємо");

// Очікуваний вивід у консолі:
// замовлення прийнято
// чекаємо
// минуло 300 мс
