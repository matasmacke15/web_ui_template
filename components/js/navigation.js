/**
 * Navigation Component
 * 
 * Manages the main site navigation menu with dropdown support.
 * Handles both desktop and mobile navigation patterns.
 * 
 * Features:
 * - Multi-level navigation menus
 * - Mobile hamburger menu
 * - Active state management
 * - Dropdown menu support
 * - Responsive behavior
 * - Router integration for SPA navigation
 */
const NavigationComponent = {
    /**
     * Render Navigation Content
     * 
     * Loads the navigation HTML template containing the menu structure.
     * Template includes main navigation items and dropdown menus.
     * 
     * @returns {string} - HTML content for navigation
     */
    render: async () => {
        return await DOM.loadHTML('components/html/navigation.html');
    },
    
    // Initialize navigation functionality
    init: async () => {
        const navigation = DOM.get('navigation');
        const content = await NavigationComponent.render();
        DOM.setContent(navigation, content);
        
        // Bind navigation events
        NavigationComponent.bindEvents();
    },
    
    // Bind navigation events
    bindEvents: () => {
        // Mobile menu toggle
        const navToggle = DOM.select('.nav-toggle');
        const navList = DOM.select('.nav-list');
        
        if (navToggle && navList) {
            DOM.on(navToggle, 'click', () => {
                DOM.toggleClass(navList, 'active');
            });
        }
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('#navigation')) {
                DOM.removeClass(navList, 'active');
            }
        });
        
        // Close mobile menu when route changes
        State.subscribe((key) => {
            if (key === 'route') {
                DOM.removeClass(navList, 'active');
            }
        });
    }
};

// Export for use in other modules
window.NavigationComponent = NavigationComponent;