// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 3. Скорочений запис та обчислювані ключі

const fieldName = "email";
const formData = {
  [fieldName]: "iryna@example.com",
  ["max" + "Length"]: 60,
};

console.log(formData);

// Очікуваний вивід у консолі:
// { email: "iryna@example.com", maxLength: 60 }
