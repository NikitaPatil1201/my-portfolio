// UI Enhancements JavaScript - Enhanced Theme Management & Interactions

// Enhanced Theme Manager
class UIEnhancementManager {
    constructor() {
        this.currentTheme = localStorage.getItem('portfolio-theme') || 'purple';
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.setupEventListeners();
        this.setupScrollEffects();
        this.setupAnimations();
    }

    applyTheme(theme) {
        document.body.setAttribute('data-theme', theme);
        this.currentTheme = theme;
        localStorage.setItem('portfolio-theme', theme);
        this.updateThemeIcon(theme);
        
        // Add transition effect
        document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        
        console.log(`Applied theme: ${theme}`);
    }

    updateThemeIcon(theme) {
        const themeIcon = document.querySelector('.theme-icon');
        const icons = {
            dark: '🌙',
            light: '☀️',
            purple: '🌸',
            green: '🍃'
        };
        
        if (themeIcon) {
            themeIcon.textContent = icons[theme] || icons.green;
            themeIcon.style.transform = 'scale(0.8)';
            setTimeout(() => {
                themeIcon.style.transform = 'scale(1)';
            }, 200);
        }
    }

    cycleTheme() {
        const themes = ['dark', 'light', 'purple', 'green'];
        const currentIndex = themes.indexOf(this.currentTheme);
        const nextTheme = themes[(currentIndex + 1) % themes.length];
        
        this.applyTheme(nextTheme);
    }

    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.cycleTheme());
        }

        // Enhanced navigation
        this.setupNavigation();
        
        // Button interactions
        this.setupButtonInteractions();
        
        // Mobile menu
        this.setupMobileMenu();
    }

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('.navbar').offsetHeight;
                    const offsetTop = targetSection.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Update active state
                    navLinks.forEach(navLink => navLink.classList.remove('active'));
                    link.classList.add('active');
                    
                    // Close mobile menu
                    this.closeMobileMenu();
                }
            });
        });

        // Update active nav on scroll
        this.setupScrollActiveNav();
    }

    setupScrollActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        window.addEventListener('scroll', () => {
            let currentSection = '';
            const headerHeight = document.querySelector('.navbar').offsetHeight;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - headerHeight - 100;
                const sectionHeight = section.clientHeight;
                
                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                    currentSection = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSection}`) {
                    link.classList.add('active');
                }
            });
        });
    }

    setupButtonInteractions() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            // Ripple effect
            button.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple 0.6s ease-out;
                    pointer-events: none;
                `;
                
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
            
            // Hover sound effect (optional)
            button.addEventListener('mouseenter', () => {
                this.style.transform = 'translateY(-2px) scale(1.02)';
            });
            
            button.addEventListener('mouseleave', () => {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    setupMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
            
            // Close menu on outside click
            document.addEventListener('click', (e) => {
                if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                    this.closeMobileMenu();
                }
            });
        }
    }

    closeMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }

    setupScrollEffects() {
        const navbar = document.querySelector('.navbar');
        let lastScroll = 0;
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            // Enhanced navbar effects
            if (currentScroll > 50) {
                navbar.style.background = 'linear-gradient(135deg, rgba(26, 31, 35, 0.98) 0%, rgba(34, 211, 160, 0.15) 100%)';
                navbar.style.boxShadow = '0 8px 32px rgba(34, 211, 160, 0.2)';
            } else {
                navbar.style.background = 'linear-gradient(135deg, rgba(26, 31, 35, 0.95) 0%, rgba(34, 211, 160, 0.1) 100%)';
                navbar.style.boxShadow = '0 4px 20px rgba(34, 211, 160, 0.15)';
            }
            
            lastScroll = currentScroll;
        });
    }

    setupAnimations() {
        // Hero content animation
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.opacity = '0';
            heroContent.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                heroContent.style.transition = 'opacity 1s ease, transform 1s ease';
                heroContent.style.opacity = '1';
                heroContent.style.transform = 'translateY(0)';
            }, 300);
        }

        // Staggered animations for stats
        const stats = document.querySelectorAll('.stat-item');
        stats.forEach((stat, index) => {
            stat.style.opacity = '0';
            stat.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                stat.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                stat.style.opacity = '1';
                stat.style.transform = 'translateY(0)';
            }, 1000 + (index * 200));
        });

        // Button animations
        const buttons = document.querySelectorAll('.hero-actions .btn');
        buttons.forEach((button, index) => {
            button.style.opacity = '0';
            button.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                button.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                button.style.opacity = '1';
                button.style.transform = 'translateY(0)';
            }, 1500 + (index * 150));
        });
    }

    // Accessibility enhancements
    setupAccessibility() {
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });
        
        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-navigation');
        });

        // Focus indicators
        const focusableElements = document.querySelectorAll('a, button, input, textarea, select');
        focusableElements.forEach(element => {
            element.addEventListener('focus', () => {
                element.classList.add('focused');
            });
            
            element.addEventListener('blur', () => {
                element.classList.remove('focused');
            });
        });
    }
}

// Add ripple animation CSS
const rippleCSS = `
@keyframes ripple {
    to {
        transform: scale(4);
        opacity: 0;
    }
}

.keyboard-navigation *:focus {
    outline: 3px solid var(--green-primary) !important;
    outline-offset: 2px !important;
}

.focused {
    outline: 3px solid var(--green-primary) !important;
    outline-offset: 2px !important;
}
`;

// Inject ripple CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = rippleCSS;
document.head.appendChild(styleSheet);

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.uiManager = new UIEnhancementManager();
    
    // Set initial theme to green for better visual appeal
    if (!localStorage.getItem('portfolio-theme')) {
        window.uiManager.applyTheme('green');
    }
    
    console.log('UI Enhancements initialized successfully');
});

// Export for external use
window.UIEnhancementManager = UIEnhancementManager;
