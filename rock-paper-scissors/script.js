const choices = document.querySelectorAll('.choice');
const feedback = document.querySelector('.feedback');
const playerScoreElem = document.getElementById('player-score');
const computerScoreElem = document.getElementById('computer-score');
const resetBtn = document.getElementById('reset-btn');

let playerScore = 0;
let computerScore = 0;

const moves = ['rock', 'paper', 'scissors'];

function getComputerChoice() {
  return moves[Math.floor(Math.random() * moves.length)];
}

function determineWinner(player, computer) {
  if (player === computer) return 'draw';
  if (
    (player === 'rock' && computer === 'scissors') ||
    (player === 'paper' && computer === 'rock') ||
    (player === 'scissors' && computer === 'paper')
  ) return 'player';
  return 'computer';
}

function updateScores(winner) {
  if (winner === 'player') playerScore++;
  else if (winner === 'computer') computerScore++;
  playerScoreElem.textContent = playerScore;
  computerScoreElem.textContent = computerScore;
}

function clearSelection() {
  choices.forEach(choice => choice.classList.remove('selected'));
}

function playSound(id) {
  const sound = document.getElementById(id);
  if (sound) {
    sound.currentTime = 0;
    sound.play();
  }
}

function shakeAnimation(choice, callback) {
  choice.classList.add('shake');
  playSound('click-sound');
  setTimeout(() => {
    choice.classList.remove('shake');
    callback();
  }, 600);
}

choices.forEach(choice => {
  choice.addEventListener('click', () => {
    clearSelection();
    shakeAnimation(choice, () => {
      choice.classList.add('selected');

      const playerMove = choice.dataset.choice;
      const computerMove = getComputerChoice();
      const winner = determineWinner(playerMove, computerMove);

      updateScores(winner);

      if (winner === 'draw') {
        feedback.textContent = `Draw! Both chose ${playerMove}.`;
        playSound('draw-sound');
      } else if (winner === 'player') {
        feedback.textContent = `You Win! ${playerMove} beats ${computerMove}.`;
        playSound('win-sound');
      } else {
        feedback.textContent = `Computer Wins! ${computerMove} beats ${playerMove}.`;
        playSound('lose-sound');
      }
    });
  });
});

resetBtn.addEventListener('click', () => {
  playerScore = 0;
  computerScore = 0;
  playerScoreElem.textContent = playerScore;
  computerScoreElem.textContent = computerScore;
  feedback.textContent = 'Make your move!';
  clearSelection();
  playSound('reset-sound');
});
