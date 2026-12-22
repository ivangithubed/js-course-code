// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 2. setTimeout та цикл подій

setTimeout(() => console.log("таймер 200"), 200);
setTimeout(() => console.log("таймер 0"), 0);
setTimeout(() => console.log("таймер 100"), 100);
console.log("скрипт завершено");

// Очікуваний вивід у консолі:
// скрипт завершено
// таймер 0
// таймер 100
// таймер 200
