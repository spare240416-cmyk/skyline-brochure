// Mayur Skylife Interactive Brochure JavaScript

class BrochureController {
    constructor() {
        this.currentPage = 0;
        this.totalPages = 20;
        this.isTransitioning = false;
        
        this.init();
    }
    
    init() {
        this.cacheDOMElements();
        this.bindEvents();
        this.updateNavigation();
        this.initializeAnimations();
    }
    
    cacheDOMElements() {
        this.pages = document.querySelectorAll('.page');
        this.pageIndicators = document.querySelectorAll('.page-indicator');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.currentPageSpan = document.getElementById('currentPage');
        this.pagesContainer = document.getElementById('pagesContainer');
    }
    
    bindEvents() {
        // Navigation buttons
        this.prevBtn.addEventListener('click', () => this.previousPage());
        this.nextBtn.addEventListener('click', () => this.nextPage());
        
        // Page indicators
        this.pageIndicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToPage(index));
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
        
        // Touch/swipe navigation for mobile
        this.initTouchNavigation();
        
        // CTA button actions
        this.initCTAButtons();
        
        // Auto-advance on cover page
        setTimeout(() => {
            const coverCTA = document.querySelector('.cover-cta');
            if (coverCTA) {
                coverCTA.addEventListener('click', () => this.nextPage());
            }
        }, 100);
    }
    
    initTouchNavigation() {
        let startX = 0;
        let endX = 0;
        
        this.pagesContainer.addEventListener('touchstart', (e) => {
            startX = e.changedTouches[0].screenX;
        });
        
        this.pagesContainer.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].screenX;
            this.handleSwipe(startX, endX);
        });
    }
    
    handleSwipe(startX, endX) {
        const threshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                // Swipe left - next page
                this.nextPage();
            } else {
                // Swipe right - previous page
                this.previousPage();
            }
        }
    }
    
    initCTAButtons() {
        // Booking CTAs
        const bookingBtns = document.querySelectorAll('.booking-cta, .back-cta-btn');
        bookingBtns.forEach(btn => {
            btn.addEventListener('click', () => this.handleBookingAction());
        });
        
        // Contact CTA
        const contactBtn = document.querySelector('.contact-cta');
        if (contactBtn) {
            contactBtn.addEventListener('click', () => this.handleContactAction());
        }
    }
    
    handleBookingAction() {
        // Simulate booking action - could integrate with actual booking system
        this.showNotification('Redirecting to booking page...', 'success');
        // In a real implementation, this would redirect to booking form or call booking API
        setTimeout(() => {
            window.open('tel:7769020202', '_blank');
        }, 1000);
    }
    
    handleContactAction() {
        // Direct call action
        window.open('tel:7769020202', '_blank');
    }
    
    handleKeyboard(e) {
        if (this.isTransitioning) return;
        
        switch(e.key) {
            case 'ArrowRight':
            case ' ':
                e.preventDefault();
                this.nextPage();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                this.previousPage();
                break;
            case 'Home':
                e.preventDefault();
                this.goToPage(0);
                break;
            case 'End':
                e.preventDefault();
                this.goToPage(this.totalPages - 1);
                break;
        }
    }
    
    previousPage() {
        if (this.isTransitioning || this.currentPage <= 0) return;
        this.goToPage(this.currentPage - 1);
    }
    
    nextPage() {
        if (this.isTransitioning || this.currentPage >= this.totalPages - 1) return;
        this.goToPage(this.currentPage + 1);
    }
    
    goToPage(pageIndex) {
        if (this.isTransitioning || pageIndex === this.currentPage || 
            pageIndex < 0 || pageIndex >= this.totalPages) return;
        
        this.isTransitioning = true;
        
        const currentPageElement = this.pages[this.currentPage];
        const targetPageElement = this.pages[pageIndex];
        
        // Update page indicators
        this.pageIndicators[this.currentPage].classList.remove('active');
        this.pageIndicators[pageIndex].classList.add('active');
        
        // Animate page transition
        if (pageIndex > this.currentPage) {
            // Moving forward
            currentPageElement.classList.add('prev');
            currentPageElement.classList.remove('active');
            
            setTimeout(() => {
                targetPageElement.classList.add('active');
                targetPageElement.classList.remove('next');
            }, 50);
        } else {
            // Moving backward
            currentPageElement.classList.remove('active');
            
            setTimeout(() => {
                targetPageElement.classList.add('active');
                targetPageElement.classList.remove('prev');
            }, 50);
        }
        
        // Update current page
        this.currentPage = pageIndex;
        this.updateNavigation();
        
        // Reset transition flag
        setTimeout(() => {
            this.isTransitioning = false;
            this.cleanupPageClasses();
        }, 600);
        
        // Track page views (for analytics if needed)
        this.trackPageView(pageIndex);
    }
    
    cleanupPageClasses() {
        this.pages.forEach((page, index) => {
            if (index !== this.currentPage) {
                page.classList.remove('active', 'prev', 'next');
            }
        });
    }
    
    updateNavigation() {
        // Update page counter
        this.currentPageSpan.textContent = this.currentPage + 1;
        
        // Update navigation buttons
        this.prevBtn.disabled = this.currentPage === 0;
        this.nextBtn.disabled = this.currentPage === this.totalPages - 1;
        
        // Update navigation button text for context
        if (this.currentPage === 0) {
            this.nextBtn.innerHTML = '›';
            this.nextBtn.title = 'Start Tour';
        } else if (this.currentPage === this.totalPages - 1) {
            this.prevBtn.innerHTML = '‹';
            this.prevBtn.title = 'Previous Page';
        } else {
            this.prevBtn.innerHTML = '‹';
            this.nextBtn.innerHTML = '›';
            this.prevBtn.title = 'Previous Page';
            this.nextBtn.title = 'Next Page';
        }
    }
    
    trackPageView(pageIndex) {
        // Analytics tracking could be added here
        console.log(`Page ${pageIndex + 1} viewed`);
        
        // Example: Google Analytics event
        // if (typeof gtag !== 'undefined') {
        //     gtag('event', 'page_view', {
        //         'page_title': `Brochure Page ${pageIndex + 1}`,
        //         'page_location': window.location.href
        //     });
        // }
    }
    
    initializeAnimations() {
        // Initialize intersection observer for scroll-triggered animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);
        
        // Observe all animatable elements
        const animatableElements = document.querySelectorAll(
            '.benefit-item, .connectivity-item, .feature-item, .config-card, ' +
            '.furniture-item, .pool-feature, .wellness-item, .restaurant-benefit, ' +
            '.ev-item, .family-facility, .sustain-feature, .savings-item, ' +
            '.process-step, .credential-item, .achievement-item, .contact-item'
        );
        
        animatableElements.forEach(el => observer.observe(el));
    }
    
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        // Add notification styles if not already present
        if (!document.querySelector('#notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    z-index: 10000;
                    padding: 16px 20px;
                    border-radius: 8px;
                    color: white;
                    font-weight: 500;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                    transform: translateX(400px);
                    transition: transform 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    max-width: 300px;
                }
                .notification--success { background: var(--color-success); }
                .notification--error { background: var(--color-error); }
                .notification--info { background: var(--color-info); }
                .notification.show { transform: translateX(0); }
                .notification-close {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 18px;
                    cursor: pointer;
                    padding: 0;
                    margin-left: auto;
                }
            `;
            document.head.appendChild(styles);
        }
        
        // Add to DOM
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Auto-hide after 3 seconds
        const autoHideTimer = setTimeout(() => {
            this.hideNotification(notification);
        }, 3000);
        
        // Manual close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            clearTimeout(autoHideTimer);
            this.hideNotification(notification);
        });
    }
    
    hideNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }
    
    // Auto-advance functionality (optional)
    startAutoAdvance(interval = 10000) {
        this.autoAdvanceInterval = setInterval(() => {
            if (this.currentPage < this.totalPages - 1 && !this.isTransitioning) {
                this.nextPage();
            } else {
                this.stopAutoAdvance();
            }
        }, interval);
    }
    
    stopAutoAdvance() {
        if (this.autoAdvanceInterval) {
            clearInterval(this.autoAdvanceInterval);
            this.autoAdvanceInterval = null;
        }
    }
    
    // Fullscreen functionality
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    }
}

// Enhanced page-specific interactions
class PageInteractions {
    constructor(brochureController) {
        this.brochure = brochureController;
        this.init();
    }
    
    init() {
        this.initConfigurationInteractions();
        this.initSavingsCalculator();
        this.initContactForm();
    }
    
    initConfigurationInteractions() {
        const configCards = document.querySelectorAll('.config-card');
        configCards.forEach(card => {
            card.addEventListener('click', () => {
                // Remove previous selections
                configCards.forEach(c => c.classList.remove('selected'));
                // Add selection to clicked card
                card.classList.add('selected');
                
                // Show configuration details
                const configType = card.querySelector('h3').textContent;
                this.brochure.showNotification(`${configType} selected! Contact us for more details.`, 'success');
            });
        });
    }
    
    initSavingsCalculator() {
        // Add interactive elements to savings page
        const savingsItems = document.querySelectorAll('.savings-item');
        savingsItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                item.classList.toggle('expanded');
                
                // Show additional details
                if (!item.querySelector('.savings-details')) {
                    const details = this.getSavingsDetails(index);
                    const detailsElement = document.createElement('div');
                    detailsElement.className = 'savings-details';
                    detailsElement.innerHTML = details;
                    item.appendChild(detailsElement);
                }
            });
        });
    }
    
    getSavingsDetails(index) {
        const details = [
            '<small>Includes: Fresh meals, no cooking time, no grocery shopping, variety of cuisines</small>',
            '<small>Includes: No fuel, no maintenance, no insurance, no parking fees, no depreciation</small>',
            '<small>Includes: Gym membership, pool access, yoga classes, personal trainer sessions</small>'
        ];
        return details[index] || '';
    }
    
    initContactForm() {
        // Add quick contact functionality
        const contactPage = document.querySelector('[data-page="17"]');
        if (contactPage) {
            const quickContactBtn = document.createElement('button');
            quickContactBtn.className = 'btn btn--outline quick-contact-btn';
            quickContactBtn.textContent = 'Quick Contact Form';
            quickContactBtn.style.marginTop = '20px';
            
            quickContactBtn.addEventListener('click', () => {
                this.showQuickContactModal();
            });
            
            contactPage.querySelector('.page-content').appendChild(quickContactBtn);
        }
    }
    
    showQuickContactModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Quick Contact</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <form class="contact-form">
                        <div class="form-group">
                            <label class="form-label">Your Name</label>
                            <input type="text" class="form-control" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Phone Number</label>
                            <input type="tel" class="form-control" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Email</label>
                            <input type="email" class="form-control">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Interested in</label>
                            <select class="form-control">
                                <option>Compact Duplex</option>
                                <option>Family Duplex</option>
                                <option>Premium Duplex</option>
                                <option>Jodi Flats</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn--primary">Schedule Site Visit</button>
                    </form>
                </div>
            </div>
        `;
        
        // Add modal styles
        if (!document.querySelector('#modal-styles')) {
            const styles = document.createElement('style');
            styles.id = 'modal-styles';
            styles.textContent = `
                .modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.8);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10000;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }
                .modal.show { opacity: 1; }
                .modal-content {
                    background: var(--color-surface);
                    border-radius: var(--radius-lg);
                    max-width: 500px;
                    width: 90%;
                    max-height: 80vh;
                    overflow: auto;
                    transform: scale(0.9);
                    transition: transform 0.3s ease;
                }
                .modal.show .modal-content { transform: scale(1); }
                .modal-header {
                    padding: var(--space-20);
                    border-bottom: 1px solid var(--color-border);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .modal-close {
                    background: none;
                    border: none;
                    font-size: var(--font-size-2xl);
                    cursor: pointer;
                    color: var(--color-text-secondary);
                }
                .modal-body {
                    padding: var(--space-20);
                }
                .contact-form .form-group {
                    margin-bottom: var(--space-16);
                }
            `;
            document.head.appendChild(styles);
        }
        
        document.body.appendChild(modal);
        setTimeout(() => modal.classList.add('show'), 100);
        
        // Handle modal close
        const closeModal = () => {
            modal.classList.remove('show');
            setTimeout(() => {
                if (modal.parentNode) {
                    modal.parentNode.removeChild(modal);
                }
            }, 300);
        };
        
        modal.querySelector('.modal-close').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        // Handle form submission
        modal.querySelector('.contact-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.brochure.showNotification('Thank you! We will contact you soon.', 'success');
            closeModal();
        });
    }
}

