// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 8. Масив об'єктів

// Підготовка (у відео цих даних не видно в кадрі):
const productCatalog = [{ id: 1, title: "Ноутбук", price: 1200 }, { id: 2, title: "Мишка", price: 40 }, { id: 3, title: "Кабель", price: 8 }, { id: 4, title: "Клавіатура", price: 90 }];

const byPrice = (first, second) => {
  return first.price - second.price;
};

const cheapFirst = productCatalog.toSorted(byPrice);

console.log(cheapFirst.map(({ title }) => title));
console.log(productCatalog[0].title);

// Очікуваний вивід у консолі:
// ["Кабель", "Мишка", "Клавіатура", "Ноутбук"]
// Ноутбук
