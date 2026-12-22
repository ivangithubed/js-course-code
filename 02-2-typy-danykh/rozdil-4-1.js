// Урок 2.2. Типи даних і перетворення
// Розділ 4. Рядок → число

const ageInput = "42";
console.log(Number(ageInput));
console.log(Number(" 42 "));
console.log(Number(""));
console.log(Number("0x10"));
console.log(Number("1_000"));
console.log(Number("12px"));

// Очікуваний вивід у консолі:
// 42
// 42
// 0
// 16
// NaN
// NaN
