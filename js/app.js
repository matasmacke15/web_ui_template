/**
 * Main Application Entry Point
 * 
 * This is the central orchestrator of the entire single-page application (SPA).
 * It manages the initialization sequence, component loading, error handling,
 * and overall application lifecycle.
 * 
 * The App class follows the singleton pattern to ensure only one instance
 * exists throughout the application lifecycle.
 */
class App {
    /**
     * Constructor - Automatically initializes the application
     * Called when the script loads and creates the app instance
     */
    constructor() {
        this.init();
    }
    
    /**
     * Initialize the application
     * Sets up DOM ready detection and starts the initialization sequence
     */
    init() {
        console.log('🚀 Initializing MyApp...');
        
        // Wait for DOM to be ready before starting
        // This ensures all HTML elements are available for manipulation
        if (document.readyState === 'loading') {
            // DOM still loading, wait for DOMContentLoaded event
            document.addEventListener('DOMContentLoaded', () => this.start());
        } else {
            // DOM already loaded, start immediately
            this.start();
        }
    }
    
    /**
     * Start the application - Main initialization sequence
     * This method coordinates the startup of all application systems
     * in the correct order to ensure dependencies are met
     */
    async start() {
        try {
            // Step 1: Load any previously saved application state from localStorage
            // This restores user preferences, current route, etc. from previous sessions
            State.load();
            
            // Step 2: Initialize all UI components (header, navigation, footer, etc.)
            // These are the reusable UI pieces that appear on every page
            // Uses async/await because components need to load HTML templates
            await this.initializeComponents();
            
            // Step 3: Initialize the client-side router
            // This sets up URL handling, route matching, and navigation
            Router.init();
            
            // Step 4: Set up global error handling
            // Catches unhandled JavaScript errors and promise rejections
            this.setupErrorHandling();
            
            // Step 5: Set up reactive state change listeners
            // Enables components to react to application state changes
            this.setupStateListeners();
            
            console.log('✅ MyApp initialized successfully');
            
        } catch (error) {
            // If any step fails, handle it gracefully and show user-friendly error
            console.error('❌ Error initializing app:', error);
            this.handleFatalError(error);
        }
    }
    
    /**
     * Initialize all UI components
     * 
     * Components are reusable UI pieces with their own HTML, CSS, and JavaScript.
     * Each component manages its own rendering, event handling, and lifecycle.
     * 
     * This method loads and initializes each component in the correct order,
     * ensuring dependencies are met and UI is properly set up.
     */
    async initializeComponents() {
        console.log('🔧 Initializing components...');
        
        // Initialize header component (logo, main actions)
        // Check if component exists before initializing to prevent errors
        if (typeof HeaderComponent !== 'undefined') {
            await HeaderComponent.init(); // Loads HTML template and sets up events
        }
        
        // Initialize navigation component (main menu, dropdowns)
        if (typeof NavigationComponent !== 'undefined') {
            await NavigationComponent.init(); // Loads navigation HTML and binds click handlers
        }
        
        // Initialize footer component (links, contact info, copyright)
        if (typeof FooterComponent !== 'undefined') {
            await FooterComponent.init(); // Loads footer HTML and sets dynamic year
        }
        
        console.log('✅ Components initialized');
    }
    
    // Set up global error handling
    setupErrorHandling() {
        // Handle JavaScript errors
        window.addEventListener('error', (event) => {
            console.error('Global error:', event.error);
            this.showErrorMessage('An unexpected error occurred. Please refresh the page.');
        });
        
        // Handle promise rejections
        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection:', event.reason);
            this.showErrorMessage('An error occurred while loading content.');
        });
    }
    
    // Set up state change listeners
    setupStateListeners() {
        // Listen for route changes
        State.subscribe((key, newValue, oldValue) => {
            if (key === 'route') {
                console.log(`Route changed: ${oldValue} → ${newValue}`);
            }
        });
        
        // Listen for theme changes
        State.subscribe((key, newValue) => {
            if (key === 'theme') {
                document.body.setAttribute('data-theme', newValue);
            }
        });
    }
    
    // Show error message to user
    showErrorMessage(message) {
        const errorDiv = DOM.create('div', {
            className: 'error-message',
            style: 'position: fixed; top: 20px; right: 20px; background: #f8d7da; color: #721c24; padding: 1rem; border-radius: 0.375rem; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); z-index: 9999;'
        }, message);
        
        document.body.appendChild(errorDiv);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
        }, 5000);
    }
    
    // Handle fatal errors
    handleFatalError(error) {
        const mainContent = DOM.get('main-content');
        if (mainContent) {
            DOM.setContent(mainContent, `
                <div class="text-center">
                    <h1>⚠️ Application Error</h1>
                    <p>We're sorry, but something went wrong. Please refresh the page to try again.</p>
                    <button onclick="window.location.reload()" class="btn">Refresh Page</button>
                </div>
            `);
        }
    }
    
    // Get app instance (singleton pattern)
    static getInstance() {
        if (!App.instance) {
            App.instance = new App();
        }
        return App.instance;
    }
}

// Initialize the application
const app = App.getInstance();

// Export for debugging/testing
window.App = App;
window.app = app;