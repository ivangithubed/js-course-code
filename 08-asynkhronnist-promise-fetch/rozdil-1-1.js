// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 1. Стек викликів та блокування

function calcTax(price) {
  return price * 0.2;
}
function calcTotal(price) {
  return price + calcTax(price);
}
console.log(calcTotal(250));

// Очікуваний вивід у консолі:
// 300
