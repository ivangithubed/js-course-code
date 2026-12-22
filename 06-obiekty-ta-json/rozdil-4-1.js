// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 4. Деструктуризація

const order = { id: 7, total: 250, status: "new" };

const { id, total } = order;
const { status: orderStatus } = order;

console.log(id, total);
console.log(orderStatus);

// Очікуваний вивід у консолі:
// 7 250
// new
