/* =========================================
   SMART UJENZI TZ - CORE SYSTEM LOGIC
   2027 Premium Platform
   ========================================= */

// === 1. APWRITE CONFIGURATION (Msingi wa Database) ===
// Tunatumia ID ulizonipa kwenye URLs zako za Appwrite
const APPWRITE_CONFIG = {
    endpoint: 'https://nyc.cloud.appwrite.io/v1',
    projectId: '6b34109300049b0b8dc1',
    databaseId: '6b3410b2002cee747ee4',
    collections: {
        users: '6b341257001280d14a40',
        estimates: '6b341455001c527556e2',
        payments: '6b3416a9001af02bda73'
    }
};

// Initialize Appwrite (Itafanya kazi tu ukisha include Appwrite SDK kwenye HTML)
let databases, account;
if (typeof Appwrite !== 'undefined') {
    const client = new Appwrite.Client()
        .setEndpoint(APPWRITE_CONFIG.endpoint)
        .setProject(APPWRITE_CONFIG.projectId);
    
    databases = new Appwrite.Databases(client);
    account = new Appwrite.Account(client);
    console.log("✅ Appwrite Initialized Successfully");
}

// === 2. PRELOADER LOGIC ===
// Hii inaficha loader baada ya page kupakia
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
            // Futa kabisa baada ya animation kumalizika
            setTimeout(() => { preloader.style.display = 'none'; }, 500);
        }, 800); // Inaonekana kwa sekunde 0.8
    }
});

// === 3. THEME TOGGLE (Dark/Light Mode) ===
// Inakumbuka theme ya mtumiaji hata baada ya refresh
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme') || 'light';

// Apply saved theme on load
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        showToast(`Theme imebadilishwa kuwa ${newTheme === 'dark' ? 'Giza' : 'Mwanga'}`, 'info');
    });
}

function updateThemeIcon(theme) {
    if (!themeToggle) return;
    const icon = themeToggle.querySelector('i');
    if (icon) {
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// === 4. MOBILE MENU TOGGLE ===
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navMenu.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
            icon.className = navMenu.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
        }
    });

    // Funga menu ukibofya nje
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            if (mobileToggle.querySelector('i')) {
                mobileToggle.querySelector('i').className = 'fas fa-bars';
            }
        }
    });

    // Funga menu ukibofya link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if (mobileToggle.querySelector('i')) {
                mobileToggle.querySelector('i').className = 'fas fa-bars';
            }
        });
    });
}

// === 5. TOAST NOTIFICATION SYSTEM ===
// Hii inaunda notifications nzuri za kisasa
function showToast(message, type = 'success') {
    // Unda container kama haipo
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    // Unda toast
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = 'fa-check-circle';
    if (type === 'error') icon = 'fa-exclamation-circle';
    if (type === 'warning') icon = 'fa-exclamation-triangle';
    if (type === 'info') icon = 'fa-info-circle';

    toast.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    // Futa baada ya sekunde 4
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// === 6. ACTIVE NAVIGATION LINK ===
// Ina-highlight link ya page uliyo nayo wazi
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPath) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

// === 7. SMOOTH SCROLL FOR ANCHOR LINKS ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            const offsetTop = targetElement.offsetTop - 80; // Kwa sababu ya sticky navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// === 8. UTILITY FUNCTIONS (Zitakazotumika kwenye Calculator) ===

// Format namba kama TZS (Mfano: 1,200,000)
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US').format(amount);
}

// Validate input (hakikisha ni namba na > 0)
function validateInput(value, fieldName) {
    const num = parseFloat(value);
    if (isNaN(num) || num <= 0) {
        showToast(`${fieldName} lazima iwe namba sahihi zaidi ya 0`, 'error');
        return null;
    }
    return num;
}

// Save data to LocalStorage (Kwa offline/temporary storage)
function saveToLocal(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

// Load data from LocalStorage
function loadFromLocal(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        return null;
    }
}

// === 9. CONSOLE WELCOME MESSAGE ===
console.log('%c🏗️ Smart Ujenzi TZ', 'font-size: 24px; font-weight: bold; color: #10b981;');
console.log('%cPremium Construction Calculator Platform (2027 Edition)', 'font-size: 14px; color: #64748b;');
console.log('%cImetengenezwa kwa ❤️ kwa ajili ya Watanzania wanaojienga.', 'font-size: 12px; color: #94a3b8;');
// ==========================================
// ✅ 2027 UPGRADE: Modular Calculation Engine
// ==========================================
function calculateConstructionCost(inputs) {
    const { length, width, rooms, soilFactor, roofType, wastage, isGreen, prices } = inputs;
    
    const H = 2.7; // Urefu wa kawaida wa ukuta
    const floorArea = length * width;
    const perim = 2 * (length + width);
    const netWall = (perim * H * (1 + rooms * 0.12)) * 0.85; // 0.85 ni kwa ajili ya milango na madirisha
    
    const roofArea = floorArea * (roofType === 'hip' ? 1.5 : roofType === 'flat' ? 1.05 : 1.3);
    const foundVol = perim * 0.9 * 0.6 * soilFactor;
    
    // Green building inapunguza gharama za ukuta ~15%
    const wallMultiplier = isGreen ? 0.85 : 1.0; 
    const wf = 1 + (wastage / 100);

    return [
        { name: isGreen ? 'Matofali Bonye (Interlocking)' : 'Tofali la Kawaida', section: 'Kuta', qty: Math.ceil(netWall * 52 * wf * wallMultiplier), unit: 'vipande', price: prices.brick },
        { name: 'Saruji', section: 'Msingi/Kuta', qty: Math.ceil((netWall * 0.22 + netWall * 2 * 0.15) * wf), unit: 'mifuko', price: prices.cement },
        { name: 'Mchanga', section: 'Msingi/Kuta', qty: Math.ceil((foundVol * 1.4 + netWall * 0.015) * wf), unit: 'm³', price: prices.sand },
        { name: 'Chuma', section: 'Msingi/Kuta', qty: Math.ceil(floorArea * 0.012 * wf), unit: 'kg', price: prices.steel }
    ];
}

// ==========================================
// ✅ 2027 UPGRADE: Register Service Worker
// ==========================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(reg => console.log('✅ Service Worker registered:', reg.scope))
            .catch(err => console.log('❌ Service Worker registration failed:', err));
    });
}
