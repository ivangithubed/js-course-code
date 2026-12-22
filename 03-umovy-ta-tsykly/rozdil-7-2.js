// Урок 3. Умови та цикли
// Розділ 7. Цикл for: лічильник і прив'язка на кожен прохід

const stock = [12, 0, 5, 0, 8];
let availableCount = 0;

for (let index = 0; index < stock.length; index++) {
  if (stock[index] === 0) {
    continue;
  }
  availableCount++;
}

console.log(availableCount);

// Очікуваний вивід у консолі:
// 3
