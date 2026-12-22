// Розділ 6. Таймер: setInterval та замикання. Фрагмент файлу script.js — окремо не запускається.

function makeTimer(seconds, onTick, onTimeout) {
  let left = seconds;
  const id = setInterval(() => {
    left -= 1;
    onTick(left);
    if (left === 0) {
      clearInterval(id);
      onTimeout();
    }
  }, 1000);
  return () => clearInterval(id);
}
