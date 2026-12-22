// Розділ 6. Таймер: setInterval та замикання. Фрагмент файлу script.js — окремо не запускається.

function showTime(left) {
  byId("timer").textContent = left + " с";
}

const SECONDS = 15;

function startTimer() {
  const skip = () => choose(null);
  showTime(SECONDS);
  state.stopTimer = makeTimer(SECONDS, showTime, skip);
}
