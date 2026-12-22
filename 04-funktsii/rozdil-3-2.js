// Урок 4. Функції та область видимості
// Розділ 3. Результат: return

function getShippingLabel(orderTotal, isPickup) {
  if (isPickup) {
    return "Самовивіз";
  }
  return orderTotal >= 1000 ? "Безкоштовно" : "80 грн";
}

console.log(getShippingLabel(1200, true));
console.log(getShippingLabel(500, false));

// Очікуваний вивід у консолі:
// Самовивіз
// 80 грн
