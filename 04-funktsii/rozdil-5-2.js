// Урок 4. Функції та область видимості
// Розділ 5. Значення за замовчуванням та залишкові параметри

function orderTitle(id, text = "Замовлення " + id) {
  return text;
}

console.log(orderTitle(15));
console.log(orderTitle(16));

// Очікуваний вивід у консолі:
// Замовлення 15
// Замовлення 16
