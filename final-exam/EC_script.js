/* Digital Clock */

function updateClock() {
  const clock = document.getElementById("clock");

  if (!clock) return;

  const now = new Date();

  clock.textContent = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

updateClock();

setInterval(updateClock, 1000);


/* Bouncing Ball */

const ball = document.getElementById("ball");

if (ball) {
  let x = 0;
  let y = 0;

  let speedX = 3;
  let speedY = 2;

  function animateBall() {
    const maxX = window.innerWidth - ball.offsetWidth;
    const maxY = window.innerHeight / 2 - ball.offsetHeight;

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
}
