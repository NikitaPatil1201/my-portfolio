// Project Data
const projects = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description: "A full-stack e-commerce solution with user authentication, payment processing, and admin dashboard. Built with React, Node.js, and MongoDB.",
        image: "https://via.placeholder.com/400x300/2563eb/ffffff?text=E-Commerce",
        tags: ["React", "Node.js", "MongoDB", "Stripe"],
        github: "https://github.com/yourusername/ecommerce",
        demo: "https://ecommerce-demo.com"
    },
    {
        id: 2,
        title: "Task Management App",
        description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
        image: "https://via.placeholder.com/400x300/059669/ffffff?text=Task+Manager",
        tags: ["Vue.js", "Express", "Socket.io", "PostgreSQL"],
        github: "https://github.com/yourusername/task-manager",
        demo: "https://task-manager-demo.com"
    },
    {
        id: 3,
        title: "Weather Dashboard",
        description: "A responsive weather dashboard with location-based forecasts, interactive maps, and detailed weather analytics.",
        image: "https://via.placeholder.com/400x300/7c3aed/ffffff?text=Weather",
        tags: ["JavaScript", "API Integration", "Charts.js", "Geolocation"],
        github: "https://github.com/yourusername/weather-dashboard",
        demo: "https://weather-demo.com"
    },
    {
        id: 4,
        title: "Social Media Analytics",
        description: "Analytics platform for social media metrics with data visualization, reporting, and automated insights generation.",
        image: "https://via.placeholder.com/400x300/dc2626/ffffff?text=Analytics",
        tags: ["Python", "Django", "React", "D3.js"],
        github: "https://github.com/yourusername/analytics",
        demo: "https://analytics-demo.com"
    },
    {
        id: 5,
        title: "Blog Platform",
        description: "A modern blogging platform with markdown support, user authentication, and content management system.",
        image: "https://via.placeholder.com/400x300/0891b2/ffffff?text=Blog",
        tags: ["Next.js", "TypeScript", "Prisma", "Tailwind"],
        github: "https://github.com/yourusername/blog-platform",
        demo: "https://blog-demo.com"
    },
    {
        id: 6,
        title: "Fitness Tracker",
        description: "A comprehensive fitness tracking application with workout planning, progress tracking, and nutrition monitoring.",
        image: "https://via.placeholder.com/400x300/059669/ffffff?text=Fitness",
        tags: ["React Native", "Node.js", "MongoDB", "Charts"],
        github: "https://github.com/yourusername/fitness-tracker",
        demo: "https://fitness-demo.com"
    }
];

// DOM Elements
const navbar = document.querySelector('.navbar');
const navMenu = document.querySelector('.nav-menu');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelectorAll('.nav-link');
const themeBtn = document.getElementById('theme-btn');
const projectsContainer = document.getElementById('projects-container');
const contactForm = document.getElementById('contact-form');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    renderProjects();
    setupEventListeners();
    setupScrollEffects();
    setupSkillAnimations();
});

// Theme Management
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function updateThemeIcon(theme) {
    if (theme === 'light') {
        themeBtn.textContent = '☀️';
    } else if (theme === 'purple') {
        themeBtn.textContent = '🌸';
    } else {
        themeBtn.textContent = '🌙';
    }
}

function cycleTheme() {
    const themes = ['dark', 'light', 'purple'];
    const currentTheme = document.body.getAttribute('data-theme') || 'dark';
    const currentIndex = themes.indexOf(currentTheme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    
    document.body.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
    updateThemeIcon(nextTheme);
}

// Mobile Navigation
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}

// Smooth Scroll Navigation
function setupSmoothScroll() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                navLinks.forEach(navLink => navLink.classList.remove('active'));
                this.classList.add('active');
                
                closeMobileMenu();
            }
        });
    });
}

// Scroll Effects
function setupScrollEffects() {
    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'var(--bg-tertiary)';
            navbar.style.boxShadow = '0 2px 10px var(--shadow)';
        } else {
            navbar.style.background = 'var(--bg-secondary)';
            navbar.style.boxShadow = 'none';
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Projects Rendering
function renderProjects() {
    projectsContainer.innerHTML = '';
    
    projects.forEach((project, index) => {
        const projectCard = createProjectCard(project);
        projectCard.style.opacity = '0';
        projectCard.style.transform = 'translateY(30px)';
        projectsContainer.appendChild(projectCard);
        
        // Animate cards on load
        setTimeout(() => {
            projectCard.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            projectCard.style.opacity = '1';
            projectCard.style.transform = 'translateY(0)';
        }, index * 150);
    });
}

function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    
    card.innerHTML = `
        <img src="${project.image}" alt="${project.title}" class="project-image">
        <div class="project-content">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="project-tags">
                ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
            </div>
            <div class="project-links">
                <a href="${project.github}" class="project-link" target="_blank">GitHub</a>
                <a href="${project.demo}" class="project-link" target="_blank">Live Demo</a>
            </div>
        </div>
    `;
    
    return card;
}

// Skill Animations
function setupSkillAnimations() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const width = skillBar.style.width;
                skillBar.style.width = '0';
                setTimeout(() => {
                    skillBar.style.width = width;
                }, 200);
            }
        });
    }, observerOptions);
    
    skillBars.forEach(bar => observer.observe(bar));
}

// Contact Form
function setupContactForm() {
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Here you would normally send the data to a server
        console.log('Form submitted:', data);
        
        // Show success message
        showNotification('Message sent successfully! I\'ll get back to you soon.');
        contactForm.reset();
    });
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--accent);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px var(--shadow);
        z-index: 1001;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Event Listeners Setup
function setupEventListeners() {
    // Mobile menu toggle
    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Theme toggle
    themeBtn.addEventListener('click', cycleTheme);
    
    // Smooth scroll
    setupSmoothScroll();
    
    // Contact form
    setupContactForm();
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
}

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll events
const debouncedScrollEffects = debounce(setupScrollEffects, 10);
window.addEventListener('scroll', debouncedScrollEffects);

// Add loading animation for images
function setupImageLoading() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });
}

// Initialize image loading
setupImageLoading();

// Export functions for potential external use
window.PortfolioApp = {
    cycleTheme,
    renderProjects,
    showNotification
};
