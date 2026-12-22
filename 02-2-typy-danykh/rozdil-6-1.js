// Урок 2.2. Типи даних і перетворення
// Розділ 6. ToBoolean та обгортки

// getItem("isDarkTheme"): рядок або null
const isDarkTheme = "false";
console.log(Boolean(isDarkTheme));
console.log(Boolean(""));
console.log(Boolean(0n));
console.log(Boolean([]));

// Очікуваний вивід у консолі:
// true
// false
// false
// true
