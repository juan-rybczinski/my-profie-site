// Dark Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');
const darkModeToggleMobile = document.getElementById('darkModeToggleMobile');
const html = document.documentElement;

// Check for saved dark mode preference or system preference
function initDarkMode() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true' ||
        (!localStorage.getItem('darkMode') && window.matchMedia('(prefers-color-scheme: dark)').matches);

    if (isDarkMode) {
        html.classList.add('dark');
    } else {
        html.classList.remove('dark');
    }
}

function toggleDarkMode() {
    html.classList.toggle('dark');
    const isDark = html.classList.contains('dark');
    localStorage.setItem('darkMode', isDark);

    // Update icons
    const icons = [
        darkModeToggle?.querySelector('i'),
        darkModeToggleMobile?.querySelector('i')
    ];
    icons.forEach(icon => {
        if (icon) {
            if (isDark) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        }
    });
}

darkModeToggle?.addEventListener('click', toggleDarkMode);
darkModeToggleMobile?.addEventListener('click', toggleDarkMode);

initDarkMode();

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger?.addEventListener('click', () => {
    mobileMenu?.classList.toggle('hidden');
});

// Close mobile menu when a link is clicked
const mobileMenuLinks = mobileMenu?.querySelectorAll('a');
mobileMenuLinks?.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu?.classList.add('hidden');
    });
});

// Smooth Scroll and Active Navigation Link
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
    const sections = document.querySelectorAll('section');

    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-emerald-600', 'dark:text-emerald-400', 'font-semibold', 'border-b-2', 'border-emerald-600', 'dark:border-emerald-400');

        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('text-emerald-600', 'dark:text-emerald-400', 'font-semibold', 'border-b-2', 'border-emerald-600', 'dark:border-emerald-400');
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// Intersection Observer for Fade In Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in, .skill-card, .project-card').forEach(element => {
    observer.observe(element);
});

// Stagger animation for cards
document.addEventListener('DOMContentLoaded', () => {
    const skillCards = document.querySelectorAll('.skill-card');
    const projectCards = document.querySelectorAll('.project-card');

    skillCards.forEach((card, index) => {
        card.style.setProperty('--delay', `${index * 100}ms`);
    });

    projectCards.forEach((card, index) => {
        card.style.setProperty('--delay', `${index * 100}ms`);
    });
});

// Scroll animation for navigation bar shadow
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 10) {
        nav?.classList.add('shadow-lg');
    } else {
        nav?.classList.remove('shadow-lg');
    }
});

// Smooth scroll for anchor links (progressive enhancement)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Add scroll-smooth to html and handle browser compatibility
if (!CSS.supports('scroll-behavior: smooth')) {
    // Fallback for browsers that don't support smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                const target = document.querySelector(href);
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: 'auto'
                    });
                }
            }
        });
    });
}
