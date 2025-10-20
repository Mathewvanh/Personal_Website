// Custom Cursor Effects
// Subtle artistic cursor interactions

(function () {
    'use strict';

    // Check for reduced motion preference and touch devices
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (prefersReducedMotion || isTouchDevice) {
        // Skip custom cursor on touch devices or if user prefers reduced motion
        return;
    }

    // Cursor elements
    let cursor, cursorDot;
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let dotX = 0;
    let dotY = 0;

    // Configuration
    const config = {
        cursorLag: 0.15, // Cursor follows with slight lag
        dotLag: 0.5, // Dot has more lag for trailing effect
        hoverScale: 1.5
    };

    // Create cursor elements
    function createCursor() {
        // Main cursor circle
        cursor = document.createElement('div');
        cursor.className = 'custom-cursor';

        // Cursor dot
        cursorDot = document.createElement('div');
        cursorDot.className = 'custom-cursor-dot';

        // Add to document
        document.body.appendChild(cursor);
        document.body.appendChild(cursorDot);

        // Show cursors after a brief delay
        setTimeout(() => {
            cursor.classList.add('active');
            cursorDot.classList.add('active');
        }, 100);
    }

    // Update cursor position
    function updateCursor() {
        // Smooth easing for cursor
        cursorX += (mouseX - cursorX) * config.cursorLag;
        cursorY += (mouseY - cursorY) * config.cursorLag;

        // Even smoother easing for dot
        dotX += (mouseX - dotX) * config.dotLag;
        dotY += (mouseY - dotY) * config.dotLag;

        // Apply transforms
        if (cursor) {
            cursor.style.left = `${cursorX}px`;
            cursor.style.top = `${cursorY}px`;
        }

        if (cursorDot) {
            cursorDot.style.left = `${dotX}px`;
            cursorDot.style.top = `${dotY}px`;
        }

        // Continue animation loop
        requestAnimationFrame(updateCursor);
    }

    // Track mouse movement
    function handleMouseMove(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    }

    // Handle interactive elements
    function setupInteractiveElements() {
        // Elements that should trigger hover state
        const interactiveElements = document.querySelectorAll(
            'a, button, .project-card, .about-card, .fragment-card, .connect-link, input, textarea'
        );

        interactiveElements.forEach((el) => {
            el.addEventListener('mouseenter', () => {
                cursor?.classList.add('hover');
            });

            el.addEventListener('mouseleave', () => {
                cursor?.classList.remove('hover');
            });
        });

        // Hide cursor when leaving window
        document.addEventListener('mouseleave', () => {
            cursor?.classList.remove('active');
            cursorDot?.classList.remove('active');
        });

        document.addEventListener('mouseenter', () => {
            cursor?.classList.add('active');
            cursorDot?.classList.add('active');
        });
    }

    // Handle clicks
    function handleClick() {
        if (!cursor) return;

        // Add ripple effect on click
        cursor.style.transform = 'scale(0.8)';

        setTimeout(() => {
            cursor.style.transform = 'scale(1)';
        }, 150);
    }

    // Initialize
    function init() {
        // Create cursor elements
        createCursor();

        // Set up event listeners
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('click', handleClick);

        // Set up interactive elements
        setupInteractiveElements();

        // Start animation loop
        requestAnimationFrame(updateCursor);

        // Hide default cursor on body
        document.body.style.cursor = 'none';

        // Add style for hiding default cursor on interactive elements
        const style = document.createElement('style');
        style.textContent = `
            a, button, .project-card, .about-card, .fragment-card, .connect-link, input, textarea {
                cursor: none !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Clean up function
    function destroy() {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('click', handleClick);
        cursor?.remove();
        cursorDot?.remove();
        document.body.style.cursor = '';
    }

    // Expose destroy function for testing/debugging
    window.destroyCustomCursor = destroy;

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
