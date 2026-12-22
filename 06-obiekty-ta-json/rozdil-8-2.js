// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 8. Масив об'єктів

// Підготовка (у відео цих даних не видно в кадрі):
const productCatalog = [{ id: 1, title: "Ноутбук", price: 1200 }, { id: 2, title: "Мишка", price: 40 }, { id: 3, title: "Кабель", price: 8 }, { id: 4, title: "Клавіатура", price: 90 }];

const titles = productCatalog.map(
  (product) => product.title
);

const cheapProducts = productCatalog.filter(
  (product) => product.price < 100
);

console.log(titles);
console.log(cheapProducts.length);
console.log(cheapProducts[0] === productCatalog[1]);

// Очікуваний вивід у консолі:
// ["Ноутбук", "Мишка", "Кабель", "Клавіатура"]
// 3
// true
