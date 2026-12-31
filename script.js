<!DOCTYPE html>
<html lang="sw">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Smart Ujenzi TZ | Kikokotoo cha Vifaa vya Ujenzi Tanzania</title>
    <meta name="description" content="Kokotoa vifaa vya ujenzi, gharama za nyumba, na tengeneza BOQ ripoti kwa usahihi wa 95.5%. Jukwaa la teknolojia ya ujenzi Tanzania.">
    <meta property="og:title" content="Smart Ujenzi TZ - Construction Estimation Platform">
    <meta property="og:description" content="Premium construction technology platform for Tanzania. Calculate building materials accurately.">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://smartujenzitz.github.io/">
    <link rel="canonical" href="https://smartujenzitz.github.io/">
    <link rel="manifest" href="manifest.json">
    <meta name="theme-color" content="#FF8A00">
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="style.css">
    
    <style>
        /* Hero Section */
        .hero-section { 
            background: linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 50%, #1a365d 100%); 
            color: white; padding: var(--space-20) 0; position: relative; overflow: hidden; min-height: 80vh;
            display: flex; align-items: center;
        }
        .hero-bg-pattern {
            position: absolute; inset: 0; opacity: 0.05;
            background-image: 
                linear-gradient(rgba(255,138,0,1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,138,0,1) 1px, transparent 1px);
            background-size: 60px 60px;
        }
        .hero-glow {
            position: absolute; width: 500px; height: 500px; border-radius: 50%;
            background: radial-gradient(circle, rgba(255,138,0,0.15), transparent 70%);
            top: -200px; right: -200px; animation: pulse 4s ease-in-out infinite;
        }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
        .hero-content { position: relative; z-index: 2; display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-12); align-items: center; }
        .hero-text h1 { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 800; line-height: 1.1; margin-bottom: var(--space-6); }
        .hero-text p { font-size: var(--fs-lg); color: rgba(255,255,255,0.8); margin-bottom: var(--space-8); line-height: 1.7; }
        .hero-buttons { display: flex; gap: var(--space-4); flex-wrap: wrap; }
        .hero-stats { display: flex; gap: var(--space-8); margin-top: var(--space-10); }
        .hero-stat .num { font-family: var(--font-display); font-size: var(--fs-3xl); font-weight: 800; color: var(--orange); }
        .hero-stat .lbl { font-size: var(--fs-sm); color: rgba(255,255,255,0.6); }
        
        /* Hero Visual Card */
        .hero-visual { position: relative; }
        .estimate-card-preview {
            background: var(--surface); border-radius: var(--radius-xl); padding: var(--space-8);
            box-shadow: 0 25px 60px rgba(0,0,0,0.3); color: var(--text-1);
            transform: rotate(2deg); transition: transform var(--transition-slow);
        }
        .estimate-card-preview:hover { transform: rotate(0deg) scale(1.02); }
        .preview-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-5); padding-bottom: var(--space-4); border-bottom: 2px solid var(--border); }
        .preview-row { display: flex; justify-content: space-between; padding: var(--space-3) 0; border-bottom: 1px dashed var(--border); font-size: var(--fs-sm); }
        .preview-row:last-child { border-bottom: none; }
        .preview-total { background: var(--surface-2); padding: var(--space-4); border-radius: var(--radius-md); margin-top: var(--space-4); display: flex; justify-content: space-between; font-weight: 700; font-size: var(--fs-lg); }
        .preview-total span:last-child { color: var(--orange); }
        
        @media (max-width: 900px) { .hero-content { grid-template-columns: 1fr; } .hero-visual { display: none; } }
        
        /* Features Grid */
        .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: var(--space-6); }
        .feature-card { padding: var(--space-8); text-align: center; }
        .feature-icon { width: 64px; height: 64px; border-radius: var(--radius-lg); background: rgba(255,138,0,0.1); color: var(--orange); display: flex; align-items: center; justify-content: center; font-size: 1.5rem; margin: 0 auto var(--space-5); }
        .feature-card h3 { font-size: var(--fs-xl); margin-bottom: var(--space-3); }
        .feature-card p { color: var(--text-2); font-size: var(--fs-sm); }
        
        /* How It Works */
        .steps-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: var(--space-8); position: relative; }
        .step-card { text-align: center; padding: var(--space-8); }
        .step-number { width: 48px; height: 48px; border-radius: 50%; background: var(--orange); color: white; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 800; font-size: var(--fs-xl); margin: 0 auto var(--space-5); }
        .step-card h3 { margin-bottom: var(--space-3); }
        .step-card p { color: var(--text-2); font-size: var(--fs-sm); }
        
        /* Quick Calculator */
        .quick-calc { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: var(--space-10); box-shadow: var(--shadow-lg); }
        .quick-calc-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: var(--space-4); margin-bottom: var(--space-6); }
        
        /* FAQ */
        .faq-list { max-width: 800px; margin: 0 auto; }
        .faq-item { border: 1px solid var(--border); border-radius: var(--radius-md); margin-bottom: var(--space-3); overflow: hidden; background: var(--surface); }
        .faq-question { padding: var(--space-5); font-weight: 600; cursor: pointer; display: flex; justify-content: space-between; align-items: center; transition: background var(--transition-fast); }
        .faq-question:hover { background: var(--surface-2); }
        .faq-answer { padding: 0 var(--space-5) var(--space-5); color: var(--text-2); display: none; line-height: 1.7; }
        .faq-item.open .faq-answer { display: block; }
        .faq-item.open .faq-question i { transform: rotate(180deg); }
        
        /* CTA Banner */
        .cta-banner { background: linear-gradient(135deg, var(--orange), var(--orange-dark)); color: white; padding: var(--space-16) 0; text-align: center; border-radius: var(--radius-xl); margin: var(--space-16) 0; }
        .cta-banner h2 { font-size: var(--fs-3xl); margin-bottom: var(--space-4); }
        .cta-banner p { opacity: 0.9; margin-bottom: var(--space-8); font-size: var(--fs-lg); }
        .cta-banner .btn { background: white; color: var(--orange); }
    </style>
