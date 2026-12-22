// Розділ 5. Бали та помилки: reduce та filter. Фрагмент файлу script.js — окремо не запускається.

function countScore(questions, answers) {
  return answers.reduce((score, answer, index) => {
    const { correctIndex } = questions[index];
    return answer === correctIndex ? score + 1 : score;
  }, 0);
}

console.log(countScore(questions, answers));
