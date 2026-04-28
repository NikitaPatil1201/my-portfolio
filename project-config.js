// Configuration Snippet for Featured Projects
// Toggle animations, image sources, and layout options

// Global Configuration Object
const PROJECTS_CONFIG = {
    // Animation Settings
    animations: {
        enabled: true,
        type: 'hover-tilt', // Options: 'hover-tilt', 'pulse', 'micro-interactions', 'none'
        duration: 0.4,
        easing: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        staggerDelay: 150, // milliseconds between card animations
        entranceAnimation: 'fade-in' // Options: 'fade-in', 'slide-in-up', 'scale-in'
    },

    // Image Settings
    images: {
        source: 'external', // Options: 'external', 'local', 'mixed'
        external: {
            enabled: true,
            allowedDomains: [
                'i.imgur.com',
                'images.unsplash.com',
                'images.pexels.com',
                'cdn.pixabay.com',
                'github.com',
                'raw.githubusercontent.com',
                'via.placeholder.com'
            ],
            fallbackOnError: true,
            lazyLoading: true,
            cacheEnabled: true,
            cacheExpiry: 24 * 60 * 60 * 1000, // 24 hours
            retryAttempts: 2,
            retryDelay: 1000
        },
        local: {
            basePath: '/assets/images/projects/',
            fallbackImage: '/assets/images/project-fallback.jpg'
        }
    },

    // Layout Settings
    layout: {
        responsive: true,
        columns: {
            mobile: 1,      // < 768px
            tablet: 2,      // 768px - 1024px
            desktop: 3,     // 1024px - 1280px
            large: 4        // > 1280px
        },
        cardSize: {
            compact: true,        // Smaller cards
            aspectRatio: '4/5',   // width:height ratio
            maxWidth: '400px',
            minWidth: '280px',
            gap: '1.5rem'
        },
        grid: {
            autoFit: true,
            minMax: true,
            gap: '1.5rem'
        }
    },

    // Performance Settings
    performance: {
        lazyLoading: true,
        imageOptimization: true,
        debounceScroll: true,
        intersectionObserver: true,
        reducedMotion: true, // Respects user preferences
        placeholderFirst: true
    },

    // Accessibility Settings
    accessibility: {
        enabled: true,
        keyboardNavigation: true,
        screenReaderSupport: true,
        highContrast: true,
        reducedMotion: true,
        focusManagement: true,
        ariaLabels: true,
        skipLinks: true
    },

    // Theme Settings
    theme: {
        adaptive: true,        // Adapts to system theme
        customColors: {
            accent: '#10B981',
            accentHover: '#059669',
            background: '#0F172A',
            surface: '#1E293B',
            text: '#F8FAFC'
        }
    },

    // Interaction Settings
    interactions: {
        hoverEffects: true,
        clickFeedback: true,
        loadingStates: true,
        errorHandling: true,
        notifications: true,
        caseStudyModals: true
    }
};

// Configuration Helper Functions
class ProjectConfigManager {
    constructor(config = PROJECTS_CONFIG) {
        this.config = config;
        this.listeners = new Map();
    }

    // Toggle animations
    toggleAnimations(enabled = null) {
        if (enabled !== null) {
            this.config.animations.enabled = enabled;
        } else {
            this.config.animations.enabled = !this.config.animations.enabled;
        }
        
        this.notifyListeners('animations:changed', this.config.animations);
        this.saveToLocalStorage();
        return this.config.animations.enabled;
    }

    // Set animation type
    setAnimationType(type) {
        const validTypes = ['hover-tilt', 'pulse', 'micro-interactions', 'none'];
        if (validTypes.includes(type)) {
            this.config.animations.type = type;
            this.notifyListeners('animations:type-changed', type);
            this.saveToLocalStorage();
            return true;
        }
        return false;
    }

    // Toggle image source
    setImageSource(source) {
        const validSources = ['external', 'local', 'mixed'];
        if (validSources.includes(source)) {
            this.config.images.source = source;
            this.notifyListeners('images:source-changed', source);
            this.saveToLocalStorage();
            return true;
        }
        return false;
    }

    // Update layout columns
    updateLayoutColumns(breakpoint, columns) {
        if (this.config.layout.columns[breakpoint] !== undefined) {
            this.config.layout.columns[breakpoint] = columns;
            this.notifyListeners('layout:changed', this.config.layout.columns);
            this.saveToLocalStorage();
            return true;
        }
        return false;
    }

    // Toggle card size
    toggleCardSize(compact = null) {
        if (compact !== null) {
            this.config.layout.cardSize.compact = compact;
        } else {
            this.config.layout.cardSize.compact = !this.config.layout.cardSize.compact;
        }
        
        this.notifyListeners('layout:size-changed', this.config.layout.cardSize);
        this.saveToLocalStorage();
        return this.config.layout.cardSize.compact;
    }

