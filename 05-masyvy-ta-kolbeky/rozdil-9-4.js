// Урок 5. Масиви та функції зворотного виклику
// Розділ 9. Метод sort

const categories = [
  "Яблука", "Іграшки", "Ґаджети", "Абрикоси", "Банани"
];

console.log(categories.sort());

categories.sort((first, second) =>
  first.localeCompare(second, "uk")
);
console.log(categories);

// Очікуваний вивід у консолі:
// ["Іграшки", "Абрикоси", "Банани", "Яблука", "Ґаджети"]
// ["Абрикоси", "Банани", "Ґаджети", "Іграшки", "Яблука"]
