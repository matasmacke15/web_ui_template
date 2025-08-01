// Mobile Development Service Page
const servicesmobiledevelopmentPage = {
    // Render mobile development service page content
    render: async () => {
        return await DOM.loadHTML('pages/services/mobile-development.html');
    },
    
    // Initialize mobile development service page functionality
    init: () => {
        console.log('Mobile Development service page initialized');
        
        // Add any page-specific functionality here
        servicesmobiledevelopmentPage.bindEvents();
    },
    
    // Bind page events
    bindEvents: () => {
        // Add smooth scroll for feature sections
        const featureCards = DOM.selectAll('.card h4');
        
        featureCards.forEach(feature => {
            DOM.on(feature.parentElement, 'click', () => {
                DOM.toggleClass(feature.parentElement, 'highlight');
                setTimeout(() => {
                    DOM.removeClass(feature.parentElement, 'highlight');
                }, 2000);
            });
        });
    }
};

// Export for use in other modules
window.servicesmobiledevelopmentPage = servicesmobiledevelopmentPage;