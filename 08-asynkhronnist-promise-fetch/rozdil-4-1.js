// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 4. then, catch та finally

const orderTotal = Promise.resolve(250);
orderTotal
  .then((total) => total * 1.2)
  .then((withTax) => {
    console.log("з податком:", withTax);
    return withTax + 20;
  })
  .then((final) => console.log("до сплати:", final));
console.log(orderTotal.then(() => {}) === orderTotal);

// Очікуваний вивід у консолі:
// false
// з податком: 300
// до сплати: 320
