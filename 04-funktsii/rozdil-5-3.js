// Урок 4. Функції та область видимості
// Розділ 5. Значення за замовчуванням та залишкові параметри

function sumPrices(...prices) {
  let total = 0;
  for (const price of prices) {
    total += price;
  }
  return total;
}

console.log(sumPrices(120, 85, 40));
console.log(sumPrices());

// Очікуваний вивід у консолі:
// 245
// 0
