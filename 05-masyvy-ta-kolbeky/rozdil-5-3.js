// Урок 5. Масиви та функції зворотного виклику
// Розділ 5. Метод map

const priceRules = [
  (price) => price * 0.9,
  (price) => price - 100,
  (price) => price,
];

console.log(priceRules.map((rule) => rule(1000)));

// Очікуваний вивід у консолі:
// [900, 900, 1000]
