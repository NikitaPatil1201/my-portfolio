// Advanced Theme Manager - Multi-Theme System
// Supports: Minimal Blue, Luxury Beige, Dark Glass, Purple

class AdvancedThemeManager {
    constructor() {
        this.themes = {
            'minimal-blue': {
                name: 'Minimal Elegant Blue',
                icon: '💙',
                description: 'Clean professional design'
            },
            'luxury-beige': {
                name: 'Luxury Editorial Beige',
                icon: '🏛️',
                description: 'Premium high-end design'
            },
            'dark-glass': {
                name: 'Dark Premium Glass',
                icon: '🌃',
                description: 'Modern glassmorphism'
            },
            'purple': {
                name: 'Purple Theme',
                icon: '🌸',
                description: 'Elegant purple design'
            }
        };
        
        this.themeOrder = ['minimal-blue', 'luxury-beige', 'dark-glass', 'purple'];
        this.currentTheme = localStorage.getItem('portfolio-theme') || 'minimal-blue';
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.setupEventListeners();
        this.setupScrollEffects();
        this.setupAnimations();
        this.createThemeSelector();
    }

    applyTheme(theme) {
        // Remove all theme classes
        document.body.removeAttribute('data-theme');
        
        // Apply new theme
        document.body.setAttribute('data-theme', theme);
        this.currentTheme = theme;
        localStorage.setItem('portfolio-theme', theme);
        
        // Update theme selector
        this.updateThemeSelector(theme);
        
        // Add transition effect
        document.body.style.transition = 'background-color 0.4s ease, color 0.4s ease, border-color 0.4s ease';
        
        // Update theme icon
        this.updateThemeIcon(theme);
        
        console.log(`Applied theme: ${theme} - ${this.themes[theme].name}`);
    }

