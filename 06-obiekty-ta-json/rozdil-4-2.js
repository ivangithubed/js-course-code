// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 4. Деструктуризація

const customer = {
  customerName: "Ірина",
  discount: 0,
  address: { city: "Львів" },
};

const { discount = 5, coupon = "none" } = customer;
const { address: { city } } = customer;

console.log(discount, coupon);
console.log(city);

// Очікуваний вивід у консолі:
// 0 none
// Львів
