// Enhanced Projects JavaScript with External Image Loading

// Enhanced project data with external images
const enhancedProjects = [
    {
        id: 1,
        title: "E-Commerce Platform Revolution",
        description: "A comprehensive e-commerce solution that increased conversion rates by 45% through innovative UX design and scalable architecture.",
        image: {
            url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop&auto=format",
            alt: "Modern e-commerce platform interface with product grid",
            fallback: "https://via.placeholder.com/400x300/0F172A/10B981?text=E-Commerce+Platform"
        },
        tags: ["React", "Node.js", "MongoDB", "Microservices"],
        github: "https://github.com/yourusername/ecommerce-platform",
        demo: "https://ecommerce-demo.com",
        caseStudy: {
            problem: "Client needed scalable e-commerce platform",
            solution: "Microservices architecture with React frontend",
            results: "45% increase in conversion rates"
        }
    },
    {
        id: 2,
        title: "AI-Powered Analytics Dashboard",
        description: "Real-time analytics dashboard with machine learning insights that processes 1M+ data points daily.",
        image: {
            url: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?w=400&h=300&fit=crop&auto=format",
            alt: "Analytics dashboard with charts and data visualization",
            fallback: "https://via.placeholder.com/400x300/0F172A/F97316?text=Analytics+Dashboard"
        },
        tags: ["Vue.js", "Python", "TensorFlow", "PostgreSQL"],
        github: "https://github.com/yourusername/analytics-dashboard",
        demo: "https://analytics-demo.com",
        caseStudy: {
            problem: "Enterprise needed real-time insights",
            solution: "Python-based ML pipeline with Vue.js dashboard",
            results: "80% reduction in analysis time"
        }
    },
    {
        id: 3,
        title: "Collaborative Project Management",
        description: "Real-time collaboration platform with video conferencing and AI-powered task prioritization.",
        image: {
            url: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop&auto=format",
            alt: "Project management interface with team collaboration features",
            fallback: "https://via.placeholder.com/400x300/0F172A/3B82F6?text=Project+Management"
        },
        tags: ["Next.js", "TypeScript", "WebRTC", "Socket.io"],
        github: "https://github.com/yourusername/project-management",
        demo: "https://project-demo.com",
        caseStudy: {
            problem: "Remote teams needed seamless collaboration",
            solution: "WebRTC for video calls, Socket.io for real-time updates",
            results: "50K+ active teams, 95% satisfaction"
        }
    },
    {
        id: 4,
        title: "Healthcare Management System",
        description: "HIPAA-compliant healthcare system with patient records and telemedicine capabilities.",
        image: {
            url: "https://images.pexels.com/photos/4109736/pexels-photo-4109736.jpeg?w=400&h=300&fit=crop&auto=format",
            alt: "Healthcare management system interface with patient records",
            fallback: "https://via.placeholder.com/400x300/0F172A/10B981?text=Healthcare+System"
        },
        tags: ["React", "Node.js", "PostgreSQL", "HIPAA"],
        github: "https://github.com/yourusername/healthcare-system",
        demo: "https://healthcare-demo.com",
        caseStudy: {
            problem: "Medical practices needed secure patient management",
            solution: "HIPAA-compliant system with encrypted PostgreSQL",
            results: "200+ medical practices, zero security breaches"
        }
    },
    {
        id: 5,
        title: "Social Learning Platform",
        description: "Interactive educational platform with gamification and AI-powered personalized learning paths.",
        image: {
            url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop&auto=format",
            alt: "Educational platform with gamification elements and learning paths",
            fallback: "https://via.placeholder.com/400x300/0F172A/F97316?text=Learning+Platform"
        },
        tags: ["Angular", "Node.js", "MongoDB", "AI/ML"],
        github: "https://github.com/yourusername/learning-platform",
        demo: "https://learning-demo.com",
        caseStudy: {
            problem: "Educational institution needed engaging online learning",
            solution: "Gamification mechanics with AI recommendations",
            results: "100K+ learners, 85% completion rate"
        }
    },
    {
        id: 6,
        title: "IoT Smart Home Dashboard",
        description: "Comprehensive IoT management platform for smart home devices with real-time monitoring.",
        image: {
            url: "https://images.pexels.com/photos/7991127/pexels-photo-7991127.jpeg?w=400&h=300&fit=crop&auto=format",
            alt: "Smart home IoT dashboard with device controls and monitoring",
            fallback: "https://via.placeholder.com/400x300/0F172A/3B82F6?text=Smart+Home+IoT"
        },
        tags: ["React", "Node.js", "MQTT", "Raspberry Pi"],
        github: "https://github.com/yourusername/smart-home-iot",
        demo: "https://smarthome-demo.com",
        caseStudy: {
            problem: "Homeowners needed unified smart home control",
            solution: "MQTT-based communication with React dashboard",
            results: "10K+ devices managed, 30% energy savings"
        }
    }
];

