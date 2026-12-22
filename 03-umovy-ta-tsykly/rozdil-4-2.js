// Урок 3. Умови та цикли
// Розділ 4. else if та switch

const orderStatus = "shipped";

switch (orderStatus) {
  case "paid":
    console.log("Збираємо замовлення");
    break;
  case "shipped":
    console.log("Замовлення в дорозі");
    break;
  default:
    console.log("Статус невідомий");
}

// Очікуваний вивід у консолі:
// Замовлення в дорозі
