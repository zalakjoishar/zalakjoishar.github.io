// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.4)';
    } else {
        navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active navigation link highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

function highlightNavLink() {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.experience-item, .project-card, .skill-category, .education-item, .contact-item, .contact-form');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Animate text elements in sections (excluding hero which has its own animations)
    const sectionTextElements = document.querySelectorAll('#about p, #experience p, #projects p, #skills p, #education p, #contact p');
    const textObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });
    
    sectionTextElements.forEach(el => {
        if (!el.closest('.hero-content')) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(15px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            textObserver.observe(el);
        }
    });
});

// EmailJS settings (see EMAILJS_SETUP.md)
const EMAILJS_PUBLIC_KEY = 'Er8d7F75OxvpiW1mN';
const EMAILJS_SERVICE_ID = 'service_7r9paev';
const EMAILJS_TEMPLATE_ID = 'template_pi4ou85';
const CONTACT_EMAIL = 'zalakjoishar@gmail.com';

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    highlightNavLink();
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    initEmailJS();
    initContactForm();
});

// Initialize EmailJS. If the EmailJS script didn't load (ad blocker, offline,
// blocked CDN), don't crash: the form falls back to opening an email draft.
function initEmailJS() {
    if (typeof emailjs === 'undefined') {
        console.warn('EmailJS did not load; contact form will use an email draft instead.');
        return false;
    }
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
    return true;
}

function openMailDraft(name, email, subject, message) {
    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Contact Form Handler
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            const submitBtn = contactForm.querySelector('button[type="submit"]');

            if (typeof emailjs === 'undefined') {
                formMessage.className = 'mt-3 text-center error';
                formMessage.textContent = `Opening your email app… If nothing happens, email me at ${CONTACT_EMAIL}.`;
                formMessage.style.display = 'block';
                openMailDraft(name, email, subject, message);
                return;
            }

            submitBtn.disabled = true;

            // Show sending message
            formMessage.className = 'mt-3 text-center sending';
            formMessage.textContent = 'Sending your message...';
            formMessage.style.display = 'block';
            
            // EmailJS template parameters
            const templateParams = {
                from_name: name,
                from_email: email,
                subject: subject,
                message: message,
                reply_to: email,
                to_email: CONTACT_EMAIL
            };

            // Send email using EmailJS
            emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
                .then(function(response) {
                    // Success
                    formMessage.className = 'mt-3 text-center success';
                    formMessage.textContent = 'Thank you! Your message has been sent successfully.';
                    contactForm.reset();
                    
                    // Hide message after 5 seconds
                    setTimeout(function() {
                        formMessage.style.display = 'none';
                    }, 5000);
                }, function(error) {
                    // Error
                    formMessage.className = 'mt-3 text-center error';
                    formMessage.textContent = `Oops! Something went wrong. Please try again or email me directly at ${CONTACT_EMAIL}`;
                    console.error('EmailJS Error:', error && error.status, error && error.text);
                })
                .finally(function() {
                    submitBtn.disabled = false;
                });
        });
    }
}

// Mobile menu close on link click
const navLinksMobile = document.querySelectorAll('.navbar-nav .nav-link');
const navbarCollapse = document.querySelector('.navbar-collapse');
const navbarToggler = document.querySelector('.navbar-toggler');

navLinksMobile.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth < 992) {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        }
    });
});

