// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 9. JSON

const text = '{"id":7,"total":250,"paid":true}';
const order = JSON.parse(text);

console.log(order.total + 50);
console.log(order);
console.log(JSON.parse("[1, 2, 3]"));
console.log(JSON.parse(JSON.stringify(order)) === order);

// Очікуваний вивід у консолі:
// 300
// { id: 7, total: 250, paid: true }
// [1, 2, 3]
// false
