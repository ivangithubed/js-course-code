// Урок 5. Масиви та функції зворотного виклику
// Розділ 4. Функція зворотного виклику

const unitPrices = [1200, 450, 80];
let orderTotal = 0;

unitPrices.forEach((unitPrice) => {
  orderTotal += unitPrice;
});

console.log(orderTotal);

// Очікуваний вивід у консолі:
// 1730
