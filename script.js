/* ============================================================
   SMART UJENZI TZ — SHARED SCRIPT
   Theme, Preloader, Navigation, Scroll Reveal, Utils
   ============================================================ */

// ===== THEME MANAGER =====
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('smartUjenzi_theme') || 'light';
        this.init();
    }
    
    init() {
        this.apply();
        this.bindToggle();
    }
    
    toggle() {
        this.theme = this.theme === 'dark' ? 'light' : 'dark';
        this.apply();
        localStorage.setItem('smartUjenzi_theme', this.theme);
    }
    
    apply() {
        document.documentElement.setAttribute('data-theme', this.theme);
        document.body.setAttribute('data-theme', this.theme);
        const icon = document.querySelector('#themeToggle i');
        if (icon) icon.className = this.theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
    
    bindToggle() {
        document.getElementById('themeToggle')?.addEventListener('click', () => this.toggle());
    }
}

// ===== PRELOADER =====
function hidePreloader() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => { preloader.style.display = 'none'; }, 400);
        }, 300);
    }
}

// ===== MOBILE NAVIGATION =====
function initMobileNav() {
    const toggle = document.getElementById('mobileToggle');
    const menu = document.getElementById('navMenu');
    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            menu.classList.toggle('open');
            const icon = toggle.querySelector('i');
            icon.className = menu.classList.contains('open') ? 'fas fa-times' : 'fas fa-bars';
        });
        // Close on link click
        menu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('open');
                toggle.querySelector('i').className = 'fas fa-bars';
            });
        });
    }
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ===== LANGUAGE SELECTOR BINDING =====
function initLanguageSelector() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = btn.dataset.lang;
            window.i18n?.setLanguage(lang);
        });
    });
}

// ===== UTILITY FUNCTIONS =====
const Utils = {
    formatCurrency(amount) {
        return 'TZS ' + Number(amount || 0).toLocaleString();
    },
    
    formatDate(dateStr) {
        if (!dateStr) return '-';
        return new Date(dateStr).toLocaleDateString(window.i18n?.currentLang === 'en' ? 'en-US' : 'sw-TZ', {
            year: 'numeric', month: 'short', day: 'numeric'
        });
    },
    
    sanitize(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    },
    
    debounce(fn, delay = 300) {
        let timer;
        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), delay);
        };
    },
    
    toast(message, type = 'success') {
        const existing = document.getElementById('global-toast');
        if (existing) existing.remove();
        
        const toast = document.createElement('div');
        toast.id = 'global-toast';
        toast.style.cssText = `
            position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%) translateY(80px);
            background: ${type === 'error' ? '#EF4444' : '#10B981'}; color: white;
            padding: 14px 28px; border-radius: 12px; font-size: 0.9rem; font-weight: 600;
            opacity: 0; transition: all 0.35s ease; z-index: 9999; box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        `;
        toast.textContent = message;
        document.body.appendChild(toast);
        
        requestAnimationFrame(() => {
            toast.style.transform = 'translateX(-50%) translateY(0)';
            toast.style.opacity = '1';
        });
        
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 350);
        }, 3000);
    }
};

// ===== INITIALIZE ON LOAD =====
document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
    initMobileNav();
    initScrollReveal();
    initLanguageSelector();
    hidePreloader();
});
