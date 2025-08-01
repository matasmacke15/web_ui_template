// Services Page
const servicesPage = {
    // Render services page content
    render: async () => {
        return await DOM.loadHTML('pages/services.html');
    },
    
    // Initialize services page functionality
    init: () => {
        console.log('Services page initialized');
        
        // Add any services-specific functionality here
        servicesPage.bindEvents();
    },
    
    // Bind services page events
    bindEvents: () => {
        // Add hover effects to service cards
        const serviceCards = DOM.selectAll('.card');
        
        serviceCards.forEach(card => {
            DOM.on(card, 'mouseenter', () => {
                DOM.addClass(card, 'elevated');
            });
            
            DOM.on(card, 'mouseleave', () => {
                DOM.removeClass(card, 'elevated');
            });
        });
    }
};

// Export for use in other modules
window.servicesPage = servicesPage;