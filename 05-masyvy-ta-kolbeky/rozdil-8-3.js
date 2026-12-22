// Урок 5. Масиви та функції зворотного виклику
// Розділ 8. Метод reduce

function sumPrices(...prices) {
  console.log(Array.isArray(prices));
  return prices.reduce((sum, price) => sum + price, 0);
}

console.log(sumPrices(120, 85, 40));
console.log(sumPrices());

// Очікуваний вивід у консолі:
// true
// 245
// true
// 0
