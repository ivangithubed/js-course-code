// Урок 2.2. Типи даних і перетворення
// Розділ 5. Об’єкт → примітив

const order = {
  total: 5997,
  [Symbol.toPrimitive](hint) {
    if (hint === "string") return "59.97 грн";
    return this.total;
  }
};
console.log(`${order}`);
console.log(order * 2);
console.log(order + 1);

// Очікуваний вивід у консолі:
// 59.97 грн
// 11994
// 5998
