// Урок 5. Масиви та функції зворотного виклику
// Розділ 5. Метод map

const unitPrices = [1200, 450, 80];

const salePrices = unitPrices.map((unitPrice) => {
  return unitPrice * 0.9;
});

console.log(salePrices);
console.log(unitPrices);

// Очікуваний вивід у консолі:
// [1080, 405, 72]
// [1200, 450, 80]
