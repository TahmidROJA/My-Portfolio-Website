// Dynamic Typing Effect
const words = ["Web Developer", "Designer", "Student", "Freelancer", "Creative Thinker"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 150;
const erasingSpeed = 100;
const delayBetweenWords = 2000;

function type() {
    const currentWord = words[wordIndex];
    const typingElement = document.querySelector(".typing");

    if (isDeleting) {
        typingElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(type, delayBetweenWords);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, 500);
    } else {
        setTimeout(type, isDeleting ? erasingSpeed : typingSpeed);
    }
}

// Scroll Reveal Animation using Intersection Observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.1 });

// Initialize features on load
document.addEventListener("DOMContentLoaded", () => {
    type(); // Start typing animation

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));
});

// Simple alert for contact form submission
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! This form can be linked to a backend service.');
    e.target.reset();
});

// Global execution functions that execute instantly when tapped on Android layout engines
function toggleMobileMenu() {
    var navbar = document.getElementById("mobileNavbar");
    var menuIcon = document.getElementById("menu-icon");
    
    if (navbar && menuIcon) {
        navbar.classList.toggle("active");
        
        // Instant visual string layout swaps
        if (navbar.classList.contains("active")) {
            menuIcon.classList.remove("bx-menu");
            menuIcon.classList.add("bx-x");
        } else {
            menuIcon.classList.remove("bx-x");
            menuIcon.classList.add("bx-menu");
        }
    }
}

function closeMobileMenu() {
    var navbar = document.getElementById("mobileNavbar");
    var menuIcon = document.getElementById("menu-icon");
    
    if (navbar && menuIcon) {
        navbar.classList.remove("active");
        menuIcon.classList.remove("bx-x");
        menuIcon.classList.add("bx-menu");
    }
}

// Keep the function in the global scope so the HTML onclick can find it
function contactMe() {
    // Your email details
    const email = "tahmidfaysal03@gmail.com"; // <-- Put your real email here!
    const subject = encodeURIComponent("Inquiry regarding hiring / project collaboration");
    const body = encodeURIComponent("Hi, I saw your portfolio and would like to discuss a project with you...");
    
    // Opens the user's default mail client
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
}