// Configuration for animations and features
const PROJECT_CONFIG = {
    animations: {
        enabled: true,
        type: 'hover-tilt', // Options: 'hover-tilt', 'pulse', 'micro-interactions'
        duration: 0.4,
        easing: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    },
    images: {
        external: true,
        fallbackOnError: true,
        lazyLoading: true,
        cacheEnabled: true
    },
    layout: {
        columns: {
            mobile: 1,
            tablet: 2,
            desktop: 3,
            large: 4
        },
        cardSize: {
            compact: true, // Smaller cards
            aspectRatio: '4/5'
        }
    }
};

// Enhanced Projects Manager
class EnhancedProjectsManager {
    constructor(config = PROJECT_CONFIG) {
        this.config = config;
        this.imageLoader = new ImageLoader();
        this.projectsContainer = document.getElementById('projects-container');
        this.loadingContainer = document.getElementById('projects-loading');
        this.template = document.getElementById('project-card-template');
        
        this.init();
    }

    async init() {
        if (!this.projectsContainer || !this.template) {
            console.error('Required elements not found');
            return;
        }

        await this.renderProjects();
        this.setupEventListeners();
        this.setupAccessibility();
    }

    // Render enhanced projects with external images
    async renderProjects() {
        this.showLoading(true);

        try {
            // Clear existing content
            this.projectsContainer.innerHTML = '';

            // Render each project with staggered animation
            for (let i = 0; i < enhancedProjects.length; i++) {
                const project = enhancedProjects[i];
                const cardElement = await this.createProjectCard(project, i);
                this.projectsContainer.appendChild(cardElement);
                
                // Staggered entrance animation
                if (this.config.animations.enabled) {
                    setTimeout(() => {
                        cardElement.classList.add('visible');
                    }, i * 150);
                }
            }
        } catch (error) {
            console.error('Error rendering projects:', error);
            this.showError('Failed to load projects. Please try again later.');
        } finally {
            this.showLoading(false);
        }
    }

    // Create enhanced project card with external image
    async createProjectCard(project, index) {
        const card = this.template.content.cloneNode(true).firstElementChild;
        
        // Set card attributes
        card.setAttribute('data-project-id', project.id);
        card.setAttribute('aria-labelledby', `project-title-${project.id}`);
        
        // Add animation classes
        if (this.config.animations.enabled) {
            card.classList.add('project-card', 'fade-in');
            card.style.animationDelay = `${index * 0.15}s`;
        }

        // Load external image
        const imageContainer = card.querySelector('#project-image-container');
        await this.loadProjectImage(imageContainer, project.image, project.title);

        // Set project content
        card.querySelector('#project-title').textContent = project.title;
        card.querySelector('#project-title').id = `project-title-${project.id}`;
        
        card.querySelector('#project-description').textContent = project.description;
        card.querySelector('#project-description').id = `project-description-${project.id}`;

        // Render tags
        const tagsContainer = card.querySelector('#project-tags');
        project.tags.forEach(tag => {
            const tagElement = document.createElement('span');
            tagElement.className = 'project-tag';
            tagElement.textContent = tag;
            tagsContainer.appendChild(tagElement);
        });

        // Set links
        this.setupProjectLinks(card, project);

        return card;
    }

    // Load project image with fallback
    async loadProjectImage(container, imageData, projectTitle) {
        container.classList.add('loading');

        try {
            const imageElement = await this.imageLoader.loadImage(
                imageData.url, 
                imageData.alt || projectTitle
            );
            
            container.innerHTML = '';
            container.appendChild(imageElement);
            container.classList.remove('loading');
            container.classList.add('loaded');
        } catch (error) {
            console.warn('Failed to load external image, using fallback:', error);
            
            // Use fallback image
            const fallbackImage = this.imageLoader.createFallbackImage(imageData.alt || projectTitle);
            container.innerHTML = '';
            container.appendChild(fallbackImage);
            container.classList.remove('loading');
            container.classList.add('fallback');
        }
    }

    // Setup project links with proper attributes
    setupProjectLinks(card, project) {
        const githubLink = card.querySelector('#github-link');
        const demoLink = card.querySelector('#demo-link');
        const caseStudyLink = card.querySelector('#case-study-link');

        // GitHub link
        if (project.github) {
            githubLink.href = project.github;
            githubLink.setAttribute('aria-label', `View ${project.title} source code on GitHub`);
        } else {
            githubLink.style.display = 'none';
        }

        // Demo link
        if (project.demo) {
            demoLink.href = project.demo;
            demoLink.setAttribute('aria-label', `View live demo of ${project.title}`);
        } else {
            demoLink.style.display = 'none';
        }

        // Case study link
        caseStudyLink.addEventListener('click', (e) => {
            e.preventDefault();
            this.showCaseStudy(project);
        });
        caseStudyLink.setAttribute('aria-label', `View detailed case study for ${project.title}`);
    }

    // Show case study modal
    showCaseStudy(project) {
        // Create modal with project details
        const modal = document.createElement('div');
        modal.className = 'case-study-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', `modal-title-${project.id}`);
        
