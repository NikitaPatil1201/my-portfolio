// Advanced Portfolio JavaScript
// Sophisticated animations and interactions

// Enhanced Project Data with Case Studies
const projects = [
    {
        id: 1,
        title: "E-Commerce Platform Revolution",
        description: "A comprehensive e-commerce solution that increased conversion rates by 45% through innovative UX design and scalable architecture. Built with React, Node.js, and microservices architecture.",
        image: "https://via.placeholder.com/400x300/0F172A/10B981?text=E-Commerce+Platform",
        tags: ["React", "Node.js", "MongoDB", "Microservices", "Stripe"],
        github: "https://github.com/yourusername/ecommerce-platform",
        demo: "https://ecommerce-demo.com",
        caseStudy: {
            problem: "Client needed a scalable e-commerce platform to handle 100K+ daily users with complex inventory management",
            solution: "Implemented microservices architecture with React frontend, Node.js APIs, and MongoDB with Redis caching",
            results: "45% increase in conversion rates, 99.9% uptime, 60% faster page loads",
            timeline: "6 months",
            team: "Led team of 5 developers"
        }
    },
    {
        id: 2,
        title: "AI-Powered Analytics Dashboard",
        description: "Real-time analytics dashboard with machine learning insights that processes 1M+ data points daily. Features predictive analytics and automated reporting.",
        image: "https://via.placeholder.com/400x300/0F172A/F97316?text=Analytics+Dashboard",
        tags: ["Vue.js", "Python", "TensorFlow", "PostgreSQL", "Docker"],
        github: "https://github.com/yourusername/analytics-dashboard",
        demo: "https://analytics-demo.com",
        caseStudy: {
            problem: "Enterprise needed real-time insights from massive datasets with predictive capabilities",
            solution: "Built Python-based ML pipeline with Vue.js dashboard, PostgreSQL for data storage, and Docker containerization",
            results: "Reduced analysis time by 80%, improved prediction accuracy by 35%",
            timeline: "4 months",
            team: "Solo project with data science team collaboration"
        }
    },
    {
        id: 3,
        title: "Collaborative Project Management Tool",
        description: "Real-time collaboration platform with advanced features like video conferencing, screen sharing, and AI-powered task prioritization. Serves 50K+ active teams.",
        image: "https://via.placeholder.com/400x300/0F172A/3B82F6?text=Project+Management",
        tags: ["Next.js", "TypeScript", "WebRTC", "Socket.io", "AWS"],
        github: "https://github.com/yourusername/project-management",
        demo: "https://project-demo.com",
        caseStudy: {
            problem: "Remote teams needed seamless collaboration with real-time communication and intelligent task management",
            solution: "Implemented WebRTC for video calls, Socket.io for real-time updates, and AI for task prioritization",
            results: "50K+ active teams, 95% user satisfaction, reduced project completion time by 30%",
            timeline: "8 months",
            team: "Led frontend team of 4 developers"
        }
    },
    {
        id: 4,
        title: "Healthcare Management System",
        description: "HIPAA-compliant healthcare management system with patient records, appointment scheduling, and telemedicine capabilities. Serving 200+ medical practices.",
        image: "https://via.placeholder.com/400x300/0F172A/10B981?text=Healthcare+System",
        tags: ["React", "Node.js", "PostgreSQL", "AWS", "HIPAA"],
        github: "https://github.com/yourusername/healthcare-system",
        demo: "https://healthcare-demo.com",
        caseStudy: {
            problem: "Medical practices needed secure, compliant patient management with telemedicine capabilities",
            solution: "Built HIPAA-compliant system with React, encrypted PostgreSQL, and AWS infrastructure",
            results: "200+ medical practices, 100K+ patients, zero security breaches",
            timeline: "10 months",
            team: "Full-stack development with security focus"
        }
    },
    {
        id: 5,
        title: "Social Learning Platform",
        description: "Interactive educational platform with gamification, peer learning, and AI-powered personalized learning paths. 100K+ active learners.",
        image: "https://via.placeholder.com/400x300/0F172A/F97316?text=Learning+Platform",
        tags: ["Angular", "Node.js", "MongoDB", "AI/ML", "WebRTC"],
        github: "https://github.com/yourusername/learning-platform",
        demo: "https://learning-demo.com",
        caseStudy: {
            problem: "Educational institution needed engaging online learning platform with personalized paths",
            solution: "Implemented gamification mechanics, AI recommendations, and peer collaboration features",
            results: "100K+ learners, 85% course completion rate, 40% improvement in learning outcomes",
            timeline: "6 months",
            team: "Led development team of 6"
        }
    },
    {
        id: 6,
        title: "IoT Smart Home Dashboard",
        description: "Comprehensive IoT management platform for smart home devices with real-time monitoring, automation rules, and energy optimization. Manages 10K+ devices.",
        image: "https://via.placeholder.com/400x300/0F172A/3B82F6?text=Smart+Home+IoT",
        tags: ["React", "Node.js", "MQTT", "MongoDB", "Raspberry Pi"],
        github: "https://github.com/yourusername/smart-home-iot",
        demo: "https://smarthome-demo.com",
        caseStudy: {
            problem: "Homeowners needed unified control of disparate smart home devices with automation capabilities",
            solution: "Built MQTT-based communication system with React dashboard and automation engine",
            results: "10K+ devices managed, 30% energy savings, 95% user satisfaction",
            timeline: "4 months",
            team: "IoT specialist collaboration"
        }
    }
];

