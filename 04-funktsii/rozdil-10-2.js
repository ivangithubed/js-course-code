// Урок 4. Функції та область видимості
// Розділ 10. Цикл for: var та let

const handlers = [];

for (let itemIndex = 0; itemIndex < 3; itemIndex++) {
  handlers.push(() => itemIndex);
}

// [0, 1, 2]
console.log(handlers.map((handler) => handler()));

// Очікуваний вивід у консолі:
// [0, 1, 2]
