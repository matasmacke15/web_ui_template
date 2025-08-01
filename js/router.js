/**
 * Single Page Application (SPA) Router
 * 
 * This router enables client-side navigation without page reloads.
 * It manages both static routes (fixed URLs) and dynamic routes (parameterized URLs).
 * 
 * Key features:
 * - Hash-based routing (/#/about) for compatibility without server configuration
 * - Static route mapping for fixed pages
 * - Dynamic route patterns with regex for parameterized URLs
 * - Browser history integration with back/forward button support
 * - Automatic page title updates
 * - Loading states and error handling
 */
const Router = {
    /**
     * Static Route Definitions
     * 
     * Maps URL paths to page handlers and metadata.
     * Each route specifies:
     * - page: The main page handler to call
     * - subPage: Optional sub-page within a main page
     * - title: Page title for browser tab and SEO
     */
    routes: {
        '': { page: 'home', title: 'Home' },                    // Root hash route
        '/': { page: 'home', title: 'Home' },                   // Home page
        '/home': { page: 'home', title: 'Home' },               // Alternative home route
        '/about': { page: 'about', title: 'About' },            // About page
        '/services': { page: 'services', title: 'Services' },   // Services overview page
        '/services/web-development': { page: 'services', subPage: 'web-development', title: 'Web Development' },
        '/services/mobile-development': { page: 'services', subPage: 'mobile-development', title: 'Mobile Development' }
    },

    /**
     * Dynamic Route Patterns
     * 
     * Defines regex patterns for URLs with parameters (e.g., /project/123).
     * Each pattern includes:
     * - pattern: Regex to match the URL format
     * - handler: The page handler function to call
     * 
     * The regex capture groups become parameters passed to the handler.
     */
    dynamicRoutes: [
        {
            pattern: /^\/project\/(.+)$/,  // Matches /project/anything, captures the "anything" part
            handler: 'projectDetail'       // Calls projectDetailPage.render(capturedValue)
        }
    ],
    
    // Initialize router
    init: () => {
        // Handle browser back/forward and hash changes
        window.addEventListener('popstate', Router.handleRoute);
        window.addEventListener('hashchange', Router.handleRoute);
        
        // Handle initial route
        Router.handleRoute();
        
        // Handle navigation clicks
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-route]')) {
                e.preventDefault();
                const route = e.target.getAttribute('data-route');
                Router.navigate(route);
            }
        });
    },
    
    // Navigate to route
    navigate: (route) => {
        // Update browser history with hash
        const hashRoute = route === '/' ? '' : route;
        window.location.hash = hashRoute;
        
        // Handle the route
        Router.handleRoute();
    },
    
    // Handle current route
    handleRoute: () => {
        // Get route from hash, fallback to pathname for root
        const hash = window.location.hash.slice(1); // Remove #
        const currentPath = hash || window.location.pathname;
        const route = Router.routes[currentPath];
        
        if (route) {
            // Handle static routes
            State.update({
                route: currentPath,
                page: route.page,
                subPage: route.subPage || null,
                dynamicData: null
            });
            
            document.title = `${route.title} - Multi-Page Web App`;
            Router.loadPage(route.page, route.subPage);
            Router.updateNavigation(currentPath);
        } else {
            // Check dynamic routes
            const dynamicMatch = Router.checkDynamicRoutes(currentPath);
            if (dynamicMatch) {
                State.update({
                    route: currentPath,
                    page: dynamicMatch.handler,
                    subPage: null,
                    dynamicData: dynamicMatch.params
                });
                
                Router.loadDynamicPage(dynamicMatch.handler, dynamicMatch.params);
                Router.updateNavigation(currentPath);
            } else {
                // Handle 404
                Router.handle404();
            }
        }
    },

    // Check if route matches any dynamic patterns
    checkDynamicRoutes: (path) => {
        for (const route of Router.dynamicRoutes) {
            const match = path.match(route.pattern);
            if (match) {
                return {
                    handler: route.handler,
                    params: match.slice(1) // Remove full match, keep capture groups
                };
            }
        }
        return null;
    },
    
    // Load page content
    loadPage: async (page, subPage = null) => {
        const mainContent = DOM.get('main-content');
        
        try {
            // Show loading state
            DOM.setContent(mainContent, '<div class="loading">Loading...</div>');
            
            let content = '';
            
            if (subPage) {
                // Load subpage content
                const subPageHandler = window[`${page}${subPage.replace('-', '')}Page`];
                if (subPageHandler && typeof subPageHandler.render === 'function') {
                    content = await subPageHandler.render();
                } else {
                    content = `<h1>${subPage.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</h1><p>Subpage content coming soon...</p>`;
                }
            } else {
                // Load main page content
                const pageHandler = window[`${page}Page`];
                if (pageHandler && typeof pageHandler.render === 'function') {
                    content = await pageHandler.render();
                } else {
                    content = `<h1>${page.replace(/\b\w/g, l => l.toUpperCase())}</h1><p>Page content coming soon...</p>`;
                }
            }
            
            // Set content with animation
            DOM.setContent(mainContent, content);
            DOM.animate(mainContent);
            
            // Initialize page-specific functionality
            if (subPage) {
                const subPageHandler = window[`${page}${subPage.replace('-', '')}Page`];
                if (subPageHandler && typeof subPageHandler.init === 'function') {
                    subPageHandler.init();
                }
            } else {
                const pageHandler = window[`${page}Page`];
                if (pageHandler && typeof pageHandler.init === 'function') {
                    pageHandler.init();
                }
            }
            
        } catch (error) {
            console.error('Error loading page:', error);
            DOM.setContent(mainContent, '<div class="error">Error loading page content</div>');
        }
    },

    // Load dynamic page content
    loadDynamicPage: async (handler, params) => {
        const mainContent = DOM.get('main-content');
        
        try {
            // Show loading state
            DOM.setContent(mainContent, '<div class="loading">Loading...</div>');
            
            let content = '';
            let title = 'Page';
            
            // Handle different dynamic page types
            if (handler === 'projectDetail') {
                const projectId = params[0];
                const pageHandler = window.projectDetailPage;
                if (pageHandler && typeof pageHandler.render === 'function') {
                    const result = await pageHandler.render(projectId);
                    content = result.content;
                    title = result.title;
                } else {
                    content = `<h1>Project Not Found</h1><p>The project "${projectId}" could not be found.</p>`;
                }
            }
            
            // Update page title
            document.title = `${title} - Multi-Page Web App`;
            
            // Set content with animation
            DOM.setContent(mainContent, content);
            DOM.animate(mainContent);
            
            // Initialize page-specific functionality
            if (handler === 'projectDetail') {
                const pageHandler = window.projectDetailPage;
                if (pageHandler && typeof pageHandler.init === 'function') {
                    pageHandler.init(params[0]);
                }
            }
            
        } catch (error) {
            console.error('Error loading dynamic page:', error);
            DOM.setContent(mainContent, '<div class="error">Error loading page content</div>');
        }
    },
    
    // Update navigation active state
    updateNavigation: (currentPath) => {
        // Remove active class from all nav links
        const navLinks = DOM.selectAll('.nav-link');
        navLinks.forEach(link => {
            DOM.removeClass(link, 'active');
        });
        
        // Add active class to current route
        const routeToMatch = currentPath === '' ? '/' : currentPath;
        const activeLink = DOM.select(`[data-route="${routeToMatch}"]`);
        if (activeLink) {
            DOM.addClass(activeLink, 'active');
        }
    },
    
    // Handle 404 errors
    handle404: () => {
        State.update({
            route: '/404',
            page: '404',
            subPage: null
        });
        
        document.title = '404 - Page Not Found';
        
        const content = `
            <div class="text-center">
                <h1>404 - Page Not Found</h1>
                <p>The page you're looking for doesn't exist.</p>
                <a href="/" data-route="/" class="btn">Go Home</a>
            </div>
        `;
        
        DOM.setContent('main-content', content);
    },
    
    // Get current route info
    getCurrentRoute: () => {
        const currentPath = window.location.pathname;
        return Router.routes[currentPath] || null;
    }
};

// Export for use in other modules
window.Router = Router;