import { Store } from './store.js';
import { UI } from './ui.js';

function init() {
    // Initial render
    UI.renderApp(Store.state);

    // Subscribe to state changes
    Store.subscribe((newState) => {
        UI.renderApp(newState);
    });

    // Remove loader
    const loader = document.querySelector('.loader-container');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.remove(), 300);
        }, 500);
    }
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