// DOM Elements
const navbar = document.querySelector('.navbar');
const navMenu = document.querySelector('.nav-menu');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const projectsContainer = document.getElementById('projects-container');
const contactForm = document.getElementById('contact-form');
const statNumbers = document.querySelectorAll('.stat-number');

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    renderProjects();
    setupEventListeners();
    setupScrollEffects();
    setupSkillAnimations();
    setupStatCounters();
    setupIntersectionObserver();
    initializeParticles();
});

// Theme Management
function initializeTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'purple';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function updateThemeIcon(theme) {
    const icons = {
        dark: '🌙',
        light: '☀️',
        purple: '🌸',
        green: '🍃'
    };
    themeIcon.textContent = icons[theme] || icons.dark;
}

function cycleTheme() {
    const themes = ['purple', 'dark', 'light', 'green'];
    const currentTheme = document.body.getAttribute('data-theme') || 'purple';
    const currentIndex = themes.indexOf(currentTheme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    
    document.body.setAttribute('data-theme', nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
    updateThemeIcon(nextTheme);
    
    // Add transition effect
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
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
                const offsetTop = targetSection.offsetTop - 80;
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
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Navbar background and shadow
        if (currentScroll > 50) {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.8)';
            navbar.style.boxShadow = 'none';
        }
        
        // Hide/show navbar on scroll
        if (currentScroll > lastScroll && currentScroll > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
        
        // Update active nav link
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

// Projects Rendering with Enhanced Cards
function renderProjects() {
    if (!projectsContainer) return;
    
    projectsContainer.innerHTML = '';
    
    projects.forEach((project, index) => {
        const projectCard = createProjectCard(project);
        projectCard.style.opacity = '0';
        projectCard.style.transform = 'translateY(30px)';
        projectsContainer.appendChild(projectCard);
        
        // Staggered animation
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
        <div class="project-image">
            <img src="${project.image}" alt="${project.title}" loading="lazy">
            <div class="project-overlay">
                <div class="overlay-content">
                    <h4>View Case Study</h4>
                    <p>Click to explore detailed implementation</p>
                </div>
            </div>
        </div>
        <div class="project-content">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="project-tags">
                ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
            </div>
            <div class="project-links">
                <a href="${project.github}" class="project-link" target="_blank" rel="noopener">
                    <span class="link-icon">🔗</span>
                    GitHub
                </a>
                <a href="${project.demo}" class="project-link" target="_blank" rel="noopener">
                    <span class="link-icon">🚀</span>
                    Live Demo
                </a>
                <a href="#" class="project-link case-study-btn" data-project-id="${project.id}">
                    <span class="link-icon">📊</span>
                    Case Study
                </a>
            </div>
        </div>
    `;
    
    // Add click event for case study
    const caseStudyBtn = card.querySelector('.case-study-btn');
    caseStudyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showCaseStudy(project);
    });
    
    return card;
}

// Case Study Modal
function showCaseStudy(project) {
    const modal = document.createElement('div');
    modal.className = 'case-study-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>${project.title}</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="case-study-section">
                    <h3>🎯 Problem Statement</h3>
                    <p>${project.caseStudy.problem}</p>
                </div>
                <div class="case-study-section">
                    <h3>💡 Solution Approach</h3>
                    <p>${project.caseStudy.solution}</p>
                </div>
                <div class="case-study-section">
                    <h3>📊 Results & Impact</h3>
                    <p>${project.caseStudy.results}</p>
                </div>
                <div class="case-study-grid">
                    <div class="case-study-item">
                        <h4>⏱️ Timeline</h4>
                        <p>${project.caseStudy.timeline}</p>
                    </div>
                    <div class="case-study-item">
                        <h4>👥 Team</h4>
                        <p>${project.caseStudy.team}</p>
                    </div>
                </div>
                <div class="modal-actions">
                    <a href="${project.github}" class="btn btn-secondary" target="_blank">
                        <span class="btn-icon">🔗</span>
                        View Code
                    </a>
                    <a href="${project.demo}" class="btn btn-primary" target="_blank">
                        <span class="btn-icon">🚀</span>
                        Live Demo
                    </a>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles
    const modalStyles = `
        .case-study-modal {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 2000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
        }
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(5px);
        }
        .modal-content {
            position: relative;
            background: var(--bg-tertiary);
            border-radius: 20px;
            max-width: 800px;
            max-height: 90vh;
            overflow-y: auto;
            padding: 2rem;
            border: 1px solid var(--border-primary);
            box-shadow: var(--shadow-2xl);
        }
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2rem;
        }
        .modal-header h2 {
            font-family: 'Playfair Display', serif;
            font-size: 2rem;
            color: var(--text-primary);
        }
        .modal-close {
            background: none;
            border: none;
            font-size: 2rem;
            color: var(--text-secondary);
            cursor: pointer;
            padding: 0;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 10px;
            transition: all 0.3s ease;
        }
        .modal-close:hover {
            background: var(--bg-primary);
            color: var(--accent-primary);
        }
        .case-study-section {
            margin-bottom: 2rem;
        }
        .case-study-section h3 {
            font-family: 'Playfair Display', serif;
            font-size: 1.3rem;
            color: var(--accent-primary);
            margin-bottom: 1rem;
        }
        .case-study-section p {
            color: var(--text-secondary);
            line-height: 1.8;
        }
        .case-study-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 2rem;
            margin: 2rem 0;
        }
        .case-study-item {
            background: var(--bg-primary);
            padding: 1.5rem;
            border-radius: 12px;
            border: 1px solid var(--border-primary);
        }
        .case-study-item h4 {
            color: var(--accent-primary);
            margin-bottom: 0.5rem;
        }
        .case-study-item p {
            color: var(--text-secondary);
        }
        .modal-actions {
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin-top: 2rem;
        }
    `;
    
    // Add styles to head
    const styleSheet = document.createElement('style');
    styleSheet.textContent = modalStyles;
    document.head.appendChild(styleSheet);
    
    // Close modal events
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    function closeModal() {
        modal.style.opacity = '0';
        modal.style.transform = 'scale(0.9)';
        setTimeout(() => {
            document.body.removeChild(modal);
            document.head.removeChild(styleSheet);
        }, 300);
    }
    
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);
    
    // Show modal with animation
    modal.style.opacity = '0';
    modal.style.transform = 'scale(0.9)';
    modal.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    
    setTimeout(() => {
        modal.style.opacity = '1';
        modal.style.transform = 'scale(1)';
    }, 100);
    
    // Close on escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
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

// Stat Counters
function setupStatCounters() {
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Intersection Observer for Animations
function setupIntersectionObserver() {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
}

// Particle Effect for Hero Section
function initializeParticles() {
    const heroParticles = document.querySelector('.hero-particles');
    if (!heroParticles) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: var(--accent-primary);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.5 + 0.1};
            animation: float ${Math.random() * 10 + 10}s ease-in-out infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        heroParticles.appendChild(particle);
    }
    
    // Add particle animation
    const particleStyles = `
        @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            33% { transform: translateY(-20px) rotate(120deg); }
            66% { transform: translateY(10px) rotate(240deg); }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = particleStyles;
    document.head.appendChild(styleSheet);
}

// Contact Form
function setupContactForm() {
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading"></span> Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            console.log('Form submitted:', data);
            showNotification('Message sent successfully! I\'ll get back to you within 24 hours.', 'success');
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Add notification styles
    const notificationStyles = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--accent-primary);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: var(--shadow-xl);
            z-index: 1001;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 400px;
        }
        .notification.error {
            background: #EF4444;
        }
        .notification-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1rem;
        }
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            padding: 0;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 4px;
            transition: background 0.3s ease;
        }
        .notification-close:hover {
            background: rgba(255, 255, 255, 0.2);
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = notificationStyles;
    document.head.appendChild(styleSheet);
    
    // Show notification
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto close
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
            document.head.removeChild(styleSheet);
        }, 300);
    }, 5000);
    
    // Manual close
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
            document.head.removeChild(styleSheet);
        }, 300);
    });
}

