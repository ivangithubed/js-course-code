// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 3. Скорочений запис та обчислювані ключі

function createCustomer(customerName, age) {
  return { customerName, age, isActive: true };
}

console.log(createCustomer("Ірина", 34));

// Очікуваний вивід у консолі:
// { customerName: "Ірина", age: 34, isActive: true }
