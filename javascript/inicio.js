document.addEventListener('DOMContentLoaded', function() {
    
    // ====================================================
    // ================ ELEMENTOS DO DOM ==================
    // ====================================================
    // --- Elementos de funcionalidades gerais ---
    const menuBtn = document.getElementById('menuBtn');
    const navMenu = document.getElementById('navMenu');
    const aboutTabs = document.querySelectorAll('.about-tab-btn');
    const aboutContentCards = document.querySelectorAll('.about-content-card');
    
    // --- Elementos da Lâmpada Interativa ---
    const ideaBulb = document.getElementById('idea-bulb');
    const ideaText = document.getElementById('idea-text');

    // --- Elementos de configurações (dark-mode.js / config.js) ---
    const settingsBtn = document.getElementById('settingsBtn');
    const settingsDropdown = document.getElementById('settingsDropdown');
    const darkModeToggle = document.getElementById('darkModeToggle');
    const profileLink = document.getElementById('profileLink');
    const myProductsLink = document.getElementById('myProductsLink');
    const loginLink = document.getElementById('loginLink');
    const logoutBtn = document.getElementById('logoutBtn');
    const body = document.body;

    // ====================================================
    // ================== MENU MOBILE =====================
    // ====================================================
    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
            menuBtn.setAttribute('aria-expanded', !isExpanded);
        });

        document.addEventListener('click', (event) => {
            const isClickInsideNav = navMenu.contains(event.target);
            const isClickOnMenuBtn = menuBtn.contains(event.target);
            if (!isClickInsideNav && !isClickOnMenuBtn && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // ====================================================
    // ============== LÓGICA DAS TABS 'SOBRE' =============
    // ====================================================
    if (aboutTabs.length > 0) {
        aboutTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetId = tab.dataset.tab;
                aboutTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                aboutContentCards.forEach(card => {
                    card.classList.toggle('active', card.id === targetId);
                });
            });
        });
    }
    
    // ====================================================
    // ============== ANIMAÇÃO AO ROLAR (SCROLL) ==========
    // ====================================================
    const observerOptions = {
        threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('features-grid')) {
                    const cards = entry.target.querySelectorAll('.feature-card');
                    cards.forEach((card, index) => {
                        card.style.transition = `opacity 0.5s ease ${index * 0.2}s, transform 0.5s ease ${index * 0.2}s`;
                        card.classList.add('visible');
                    });
                } else {
                    entry.target.classList.add('visible');
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.about-us-section, .features-grid');
    elementsToAnimate.forEach(el => observer.observe(el));

    // ====================================================
    // ============= LÓGICA DA LÂMPADA INTERATIVA =========
    // ====================================================
    if (ideaBulb && ideaText) {
        ideaBulb.addEventListener('click', () => {
            ideaBulb.classList.toggle('glow');
            ideaText.classList.toggle('visible');
        });
    }

    // ====================================================
    // ============== LÓGICA DO MODO ESCURO ===============
    // ====================================================
    const updateDarkModeState = (isDark) => {
        body.classList.toggle('dark-mode', isDark);
        if (darkModeToggle) {
            darkModeToggle.innerHTML = isDark ? '☀️ Modo Claro' : '🌙 Modo Escuro';
        }
    };
    
    const isDarkModeSaved = localStorage.getItem('darkMode') === 'true';
    updateDarkModeState(isDarkModeSaved);

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            const isCurrentlyDark = body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', !isCurrentlyDark);
            updateDarkModeState(!isCurrentlyDark);
        });
    }

    // ====================================================
    // =============== LÓGICA DO DROPDOWN =================
    // ====================================================
    if (settingsBtn) {
        settingsBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            if (settingsDropdown) settingsDropdown.classList.toggle('show');
        });
    }

    window.addEventListener('click', () => {
        if (settingsDropdown && settingsDropdown.classList.contains('show')) {
            settingsDropdown.classList.remove('show');
        }
    });

    // ====================================================
    // ================ VERIFICAÇÃO DE LOGIN ================
    // ====================================================
    function checkLoginStatus() {
        const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const toggleElement = (element, show) => {
            if (element) element.style.display = show ? 'block' : 'none';
        };

        toggleElement(loginLink, !loggedIn);
        toggleElement(logoutBtn, loggedIn);
        toggleElement(profileLink, loggedIn);
        toggleElement(myProductsLink, loggedIn);
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.setItem('isLoggedIn', 'false');
            checkLoginStatus();
            window.location.href = 'login.html';
        });
    }

    checkLoginStatus();
});