// Event Listeners Setup
function setupEventListeners() {
    // Mobile menu
    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Theme toggle
    themeToggle.addEventListener('click', cycleTheme);
    
    // Smooth scroll
    setupSmoothScroll();
    
    // Contact form
    setupContactForm();
    
    // Close mobile menu on outside click
    document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeMobileMenu();
            // Close any open modals
            const modal = document.querySelector('.case-study-modal');
            if (modal) {
                const closeBtn = modal.querySelector('.modal-close');
                if (closeBtn) closeBtn.click();
            }
        }
    });
    
    // Add hover effects to project cards
    document.addEventListener('mouseover', function(e) {
        const projectCard = e.target.closest('.project-card');
        if (projectCard) {
            const overlay = projectCard.querySelector('.project-overlay');
            if (overlay) {
                overlay.style.opacity = '1';
            }
        }
    });
    
    document.addEventListener('mouseout', function(e) {
        const projectCard = e.target.closest('.project-card');
        if (projectCard) {
            const overlay = projectCard.querySelector('.project-overlay');
            if (overlay) {
                overlay.style.opacity = '0';
            }
        }
    });
}

// Performance Optimization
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

// Image Loading Optimization
function setupImageLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.addEventListener('load', function() {
                    this.style.transition = 'opacity 0.3s ease';
                    this.style.opacity = '1';
                });
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize image loading
setupImageLoading();

// Export for potential external use
window.PortfolioApp = {
    cycleTheme,
    renderProjects,
    showNotification,
    showCaseStudy
};

// Add loading complete indicator
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add loading complete styles
    const loadingStyles = `
        .loaded * {
            animation-play-state: running !important;
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = loadingStyles;
    document.head.appendChild(styleSheet);
});
