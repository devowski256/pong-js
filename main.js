const WIDTH = 500;
const HEIGHT = 400;

const player1 = { score: 0, y: 200, up: false, down: false };
const player2 = { score: 0, y: 200, up: false, down: false };
const ball = { x: 250, y: 200, direction: { x: 1, y: 1 } };

function handleKeyEvent(event, isKeyDown) {
  if (event.repeat) return;

  switch (event.key) {
    case 'w':
      player1.up = isKeyDown;
      break;
    case 's':
      player1.down = isKeyDown;
      break;
    case 'ArrowUp':
      player2.up = isKeyDown;
      break;
    case 'ArrowDown':
      player2.down = isKeyDown;
      break;
  }
}

document.onkeydown = (event) => handleKeyEvent(event, true);
document.onkeyup = (event) => handleKeyEvent(event, false);

function handleWin(winner) {
  if (winner === 1) player1.score++;
  else player2.score++;

  document.getElementById('score1').innerText = player1.score;
  document.getElementById('score2').innerText = player2.score;

  ball.x = 250;
  ball.y = 200;
  ball.direction.x = Math.random() > 0.5 ? -1 : 1;
  ball.direction.y = Math.random() > 0.5 ? -1 : 1;
}

function loop() {
  if (player1.up) player1.y = Math.max(50, player1.y - 10);
  if (player1.down) player1.y = Math.min(HEIGHT - 50, player1.y + 10);
  if (player2.up) player2.y = Math.max(50, player2.y - 10);
  if (player2.down) player2.y = Math.min(HEIGHT - 50, player2.y + 10);

  ball.x += ball.direction.x * 3;
  ball.y += ball.direction.y * 3;

  if (ball.y <= 10) {
    ball.y = 10;
    ball.direction.y = 1;
  } else if (ball.y >= HEIGHT - 10) {
    ball.y = HEIGHT - 10;
    ball.direction.y = -1;
  }

  if (ball.x <= 20 && Math.abs(ball.y - player1.y) <= 60) {
    ball.direction.x = 1;
  } else if (ball.x >= WIDTH - 20 && Math.abs(ball.y - player2.y) <= 60) {
    ball.direction.x = -1;
  } else if (ball.x < 10) {
    handleWin(2);
  } else if (ball.x > WIDTH - 10) {
    handleWin(1);
  }

  document.getElementById('paddle1').style.top = `${player1.y}px`;
  document.getElementById('paddle2').style.top = `${player2.y}px`;
  document.getElementById('ball').style.left = `${ball.x}px`;
  document.getElementById('ball').style.top = `${ball.y}px`;
}

setInterval(loop, 1000 / 60);
