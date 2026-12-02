
"use strict";

/* =================================
   CSW 38 - Animated Starfield
================================= */

const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");

let stars = [];
let shootingStars = [];
let animationFrame;

const reducedMotion = window.matchMedia(
   "(prefers-reduced-motion: reduce)"
).matches;

function resizeCanvas() {
   const ratio = Math.min(window.devicePixelRatio || 1, 2);

   canvas.width = window.innerWidth * ratio;
   canvas.height = window.innerHeight * ratio;

   canvas.style.width = window.innerWidth + "px";
   canvas.style.height = window.innerHeight + "px";

   ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

   createStars();
}

function createStars() {
   stars = [];

   const totalStars = Math.min(
      180,
      Math.floor(window.innerWidth / 6)
   );

   for (let i = 0; i < totalStars; i++) {
      stars.push({
         x: Math.random() * window.innerWidth,
         y: Math.random() * window.innerHeight,
         radius: Math.random() * 1.5 + 0.3,
         speed: Math.random() * 0.35 + 0.1,
         opacity: Math.random() * 0.7 + 0.2
      });
   }
}

function createShootingStar() {
   if (shootingStars.length < 2 && Math.random() < 0.008) {
      shootingStars.push({
         x: Math.random() * window.innerWidth,
         y: Math.random() * window.innerHeight * 0.5,
         length: Math.random() * 80 + 40,
         speed: Math.random() * 5 + 4,
         opacity: 1
      });
   }
}

function drawStars() {
   stars.forEach(star => {
      ctx.beginPath();

      ctx.arc(
         star.x,
         star.y,
         star.radius,
         0,
         Math.PI * 2
      );

      ctx.fillStyle =
         `rgba(160, 230, 255, ${star.opacity})`;

      ctx.fill();

      if (!reducedMotion) {
         star.y += star.speed;

         if (star.y > window.innerHeight) {
            star.y = 0;
            star.x = Math.random() * window.innerWidth;
         }
      }
   });
}

function drawShootingStars() {
   if (!reducedMotion) {
      createShootingStar();
   }

   shootingStars.forEach((star, index) => {
      ctx.beginPath();

      ctx.moveTo(star.x, star.y);

      ctx.lineTo(
         star.x - star.length,
         star.y + star.length * 0.4
      );

      const gradient = ctx.createLinearGradient(
         star.x,
         star.y,
         star.x - star.length,
         star.y + star.length * 0.4
      );

      gradient.addColorStop(
         0,
         `rgba(0, 229, 255, ${star.opacity})`
      );

      gradient.addColorStop(
         1,
         "rgba(0, 229, 255, 0)"
      );

      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.stroke();

      if (!reducedMotion) {
         star.x += star.speed;
         star.y += star.speed * 0.4;
         star.opacity -= 0.015;
      }

      if (star.opacity <= 0) {
         shootingStars.splice(index, 1);
      }
   });
}

function animate() {
   ctx.clearRect(
      0,
      0,
      window.innerWidth,
      window.innerHeight
   );

   drawStars();
   drawShootingStars();

   if (!reducedMotion) {
      animationFrame = requestAnimationFrame(animate);
   }
}

resizeCanvas();
animate();

window.addEventListener("resize", () => {
   cancelAnimationFrame(animationFrame);
   resizeCanvas();
   animate();
});
