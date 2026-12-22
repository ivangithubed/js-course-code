// Урок 4. Функції та область видимості
// Розділ 4. Функціональний вираз та стрілкова функція

const calculateTax = (price) => {
  return price * 0.2;
};

const calculateDiscount = price => price * 0.1;

console.log(calculateTax(500));
console.log(calculateDiscount(500));

// Очікуваний вивід у консолі:
// 100
// 50
