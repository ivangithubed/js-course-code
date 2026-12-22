// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 2. Перевірка властивостей та вкладені об'єкти
// Цей приклад навмисно завершується помилкою — так і має бути.

const customer = {
  customerName: "Ірина",
  address: { city: "Львів", street: "Зелена" },
};

console.log(customer.address.city);
console.log(customer.shipping.city);

// Очікуваний вивід у консолі:
// Львів
// TypeError: Cannot read properties of undefined (reading 'city')