</head>
<body>

<div id="preloader">
    <div class="loader-logo"><i class="fas fa-hard-hat"></i></div>
    <div class="loader-bar"></div>
    <div class="loader-text" data-i18n="common.loading">INAPAKIA...</div>
</div>

<!-- NAVBAR -->
<nav class="navbar">
    <div class="container nav-container">
        <a href="index.html" class="nav-logo">
            <div class="nav-logo-icon"><i class="fas fa-hard-hat"></i></div>
            <span>Smart<span style="color:var(--orange)">Ujenzi</span>TZ</span>
        </a>
        <ul class="nav-menu" id="navMenu">
            <li><a href="index.html" class="nav-link active" data-i18n="nav.home">Nyumbani</a></li>
            <li><a href="kokotoa.html" class="nav-link" data-i18n="nav.calculate">Kokotoa</a></li>
            <li><a href="dashboard.html" class="nav-link" data-i18n="nav.dashboard">Dashboard</a></li>
            <li><a href="analytics.html" class="nav-link" data-i18n="nav.analytics">Analytics</a></li>
            <li><a href="mwongozo.html" class="nav-link" data-i18n="nav.guide">Mwongozo</a></li>
            <li><a href="kuhusu.html" class="nav-link" data-i18n="nav.about">Kuhusu</a></li>
            <li><a href="wasiliana.html" class="nav-link" data-i18n="nav.contact">Wasiliana</a></li>
        </ul>
        <div class="nav-actions">
            <div class="lang-selector">
                <button class="lang-btn active" data-lang="sw">SW</button>
                <button class="lang-btn" data-lang="en">EN</button>
            </div>
            <button class="btn btn-icon btn-secondary" id="themeToggle" aria-label="Theme"><i class="fas fa-moon"></i></button>
            <a href="auth.html" class="btn btn-primary btn-sm" id="loginBtn" data-i18n="nav.login">Ingia</a>
            <button class="btn btn-icon btn-secondary nav-toggle" id="mobileToggle" aria-label="Menu"><i class="fas fa-bars"></i></button>
        </div>
    </div>
</nav>

