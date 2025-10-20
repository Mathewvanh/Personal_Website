// Subtle Parallax Effects
// Implements gentle parallax scrolling for Monet-inspired elements

(function () {
    'use strict';

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
        // Skip parallax if user prefers reduced motion
        return;
    }

    // Parallax configuration
    const config = {
        // Speed multipliers for different elements
        speeds: {
            slow: 0.2,
            medium: 0.4,
            fast: 0.6
        },
        // Throttle scroll events for performance
        throttleMs: 10
    };

    // Throttle function for performance
    function throttle(func, ms) {
        let lastCall = 0;
        return function (...args) {
            const now = Date.now();
            if (now - lastCall >= ms) {
                lastCall = now;
                return func(...args);
            }
        };
    }

    // Apply parallax effect to element
    function applyParallax(element, speed, scrollY) {
        const elementTop = element.offsetTop;
        const elementHeight = element.offsetHeight;
        const windowHeight = window.innerHeight;

        // Only apply parallax when element is in or near viewport
        if (scrollY + windowHeight > elementTop && scrollY < elementTop + elementHeight) {
            const distance = scrollY - elementTop;
            const translate = distance * speed;

            // Use transform for better performance
            element.style.transform = `translateY(${translate}px)`;
        }
    }

    // Handle scroll event
    function handleScroll() {
        const scrollY = window.scrollY;

        // Apply parallax to landing background
        const landingBg = document.querySelector('.landing::before');
        if (landingBg) {
            const landing = document.querySelector('.landing');
            if (landing && window.scrollY < window.innerHeight) {
                // Very subtle parallax on landing background
                const translate = scrollY * config.speeds.slow;
                landing.style.setProperty('--parallax-y', `${translate}px`);
            }
        }

        // Apply parallax to section backgrounds
        const parallaxElements = document.querySelectorAll('.parallax');
        parallaxElements.forEach((element) => {
            const speed = parseFloat(element.dataset.parallaxSpeed) || config.speeds.medium;
            applyParallax(element, speed, scrollY);
        });
    }

    // Setup parallax effect
    function init() {
        // Add parallax effect on scroll
        const throttledScroll = throttle(handleScroll, config.throttleMs);
        window.addEventListener('scroll', throttledScroll, { passive: true });

        // Initial call
        handleScroll();

        // Add subtle floating animation to landing background
        addFloatingElements();
    }

    // Add floating Monet-inspired elements
    function addFloatingElements() {
        const landing = document.querySelector('.landing');
        if (!landing) return;

        // Create container for floating elements
        const container = document.createElement('div');
        container.className = 'floating-elements';
        container.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            overflow: hidden;
            z-index: 0;
        `;

        // Create subtle floating circles (Monet-inspired water lily pads)
        const colors = [
            'rgba(138, 180, 199, 0.03)', // monet-blue
            'rgba(156, 176, 156, 0.025)', // monet-green
            'rgba(180, 167, 214, 0.02)', // monet-lavender
            'rgba(212, 165, 116, 0.03)' // wood-light
        ];

        for (let i = 0; i < 5; i++) {
            const circle = document.createElement('div');
            const size = 100 + Math.random() * 200;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const duration = 20 + Math.random() * 15;
            const delay = Math.random() * -20;

            circle.className = 'floating-circle';
            circle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: radial-gradient(circle, ${color}, transparent 70%);
                left: ${left}%;
                top: ${top}%;
                animation: float ${duration}s ease-in-out ${delay}s infinite;
                filter: blur(40px);
            `;

            container.appendChild(circle);
        }

        // Add CSS animation for floating
        const style = document.createElement('style');
        style.textContent = `
            @keyframes float {
                0%, 100% {
                    transform: translate(0, 0) scale(1);
                }
                25% {
                    transform: translate(20px, -30px) scale(1.1);
                }
                50% {
                    transform: translate(-10px, -50px) scale(0.9);
                }
                75% {
                    transform: translate(-30px, -20px) scale(1.05);
                }
            }

            @media (prefers-reduced-motion: reduce) {
                .floating-circle {
                    animation: none !important;
                }
            }
        `;
        document.head.appendChild(style);

        landing.appendChild(container);
    }

    // Parallax on mouse move (very subtle)
    function setupMouseParallax() {
        const landing = document.querySelector('.landing-content');
        if (!landing) return;

        let mouseX = 0;
        let mouseY = 0;
        let currentX = 0;
        let currentY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 20;
        });

        function animate() {
            // Smooth easing
            currentX += (mouseX - currentX) * 0.05;
            currentY += (mouseY - currentY) * 0.05;

            if (landing && window.scrollY < window.innerHeight) {
                landing.style.transform = `translate(${currentX}px, ${currentY}px)`;
            }

            requestAnimationFrame(animate);
        }

        animate();
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            init();
            setupMouseParallax();
        });
    } else {
        init();
        setupMouseParallax();
    }
})();
