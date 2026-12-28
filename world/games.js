const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game variables and constants
const width = canvas.width;
const height = canvas.height;
let x = 0;
let y = 100;
let dx = 2;
let dy = 2;
const ballRadius = 10;

function drawBall() {
  ctx.beginPath();
  ctx.arc(x, y, ballRadius, 0, Math.PI * 2);
  ctx.fillStyle = 'blue';
  ctx.fill();
  ctx.closePath();
}

function update() {
  ctx.clearRect(0, 0, width, height);
  drawBall();

  if (x + ballRadius > width || x - ballRadius < 0) {
    dx = -dx;
  }
  if (y + ballRadius > height || y - ballRadius < 0) {
    dy = -dy;
  }

  x += dx;
  y += dy;
}

function draw() {
  requestAnimationFrame(draw);
}

draw();
