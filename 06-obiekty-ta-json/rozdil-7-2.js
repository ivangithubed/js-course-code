// Урок 6. Об’єкти, масиви об’єктів та JSON
// Розділ 7. Посилання та копія

const order = {
  total: 250,
  address: { city: "Львів" },
};

const copy = { ...order, total: 300 };
copy.address.city = "Київ";

console.log(order.total, copy.total);
console.log(order.address.city);
console.log(order.address === copy.address);

// Очікуваний вивід у консолі:
// 250 300
// Київ
// true
