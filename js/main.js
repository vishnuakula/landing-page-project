/*
  MAIN.JS
  ---
  This file handles the interactive elements of the landing page:
  1. Toggling the mobile navigation menu.
  2. Handling dropdown menus for both mobile (click) and desktop (hover/focus).
  3. Closing menus when clicking outside or pressing the 'Escape' key.
  4. Simple scroll animations for a polished feel.
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // --- MOBILE NAVIGATION TOGGLE ---
    const navToggle = document.querySelector('.nav-toggle');
    const primaryNav = document.querySelector('.primary-navigation');

    if (navToggle && primaryNav) {
        navToggle.addEventListener('click', () => {
            const isVisible = primaryNav.getAttribute('data-visible') === 'true';
            primaryNav.setAttribute('data-visible', !isVisible);
            navToggle.setAttribute('aria-expanded', !isVisible);
            document.body.classList.toggle('nav-open');
        });
    }

    // --- DROPDOWN MENU HANDLING ---
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dropdown => {
        const dropdownToggle = dropdown.querySelector('.has-dropdown');

        // Use click event for mobile dropdowns
        dropdownToggle.addEventListener('click', (e) => {
            // Only activate on smaller screens
            if (window.innerWidth <= 600) {
                e.preventDefault(); // Prevent link navigation
                const submenu = dropdown.querySelector('.dropdown-menu');
                const isExpanded = dropdownToggle.getAttribute('aria-expanded') === 'true';

                // Close all other open dropdowns first
                closeAllDropdowns();

                // Open the clicked dropdown
                if (!isExpanded) {
                    dropdownToggle.setAttribute('aria-expanded', 'true');
                    submenu.classList.add('is-open');
                }
            }
        });
    });

    function closeAllDropdowns() {
        dropdowns.forEach(d => {
            d.querySelector('.has-dropdown').setAttribute('aria-expanded', 'false');
            d.querySelector('.dropdown-menu').classList.remove('is-open');
        });
    }

    // --- CLOSE MENUS ON OUTSIDE CLICK OR ESCAPE KEY ---
    document.addEventListener('click', (e) => {
        // Close mobile nav if click is outside
        if (primaryNav && primaryNav.getAttribute('data-visible') === 'true') {
            if (!primaryNav.contains(e.target) && !navToggle.contains(e.target)) {
                primaryNav.setAttribute('data-visible', 'false');
                navToggle.setAttribute('aria-expanded', 'false');
                document.body.classList.remove('nav-open');
            }
        }
        
        // Close dropdowns if click is outside
        if (!e.target.closest('.dropdown')) {
            closeAllDropdowns();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            // Close mobile nav
            if (primaryNav && primaryNav.getAttribute('data-visible') === 'true') {
                primaryNav.setAttribute('data-visible', 'false');
                navToggle.setAttribute('aria-expanded', 'false');
                document.body.classList.remove('nav-open');
            }
            // Close dropdowns
            closeAllDropdowns();
        }
    });

    // --- SCROLL ANIMATIONS ---
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    animatedElements.forEach(el => {
        observer.observe(el);
    });
});
