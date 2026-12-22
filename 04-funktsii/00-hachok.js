// Урок 4. Функції та область видимості
// Гачок (початок уроку)

function createOrderCounter() {
  let ordersCount = 0;
  return () => ordersCount += 1;
}
const nextOrder = createOrderCounter();
console.log(nextOrder());
console.log(nextOrder());

// Очікуваний вивід у консолі:
// 1
// 2
