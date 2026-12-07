/* Digital Clock */

function updateClock() {
  const clock = document.getElementById("clock");

  const now = new Date();

  clock.textContent = now.toLocaleTimeString();
}

updateClock();

setInterval(updateClock, 1000);


/* Bouncing Ball */

const ball = document.getElementById("ball");

let x = 0;
let y = 0;

let speedX = 3;
let speedY = 2;

function animateBall() {
  const maxX = window.innerWidth - ball.offsetWidth;
  const maxY = window.innerHeight / 2;

  x += speedX;
  y += speedY;

  if (x >= maxX || x <= 0) {
    speedX *= -1;
  }

  if (y >= maxY || y <= 0) {
    speedY *= -1;
  }

  ball.style.left = x + "px";
  ball.style.bottom = (window.innerHeight / 2 - y) + "px";

  requestAnimationFrame(animateBall);
}

animateBall();
