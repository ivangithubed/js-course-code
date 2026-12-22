// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 9. JSON

const order = { id: 7, total: 250, paid: true };
const text = JSON.stringify(order);

console.log(text);
console.log(typeof text);
console.log(text.length);

// Очікуваний вивід у консолі:
// {"id":7,"total":250,"paid":true}
// string
// 32
