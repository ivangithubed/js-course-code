// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 9. JSON

const customer = {
  customerName: "Ірина",
  password: "secret",
};

console.log(JSON.stringify(customer, null, 2));
console.log(JSON.stringify(customer, ["customerName"]));

// Очікуваний вивід у консолі:
// {
//   "customerName": "Ірина",
//   "password": "secret"
// }
// {"customerName":"Ірина"}
