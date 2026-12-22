// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 5. Перебір властивостей

const warehouse = {};

warehouse.title = "Склад";
warehouse[10] = "полиця десять";
warehouse[2] = "полиця два";
warehouse.manager = "Петро";

console.log(Object.keys(warehouse));

// Очікуваний вивід у консолі:
// ["2", "10", "title", "manager"]
