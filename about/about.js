"use strict";

const sections = document.querySelectorAll(".reveal");

// Check whether the visitor prefers reduced motion
const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// Display sections immediately when reduced motion is preferred
if (reduceMotion || !("IntersectionObserver" in window)) {

    sections.forEach(section => {
        section.classList.add("show");
    });

} else {

    // Observe sections as they enter the screen
    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                // Stop observing after the animation plays
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    // Apply observer to each reveal section
    sections.forEach(section => {
        observer.observe(section);
    });

}