<!-- HERO SECTION -->
<section class="hero-section">
    <div class="hero-bg-pattern"></div>
    <div class="hero-glow"></div>
    <div class="container hero-content">
        <div class="hero-text">
            <span class="section-tag" style="background: rgba(255,138,0,0.2); color: var(--orange);" data-i18n="hero.tagline">Teknolojia ya Ujenzi Tanzania</span>
            <h1><span data-i18n="hero.title">Kokotoa Vifaa vya Ujenzi kwa</span> <span class="text-gradient" style="-webkit-text-fill-color: #FF8A00;" data-i18n="hero.title.highlight">Usahihi wa 95.5%</span></h1>
            <p data-i18n="hero.subtitle">Pata makadirio sahihi ya tofali, saruji, bati, nondo na vifaa vingine vyote kwa sekunde chache.</p>
            <div class="hero-buttons">
                <a href="kokotoa.html" class="btn btn-primary btn-lg"><i class="fas fa-calculator"></i> <span data-i18n="hero.cta.primary">Anza Kukokotoa</span></a>
                <a href="mwongozo.html" class="btn btn-outline btn-lg" style="border-color: white; color: white;"><span data-i18n="hero.cta.secondary">Jifunze Zaidi</span></a>
            </div>
            <div class="hero-stats">
                <div class="hero-stat"><div class="num">5,000+</div><div class="lbl">Wateja</div></div>
                <div class="hero-stat"><div class="num">95.5%</div><div class="lbl">Usahihi</div></div>
                <div class="hero-stat"><div class="num">26</div><div class="lbl">Mikoa</div></div>
            </div>
        </div>
        <div class="hero-visual">
            <div class="estimate-card-preview">
                <div class="preview-header">
                    <strong>Nyumba ya Ghorofa 1</strong>
                    <span class="badge badge-success"><i class="fas fa-check"></i> Estimated</span>
                </div>
                <div class="preview-row"><span>Tofali</span><strong>4,250 pcs</strong></div>
                <div class="preview-row"><span>Saruji</span><strong>185 bags</strong></div>
                <div class="preview-row"><span>Bati</span><strong>120 sheets</strong></div>
                <div class="preview-row"><span>Nondo 12mm</span><strong>185 bars</strong></div>
                <div class="preview-row"><span>Mchanga</span><strong>8 lorries</strong></div>
                <div class="preview-total"><span>Jumla</span><span>TZS 12,450,000</span></div>
            </div>
        </div>
    </div>
</section>

<!-- FEATURES -->
<section class="section">
    <div class="container">
        <div class="section-header reveal">
            <span class="section-tag"><i class="fas fa-star"></i> <span data-i18n="features.title">Kwa Nini Smart Ujenzi TZ?</span></span>
            <h2 class="section-title" data-i18n="features.subtitle">Zana za kitaalamu kwa ajili ya wateja wetu</h2>
        </div>
        <div class="features-grid">
            <div class="card card-hover feature-card reveal">
                <div class="feature-icon"><i class="fas fa-calculator"></i></div>
                <h3 data-i18n="feature.calc.title">Kikokotoo cha Kisasa</h3>
                <p data-i18n="feature.calc.desc">Kanuni za TBS na uzingatiaji wa aina ya udongo.</p>
            </div>
            <div class="card card-hover feature-card reveal">
                <div class="feature-icon"><i class="fas fa-tags"></i></div>
                <h3 data-i18n="feature.price.title">Bei za Soko</h3>
                <p data-i18n="feature.price.desc">Bei halisi za vifaa Tanzania, zinasasishwa mara kwa mara.</p>
            </div>
            <div class="card card-hover feature-card reveal">
                <div class="feature-icon"><i class="fas fa-file-invoice"></i></div>
                <h3 data-i18n="feature.boq.title">BOQ Ripoti</h3>
                <p data-i18n="feature.boq.desc">Tengeneza ripoti ya Bill of Quantities ya kitaalamu.</p>
            </div>
            <div class="card card-hover feature-card reveal">
                <div class="feature-icon"><i class="fas fa-project-diagram"></i></div>
                <h3 data-i18n="feature.track.title">Fuatilia Mradi</h3>
                <p data-i18n="feature.track.desc">Simamia hatua za ujenzi kutoka msingi hadi kamilifu.</p>
            </div>
        </div>
    </div>
</section>

