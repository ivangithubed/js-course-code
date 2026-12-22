// Урок 3. Умови та цикли
// Розділ 7. Цикл for: лічильник і прив'язка на кожен прохід

const handlers = [];

for (var itemIndex = 0; itemIndex < 3; itemIndex++) {
  handlers.push(() => itemIndex);
}

// [3, 3, 3]
console.log(handlers.map((handler) => handler()));

// Очікуваний вивід у консолі:
// [3, 3, 3]
