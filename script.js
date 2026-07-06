// script.js - Shared JavaScript utilities for all pages

document.addEventListener('DOMContentLoaded', function() {
    console.log('Site Turismo Brasil - Carregado!');

    // Mobile menu toggle (works after components.js injects the header)
    initMobileMenu();

    // Smooth scroll for anchor links
    initSmoothScroll();

    // Unified dark mode toggle with localStorage persistence
    initDarkMode();

    // Card hover animations
    initCardAnimations();

    // Back-to-top button
    initBackToTop();

    console.log('Site desenvolvido pela aluna Jesumira Felix');
});

function initMobileMenu() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.textContent = navLinks.classList.contains('active') ? '\u2715' : '\u2630';
        });
    }

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks) {
                navLinks.classList.remove('active');
                if (mobileMenu) mobileMenu.textContent = '\u2630';
            }
        });
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initDarkMode() {
    // Use the button already in the DOM (from contato.html) or create one
    let toggle = document.getElementById('darkModeToggle');
    if (!toggle) {
        toggle = document.createElement('button');
        toggle.className = 'dark-mode-toggle';
        toggle.id = 'darkModeToggle';
        toggle.title = 'Modo Escuro';
        toggle.innerHTML = '\uD83C\uDF19';
        document.body.appendChild(toggle);
    }

    // Restore saved preference
    if (localStorage.getItem('dark-mode') === 'enabled') {
        document.body.classList.add('dark-mode');
        updateToggleLabel(toggle, true);
    }

    toggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('dark-mode', isDark ? 'enabled' : 'disabled');
        updateToggleLabel(toggle, isDark);
    });
}

function updateToggleLabel(toggle, isDark) {
    // FontAwesome icons on contato page, emoji on other pages
    if (toggle.querySelector('i')) {
        toggle.innerHTML = isDark
            ? '<i class="fas fa-sun"></i>'
            : '<i class="fas fa-moon"></i>';
    } else {
        toggle.innerHTML = isDark ? '\u2600\uFE0F' : '\uD83C\uDF19';
    }
    toggle.title = isDark ? 'Modo Claro' : 'Modo Escuro';
}

function initCardAnimations() {
    document.querySelectorAll('.destino-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
            this.style.boxShadow = '0 15px 30px rgba(0,0,0,0.2)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });
}

function initBackToTop() {
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '\u2191';
    backToTop.style.cssText = [
        'position:fixed', 'bottom:80px', 'right:20px', 'z-index:1000',
        'background:#FF6B35', 'color:white', 'border:none', 'border-radius:50%',
        'width:50px', 'height:50px', 'font-size:1.5rem', 'cursor:pointer',
        'display:none', 'box-shadow:0 2px 10px rgba(0,0,0,0.3)'
    ].join(';');
    document.body.appendChild(backToTop);

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', () => {
        backToTop.style.display = window.scrollY > 500 ? 'block' : 'none';
    });
}