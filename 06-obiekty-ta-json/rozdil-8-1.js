// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 8. Масив об'єктів

const productCatalog = [
  { id: 1, title: "Ноутбук", price: 1200 },
  { id: 2, title: "Мишка", price: 40 },
  { id: 3, title: "Кабель", price: 8 },
  { id: 4, title: "Клавіатура", price: 90 },
];

console.log(productCatalog[0].title);
for (const product of productCatalog) {
  console.log(product.price);
}

// Очікуваний вивід у консолі:
// Ноутбук
// 1200
// 40
// 8
// 90
