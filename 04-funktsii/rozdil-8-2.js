// Урок 4. Функції та область видимості
// Розділ 8. Пошук імені та затінення

const discount = 10;

function applyDiscount(price) {
  const discount = 50;
  return price - discount;
}

console.log(applyDiscount(200));
console.log(discount);

// Очікуваний вивід у консолі:
// 150
// 10
