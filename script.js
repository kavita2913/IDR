// 1. Scroll Effect for Navbar
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 2. Reveal Animation on Scroll
const reveal = () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', reveal);
// Initial check on load
window.addEventListener('load', reveal);

// 3. Form Handling with Feedback
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    // Simple Feedback
    if (name && email) {
        alert(`Thank you, ${name}! Your interest has been registered with IDR. We will contact you at ${email} soon.`);
        contactForm.reset();
    }
});

// 4. Smooth Scrolling Logic
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetSection.offsetTop - 70, // offset for sticky nav
            behavior: 'smooth'
        });
    });
});