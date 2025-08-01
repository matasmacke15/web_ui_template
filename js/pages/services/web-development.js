// Web Development Service Page
const serviceswebdevelopmentPage = {
    // Render web development service page content
    render: async () => {
        return await DOM.loadHTML('pages/services/web-development.html');
    },
    
    // Initialize web development service page functionality
    init: () => {
        console.log('Web Development service page initialized');
        
        // Add any page-specific functionality here
        serviceswebdevelopmentPage.bindEvents();
    },
    
    // Bind page events
    bindEvents: () => {
        // Add interactive features
        const techCards = DOM.selectAll('.card');
        
        techCards.forEach(card => {
            DOM.on(card, 'click', (e) => {
                if (!e.target.matches('a, button')) {
                    DOM.toggleClass(card, 'expanded');
                }
            });
        });
    }
};

// Export for use in other modules
window.serviceswebdevelopmentPage = serviceswebdevelopmentPage;