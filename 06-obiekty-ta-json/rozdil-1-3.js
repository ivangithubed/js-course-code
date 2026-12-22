// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 1. Об'єкт та властивості

const customer = { age: 34 };

customer.age = 35;
customer.city = "Львів";
console.log(customer);
delete customer.age;
console.log(customer);
console.log(customer.age);

// Очікуваний вивід у консолі:
// { age: 35, city: "Львів" }
// { city: "Львів" }
// undefined
