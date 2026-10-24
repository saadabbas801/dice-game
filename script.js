"use strict";

let randomNumber;
let currentPlayer;
let currentScore;

const rollDiceBtn = document.querySelector(".btn--roll");
const holdBtn = document.querySelector(".btn--hold");
const newGameBtn = document.querySelector(".btn--new");
const diceImg = document.querySelector(".dice");

function initializeGame() {
  rollDiceBtn.disabled = false;
  holdBtn.disabled = false;
  document.querySelector(".player--0").classList.remove("player--winner");
  document.querySelector(".player--1").classList.remove("player--winner");
  document.querySelector("#score--0").textContent = 0;
  document.querySelector("#score--1").textContent = 0;
  document.querySelector("#current--0").textContent = 0;
  document.querySelector("#current--1").textContent = 0;
  currentScore = 0;
  currentPlayer = 0;
  document.querySelector(".player--0").classList.add("player--active");
  diceImg.style.display = "none";
}
initializeGame();

rollDiceBtn.addEventListener("click", () => {
  randomNumber = Math.floor(Math.random() * 6) + 1;
  diceImg.style.display = "block";
  diceImg.src = `dice-${randomNumber}.png`;
  if (randomNumber === 1) {
    switchPlayer();
  } else {
    currentScore += randomNumber;
    document.querySelector(`#current--${currentPlayer}`).textContent =
      `${currentScore}`;
  }
});

holdBtn.addEventListener("click", () => {
  const totalScore =
    Number(document.querySelector(`#score--${currentPlayer}`).textContent) +
    currentScore;
  document.querySelector(`#score--${currentPlayer}`).textContent = totalScore;
  if (totalScore >= 100) {
    endGame();
  } else {
    switchPlayer();
  }
});

newGameBtn.addEventListener("click", () => {
  initializeGame();
});

function switchPlayer() {
  document.querySelector(".player--0").classList.toggle("player--active");
  document.querySelector(".player--1").classList.toggle("player--active");
  document.querySelector(`#current--${currentPlayer}`).textContent = 0;
  currentPlayer = currentPlayer ? 0 : 1;
  currentScore = 0;
}

function endGame() {
  document
    .querySelector(`.player--${currentPlayer}`)
    .classList.add("player--winner");
  document.querySelector(`#current--${currentPlayer}`).textContent = 0;
  rollDiceBtn.disabled = true;
  holdBtn.disabled = true;
  diceImg.style.display = "none";
}
