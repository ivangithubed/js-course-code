// Урок 5. Масиви та функції зворотного виклику
// Розділ 5. Метод map

const productTitles = ["Ноутбук", "Мишка", "Кабель"];

const numberedTitles = productTitles.map(
  (title, index) => (index + 1) + ". " + title
);

console.log(numberedTitles);
console.log(numberedTitles.length);

// Очікуваний вивід у консолі:
// ["1. Ноутбук", "2. Мишка", "3. Кабель"]
// 3
