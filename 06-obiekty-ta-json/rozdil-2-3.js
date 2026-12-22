// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 2. Перевірка властивостей та вкладені об'єкти

const customer = {
  customerName: "Ірина",
  address: { city: "Львів" },
};

console.log(customer.shipping?.city);
console.log(customer.address?.city);
console.log(customer.shipping?.city ?? "не вказано");

// Очікуваний вивід у консолі:
// undefined
// Львів
// не вказано
