/**
 * Home Page Handler
 * 
 * Manages the main landing page of the application.
 * Contains project showcase data and handles home page rendering and interactions.
 * 
 * Key responsibilities:
 * - Storing and managing project portfolio data
 * - Rendering home page content with dynamic project cards
 * - Integrating with ProjectCardComponent for consistent display
 * - Handling home page specific interactions and events
 */
const homePage = {
    /**
     * Project Portfolio Data
     * 
     * Array of project objects that showcase work and capabilities.
     * This data drives both the home page cards and individual project detail pages.
     * 
     * Each project object contains:
     * - id: Unique identifier used in URLs (kebab-case)
     * - title: Display name of the project
     * - description: Brief project summary for cards
     * - category: Project type/classification
     * - image: Icon/emoji for visual identification
     * - technologies: Array of tech stack items
     * - status: Current project status
     * - details: Extended information for detail pages
     */
    projectData: [
        {
            id: 'ecommerce-platform',
            title: 'E-Commerce Platform',
            description: 'A modern, scalable e-commerce solution with real-time inventory management',
            category: 'Web Development',
            image: '🛒',
            technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
            status: 'Completed',
            details: {
                overview: 'Built a comprehensive e-commerce platform that handles thousands of products and customers.',
                features: ['Real-time inventory', 'Payment processing', 'Admin dashboard', 'Mobile responsive'],
                challenges: 'Implementing real-time inventory updates across multiple users simultaneously.',
                solution: 'Used WebSocket connections and Redis caching for instant updates.'
            }
        },
        {
            id: 'mobile-fitness-app',
            title: 'Fitness Tracking App',
            description: 'Cross-platform mobile app for workout tracking and health monitoring',
            category: 'Mobile Development',
            image: '💪',
            technologies: ['React Native', 'Firebase', 'Redux', 'Health APIs'],
            status: 'In Progress',
            details: {
                overview: 'A comprehensive fitness app that tracks workouts, nutrition, and health metrics.',
                features: ['Workout planning', 'Progress tracking', 'Social features', 'Health integration'],
                challenges: 'Integrating with various health APIs across iOS and Android platforms.',
                solution: 'Created unified API layer that abstracts platform-specific health data access.'
            }
        },
        {
            id: 'ai-dashboard',
            title: 'AI Analytics Dashboard',
            description: 'Real-time analytics dashboard with machine learning insights',
            category: 'Data Science',
            image: '📊',
            technologies: ['Python', 'TensorFlow', 'D3.js', 'PostgreSQL'],
            status: 'Completed',
            details: {
                overview: 'Advanced analytics platform that provides AI-powered insights for business decisions.',
                features: ['Predictive analytics', 'Real-time charts', 'Custom reports', 'Machine learning models'],
                challenges: 'Processing large datasets in real-time while maintaining dashboard responsiveness.',
                solution: 'Implemented data streaming architecture with background ML processing.'
            }
        },
        {
            id: 'blockchain-wallet',
            title: 'Crypto Wallet',
            description: 'Secure cryptocurrency wallet with multi-chain support',
            category: 'Blockchain',
            image: '₿',
            technologies: ['Web3.js', 'Solidity', 'React', 'MetaMask'],
            status: 'Completed',
            details: {
                overview: 'Secure wallet application supporting multiple cryptocurrencies and DeFi protocols.',
                features: ['Multi-chain support', 'DeFi integration', 'Hardware wallet support', 'Portfolio tracking'],
                challenges: 'Ensuring security while maintaining user-friendly interface.',
                solution: 'Implemented multi-signature authentication and hardware wallet integration.'
            }
        }
    ],

    // Render home page content
    render: async () => {
        const htmlContent = await DOM.loadHTML('pages/home.html');
        return await homePage.injectProjectCards(htmlContent);
    },

    // Inject project cards into HTML
    injectProjectCards: async (htmlContent) => {
        // Use the ProjectCardComponent to render all cards
        const projectCardsHTML = await ProjectCardComponent.renderMultiple(homePage.projectData);

        // Replace placeholder in HTML
        return htmlContent.replace('{{PROJECT_CARDS}}', projectCardsHTML);
    },
    
    // Initialize home page functionality
    init: () => {
        console.log('Home page initialized');
        
        // Initialize project cards component
        ProjectCardComponent.init('.projects-grid');
        
        // Add any home-specific functionality here
        homePage.bindEvents();
    },
    
    // Bind home page events
    bindEvents: () => {
        // Example: Add interactive features
        const cards = DOM.selectAll('.card');
        cards.forEach(card => {
            DOM.on(card, 'mouseenter', () => {
                DOM.addClass(card, 'hovered');
            });
            
            DOM.on(card, 'mouseleave', () => {
                DOM.removeClass(card, 'hovered');
            });
        });
    }
};

// Export for use in other modules
window.homePage = homePage;