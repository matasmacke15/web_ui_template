/**
 * Project Detail Page - Dynamic Page Handler
 * 
 * Handles individual project detail pages with dynamic URL routing.
 * Creates detailed project pages from templates and data.
 * 
 * This demonstrates the dynamic page generation pattern:
 * 1. Extract project ID from URL parameters
 * 2. Look up project data by ID
 * 3. Load HTML template
 * 4. Replace placeholders with actual data
 * 5. Return rendered content and metadata
 * 
 * URL Pattern: /#/project/{project-id}
 * Example: /#/project/ecommerce-platform
 */
const projectDetailPage = {
    /**
     * Render Project Detail Page
     * 
     * Main rendering function for dynamic project pages.
     * Uses shared utilities from ProjectCardComponent to avoid code duplication.
     * 
     * @param {string} projectId - Project identifier from URL parameter
     * @returns {Object} - Object with content (HTML string) and title (string)
     */
    render: async (projectId) => {
        // Use shared utility to get project data
        const projectData = ProjectCardComponent.getProjectById(projectId);
        
        if (!projectData) {
            const notFoundTemplate = await DOM.loadHTML('pages/project-not-found.html');
            const content = notFoundTemplate.replace(/\{\{PROJECT_ID\}\}/g, projectId);
            
            return {
                content: content,
                title: 'Project Not Found'
            };
        }

        // Load the project detail template
        const detailTemplate = await DOM.loadHTML('pages/project-detail.html');
        
        // Use shared utility for common placeholders, then add detail-specific ones
        let content = ProjectCardComponent.replaceProjectPlaceholders(detailTemplate, projectData);
        
        // Replace detail-specific placeholders
        content = content
            .replace(/\{\{PROJECT_OVERVIEW\}\}/g, projectData.details.overview)
            .replace(/\{\{PROJECT_FEATURES\}\}/g, 
                projectData.details.features.map(feature => `<li>${feature}</li>`).join(''))
            .replace(/\{\{PROJECT_CHALLENGES\}\}/g, projectData.details.challenges)
            .replace(/\{\{PROJECT_SOLUTION\}\}/g, projectData.details.solution);

        return {
            content: content,
            title: projectData.title
        };
    },

    // Initialize project detail page functionality
    init: (projectId) => {
        console.log(`Project detail page initialized for: ${projectId}`);
        
        // Add any project-specific functionality here
        projectDetailPage.bindEvents(projectId);
    },

    // Bind project detail page events
    bindEvents: (projectId) => {
        // Add scroll-to-top functionality
        window.scrollTo(0, 0);
        
        // Add any interactive features for project details
        const techTags = DOM.selectAll('.tech-tag');
        techTags.forEach(tag => {
            DOM.on(tag, 'click', () => {
                // Could add functionality to filter projects by technology
                console.log(`Clicked on technology: ${tag.textContent}`);
            });
        });

        // Add analytics tracking (example)
        if (typeof gtag !== 'undefined') {
            gtag('event', 'page_view', {
                page_title: `Project: ${projectId}`,
                page_location: window.location.href
            });
        }
    }
};

// Export for use in other modules
window.projectDetailPage = projectDetailPage;