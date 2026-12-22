// Урок 5. Масиви та функції зворотного виклику
// Розділ 8. Метод reduce
// Цей приклад навмисно завершується помилкою — так і має бути.

const orderTotals = [1200, 450, 80];
let callbackCalls = 0;

function addOrder(sum, orderTotal) {
  callbackCalls += 1;
  return sum + orderTotal;
}

console.log(orderTotals.reduce(addOrder), callbackCalls);
console.log([].reduce(addOrder));

// Очікуваний вивід у консолі:
// 1730 2
// TypeError: Reduce of empty array with no initial value
