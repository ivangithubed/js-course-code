// Урок 4. Функції та область видимості
// Розділ 10. Цикл for: var та let

const handlers = [];

for (var itemIndex = 0; itemIndex < 3; itemIndex++) {
  handlers.push(() => itemIndex);
}

// [3, 3, 3]
console.log(handlers.map((handler) => handler()));

// Очікуваний вивід у консолі:
// [3, 3, 3]
