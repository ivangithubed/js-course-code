// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 8. Масив об'єктів

const orderLines = [
  { title: "Ноутбук", quantity: 1, unitPrice: 1200 },
  { title: "Мишка", quantity: 2, unitPrice: 40 },
  { title: "Кабель", quantity: 3, unitPrice: 8 },
];

const orderTotal = orderLines.reduce((sum, line) => {
  return sum + line.quantity * line.unitPrice;
}, 0);
console.log(orderTotal);

// Очікуваний вивід у консолі:
// 1304
