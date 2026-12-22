// Урок 8. Асинхронність, Promise та Fetch API
// Розділ 6. async та await

async function checkCoupon(code) {
  if (code !== "SALE10") throw new Error("хибний код");
  return 10;
}
async function applyCoupon(code) {
  try {
    console.log("знижка:", await checkCoupon(code));
  } catch (error) {
    console.log("помилка:", error.message);
  }
}
applyCoupon("SALE10"); applyCoupon("TEST");

// Очікуваний вивід у консолі:
// знижка: 10
// помилка: хибний код
