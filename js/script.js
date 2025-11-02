document.addEventListener("DOMContentLoaded", () => {
  // Intro Screen Logic
  const introScreen = document.getElementById("intro-screen");
  const introStartBtn = document.getElementById("intro-start-btn");
  const startScreen = document.getElementById("start-screen");

  introStartBtn.addEventListener("click", () => {
    introScreen.classList.add("hidden");
    setTimeout(() => {
      introScreen.style.display = "none";
      startScreen.classList.add("active");
    }, 1000); // fade out smoothly in 1s
  });

  // --- Your existing game logic goes here below ---
});


const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const playerNameInput = document.getElementById("player-name");

const spellNameEl = document.getElementById("spell-name");
const spellImageEl = document.getElementById("spell-image");
const timerEl = document.getElementById("timer");
const resultText = document.getElementById("result-text");

const orbButtons = {
  Q: document.getElementById("orb-q"),
  W: document.getElementById("orb-w"),
  E: document.getElementById("orb-e"),
  R: document.getElementById("cast-btn"),
};

let playerName = "";
let score = 0;
let currentSpellIndex = 0;
let timer = 4;
let timerInterval;
let currentSequence = [];
let spellOrder = [];
let totalSpells = 10;

const spells = [
  { name: "Cold Snap", combo: ["Q","Q","Q","R"], image: "image/cold_snap.jpg" },
  { name: "Ghost Walk", combo: ["Q","Q","W","R"], image: "image/ghost_walk.jpg" },
  { name: "Ice Wall", combo: ["Q","Q","E","R"], image: "image/ice_wall.jpg" },
  { name: "EMP", combo: ["W","W","W","R"], image: "image/emp.jpg" },
  { name: "Tornado", combo: ["W","W","Q","R"], image: "image/tornado.jpg" },
  { name: "Alacrity", combo: ["W","W","E","R"], image: "image/alacrity.jpg" },
  { name: "Sunstrike", combo: ["E","E","E","R"], image: "image/sun_strike.jpg" },
  { name: "Forge Spirit", combo: ["E","E","Q","R"], image: "image/forge_spirit.jpg" },
  { name: "Chaos Meteor", combo: ["E","E","W","R"], image: "image/chaos_meteor.jpg" },
  { name: "Deafening Blast", combo: ["Q","W","E","R"], image: "image/deafening_blast.jpg" },
];

function showScreen(screen) {
  startScreen.classList.remove("active");
  gameScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  screen.classList.add("active");
}

function startGame() {
  playerName = playerNameInput.value.trim();
  if (playerName === "") {
    alert("Please enter your name first!");
    return;
  }

  score = 0;
  currentSpellIndex = 0;
  spellOrder = [...spells].sort(() => 0.5 - Math.random()).slice(0, totalSpells);

  showScreen(gameScreen);
  nextSpell();
}

function nextSpell() {
  if (currentSpellIndex >= spellOrder.length) {
    endGame();
    return;
  }

  const currentSpell = spellOrder[currentSpellIndex];
  currentSequence = [];
  spellNameEl.textContent = `Cast: ${currentSpell.name}`;
  spellImageEl.src = currentSpell.image;
  spellImageEl.alt = currentSpell.name;

  timer = 4;
  timerEl.textContent = timer;

  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timer--;
    timerEl.textContent = timer;
    if (timer <= 0) {
      clearInterval(timerInterval);
      checkSequence();
    }
  }, 1000);
}

function addOrbInput(orb) {
  if (!gameScreen.classList.contains("active")) return;
  currentSequence.push(orb);

  orbButtons[orb].style.filter = "brightness(1.5)";
  setTimeout(() => (orbButtons[orb].style.filter = "brightness(1)"), 200);

  if (orb === "R") {
    clearInterval(timerInterval);
    checkSequence();
  }
}

function checkSequence() {
  const correctCombo = spellOrder[currentSpellIndex].combo.join("");
  const playerCombo = currentSequence.join("");
  if (playerCombo === correctCombo) {
    score++;
  }
  currentSpellIndex++;
  setTimeout(nextSpell, 700);
}

function endGame() {
  showScreen(resultScreen);
  resultText.textContent = `${playerName}, your score is ${score} / ${totalSpells}`;
}

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", () => showScreen(startScreen));

document.addEventListener("keydown", (e) => {
  const key = e.key.toUpperCase();
  if (["Q", "W", "E", "R"].includes(key)) addOrbInput(key);
});

orbButtons.Q.addEventListener("click", () => addOrbInput("Q"));
orbButtons.W.addEventListener("click", () => addOrbInput("W"));
orbButtons.E.addEventListener("click", () => addOrbInput("E"));
orbButtons.R.addEventListener("click", () => addOrbInput("R"));

