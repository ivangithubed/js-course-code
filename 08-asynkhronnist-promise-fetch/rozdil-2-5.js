// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 2. setTimeout та цикл подій

for (var i = 1; i <= 2; i++) {
  setTimeout(() => console.log("var", i), 0);
}
for (let j = 1; j <= 2; j++) {
  setTimeout(() => console.log("let", j), 0);
}

// Очікуваний вивід у консолі:
// var 3
// var 3
// let 1
// let 2
