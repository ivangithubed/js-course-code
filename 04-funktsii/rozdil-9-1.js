// Урок 4. Функції та область видимості
// Розділ 9. Замикання

function createOrderCounter() {
  let ordersCount = 0;
  return function () {
    ordersCount += 1;
    return ordersCount;
  };
}
const nextOrder = createOrderCounter();
console.log(nextOrder());
console.log(nextOrder());

// Очікуваний вивід у консолі:
// 1
// 2
