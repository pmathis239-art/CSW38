"use strict";

// Scroll Reveal
const sections = document.querySelectorAll(".reveal");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (reduceMotion || !("IntersectionObserver" in window)) {

    sections.forEach(section => {
        section.classList.add("show");
    });

} else {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    sections.forEach(section => {
        observer.observe(section);
    });

}

// Interactive Animation
const animateButton = document.getElementById("animate-button");
const interactiveObject = document.getElementById("interactive-object");
const animationStatus = document.getElementById("animation-status");

if (animateButton && interactiveObject && animationStatus) {

    animateButton.addEventListener("click", () => {

        interactiveObject.classList.remove("animate");

        // Restart animation
        void interactiveObject.offsetWidth;

        interactiveObject.classList.add("animate");

        animationStatus.textContent = "Animation Activated";

    });

    interactiveObject.addEventListener("animationend", () => {

        interactiveObject.classList.remove("animate");

        animationStatus.textContent = "System Ready";

    });

}
