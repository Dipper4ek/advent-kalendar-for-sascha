const questions = [
  { text: "Your name is Sascha 🎁", correct: false },
  { text: "You are attractive to girls 😊", correct: false },
  { text: "You are attractive to men 😄", correct: true },
  { text: "You know English well", correct: false },
  { text: "In formal English, the construction “Not until + adverbial” must always be followed by subject–auxiliary inversion, even when the main clause is in the past perfect tense.", correct: true },
  { text: "You can bench press 100 kg", correct: false },
  { text: "You can bench press 0.0000000000000001 kg", correct: false },
  { text: "You are coming with me to gym today", correct: true },
  { text: "You want to hear the last question", correct: false },
  { text: "60 + 60 = 140", correct: true },
];

let current = sessionStorage.getItem("currentQuestion");
current = current ? parseInt(current) : 0;

// Звуки
const correctSound = new Audio('/static/correct.mp3');
const wrongSound = new Audio('/static/wrong.mp3');

document.addEventListener("DOMContentLoaded", () => {
  const q = document.getElementById("question");
  if (current < questions.length) {
    q.innerText = questions[current].text;
  } else {
    q.innerText = "🎉 ТИ прийомний! 🎉";
    document.querySelector(".buttons").style.display = "none";
    document.getElementById("message").innerHTML =
      "❤️ Thank you for taking this quiz 'moya sobstvenost'.";
  }
});

function answer(isYes) {
  const question = questions[current];
  current++;
  sessionStorage.setItem("currentQuestion", current);

  const correct = question.correct;
  const redirect = (isYes === correct) ? "/yes/" : "/no/";

  // Грати звук
  if (isYes === correct) {
    correctSound.play();
  } else {
    wrongSound.play();
  }

  // Додаємо невелику затримку, щоб звук встиг програти
  setTimeout(() => {
    window.location.href = redirect;
  }, 500); // 0.5 секунди
}