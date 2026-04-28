// External Image Loading with Safety Considerations

// Configuration for external image sources
const IMAGE_CONFIG = {
    // Allowed domains for external images (CORS-safe)
    allowedDomains: [
        'i.imgur.com',
        'images.unsplash.com',
        'images.pexels.com',
        'cdn.pixabay.com',
        'github.com',
        'raw.githubusercontent.com',
        'via.placeholder.com'
    ],
    
    // Fallback image for failed loads
    fallbackImage: 'https://via.placeholder.com/400x300/0F172A/10B981?text=Project+Image',
    
    // Image loading options
    loadingOptions: {
        loading: 'lazy',
        decoding: 'async',
        sizes: '(max-width: 768px) 280px, (max-width: 1024px) 300px, 340px'
    },
    
    // Cache settings
    cacheExpiry: 24 * 60 * 60 * 1000, // 24 hours
    retryAttempts: 2,
    retryDelay: 1000
};

// Image validation and safety checks
class ImageLoader {
    constructor(config = IMAGE_CONFIG) {
        this.config = config;
        this.cache = new Map();
        this.loadingPromises = new Map();
    }

    // Validate image URL for safety
    validateImageUrl(url) {
        try {
            const urlObj = new URL(url);
            const domain = urlObj.hostname;
            
            // Check if domain is in allowed list
            if (!this.config.allowedDomains.some(allowed => domain.includes(allowed))) {
                console.warn(`Image domain not in allowed list: ${domain}`);
                return false;
            }
            
            // Check for valid image extensions
            const validExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
            const extension = urlObj.pathname.toLowerCase().substring(urlObj.pathname.lastIndexOf('.'));
            
            if (!validExtensions.includes(extension) && !url.includes('placeholder.com')) {
                console.warn(`Invalid image extension: ${extension}`);
                return false;
            }
            
            return true;
        } catch (error) {
            console.error('Invalid URL format:', error);
            return false;
        }
    }

    // Check CORS headers (client-side validation)
    async checkCorsSupport(url) {
        return new Promise((resolve) => {
            const img = new Image();
            const timeout = setTimeout(() => {
                resolve(false);
            }, 3000);
            
            img.onload = () => {
                clearTimeout(timeout);
                resolve(true);
            };
            
            img.onerror = () => {
                clearTimeout(timeout);
                resolve(false);
            };
            
            img.crossOrigin = 'anonymous';
            img.src = url;
        });
    }

    // Load external image with fallback
    async loadImage(url, altText = 'Project image') {
        // Check cache first
        const cacheKey = url;
        if (this.cache.has(cacheKey)) {
            const cached = this.cache.get(cacheKey);
            if (Date.now() - cached.timestamp < this.config.cacheExpiry) {
                return cached.data;
            }
        }

        // Check if already loading
        if (this.loadingPromises.has(cacheKey)) {
            return this.loadingPromises.get(cacheKey);
        }

        // Validate URL
        if (!this.validateImageUrl(url)) {
            return this.createFallbackImage(altText);
        }

        // Create loading promise
        const loadingPromise = this.loadImageWithRetry(url, altText);
        this.loadingPromises.set(cacheKey, loadingPromise);

        try {
            const result = await loadingPromise;
            this.cache.set(cacheKey, {
                data: result,
                timestamp: Date.now()
            });
            return result;
        } catch (error) {
            console.error('Failed to load image:', error);
            return this.createFallbackImage(altText);
        } finally {
            this.loadingPromises.delete(cacheKey);
        }
    }

    // Load image with retry mechanism
    async loadImageWithRetry(url, altText, attempt = 1) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            const timeout = setTimeout(() => {
                if (attempt < this.config.retryAttempts) {
                    setTimeout(() => {
                        this.loadImageWithRetry(url, altText, attempt + 1)
                            .then(resolve)
                            .catch(reject);
                    }, this.config.retryDelay);
                } else {
                    reject(new Error('Image loading timeout'));
                }
            }, 5000);

            img.onload = () => {
                clearTimeout(timeout);
                resolve(this.createImageElement(url, altText));
            };

            img.onerror = () => {
                clearTimeout(timeout);
                if (attempt < this.config.retryAttempts) {
                    setTimeout(() => {
                        this.loadImageWithRetry(url, altText, attempt + 1)
                            .then(resolve)
                            .catch(reject);
                    }, this.config.retryDelay);
                } else {
                    reject(new Error('Image loading failed'));
                }
            };

            // Set image attributes
            img.crossOrigin = 'anonymous';
            img.loading = this.config.loadingOptions.loading;
            img.decoding = this.config.loadingOptions.decoding;
            img.sizes = this.config.loadingOptions.sizes;
            img.src = url;
        });
    }

    // Create image element with proper attributes
    createImageElement(url, altText) {
        const img = document.createElement('img');
        img.src = url;
        img.alt = altText;
        img.loading = this.config.loadingOptions.loading;
        img.decoding = this.config.loadingOptions.decoding;
        img.sizes = this.config.loadingOptions.sizes;
        img.style.cssText = `
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        `;
        return img;
    }

    // Create fallback image element
    createFallbackImage(altText) {
        const fallback = document.createElement('div');
        fallback.className = 'image-fallback';
        fallback.setAttribute('role', 'img');
        fallback.setAttribute('aria-label', altText);
        fallback.innerHTML = `
            <div class="fallback-content">
                <div class="fallback-icon">🖼️</div>
                <div class="fallback-text">Image Unavailable</div>
            </div>
        `;
        fallback.style.cssText = `
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, var(--bg-tertiary), var(--bg-secondary));
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--text-muted);
            font-size: 0.9rem;
            border-radius: 8px;
        `;
        return fallback;
    }

    // Batch load multiple images
    async loadImages(imageUrls) {
        const promises = imageUrls.map(({ url, alt }) => 
            this.loadImage(url, alt)
        );
        return Promise.allSettled(promises);
    }
}

// Usage example and integration
const imageLoader = new ImageLoader();

// Sample external image sources with proper attribution
const EXTERNAL_IMAGE_SOURCES = [
    {
        url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop',
        alt: 'Modern web application interface',
        attribution: 'Photo by Unsplash'
    },
    {
        url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?w=400&h=300&fit=crop',
        alt: 'Software development workspace',
        attribution: 'Photo by Pexels'
    },
    {
        url: 'https://i.imgur.com/example.jpg',
        alt: 'Project screenshot',
        attribution: 'Screenshot from project'
    },
    {
        url: 'https://via.placeholder.com/400x300/0F172A/10B981?text=Custom+Project',
        alt: 'Custom project placeholder',
        attribution: 'Generated placeholder'
    }
];

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ImageLoader, EXTERNAL_IMAGE_SOURCES, IMAGE_CONFIG };
} else {
    window.ImageLoader = ImageLoader;
    window.EXTERNAL_IMAGE_SOURCES = EXTERNAL_IMAGE_SOURCES;
    window.IMAGE_CONFIG = IMAGE_CONFIG;
}
