// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 6. async та await

async function getDiscount() {
  return 15;
}
async function failDiscount() {
  throw new Error("знижку не знайдено");
}
console.log(getDiscount() instanceof Promise);
getDiscount()
  .then((value) => console.log("значення:", value));
failDiscount()
  .catch((error) => console.log(error.message));

// Очікуваний вивід у консолі:
// true
// значення: 15
// знижку не знайдено
