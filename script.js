
// Welcome message
console.log("Welcome to Hari Haran's Portfolio!");

// Reveal sections when scrolling
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach((section) => {
    observer.observe(section);
});

// Current year in footer
document.querySelector("footer p").innerHTML =
    `© ${new Date().getFullYear()} Hari Haran | All Rights Reserved`;
