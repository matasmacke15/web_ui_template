/**
 * Global State Management System
 * 
 * Provides centralized state management for the entire application.
 * Implements the Observer pattern for reactive state updates.
 * 
 * Key features:
 * - Centralized state storage
 * - Reactive updates via listener pattern
 * - Automatic localStorage persistence
 * - State change notifications
 * - Type-safe state access methods
 * 
 * Usage:
 * - State.get('route') - Get current route
 * - State.set('theme', 'dark') - Update theme
 * - State.subscribe(callback) - Listen for changes
 */
const State = {
    /**
     * Current Application State
     * 
     * Contains all global application state that needs to be
     * shared between components and persisted across sessions.
     */
    current: {
        route: '/',           // Current URL route
        page: 'home',         // Current main page
        subPage: null,        // Current sub-page (if any)
        user: null,           // Current user data (for future authentication)
        theme: 'light'        // UI theme preference
    },
    
    /**
     * State Change Listeners
     * 
     * Array of callback functions that get notified when state changes.
     * Enables reactive programming - components can respond to state updates.
     */
    listeners: [],
    
    // Get current state
    get: (key) => {
        return key ? State.current[key] : State.current;
    },
    
    // Set state value
    set: (key, value) => {
        const oldValue = State.current[key];
        State.current[key] = value;
        
        // Notify listeners of state change
        State.notifyListeners(key, value, oldValue);
    },
    
    // Update multiple state values
    update: (newState) => {
        Object.keys(newState).forEach(key => {
            State.set(key, newState[key]);
        });
    },
    
    // Add state change listener
    subscribe: (callback) => {
        State.listeners.push(callback);
        
        // Return unsubscribe function
        return () => {
            State.listeners = State.listeners.filter(listener => listener !== callback);
        };
    },
    
    // Notify all listeners of state change
    notifyListeners: (key, newValue, oldValue) => {
        State.listeners.forEach(listener => {
            try {
                listener(key, newValue, oldValue);
            } catch (error) {
                console.error('Error in state listener:', error);
            }
        });
    },
    
    // Reset state to initial values
    reset: () => {
        State.current = {
            route: '/',
            page: 'home',
            subPage: null,
            user: null,
            theme: 'light'
        };
        State.notifyListeners('reset', State.current, {});
    },
    
    // Save state to localStorage
    save: () => {
        try {
            localStorage.setItem('appState', JSON.stringify(State.current));
        } catch (error) {
            console.error('Error saving state:', error);
        }
    },
    
    // Load state from localStorage
    load: () => {
        try {
            const saved = localStorage.getItem('appState');
            if (saved) {
                const parsedState = JSON.parse(saved);
                State.update(parsedState);
            }
        } catch (error) {
            console.error('Error loading state:', error);
        }
    }
};

// Auto-save state changes
State.subscribe(() => {
    State.save();
});

// Export for use in other modules
window.State = State;