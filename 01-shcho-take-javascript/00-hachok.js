// Урок 1. Що таке JavaScript і де він виконується
// Гачок (початок уроку)
// У Node.js друга стрічка виводу — помилка: document існує лише в браузері.
// Цей приклад навмисно завершується помилкою — так і має бути.

const itemPrice = 250;
console.log(itemPrice * 2);
console.log(document.title);

// Очікуваний вивід у консолі:
// 500
// ReferenceError: document is not defined
