"use strict";

let newNum = Math.floor(Math.random() * 20) + 1;
const playerGuess = document.querySelector("input");
const checker = document.querySelector(".check");
const body = document.querySelector("body");
const status = document.querySelector(".status");
const currentScore = document.querySelector(".current-score");
const highScore = document.querySelector(".high-score");
const again = document.querySelector(".again");
const box = document.querySelector(".box");
let initialScore = 20;
let userHighScore = 0;
currentScore.textContent = `${initialScore}`;
highScore.textContent = `${userHighScore}`;

checker.addEventListener("click", function () {
  if (initialScore == 0) {
    status.textContent = "No more tries left";
    again.style.visibility = "visible";
    checker.style.visibility = "hidden";
    return;
  }
  let playerValue = Number(playerGuess.value);
  if (playerValue == newNum) {
    body.style.background = "#34d500";
    status.textContent = "Eureka! Nice One 🎈";
    if (userHighScore < initialScore) userHighScore = initialScore;
    highScore.textContent = `${userHighScore}`;
    box.textContent = `${newNum}`;
    box.style.width = "200px";
    checker.style.visibility = "hidden";
    again.style.visibility = "visible";
  } else {
    if (!playerValue || playerValue > 20) {
      status.textContent = "Enter a Valid Number";
      return;
    }
    initialScore = initialScore - 1;
    currentScore.textContent = `${initialScore}`;
    if (playerValue > newNum) status.textContent = "Lower";
    else status.textContent = "Higher";
  }
});

again.addEventListener("click", function () {
  initialScore = 20;
  currentScore.textContent = `${initialScore}`;
  body.style.background = "#333";
  status.textContent = "Start Guessin ... ";
  newNum = Math.floor(Math.random() * 20) + 1;
  playerGuess.value = "";
  box.textContent = "?";
  checker.style.visibility = "visible";
  again.style.visibility = "hidden";
});