        modal.innerHTML = `
            <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h2 id="modal-title-${project.id}">${project.title}</h2>
                    <button class="modal-close" onclick="this.closest('.case-study-modal').remove()" aria-label="Close modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="case-study-section">
                        <h3>Problem</h3>
                        <p>${project.caseStudy.problem}</p>
                    </div>
                    <div class="case-study-section">
                        <h3>Solution</h3>
                        <p>${project.caseStudy.solution}</p>
                    </div>
                    <div class="case-study-section">
                        <h3>Results</h3>
                        <p>${project.caseStudy.results}</p>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        
        // Focus management
        const closeButton = modal.querySelector('.modal-close');
        closeButton.focus();

        // Close on escape
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    }

    // Setup event listeners
    setupEventListeners() {
        // Keyboard navigation for project cards
        this.projectsContainer.addEventListener('keydown', (e) => {
            const card = e.target.closest('.project-card');
            if (!card) return;

            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                // Trigger case study
                const caseStudyLink = card.querySelector('#case-study-link');
                if (caseStudyLink) {
                    caseStudyLink.click();
                }
            }
        });

        // Hover effects enhancement
        this.projectsContainer.addEventListener('mouseenter', (e) => {
            const card = e.target.closest('.project-card');
            if (card && this.config.animations.enabled) {
                this.addHoverEffect(card);
            }
        }, true);

        this.projectsContainer.addEventListener('mouseleave', (e) => {
            const card = e.target.closest('.project-card');
            if (card && this.config.animations.enabled) {
                this.removeHoverEffect(card);
            }
        }, true);
    }

    // Add hover effect based on configuration
    addHoverEffect(card) {
        const animationType = this.config.animations.type;
        
        switch (animationType) {
            case 'hover-tilt':
                card.style.transform = 'translateY(-8px) rotateX(2deg) rotateY(-2deg)';
                break;
            case 'pulse':
                card.classList.add('pulse-animation');
                break;
            case 'micro-interactions':
                this.addMicroInteractions(card);
                break;
        }
    }

    // Remove hover effect
    removeHoverEffect(card) {
        card.style.transform = '';
        card.classList.remove('pulse-animation');
        this.removeMicroInteractions(card);
    }

    // Add micro-interactions
    addMicroInteractions(card) {
        const title = card.querySelector('.project-title');
        const tags = card.querySelectorAll('.project-tag');
        const links = card.querySelectorAll('.project-link');
        
        title.style.transform = 'translateY(-2px)';
        tags.forEach((tag, index) => {
            tag.style.transform = `scale(1.05)`;
            tag.style.transitionDelay = `${index * 0.05}s`;
        });
        links.forEach((link, index) => {
            link.style.transform = 'translateX(2px)';
            link.style.transitionDelay = `${index * 0.05}s`;
        });
    }

    // Remove micro-interactions
    removeMicroInteractions(card) {
        const title = card.querySelector('.project-title');
        const tags = card.querySelectorAll('.project-tag');
        const links = card.querySelectorAll('.project-link');
        
        title.style.transform = '';
        tags.forEach(tag => tag.style.transform = '');
        links.forEach(link => link.style.transform = '');
    }

    // Setup accessibility features
    setupAccessibility() {
        // Add ARIA labels for screen readers
        const cards = this.projectsContainer.querySelectorAll('.project-card');
        cards.forEach(card => {
            const projectId = card.getAttribute('data-project-id');
            card.setAttribute('role', 'article');
            card.setAttribute('tabindex', '0');
            
            // Add keyboard navigation hint
            card.setAttribute('title', 'Press Enter or Space to view case study');
        });

        // Announce loading state for screen readers
        this.announceToScreenReader('Projects loaded successfully');
    }

    // Show/hide loading state
    showLoading(show) {
        if (this.loadingContainer) {
            this.loadingContainer.style.display = show ? 'block' : 'none';
            if (show) {
                this.announceToScreenReader('Loading projects...');
            }
        }
    }

    // Show error message
    showError(message) {
        const errorElement = document.createElement('div');
        errorElement.className = 'projects-error';
        errorElement.innerHTML = `
            <div class="error-icon">⚠️</div>
            <p>${message}</p>
            <button onclick="location.reload()" class="btn btn-secondary">Retry</button>
        `;
        this.projectsContainer.appendChild(errorElement);
    }

    // Announce to screen readers
    announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }

    // Configuration methods
    toggleAnimations(enabled) {
        this.config.animations.enabled = enabled;
        this.renderProjects(); // Re-render with new settings
    }

    setAnimationType(type) {
        this.config.animations.type = type;
    }

    updateLayout(columns) {
        this.config.layout.columns = { ...this.config.layout.columns, ...columns };
        // Update CSS grid template columns
        this.projectsContainer.style.gridTemplateColumns = `repeat(auto-fit, minmax(${columns.mobile * 280}px, 1fr))`;
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Check if ImageLoader is available
    if (typeof ImageLoader !== 'undefined') {
        window.enhancedProjects = new EnhancedProjectsManager();
    } else {
        console.error('ImageLoader not found. Please include image-loader.js first.');
    }
});

// Export for global access
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { EnhancedProjectsManager, enhancedProjects, PROJECT_CONFIG };
} else {
    window.EnhancedProjectsManager = EnhancedProjectsManager;
    window.enhancedProjects = enhancedProjects;
    window.PROJECT_CONFIG = PROJECT_CONFIG;
}
