// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 9. JSON

const report = {
  note: undefined,
  print() {},
  ratio: NaN,
  createdAt: new Date(0),
};

console.log(JSON.stringify(report));
console.log(JSON.stringify([undefined, NaN, 8]));

// Очікуваний вивід у консолі:
// {"ratio":null,"createdAt":"1970-01-01T00:00:00.000Z"}
// [null,null,8]
