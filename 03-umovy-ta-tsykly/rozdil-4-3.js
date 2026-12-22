// Урок 3. Умови та цикли
// Розділ 4. else if та switch

const orderStatus = "cancelled";

switch (orderStatus) {
  case "cancelled":
  case "refunded":
    console.log("Гроші повернуто");
    break;
  default:
    console.log("Статус не потребує дій");
}

// Очікуваний вивід у консолі:
// Гроші повернуто
