// Урок 4. Функції та область видимості
// Розділ 1. Оголошення та виклик функції

function showCartNotice() {
  console.log("Товар додано до кошика");
}

showCartNotice();
showCartNotice();
console.log(typeof showCartNotice);

// Очікуваний вивід у консолі:
// Товар додано до кошика
// Товар додано до кошика
// function
