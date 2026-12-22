// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 9. JSON

const texts = ['{"id": 7}', "{id: 7}", '{"id": 7,}'];

for (const text of texts) {
  try {
    console.log(JSON.parse(text).id);
  } catch (error) {
    console.log(error.name);
  }
}

// Очікуваний вивід у консолі:
// 7
// SyntaxError
// SyntaxError
