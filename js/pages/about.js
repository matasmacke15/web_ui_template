// About Page
const aboutPage = {
    // Render about page content
    render: async () => {
        return await DOM.loadHTML('pages/about.html');
    },
    
    // Initialize about page functionality
    init: () => {
        console.log('About page initialized');
        
        // Add any about-specific functionality here
        aboutPage.bindEvents();
    },
    
    // Bind about page events
    bindEvents: () => {
        // Example: Add scroll animations
        const cards = DOM.selectAll('.card');
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    DOM.addClass(entry.target, 'fade-in');
                }
            });
        }, observerOptions);
        
        cards.forEach(card => observer.observe(card));
    }
};

// Export for use in other modules
window.aboutPage = aboutPage;