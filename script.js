// ===========================
// Dark Mode Toggle
// ===========================

const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference or default to light mode
const savedTheme = localStorage.getItem('theme') || 'light-mode';
if (savedTheme === 'dark-mode') {
    body.classList.add('dark-mode');
    updateThemeIcon();
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDarkMode = body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark-mode' : 'light-mode');
    updateThemeIcon();
});

function updateThemeIcon() {
    const icon = themeToggle.querySelector('i');
    if (body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ===========================
// Mobile Menu Toggle
// ===========================

const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    updateHamburgerIcon();
});

function updateHamburgerIcon() {
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(10px, 10px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(8px, -7px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
}

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        updateHamburgerIcon();
        updateActiveLink();
    });
});

// ===========================
// Active Navigation Link
// ===========================

function updateActiveLink() {
    const sections = document.querySelectorAll('section');
    const links = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    links.forEach(link => {
        link.classList.remove('active');
    });

    if (current) {
        document.querySelector(`.nav-link[href="#${current}"]`)?.classList.add('active');
    }
}

window.addEventListener('scroll', updateActiveLink);

// ===========================
// Scroll Animations
// ===========================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'slideInUp 0.8s ease-out';
        }
    });
}, observerOptions);

// Observe skill cards and project cards
document.querySelectorAll('.skill-category, .project-card, .info-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ===========================
// Download Resume
// ===========================

function downloadResume() {
    // Create a simple PDF or document link
    // This can be replaced with actual resume file
    const resumeURL = 'resume.pdf'; // Replace with your actual resume file
    
    // If file doesn't exist, show an alert
    alert('Resume will be downloaded. Please replace "resume.pdf" with your actual resume file.');
    // Uncomment the line below when you have the actual file
    // window.open(resumeURL, '_blank');
}

// ===========================
// Contact Form Handling
// ===========================

function handleFormSubmit(event) {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);

    // Get form values
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const subject = form.querySelectorAll('input[type="text"]')[1]?.value || 'No Subject';
    const message = form.querySelector('textarea').value;

    // Validate form
    if (!name || !email || !message) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    // Log form data (in a real application, send to backend)
    console.log({
        name,
        email,
        subject,
        message,
        timestamp: new Date()
    });

    // Show success message
    showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');

    // Reset form
    form.reset();
}

// ===========================
// Notification System
// ===========================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 8px;
        background-color: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        font-weight: 500;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        animation: slideInRight 0.4s ease-out;
        max-width: 400px;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInLeft 0.4s ease-out reverse';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}

// ===========================
// Smooth Scroll for Navigation Links
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const element = document.querySelector(href);
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===========================
// Parallax Effect on Scroll
// ===========================

const parallaxElements = document.querySelectorAll('.floating-shapes .shape');

window.addEventListener('scroll', () => {
    parallaxElements.forEach((element, index) => {
        const scrollPosition = window.scrollY;
        const speed = (index + 1) * 0.5;
        element.style.transform = `translateY(${scrollPosition * speed}px)`;
    });
});

// ===========================
// Navbar Shadow on Scroll
// ===========================

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// ===========================
// Typing Effect on Hero Title (Optional)
// ===========================

function typeEffect() {
    const heroTitle = document.querySelector('.hero-title');
    const text = "Hi, I'm Sudhakar";
    let index = 0;

    // Only do typing effect if title is empty
    if (heroTitle.textContent.includes('Sudhakar')) {
        return; // Already has content, skip typing effect
    }

    const type = () => {
        if (index < text.length) {
            heroTitle.textContent += text[index];
            index++;
            setTimeout(type, 50);
        }
    };

    type();
}

// Initialize on page load
window.addEventListener('load', () => {
    updateActiveLink();
    updateThemeIcon();
});

// ===========================
// Scroll Top Button
// ===========================

const scrollTopButton = document.createElement('button');
scrollTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    box-shadow: 0 10px 25px rgba(99, 102, 241, 0.4);
    z-index: 999;
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollTopButton);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopButton.style.display = 'flex';
    } else {
        scrollTopButton.style.display = 'none';
    }
});

scrollTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopButton.addEventListener('mouseover', () => {
    scrollTopButton.style.transform = 'translateY(-5px)';
});

scrollTopButton.addEventListener('mouseout', () => {
    scrollTopButton.style.transform = 'translateY(0)';
});

// ===========================
// Lazy Loading Images (when you add images)
// ===========================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img.lazy').forEach(img => imageObserver.observe(img));
}

// ===========================
// Add Animation to Stats (Counter Animation)
// ===========================

function animateCounters() {
    const statCards = document.querySelectorAll('.stat-card h3');
    const observerStats = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                const target = entry.target;
                target.dataset.animated = 'true';

                // Extract number from text
                const text = target.textContent;
                const matches = text.match(/\d+/);
                
                if (matches) {
                    const endValue = parseInt(matches[0]);
                    let currentValue = 0;
                    const increment = Math.ceil(endValue / 50);

                    const counter = setInterval(() => {
                        currentValue += increment;
                        if (currentValue >= endValue) {
                            target.textContent = text;
                            clearInterval(counter);
                        } else {
                            target.textContent = currentValue + '+';
                        }
                    }, 30);
                }

                observerStats.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statCards.forEach(card => observerStats.observe(card));
}

window.addEventListener('load', animateCounters);

// ===========================
// Keyboard Navigation
// ===========================

document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        updateHamburgerIcon();
    }

    // Navigate sections with arrow keys
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const sections = Array.from(document.querySelectorAll('section'));
        const currentScroll = window.scrollY;
        
        const currentSection = sections.find(section => {
            const rect = section.getBoundingClientRect();
            return rect.top >= -50 && rect.top <= window.innerHeight / 2;
        });

        if (currentSection) {
            const currentIndex = sections.indexOf(currentSection);
            const nextIndex = e.key === 'ArrowDown' 
                ? Math.min(currentIndex + 1, sections.length - 1)
                : Math.max(currentIndex - 1, 0);
            
            if (sections[nextIndex]) {
                sections[nextIndex].scrollIntoView({ behavior: 'smooth' });
            }
        }
    }
});

// ===========================
// Performance Optimizations
// ===========================

// Debounce function for scroll events
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Throttle function for frequent events
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

console.log('Portfolio script loaded successfully!');