    // Update theme colors
    updateThemeColors(colors) {
        this.config.theme.customColors = { ...this.config.theme.customColors, ...colors };
        this.notifyListeners('theme:changed', this.config.theme.customColors);
        this.saveToLocalStorage();
        return this.config.theme.customColors;
    }

    // Enable/disable features
    toggleFeature(feature, enabled = null) {
        if (this.config[feature] !== undefined) {
            if (enabled !== null) {
                this.config[feature].enabled = enabled;
            } else {
                this.config[feature].enabled = !this.config[feature].enabled;
            }
            
            this.notifyListeners(`${feature}:changed`, this.config[feature]);
            this.saveToLocalStorage();
            return this.config[feature].enabled;
        }
        return false;
    }

    // Get current configuration
    getConfig() {
        return { ...this.config };
    }

    // Reset to defaults
    resetToDefaults() {
        this.config = JSON.parse(JSON.stringify(PROJECTS_CONFIG));
        this.notifyListeners('config:reset', this.config);
        this.removeFromLocalStorage();
        return this.config;
    }

    // Event listener management
    addListener(event, callback) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event).push(callback);
    }

    removeListener(event, callback) {
        if (this.listeners.has(event)) {
            const callbacks = this.listeners.get(event);
            const index = callbacks.indexOf(callback);
            if (index > -1) {
                callbacks.splice(index, 1);
            }
        }
    }

    notifyListeners(event, data) {
        if (this.listeners.has(event)) {
            this.listeners.get(event).forEach(callback => {
                try {
                    callback(data);
                } catch (error) {
                    console.error(`Error in listener for ${event}:`, error);
                }
            });
        }
    }

    // Local storage management
    saveToLocalStorage() {
        try {
            localStorage.setItem('projects-config', JSON.stringify(this.config));
        } catch (error) {
            console.warn('Failed to save config to localStorage:', error);
        }
    }

    loadFromLocalStorage() {
        try {
            const saved = localStorage.getItem('projects-config');
            if (saved) {
                this.config = { ...this.config, ...JSON.parse(saved) };
                this.notifyListeners('config:loaded', this.config);
                return true;
            }
        } catch (error) {
            console.warn('Failed to load config from localStorage:', error);
        }
        return false;
    }

    removeFromLocalStorage() {
        try {
            localStorage.removeItem('projects-config');
        } catch (error) {
            console.warn('Failed to remove config from localStorage:', error);
        }
    }

    // Export/Import configuration
    exportConfig() {
        return JSON.stringify(this.config, null, 2);
    }

    importConfig(configString) {
        try {
            const imported = JSON.parse(configString);
            this.config = { ...this.config, ...imported };
            this.notifyListeners('config:imported', this.config);
            this.saveToLocalStorage();
            return true;
        } catch (error) {
            console.error('Failed to import config:', error);
            return false;
        }
    }
}

// Usage Examples and Quick Setup

// Initialize configuration manager
const configManager = new ProjectConfigManager();

// Load saved configuration
configManager.loadFromLocalStorage();

// Quick configuration functions for easy use
window.ProjectConfig = {
    // Animation controls
    enableAnimations: () => configManager.toggleAnimations(true),
    disableAnimations: () => configManager.toggleAnimations(false),
    setAnimationType: (type) => configManager.setAnimationType(type),
    
    // Layout controls
    setCompactCards: (compact) => configManager.toggleCardSize(compact),
    setColumns: (breakpoint, columns) => configManager.updateLayoutColumns(breakpoint, columns),
    
    // Image controls
    useExternalImages: () => configManager.setImageSource('external'),
    useLocalImages: () => configManager.setImageSource('local'),
    
    // Feature toggles
    enableAccessibility: () => configManager.toggleFeature('accessibility', true),
    disableAccessibility: () => configManager.toggleFeature('accessibility', false),
    
    // Theme controls
    updateColors: (colors) => configManager.updateThemeColors(colors),
    
    // Configuration management
    reset: () => configManager.resetToDefaults(),
    export: () => configManager.exportConfig(),
    import: (config) => configManager.importConfig(config),
    getCurrent: () => configManager.getConfig(),
    
    // Event listeners
    onChange: (event, callback) => configManager.addListener(event, callback),
    
    // Direct access to manager
    manager: configManager
};

// Example usage:
// ProjectConfig.disableAnimations();
// ProjectConfig.setCompactCards(true);
// ProjectConfig.useExternalImages();
// ProjectConfig.updateColors({ accent: '#ff6600' });

// Listen for configuration changes
ProjectConfig.onChange('animations:changed', (animations) => {
    console.log('Animations changed:', animations);
});

ProjectConfig.onChange('layout:changed', (layout) => {
    console.log('Layout changed:', layout);
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ProjectConfigManager, PROJECTS_CONFIG, ProjectConfig };
} else {
    window.ProjectConfigManager = ProjectConfigManager;
    window.PROJECTS_CONFIG = PROJECTS_CONFIG;
}
