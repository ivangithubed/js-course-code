// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 8. Масив об'єктів

// Підготовка (у відео цих даних не видно в кадрі):
const productCatalog = [{ id: 1, title: "Ноутбук", price: 1200 }, { id: 2, title: "Мишка", price: 40 }, { id: 3, title: "Кабель", price: 8 }, { id: 4, title: "Клавіатура", price: 90 }];

const discounted = productCatalog.map((product) => {
  if (product.id === 2) {
    return { ...product, price: 36 };
  }
  return product;
});

console.log(discounted[1].price);
console.log(productCatalog[1].price);
console.log(discounted[0] === productCatalog[0]);

// Очікуваний вивід у консолі:
// 36
// 40
// true
