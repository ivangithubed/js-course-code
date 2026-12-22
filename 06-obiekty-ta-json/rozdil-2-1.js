// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 2. Перевірка властивостей та вкладені об'єкти

const order = { couponCode: undefined, total: 250 };

console.log(order.couponCode);
console.log(order.discount);
console.log("couponCode" in order);
console.log("toString" in order);
console.log(Object.hasOwn(order, "toString"));

// Очікуваний вивід у консолі:
// undefined
// undefined
// true
// true
// false
