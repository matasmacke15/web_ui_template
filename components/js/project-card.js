/**
 * Project Card Component
 * 
 * A reusable UI component for displaying project information in card format.
 * Follows the component pattern with separate HTML, CSS, and JavaScript files.
 * 
 * Responsibilities:
 * - Rendering individual project cards from data
 * - Managing card interactions and animations
 * - Providing shared utilities for project data processing
 * - Handling analytics tracking for project card interactions
 * 
 * This component is used on the home page and can be reused anywhere
 * project cards are needed (search results, portfolio pages, etc.).
 */
const ProjectCardComponent = {
    /**
     * Shared Utility: Get Project Data by ID
     * 
     * Centralized project lookup function used by multiple components.
     * Searches the project data array for a project with the given ID.
     * 
     * @param {string} projectId - The unique identifier of the project
     * @returns {Object|undefined} - Project data object or undefined if not found
     */
    getProjectById: (projectId) => {
        return homePage.projectData.find(project => project.id === projectId);
    },

    /**
     * Shared Utility: Generate Technology Tags HTML
     * 
     * Converts an array of technology names into styled HTML tags.
     * Creates consistent styling across all project displays.
     * 
     * @param {string[]} technologies - Array of technology names
     * @returns {string} - HTML string with styled tech tags
     */
    generateTechTags: (technologies) => {
        return technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('');
    },

    /**
     * Shared Utility: Replace Common Project Placeholders
     * 
     * Takes an HTML template with placeholders and replaces them with actual project data.
     * Handles all common project fields that appear in both cards and detail pages.
     * 
     * Template placeholders:
     * - {{PROJECT_ID}} - Project unique identifier
     * - {{PROJECT_IMAGE}} - Project icon/emoji
     * - {{PROJECT_TITLE}} - Project name
     * - {{PROJECT_DESCRIPTION}} - Brief project description
     * - {{PROJECT_CATEGORY}} - Project category (Web Development, etc.)
     * - {{PROJECT_STATUS}} - Project status (Completed, In Progress, etc.)
     * - {{PROJECT_TECHNOLOGIES}} - HTML string of technology tags
     * 
     * @param {string} template - HTML template string with placeholders
     * @param {Object} projectData - Project data object
     * @returns {string} - HTML string with placeholders replaced
     */
    replaceProjectPlaceholders: (template, projectData) => {
        return template
            .replace(/\{\{PROJECT_ID\}\}/g, projectData.id)
            .replace(/\{\{PROJECT_IMAGE\}\}/g, projectData.image)
            .replace(/\{\{PROJECT_TITLE\}\}/g, projectData.title)
            .replace(/\{\{PROJECT_DESCRIPTION\}\}/g, projectData.description)
            .replace(/\{\{PROJECT_CATEGORY\}\}/g, projectData.category)
            .replace(/\{\{PROJECT_STATUS_CLASS\}\}/g, projectData.status.toLowerCase().replace(' ', '-'))
            .replace(/\{\{PROJECT_STATUS\}\}/g, projectData.status)
            .replace(/\{\{PROJECT_TECHNOLOGIES\}\}/g, ProjectCardComponent.generateTechTags(projectData.technologies));
    },

    // Render a single project card
    render: async (projectData) => {
        const cardTemplate = await DOM.loadHTML('components/html/project-card.html');
        return ProjectCardComponent.replaceProjectPlaceholders(cardTemplate, projectData);
    },

    // Render multiple project cards
    renderMultiple: async (projectsArray) => {
        const cardPromises = projectsArray.map(project => ProjectCardComponent.render(project));
        const renderedCards = await Promise.all(cardPromises);
        return renderedCards.join('');
    },

    // Initialize project card functionality for a container
    init: (containerSelector) => {
        const container = DOM.select(containerSelector);
        if (!container) return;

        ProjectCardComponent.bindEvents(container);
    },

    // Bind project card events
    bindEvents: (container) => {
        // Add hover effects to all project cards in container
        const projectCards = container.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            // Enhanced hover effect
            DOM.on(card, 'mouseenter', () => {
                DOM.addClass(card, 'hovered');
            });
            
            DOM.on(card, 'mouseleave', () => {
                DOM.removeClass(card, 'hovered');
            });

            // Click analytics (optional)
            DOM.on(card, 'click', (e) => {
                // Only track if not clicking the button
                if (!e.target.matches('.view-project-btn')) {
                    const projectId = card.getAttribute('data-project-id');
                    console.log(`Project card clicked: ${projectId}`);
                    
                    // Could add analytics tracking here
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'project_card_click', {
                            project_id: projectId
                        });
                    }
                }
            });
        });

        // Handle view project button clicks (for analytics)
        const viewButtons = container.querySelectorAll('.view-project-btn');
        viewButtons.forEach(button => {
            DOM.on(button, 'click', () => {
                const projectCard = button.closest('.project-card');
                const projectId = projectCard ? projectCard.getAttribute('data-project-id') : 'unknown';
                
                console.log(`View project button clicked: ${projectId}`);
                
                // Analytics tracking
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'view_project_click', {
                        project_id: projectId
                    });
                }
            });
        });
    },

    // Utility method to get project card data from DOM element
    getProjectDataFromCard: (cardElement) => {
        return {
            id: cardElement.getAttribute('data-project-id'),
            title: cardElement.querySelector('h3')?.textContent,
            description: cardElement.querySelector('.project-description')?.textContent,
            category: cardElement.querySelector('.project-category')?.textContent,
            status: cardElement.querySelector('.project-status')?.textContent
        };
    }
};

// Export for use in other modules
window.ProjectCardComponent = ProjectCardComponent;