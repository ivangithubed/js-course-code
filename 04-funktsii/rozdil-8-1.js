// Урок 4. Функції та область видимості
// Розділ 8. Пошук імені та затінення

const taxRate = 0.2;

function calculatePriceWithTax(price) {
  return price + price * taxRate;
}

console.log(calculatePriceWithTax(500));

// Очікуваний вивід у консолі:
// 600
