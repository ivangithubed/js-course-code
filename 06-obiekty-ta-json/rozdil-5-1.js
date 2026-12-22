// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 5. Перебір властивостей

const orderLine = {
  sku: "A-17",
  quantity: 3,
  unitPrice: 80,
};

console.log(Object.keys(orderLine));
console.log(Object.values(orderLine));
console.log(Object.entries(orderLine));

// Очікуваний вивід у консолі:
// ["sku", "quantity", "unitPrice"]
// ["A-17", 3, 80]
// [["sku", "A-17"], ["quantity", 3], ["unitPrice", 80]]
