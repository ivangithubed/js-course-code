// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 8. Масив об'єктів

// Підготовка (у відео цих даних не видно в кадрі):
const productCatalog = [{ id: 1, title: "Ноутбук", price: 1200 }, { id: 2, title: "Мишка", price: 40 }, { id: 3, title: "Кабель", price: 8 }, { id: 4, title: "Клавіатура", price: 90 }];

const listCopy = [...productCatalog];
listCopy.push({ id: 5, title: "Сумка", price: 60 });
listCopy[0].price = 1100;

console.log(productCatalog.length, listCopy.length);
console.log(productCatalog[0].price);

// Очікуваний вивід у консолі:
// 4 5
// 1100
