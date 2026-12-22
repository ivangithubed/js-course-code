// Урок 3. Умови та цикли
// Розділ 7. Цикл for: лічильник і прив'язка на кожен прохід

const handlers = [];

for (let itemIndex = 0; itemIndex < 3; itemIndex++) {
  handlers.push(() => itemIndex);
}

// [0, 1, 2]
console.log(handlers.map((handler) => handler()));

// Очікуваний вивід у консолі:
// [0, 1, 2]
