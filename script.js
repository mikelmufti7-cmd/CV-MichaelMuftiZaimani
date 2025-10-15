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
    
        // Handle form submission for Formspree
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // Get form values before validation
            const name = contactForm.querySelector('input[name="name"]').value;
            const email = contactForm.querySelector('input[name="email"]').value;
            const message = contactForm.querySelector('textarea[name="message"]').value;
            
            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Format email tidak valid. Silakan masukkan email yang valid.');
                e.preventDefault(); // Prevent form submission if validation fails
                return;
            }
            
            // Check if it looks like a valid email domain
            const domain = email.split('@')[1];
            const invalidDomains = ['example.com', 'test.com', 'invalid.com', 'localhost'];
            if (invalidDomains.includes(domain) || !domain || domain.length < 3) {
                alert('Alamat email tidak valid. Silakan gunakan alamat email yang valid.');
                e.preventDefault(); // Prevent form submission if validation fails
                return;
            }
            
            // Show loading state
            const submitButton = contactForm.querySelector('.btn-submit');
            const originalText = submitButton.innerHTML;
            submitButton.innerHTML = 'Mengirim...';
            submitButton.disabled = true;
            
            // Allow form to submit to Formspree after validation
            // Show success message after a short delay to allow form submission
            setTimeout(function() {
                alert('Anda Berhasil Mengirim Pesan, Terima Kasih🔥');
                // Reset button state
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
            }, 1000);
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

// Initialize image modal functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get the modal
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const span = document.querySelector(".close");

    // Get all project images
    const projectImages = document.querySelectorAll('.project-placeholder img');
    
    // Add double click event to each image
    projectImages.forEach(img => {
        img.addEventListener('dblclick', function(e) {
            e.preventDefault(); // Prevent default double click behavior
            modal.style.display = "block";
            modalImg.src = this.src;
        });
    });

    // When the user clicks on <span> (x), close the modal
    span.onclick = function() {
        modal.style.display = "none";
    }

    // When the user clicks anywhere outside of the modal, close it
    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    }
});