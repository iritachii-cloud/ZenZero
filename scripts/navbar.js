// scripts/navbar.js
export function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileClose = document.getElementById('mobileCloseBtn');
    const dropdownBtn = document.querySelector('.nav-dropdown-btn');
    const dropdownMenu = document.getElementById('sectionDropdown');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-links a, .nav-dropdown-menu a');

    // Sticky navbar on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileClose.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    });

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // Dropdown toggle
    dropdownBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const expanded = dropdownBtn.getAttribute('aria-expanded') === 'true' ? 'false' : 'true';
        dropdownBtn.setAttribute('aria-expanded', expanded);
        dropdownMenu.style.display = expanded ? 'block' : 'none';
    });

    // Close dropdown on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-dropdown')) {
            dropdownBtn.setAttribute('aria-expanded', 'false');
            dropdownMenu.style.display = 'none';
        }
    });

    // Smooth scroll with "Om" transition effect
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(targetId);
                if (target) {
                    // Show "Om" overlay effect
                    const omOverlay = document.createElement('div');
                    omOverlay.className = 'om-transition';
                    omOverlay.textContent = 'ॐ';
                    document.body.appendChild(omOverlay);
                    setTimeout(() => {
                        omOverlay.classList.add('fade');
                        setTimeout(() => omOverlay.remove(), 800);
                    }, 300);

                    // Scroll to target
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Highlight active section on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 150) {
                current = section.id;
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}