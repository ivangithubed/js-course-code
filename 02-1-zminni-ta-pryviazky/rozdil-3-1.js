// Урок 2.1. Змінні та прив’язки
// Розділ 3. var і підняття

(function () {
  console.log(value);
  var value = 42;
  var value;
  console.log(value);
})();

// Очікуваний вивід у консолі:
// undefined
// 42
