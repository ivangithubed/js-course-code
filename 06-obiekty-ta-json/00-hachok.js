// Урок 6. Об’єкти, масиви об’єктів та JSON
// Гачок (початок уроку)

function getTotal() { return this.total; }
const order = { total: 250, getTotal };
console.log(order.getTotal());
const readTotal = order.getTotal;
console.log(readTotal());

// Очікуваний вивід у консолі:
// 250
// undefined
