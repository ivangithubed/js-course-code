// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 5. Перебір властивостей

const base = { taxRate: 0.2 };
const order = Object.create(base);
order.total = 250;
order.status = "new";

for (const key in order) {
  console.log(key);
}
for (const [key, value] of Object.entries(order)) {
  console.log(key, value);
}

// Очікуваний вивід у консолі:
// total
// status
// taxRate
// total 250
// status new
