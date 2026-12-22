// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 7. Посилання та копія

const order = { total: 250 };
const sameOrder = order;
sameOrder.total = 300;

function addFee(invoice) {
  invoice.total = invoice.total + 60;
}
addFee(order);

console.log(order.total, sameOrder.total);
console.log(order === sameOrder);
console.log(order === { total: 360 });

// Очікуваний вивід у консолі:
// 360 360
// true
// false