// Initialize the brochure when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const brochure = new BrochureController();
    const interactions = new PageInteractions(brochure);
    
    // Add loading animation
    document.body.classList.add('loaded');
    
    // Optional: Start with a welcome message
    setTimeout(() => {
        brochure.showNotification('Welcome to Mayur Skylife! Use arrow keys or navigation buttons to explore.', 'info');
    }, 1500);
    
    // Add keyboard shortcut info
    document.addEventListener('keydown', (e) => {
        if (e.key === '?' || (e.key === '/' && e.shiftKey)) {
            e.preventDefault();
            brochure.showNotification('Navigation: ← → Arrow keys, Space (next), Home/End', 'info');
        }
    });
    
    // Performance optimization: Preload next page
    const preloadNextPage = () => {
        if (brochure.currentPage < brochure.totalPages - 1) {
            const nextPageImages = brochure.pages[brochure.currentPage + 1].querySelectorAll('img');
            nextPageImages.forEach(img => {
                if (!img.complete) {
                    const preloadImg = new Image();
                    preloadImg.src = img.src;
                }
            });
        }
    };
    
    // Preload images when page changes
    document.addEventListener('keydown', preloadNextPage);
    
    // Expose brochure instance globally for debugging
    window.mayurBrochure = brochure;
});

// Add CSS for loading states and additional animations
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    body { 
        opacity: 0; 
        transition: opacity 0.5s ease; 
    }
    body.loaded { 
        opacity: 1; 
    }
    
    .config-card.selected {
        border-color: var(--luxury-gold);
        background: var(--color-bg-2);
        transform: translateY(-4px) scale(1.02);
    }
    
    .savings-item.expanded {
        background: var(--color-bg-3);
    }
    
    .savings-details {
        margin-top: var(--space-12);
        padding: var(--space-12);
        background: rgba(var(--color-primary-rgb, 33, 128, 141), 0.1);
        border-radius: var(--radius-sm);
        font-style: italic;
        animation: slideDown 0.3s ease;
    }
    
    @keyframes slideDown {
        from {
            opacity: 0;
            max-height: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            max-height: 100px;
            transform: translateY(0);
        }
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease backwards;
    }
    
    /* Add subtle hover effects */
    .nav-btn, .page-indicator, .btn {
        cursor: pointer;
        user-select: none;
    }
    
    /* Improved focus states for accessibility */
    .nav-btn:focus-visible,
    .page-indicator:focus-visible,
    .btn:focus-visible {
        outline: 2px solid var(--luxury-gold);
        outline-offset: 2px;
    }
`;

document.head.appendChild(additionalStyles);