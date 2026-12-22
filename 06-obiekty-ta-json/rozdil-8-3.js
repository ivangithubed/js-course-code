// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 8. Масив об'єктів

// Підготовка (у відео цих даних не видно в кадрі):
const productCatalog = [{ id: 1, title: "Ноутбук", price: 1200 }, { id: 2, title: "Мишка", price: 40 }, { id: 3, title: "Кабель", price: 8 }, { id: 4, title: "Клавіатура", price: 90 }];

const found = productCatalog.find(({ id }) => id === 2);
const absent = productCatalog.find(({ id }) => id === 9);
const isExpensive = ({ price }) => price > 1000;

console.log(found.title, absent?.title);
console.log(found === productCatalog[1]);
console.log(productCatalog.some(isExpensive));
console.log(productCatalog.every(isExpensive));

// Очікуваний вивід у консолі:
// Мишка undefined
// true
// true
// false
