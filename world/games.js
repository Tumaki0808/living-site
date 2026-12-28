document.addEventListener('DOMContentLoaded', () => {
  const gameContainer = document.getElementById('game-container');

  function createGame(name, description) {
    const gameDiv = document.createElement('div');
    gameDiv.className = 'game';
    gameDiv.textContent = `Game: ${name} - ${description}`;
    gameContainer.appendChild(gameDiv);
  }

  createGame('Pong', 'A classic game of paddle and ball.');
  createGame('Tic-Tac-Toe', 'A two-player board game.');
  createGame('Space Invaders', 'A space shooter game.');
});
