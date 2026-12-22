// Урок 3. Умови та цикли
// Розділ 7. Цикл for: лічильник і прив'язка на кожен прохід

const prices = [120, 85, 40];
let total = 0;

for (let index = 0; index < prices.length; index++) {
  total += prices[index];
}

console.log(total);

// Очікуваний вивід у консолі:
// 245