<!-- HOW IT WORKS -->
<section class="section" style="background: var(--surface);">
    <div class="container">
        <div class="section-header reveal">
            <h2 class="section-title" data-i18n="how.title">Inafanyaje Kazi?</h2>
        </div>
        <div class="steps-grid">
            <div class="step-card reveal">
                <div class="step-number">1</div>
                <h3 data-i18n="how.step1.title">Weka Vipimo</h3>
                <p data-i18n="how.step1.desc">Ingiza urefu, upana, na aina ya nyumba yako.</p>
            </div>
            <div class="step-card reveal">
                <div class="step-number">2</div>
                <h3 data-i18n="how.step2.title">Kokotoa</h3>
                <p data-i18n="how.step2.desc">Mfumo utatumia kanuni za uhandisi kupata majibu.</p>
            </div>
            <div class="step-card reveal">
                <div class="step-number">3</div>
                <h3 data-i18n="how.step3.title">Pakua Ripoti</h3>
                <p data-i18n="how.step3.desc">Pata PDF kamili ya BOQ na bei za vifaa.</p>
            </div>
        </div>
    </div>
</section>

<!-- QUICK CALCULATOR -->
<section class="section">
    <div class="container">
        <div class="quick-calc reveal">
            <h3 style="margin-bottom: var(--space-6);"><i class="fas fa-bolt" style="color: var(--orange);"></i> <span data-i18n="calc.title">Kokotoo la Haraka</span></h3>
            <div class="quick-calc-form">
                <div class="form-group"><label class="form-label" data-i18n="calc.length">Urefu (Mita)</label><input type="number" id="quickLength" class="form-input" value="12"></div>
                <div class="form-group"><label class="form-label" data-i18n="calc.width">Upana (Mita)</label><input type="number" id="quickWidth" class="form-input" value="10"></div>
                <div class="form-group"><label class="form-label" data-i18n="calc.rooms">Vyumba</label><select id="quickRooms" class="form-select"><option value="2">2</option><option value="3">3</option><option value="4">4</option></select></div>
                <div class="form-group"><label class="form-label">&nbsp;</label><a href="#" class="btn btn-primary btn-block" onclick="goToCalculator(event)"><i class="fas fa-arrow-right"></i> <span data-i18n="calc.calculate">Kokotoa Sasa</span></a></div>
            </div>
        </div>
    </div>
</section>

<!-- FAQ -->
<section class="section" style="background: var(--surface);">
    <div class="container">
        <div class="section-header reveal">
            <h2 class="section-title" data-i18n="faq.title">Maswali Yanayoulizwa Mara Kwa Mara</h2>
        </div>
        <div class="faq-list">
            <div class="faq-item reveal">
                <div class="faq-question" onclick="this.parentElement.classList.toggle('open')">
                    <span data-i18n="faq.q1">Je, makadirio haya ni sahihi 100%?</span>
                    <i class="fas fa-chevron-down"></i>
                </div>
                <div class="faq-answer" data-i18n="faq.a1">Makadirio yetu yana usahihi wa 95.5%. Kwa mradi mkubwa, tunapendekeza kuthibitisha na mhandisi mtaalamu.</div>
            </div>
            <div class="faq-item reveal">
                <div class="faq-question" onclick="this.parentElement.classList.toggle('open')">
                    <span data-i18n="faq.q2">Je, ninaweza kutumia tovuti bila intaneti?</span>
                    <i class="fas fa-chevron-down"></i>
                </div>
                <div class="faq-answer" data-i18n="faq.a2">Ndiyo! Tovuti yetu inaweza kufungwa kama app kwenye simu yako.</div>
            </div>
            <div class="faq-item reveal">
                <div class="faq-question" onclick="this.parentElement.classList.toggle('open')">
                    <span data-i18n="faq.q3">Bei za vifaa ni za eneo gani?</span>
                    <i class="fas fa-chevron-down"></i>
                </div>
                <div class="faq-answer" data-i18n="faq.a3">Bei ni za wastani wa soko la Dar es Salaam. Unaweza kubadilisha bei kulingana na duka lako.</div>
            </div>
        </div>
    </div>
</section>

<!-- CTA BANNER -->
<section class="section">
    <div class="container">
        <div class="cta-banner reveal">
            <h2 data-i18n="hero.cta.primary">Anza Kukokotoa Leo!</h2>
            <p data-i18n="hero.subtitle">Pata makadirio sahihi ya vifaa vya ujenzi kwa sekunde chache.</p>
            <a href="kokotoa.html" class="btn btn-lg"><i class="fas fa-rocket"></i> <span data-i18n="hero.cta.primary">Anza Kukokotoa</span></a>
        </div>
    </div>
