// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 4. then, catch та finally

const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));
delay(100)
  .then(() => {
    console.log("крок 1");
    return delay(100);
  })
  .then(() => {
    console.log("крок 2");
    return { then(resolve) { resolve("крок 3"); } };
  })
  .then((value) => console.log(value));

// Очікуваний вивід у консолі:
// крок 1
// крок 2
// крок 3
