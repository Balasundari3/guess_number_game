let randomNumber;
let lifes = 10;

const mainMenu = document.getElementById('main-menu');
const gameArea = document.getElementById('game-area');
const playBtn = document.getElementById('play-btn');
const submitBtn = document.getElementById('submit-btn');
const guessInput = document.getElementById('guess-input');
const lifeCount = document.getElementById('life-count');
const message = document.getElementById('message');

function startGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  lifes = 10;
  lifeCount.textContent = lifes;
  message.textContent = '';
  guessInput.value = '';
  mainMenu.style.display = 'none';
  gameArea.style.display = 'block';
}

function checkGuess() {
  const guess = Number(guessInput.value);
  if (!guess || guess < 10 || guess > 100) {
    message.textContent = 'Enter a number between 10 and 100!';
    return;
  }
  if (guess === randomNumber) {
    window.location.href = 'win.html';
    return;
  }
  lifes--;
  lifeCount.textContent = lifes;
  if (lifes === 0) {
    window.location.href = 'lose.html';
    return;
  }
  message.textContent = guess < randomNumber ? 'Too low!' : 'Too high!';
  guessInput.value = '';
}

if (playBtn) playBtn.onclick = startGame;
if (submitBtn) submitBtn.onclick = checkGuess;
if (guessInput) {
  guessInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') checkGuess();
    });
}