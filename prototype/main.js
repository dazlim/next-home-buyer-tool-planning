// Main.js - General page interactions and utilities
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
    initializeFAQ();
    initializeSmoothScrolling();
    initializePageTracking();
});

// =============================================================================
// FAQ Accordion
// =============================================================================

function initializeFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const wasActive = faqItem.classList.contains('active');
            
            // Close all FAQs
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Open clicked FAQ if it wasn't already open
            if (!wasActive) {
                faqItem.classList.add('active');
                
                // Track FAQ interaction
                if (typeof trackEvent === 'function') {
                    trackEvent('faq_opened', {
                        question: this.textContent.trim()
                    });
                }
            }
        });
    });
}

// =============================================================================
// Smooth Scrolling for Anchor Links
// =============================================================================

function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Don't prevent default for empty hrefs
            if (href === '#' || href === '') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// =============================================================================
// Page Analytics
// =============================================================================

function initializePageTracking() {
    // Track page load
    if (typeof trackEvent === 'function') {
        trackEvent('page_loaded', {
            page: 'next_home_buyer',
            timestamp: new Date().toISOString()
        });
    }
    
    // Track scroll depth
    let maxScrollDepth = 0;
    let scrollTrackingTimeout;
    
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTrackingTimeout);
        
        scrollTrackingTimeout = setTimeout(() => {
            const scrollPercentage = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight * 100;
            
            // Track milestones: 25%, 50%, 75%, 100%
            if (scrollPercentage > maxScrollDepth) {
                maxScrollDepth = scrollPercentage;
                
                if (maxScrollDepth >= 25 && maxScrollDepth < 26) {
                    trackScrollMilestone(25);
                } else if (maxScrollDepth >= 50 && maxScrollDepth < 51) {
                    trackScrollMilestone(50);
                } else if (maxScrollDepth >= 75 && maxScrollDepth < 76) {
                    trackScrollMilestone(75);
                } else if (maxScrollDepth >= 99) {
                    trackScrollMilestone(100);
                }
            }
        }, 150);
    });
    
    // Track time on page
    const pageLoadTime = Date.now();
    
    // Track before page unload
    window.addEventListener('beforeunload', function() {
        const timeOnPage = Math.round((Date.now() - pageLoadTime) / 1000);
        
        if (typeof trackEvent === 'function') {
            trackEvent('page_exit', {
                timeOnPage: timeOnPage,
                maxScrollDepth: Math.round(maxScrollDepth)
            });
        }
    });
}

function trackScrollMilestone(percentage) {
    if (typeof trackEvent === 'function') {
        trackEvent('scroll_depth', {
            depth: percentage + '%'
        });
    }
}

// =============================================================================
// Form Validations (for future lead capture forms)
// =============================================================================

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    // Australian phone number format
    const re = /^(?:\+?61|0)[2-478](?:[ -]?[0-9]){8}$/;
    return re.test(phone.replace(/\s/g, ''));
}

function showFormError(inputElement, message) {
    // Remove existing error
    const existingError = inputElement.parentElement.querySelector('.form-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-error';
    errorDiv.textContent = message;
    inputElement.parentElement.appendChild(errorDiv);
    inputElement.classList.add('error');
}

function clearFormError(inputElement) {
    const errorDiv = inputElement.parentElement.querySelector('.form-error');
    if (errorDiv) {
        errorDiv.remove();
    }
    inputElement.classList.remove('error');
}

// =============================================================================
// Lead Capture Modal (placeholder for future implementation)
// =============================================================================

function openLeadCaptureModal(source, prefillData = {}) {
    // This would open a modal with a lead capture form
    console.log('Opening lead capture modal', { source, prefillData });
    
    // For now, just show an alert
    alert(`Lead Capture Form\n\nSource: ${source}\n\nThis would collect:\n- Name\n- Email\n- Phone\n- Preferred contact time\n- Additional notes\n\nAnd send to CRM with prefilled data from the tool.`);
    
    if (typeof trackEvent === 'function') {
        trackEvent('lead_capture_opened', {
            source: source,
            hasPrefillData: Object.keys(prefillData).length > 0
        });
    }
}

// =============================================================================
// Intersection Observer for Animation on Scroll (optional enhancement)
// =============================================================================

function initializeScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements with 'animate-on-scroll' class
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// =============================================================================
// Browser Detection & Compatibility
// =============================================================================

function checkBrowserCompatibility() {
    // Check for required features
    const features = {
        promises: typeof Promise !== 'undefined',
        fetch: typeof fetch !== 'undefined',
        localStorage: typeof Storage !== 'undefined',
        flexbox: CSS.supports('display', 'flex'),
        grid: CSS.supports('display', 'grid')
    };
    
    const unsupportedFeatures = Object.entries(features)
        .filter(([key, supported]) => !supported)
        .map(([key]) => key);
    
    if (unsupportedFeatures.length > 0) {
        console.warn('Browser missing features:', unsupportedFeatures);
        
        // Show warning banner if critical features are missing
        if (!features.promises || !features.flexbox) {
            showBrowserWarning();
        }
    }
}

function showBrowserWarning() {
    const warningBanner = document.createElement('div');
    warningBanner.className = 'browser-warning';
    warningBanner.innerHTML = `
        <p>⚠️ Your browser may not support all features. For the best experience, please update your browser.</p>
        <button onclick="this.parentElement.remove()">Dismiss</button>
    `;
    document.body.insertBefore(warningBanner, document.body.firstChild);
}

// =============================================================================
// Utility Functions
// =============================================================================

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

function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// =============================================================================
// Export for use in other scripts
// =============================================================================

window.appUtils = {
    validateEmail,
    validatePhone,
    showFormError,
    clearFormError,
    openLeadCaptureModal,
    debounce,
    throttle
};

// Initialize compatibility check
checkBrowserCompatibility();

console.log('✅ Main.js initialized');
