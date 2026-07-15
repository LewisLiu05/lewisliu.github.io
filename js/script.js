/**
 * Main JavaScript — Language switching, nav interactions, scroll effects
 */

(function () {
    'use strict';

    // --- State ---
    let currentLang = 'zh';

    // --- DOM Elements ---
    const langToggle = document.getElementById('lang-toggle');
    const langZh = langToggle.querySelector('.lang-zh');
    const langEn = langToggle.querySelector('.lang-en');
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = navbar.querySelector('.nav-links');
    const allNavLinks = navLinks.querySelectorAll('a');

    // --- Language Switching ---

    function setLanguage(lang) {
        currentLang = lang;

        // Update toggle button UI
        if (lang === 'zh') {
            langZh.classList.add('active');
            langEn.classList.remove('active');
        } else {
            langEn.classList.add('active');
            langZh.classList.remove('active');
        }

        // Update HTML lang attribute
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

        // Update all i18n elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (i18n[lang] && i18n[lang][key]) {
                el.textContent = i18n[lang][key];
            }
        });

        // Update nav links
        document.querySelectorAll('[data-i18n-nav]').forEach(el => {
            const key = 'nav-' + el.getAttribute('data-i18n-nav');
            if (i18n[lang] && i18n[lang][key]) {
                el.textContent = i18n[lang][key];
            }
        });

        // Store preference
        try {
            localStorage.setItem('lewis-site-lang', lang);
        } catch (e) { /* ignore */ }
    }

    langToggle.addEventListener('click', () => {
        const newLang = currentLang === 'zh' ? 'en' : 'zh';
        setLanguage(newLang);
    });

    // Load saved language preference (default: zh to match resume primary language)
    function initLanguage() {
        let saved = 'zh';
        try {
            saved = localStorage.getItem('lewis-site-lang') || 'zh';
        } catch (e) { /* ignore */ }
        // Validate
        if (!['zh', 'en'].includes(saved)) saved = 'zh';
        setLanguage(saved);
    }

    // --- Navbar Scroll Effect ---
    function updateNavbarScroll() {
        if (window.scrollY > 10) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Highlight active nav link based on scroll position
        const sections = document.querySelectorAll('section[id]');
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });

        allNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateNavbarScroll, { passive: true });

    // --- Mobile Menu ---
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('open')) {
            icon.className = 'fas fa-times';
        } else {
            icon.className = 'fas fa-bars';
        }
    });

    // Close mobile menu when clicking a link
    allNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            mobileMenuBtn.querySelector('i').className = 'fas fa-bars';
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target)) {
            navLinks.classList.remove('open');
            mobileMenuBtn.querySelector('i').className = 'fas fa-bars';
        }
    });

    // --- Smooth scroll for all anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // --- Initialize ---
    initLanguage();
    updateNavbarScroll();

})();
