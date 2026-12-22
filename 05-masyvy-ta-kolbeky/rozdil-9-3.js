// Урок 5. Масиви та функції зворотного виклику
// Розділ 9. Метод sort

const cartItems = [
  "Ноутбук", "Мишка", "Монітор", "Кабель"
];

const byLength = cartItems.sort(
  (first, second) => first.length - second.length
);

console.log(byLength);
console.log(byLength === cartItems);

// Очікуваний вивід у консолі:
// ["Мишка", "Кабель", "Ноутбук", "Монітор"]
// true
