// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 1. Об'єкт та властивості

const customer = { age: 34, "loyalty-level": "gold" };
const fieldName = "age";

console.log(customer["age"]);
console.log(customer[fieldName]);
console.log(customer["loyalty-level"]);

// Очікуваний вивід у консолі:
// 34
// 34
// gold
