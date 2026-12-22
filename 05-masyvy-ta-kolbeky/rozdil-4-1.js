// Урок 5. Масиви та функції зворотного виклику
// Розділ 4. Функція зворотного виклику

function repeatAction(times, action) {
  for (let count = 1; count <= times; count++) {
    action(count);
  }
}

repeatAction(3, (count) => console.log("Спроба", count));

// Очікуваний вивід у консолі:
// Спроба 1
// Спроба 2
// Спроба 3
