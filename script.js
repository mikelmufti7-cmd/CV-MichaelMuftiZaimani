// script.js

// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 1000,
        once: true,
        easing: 'ease-in-out',
        delay: 100
    });

    // Create skill circles with animation
    createSkillCircles();
    
    // Handle form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // In a real application, you would send the form data to a server here
            alert('Terima kasih atas pesan Anda! Dalam aplikasi nyata, pesan ini akan dikirim ke server.');
            contactForm.reset();
        });
    }
    
    // Initialize tagline typing effect
    initTaglineTypingEffect();
    
    // Initialize theme toggle
    initThemeToggle();
});

// Function to create animated skill circles
function createSkillCircles() {
    const skillCircles = document.querySelectorAll('.skill-circle');
    
    skillCircles.forEach(circle => {
        const percent = circle.getAttribute('data-percent');
        const gradient = `conic-gradient(var(--maroon-accent) ${percent}%, #e0e0e0 ${percent}%)`;
        circle.style.background = 
            `radial-gradient(closest-side, white 79%, transparent 80% 100%), ${gradient}`;
        
        // Animate the percentage text
        const percentText = circle.querySelector('.skill-percent');
        if (percentText) {
            let current = 0;
            const interval = setInterval(() => {
                if (current <= percent) {
                    percentText.textContent = `${current}%`;
                    current++;
                } else {
                    clearInterval(interval);
                }
            }, 20);
        }
    });
}

// Handle scroll animations for elements not covered by AOS
window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    
    // Example: Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPositionY = `${scrollPosition * 0.5}px`;
    }
});

// Staggered animations for experience cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.setAttribute('data-aos-delay', index * 100);
    });
});

// Typing effect for tagline
function initTaglineTypingEffect() {
    const text = "Calon Usahawan Muda";
    const typedTextSpan = document.getElementById("typed-tagline");
    const cursorSpan = document.querySelector(".cursor");
    
    let i = 0;
    const typingSpeed = 100;
    
    function type() {
        if (i < text.length) {
            typedTextSpan.textContent += text.charAt(i);
            i++;
            setTimeout(type, typingSpeed);
        } else {
            // Remove cursor after typing completes
            setTimeout(() => {
                cursorSpan.style.display = "none";
            }, 500);
        }
    }
    
    // Start typing effect after a short delay
    setTimeout(type, 1000);
}

// Theme toggle functionality
function initThemeToggle() {
    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = themeToggle.querySelector("i");
    
    // Check for saved theme preference or respect OS preference
    const savedTheme = localStorage.getItem("theme");
    const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");
    
    // Set initial theme
    if (savedTheme === "dark" || (!savedTheme && prefersDarkScheme.matches)) {
        document.body.classList.add("dark-mode");
        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun");
    }
    
    // Toggle theme when button is clicked
    themeToggle.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
        
        // Update icon
        if (document.body.classList.contains("dark-mode")) {
            themeIcon.classList.remove("fa-moon");
            themeIcon.classList.add("fa-sun");
            localStorage.setItem("theme", "dark");
        } else {
            themeIcon.classList.remove("fa-sun");
            themeIcon.classList.add("fa-moon");
            localStorage.setItem("theme", "light");
        }
    });
}