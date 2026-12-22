// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 9. JSON

const text = '{"createdAt":"2026-10-24T09:30:00.000Z"}';

const order = JSON.parse(text, (key, value) => {
  return key === "createdAt" ? new Date(value) : value;
});

console.log(typeof order.createdAt);
console.log(order.createdAt.getUTCHours());

// Очікуваний вивід у консолі:
// object
// 9