</section>

<!-- FOOTER -->
<footer class="footer">
    <div class="container">
        <div class="footer-grid">
            <div class="footer-col">
                <h4>Smart<span style="color:var(--orange)">Ujenzi</span>TZ</h4>
                <p style="opacity:0.7; margin-top: var(--space-4);" data-i18n="footer.tagline">Jenga kwa ujasiri na hesabu sahihi za kisasa.</p>
                <div style="display:flex; gap:var(--space-3); margin-top:var(--space-5);">
                    <a href="#"><i class="fab fa-facebook"></i></a>
                    <a href="#"><i class="fab fa-instagram"></i></a>
                    <a href="#"><i class="fab fa-tiktok"></i></a>
                    <a href="#"><i class="fab fa-youtube"></i></a>
                </div>
            </div>
            <div class="footer-col">
                <h4 data-i18n="footer.quickLinks">Viungo vya Haraka</h4>
                <a href="index.html" data-i18n="nav.home">Nyumbani</a>
                <a href="kokotoa.html" data-i18n="nav.calculate">Kokotoa</a>
                <a href="dashboard.html" data-i18n="nav.dashboard">Dashboard</a>
                <a href="profile.html" data-i18n="nav.profile">Profaili</a>
            </div>
            <div class="footer-col">
                <h4 data-i18n="footer.resources">Rasilimali</h4>
                <a href="mwongozo.html" data-i18n="nav.guide">Mwongozo</a>
                <a href="bei.html">Bei za Vifaa</a>
                <a href="faq.html" data-i18n="faq.title">FAQ</a>
                <a href="privacy.html">Faragha</a>
            </div>
            <div class="footer-col">
                <h4 data-i18n="footer.contact">Wasiliana Nasi</h4>
                <a href="tel:+255671441699"><i class="fas fa-phone"></i> +255 671 441 699</a>
                <a href="mailto:info@smartujenzi.tz"><i class="fas fa-envelope"></i> info@smartujenzi.tz</a>
                <a href="https://wa.me/255671441699"><i class="fab fa-whatsapp"></i> WhatsApp</a>
                <div style="margin-top: var(--space-5);">
                    <label style="font-size: var(--fs-xs); opacity:0.6;" data-i18n="footer.language">Lugha</label>
                    <div class="lang-selector" style="margin-top: var(--space-2);">
                        <button class="lang-btn active" data-lang="sw">Kiswahili</button>
                        <button class="lang-btn" data-lang="en">English</button>
                    </div>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <p data-i18n="footer.copyright">© 2027 Smart Ujenzi TZ. Haki zote zimehifadhiwa.</p>
            <div>
                <a href="terms.html" style="opacity:0.6;">Terms</a> · 
                <a href="privacy.html" style="opacity:0.6;">Privacy</a>
            </div>
        </div>
    </div>
</footer>

<a href="https://wa.me/255671441699" target="_blank" class="floating-whatsapp" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>

<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"></script>
<script src="translations.js"></script>
<script src="script.js"></script>
<script>
    firebase.initializeApp({
        apiKey: "AIzaSyBpss_rfwT0FRK7WNLnSVu_mazASFjV2K4",
        authDomain: "smart-ujenzi-tz.firebaseapp.com",
        projectId: "smart-ujenzi-tz",
        storageBucket: "smart-ujenzi-tz.firebasestorage.app",
        messagingSenderId: "550445075208",
        appId: "1:550445075208:web:3d4293749d6dd594b47abd"
    });
    const auth = firebase.auth();
    
    auth.onAuthStateChanged((user) => {
        const loginBtn = document.getElementById('loginBtn');
        if (user) {
            loginBtn.href = 'profile.html';
            loginBtn.innerHTML = `<img src="${user.photoURL || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(user.displayName||'U') + '&background=FF8A00&color=fff'}" style="width:28px;height:28px;border-radius:50%;">`;
        }
    });
    
    function goToCalculator(e) {
        e.preventDefault();
        const L = document.getElementById('quickLength').value;
        const W = document.getElementById('quickWidth').value;
        const R = document.getElementById('quickRooms').value;
        sessionStorage.setItem('quickCalc', JSON.stringify({length: L, width: W, rooms: R}));
        window.location.href = 'kokotoa.html';
    }
</script>
</body>
</html>