    updateThemeIcon(theme) {
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = this.themes[theme].icon;
            themeIcon.style.transform = 'scale(0.8) rotate(360deg)';
            setTimeout(() => {
                themeIcon.style.transform = 'scale(1) rotate(0deg)';
            }, 300);
        }
    }

    cycleTheme() {
        const currentIndex = this.themeOrder.indexOf(this.currentTheme);
        const nextIndex = (currentIndex + 1) % this.themeOrder.length;
        const nextTheme = this.themeOrder[nextIndex];
        
        this.applyTheme(nextTheme);
    }

    createThemeSelector() {
        // Create theme selector dropdown
        const selector = document.createElement('div');
        selector.className = 'theme-selector';
        selector.innerHTML = `
            <div class="theme-selector-header">
                <span class="theme-current-icon">${this.themes[this.currentTheme].icon}</span>
                <span class="theme-current-name">${this.themes[this.currentTheme].name}</span>
                <button class="theme-dropdown-btn" aria-label="Open theme selector">
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor">
                        <path d="M2 2L6 6l4 4 4-4 4-4-4zm0 0l4 4 4-4 4-4-4z"/>
                    </svg>
                </button>
            </div>
            <div class="theme-dropdown-menu">
                ${this.themeOrder.map(theme => `
                    <button class="theme-option" data-theme="${theme}">
                        <span class="theme-option-icon">${this.themes[theme].icon}</span>
                        <div class="theme-option-info">
                            <span class="theme-option-name">${this.themes[theme].name}</span>
                            <span class="theme-option-desc">${this.themes[theme].description}</span>
                        </div>
                    </button>
                `).join('')}
            </div>
        `;

        // Insert after theme toggle button
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.parentNode.insertBefore(selector, themeToggle.nextSibling);
        }

        this.setupThemeSelectorEvents();
    }

    updateThemeSelector(theme) {
        const currentIcon = document.querySelector('.theme-current-icon');
        const currentName = document.querySelector('.theme-current-name');
        
        if (currentIcon) currentIcon.textContent = this.themes[theme].icon;
        if (currentName) currentName.textContent = this.themes[theme].name;
    }

    setupThemeSelectorEvents() {
        const dropdownBtn = document.querySelector('.theme-dropdown-btn');
        const dropdownMenu = document.querySelector('.theme-dropdown-menu');
        const themeOptions = document.querySelectorAll('.theme-option');

        // Toggle dropdown
        dropdownBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdownMenu.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.theme-selector')) {
                dropdownMenu.classList.remove('active');
            }
        });

        // Theme selection
        themeOptions.forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                const theme = option.dataset.theme;
                this.applyTheme(theme);
                dropdownMenu.classList.remove('active');
            });
        });
    }

    setupEventListeners() {
        // Enhanced navigation
        this.setupNavigation();
        
        // Button interactions
        this.setupButtonInteractions();
        
        // Mobile menu
        this.setupMobileMenu();
        
        // Keyboard shortcuts
        this.setupKeyboardShortcuts();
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
            // Enhanced ripple effect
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
                    background: rgba(255, 255, 255, 0.4);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple 0.8s ease-out;
                    pointer-events: none;
                `;
                
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 800);
            });
            
            // Enhanced hover effects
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

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + Shift + T for theme cycling
            if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
                e.preventDefault();
                this.cycleTheme();
            }
            
            // Escape to close mobile menu
            if (e.key === 'Escape') {
                this.closeMobileMenu();
                
                // Close theme selector
                const dropdownMenu = document.querySelector('.theme-dropdown-menu');
                if (dropdownMenu) {
                    dropdownMenu.classList.remove('active');
                }
            }
        });
    }

    setupScrollEffects() {
        const navbar = document.querySelector('.navbar');
        let lastScroll = 0;
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            // Enhanced navbar effects based on theme
            if (this.currentTheme === 'dark-glass') {
                if (currentScroll > 50) {
                    navbar.style.background = 'rgba(17, 24, 39, 0.95)';
                    navbar.style.boxShadow = '0 8px 32px rgba(59, 130, 246, 0.2)';
                } else {
                    navbar.style.background = 'rgba(17, 24, 39, 0.8)';
                    navbar.style.boxShadow = '0 4px 20px rgba(59, 130, 246, 0.15)';
                }
            } else {
                // Default scroll effects for other themes
                if (currentScroll > 50) {
                    navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
                } else {
                    navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.05)';
                }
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

    // Public API
    getAvailableThemes() {
        return this.themeOrder.map(theme => ({
            id: theme,
            ...this.themes[theme]
        }));
    }

    getCurrentTheme() {
        return this.currentTheme;
    }

    setTheme(theme) {
        if (this.themes[theme]) {
            this.applyTheme(theme);
        } else {
            console.warn(`Theme "${theme}" not found`);
        }
    }
}

// Add theme selector styles
const themeSelectorCSS = `
.theme-selector {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    margin-left: 1rem;
}

.theme-selector-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background: var(--surface-overlay, rgba(0, 0, 0, 0.1));
    border: 1px solid var(--border-primary, #E2E8F0);
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.theme-selector-header:hover {
    background: var(--surface-overlay, rgba(0, 0, 0, 0.15));
}

.theme-current-icon {
    font-size: 1.2rem;
}

.theme-current-name {
    font-size: 0.9rem;
    font-weight: 500;
    color: var(--text-secondary, #64748B);
}

.theme-dropdown-btn {
    background: none;
    border: none;
    padding: 0.25rem;
    cursor: pointer;
    color: var(--text-secondary, #64748B);
    transition: transform 0.3s ease;
}

.theme-dropdown-btn:hover {
    transform: scale(1.1);
}

.theme-dropdown-menu {
    position: absolute;
    top: 100%;
    right: 0;
    background: var(--surface-primary, #FFFFFF);
    border: 1px solid var(--border-primary, #E2E8F0);
    border-radius: 12px;
    box-shadow: var(--shadow-lg);
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: all 0.3s ease;
    min-width: 280px;
    z-index: 1001;
}

.theme-dropdown-menu.active {
    opacity: 1;
    visibility: visible;
    transform: translateY(0.5rem);
}

.theme-option {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    background: none;
    border: none;
    width: 100%;
    text-align: left;
    cursor: pointer;
    transition: background 0.2s ease;
}

.theme-option:hover {
    background: var(--surface-overlay, rgba(0, 0, 0, 0.05));
}

.theme-option.active {
    background: var(--accent-primary, #2563EB);
    color: var(--bg-primary, #F8FAFC);
}

.theme-option-icon {
    font-size: 1.5rem;
}

.theme-option-info {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
}

.theme-option-name {
    font-weight: 600;
    color: var(--text-primary, #0F172A);
    margin-bottom: 0.25rem;
}

.theme-option-desc {
    font-size: 0.8rem;
    color: var(--text-secondary, #64748B);
}

@keyframes ripple {
    to {
        transform: scale(4);
        opacity: 0;
    }
}

@media (max-width: 768px) {
    .theme-selector {
        margin-left: 0.5rem;
    }
    
    .theme-dropdown-menu {
        right: -1rem;
        min-width: 250px;
    }
    
    .theme-option {
        padding: 0.5rem 0.75rem;
    }
    
    .theme-option-info {
        gap: 0.15rem;
    }
}
`;

// Inject theme selector CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = themeSelectorCSS;
document.head.appendChild(styleSheet);

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.themeManager = new AdvancedThemeManager();
    
    console.log('Advanced Theme Manager initialized');
    console.log('Available themes:', window.themeManager.getAvailableThemes());
    console.log('Current theme:', window.themeManager.getCurrentTheme());
    
    // Show keyboard shortcut hint
    setTimeout(() => {
        const hint = document.createElement('div');
        hint.className = 'keyboard-hint';
        hint.innerHTML = '💡 Press <kbd>Ctrl+Shift+T</kbd> to cycle themes';
        hint.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--surface-primary, #FFFFFF);
            color: var(--text-secondary, #64748B);
            padding: 0.5rem 1rem;
            border-radius: 8px;
            box-shadow: var(--shadow-md);
            font-size: 0.85rem;
            z-index: 1000;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.3s ease;
        `;
        
        document.body.appendChild(hint);
        
        setTimeout(() => {
            hint.style.opacity = '1';
            hint.style.transform = 'translateY(0)';
        }, 2000);
        
        setTimeout(() => {
            hint.style.opacity = '0';
            setTimeout(() => hint.remove(), 300);
        }, 5000);
    }, 1000);
});

// Export for external use
window.AdvancedThemeManager = AdvancedThemeManager;
