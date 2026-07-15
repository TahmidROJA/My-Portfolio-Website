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

document.addEventListener("DOMContentLoaded", () => {
    const menuIcon = document.querySelector('#menu-icon');
    const navbar = document.querySelector('.navbar');

    if (menuIcon && navbar) {
        // Reusable toggle function
        const toggleMenu = (e) => {
            e.preventDefault(); // Prevents ghost clicks on hybrid mobile devices
            e.stopPropagation(); // Stops the click from bubbling to back layers
            
            menuIcon.classList.toggle('bx-x');
            navbar.classList.toggle('active');
        };

        // Bind directly to both desktop clicks and mobile touch inputs
        menuIcon.addEventListener('click', toggleMenu);
        menuIcon.addEventListener('touchstart', toggleMenu, { passive: false });

        // Close navbar cleanly when any inside links are tapped
        const navLinks = document.querySelectorAll('.navbar a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuIcon.classList.remove('bx-x');
                navbar.classList.remove('active');
            });
            link.addEventListener('touchstart', () => {
                menuIcon.classList.remove('bx-x');
                navbar.classList.remove('active');
            });
        });
    }
});

function contactMe() {
    // E-mail details :
    const email = "tahmidfaysal03@gmail.com";
    const subject = encodeURIComponent("Inquiry regarding hiring / project collaboration");
    const body = encodeURIComponent("Hi, I saw your portfolio and would like to discuss a project with you...");
    
    // Opens the user's default mail client (Outlook, Mail, Gmail, etc.)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
}

