// Scroll Animations with Intersection Observer
// Implements fade-in effects as elements come into view

(function () {
    'use strict';

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
        // Skip all animations if user prefers reduced motion
        return;
    }

    // Intersection Observer options
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px 0px -100px 0px', // trigger slightly before element is fully in view
        threshold: 0.1 // trigger when 10% of element is visible
    };

    // Callback function for intersection
    function handleIntersection(entries, observer) {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');

                // Optionally unobserve after animation (for performance)
                observer.unobserve(entry.target);
            }
        });
    }

    // Create observer
    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    // Initialize animations
    function init() {
        // Observe all elements with fade-in classes
        const fadeElements = document.querySelectorAll('.fade-in-on-scroll');
        fadeElements.forEach((el) => observer.observe(el));

        // Observe and stagger grid items
        const staggerElements = document.querySelectorAll('.stagger-fade-in');
        staggerElements.forEach((el, index) => {
            // Add delay class based on index
            const delayClass = `delay-${Math.min(index % 6 + 1, 6)}`;
            el.classList.add(delayClass);
            observer.observe(el);
        });

        // Add fade-in classes to sections
        const sections = document.querySelectorAll('section:not(.landing)');
        sections.forEach((section) => {
            const sectionTitle = section.querySelector('.section-title');
            if (sectionTitle) {
                sectionTitle.classList.add('fade-in-on-scroll');
                observer.observe(sectionTitle);
            }
        });

        // About cards
        const aboutCards = document.querySelectorAll('.about-card');
        aboutCards.forEach((card) => {
            card.classList.add('stagger-fade-in');
            observer.observe(card);
        });

        // Project cards
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach((card) => {
            card.classList.add('stagger-fade-in');
            observer.observe(card);
        });

        // Fragment cards
        const fragmentCards = document.querySelectorAll('.fragment-card');
        fragmentCards.forEach((card) => {
            card.classList.add('stagger-fade-in');
            observer.observe(card);
        });

        // Connect links
        const connectLinks = document.querySelectorAll('.connect-link');
        connectLinks.forEach((link) => {
            link.classList.add('stagger-fade-in');
            observer.observe(link);
        });

        // Smooth scroll for navigation links
        setupSmoothScroll();

        // Hide/show navigation on scroll
        setupNavbarBehavior();
    }

    // Smooth scroll setup
    function setupSmoothScroll() {
        const navLinks = document.querySelectorAll('.nav-links a, .scroll-hint');

        navLinks.forEach((link) => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');

                // Only handle internal links
                if (href && href.startsWith('#')) {
                    e.preventDefault();

                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);

                    if (targetElement) {
                        const navHeight = document.querySelector('.nav')?.offsetHeight || 0;
                        const targetPosition = targetElement.offsetTop - navHeight;

                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }

    // Navbar show/hide on scroll
    function setupNavbarBehavior() {
        const nav = document.querySelector('.nav');
        if (!nav) return;

        let lastScrollY = window.scrollY;
        let ticking = false;

        function updateNavbar() {
            const currentScrollY = window.scrollY;

            // Show nav at top of page
            if (currentScrollY < 100) {
                nav.classList.remove('hidden');
            }
            // Hide on scroll down, show on scroll up
            else if (currentScrollY > lastScrollY) {
                nav.classList.add('hidden');
            } else {
                nav.classList.remove('hidden');
            }

            lastScrollY = currentScrollY;
            ticking = false;
        }

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(updateNavbar);
                ticking = true;
            }
        });
    }

    // Lazy load images (if any are added later)
    function setupLazyLoading() {
        if ('loading' in HTMLImageElement.prototype) {
            // Native lazy loading supported
            const images = document.querySelectorAll('img[data-src]');
            images.forEach((img) => {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            });
        } else {
            // Fallback to Intersection Observer
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                });
            });

            const images = document.querySelectorAll('img[data-src]');
            images.forEach((img) => imageObserver.observe(img));
        }
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            init();
            setupLazyLoading();
        });
    } else {
        init();
        setupLazyLoading();
    }
})();
