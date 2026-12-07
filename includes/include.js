/**
 * D'Zen Derma - Dynamic Partials Include Loader
 * Loads include/header.html and include/footer.html into #site-header and #site-footer.
 * When changes are made to header.html or footer.html, every page reflects them automatically.
 */
(function () {
    'use strict';

    // Fallback embedded markup for offline or direct file:/// access where CORS blocks fetch
    const EMBEDDED_HEADER = `<!-- ═══════ Floating Pill Navbar v3 ═══════ -->
<nav id="pill-nav" class="pnav" aria-label="Main navigation">
    <!-- Left: Book Now -->
    <div class="pnav__left">
        <a href="../newthree.html#book" class="pnav__cta">
            Book
            <img src="nemonic1.png" class="btn-icon" alt="icon" />
        </a>
    </div>

    <!-- Center: logo -->
    <a href="index.html" class="pnav__logo" aria-label="Home">
        <img src="photos/logo1.png" alt="D'Zen Derma" />
    </a>

    <!-- Right: hamburger -->
    <div class="pnav__right">
        <button class="pnav__burger" id="pnav-burger" aria-label="Open menu">
            <span></span><span></span><span></span>
        </button>
    </div>
</nav>

<!-- Mobile drawer -->
<div class="pnav-overlay" id="pnav-overlay"></div>
<aside class="pnav-drawer" id="pnav-drawer" aria-label="Menu">
    <button class="pnav-drawer__close" id="pnav-close" aria-label="Close menu">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
        </svg>
    </button>
    <div class="pnav-drawer__panels">
        <!-- Level 1 -->
        <ul class="pnav-drawer__list pnav-drawer__panel pnav-drawer__panel--root" data-panel="root">
            <li><a href="our-philosophy.html">Who we are <span>→</span></a></li>
            <li><a href="#" class="pnav-drawer__step" data-step="aesthetics" aria-haspopup="true"
                    aria-expanded="false" aria-controls="pnav-panel-aesthetics">Aesthetics <span>→</span></a></li>
            <li><a href="treatments.html">Treatments <span>→</span></a></li>
            <li><a href="concerns.html">Concerns <span>→</span></a></li>
            <li><a href="treatments.html#cat-wellness">Medicine &amp; Wellness Programmes <span>→</span></a></li>
            <li><a href="dzen-signatures.html">Signature Treatments <span>→</span></a></li>
            <li><a href="pre-bridal.html">Bridal Programs <span>→</span></a></li>
            <li><a href="men.html">Men's Aesthetics <span>→</span></a></li>
            <li><a href="workshops-training.html">Workshops &amp; Training <span>→</span></a></li>
            <li><a href="media.html">Press &amp; Media <span>→</span></a></li>
        </ul>

        <!-- Level 2: Aesthetics (step menu) -->
        <div class="pnav-drawer__panel pnav-drawer__panel--sub" data-panel="aesthetics" data-parent="root" id="pnav-panel-aesthetics"
            aria-hidden="true">
            <button type="button" class="pnav-drawer__back" data-back>
                <span aria-hidden="true">←</span> Back
            </button>
            <p class="pnav-drawer__panel-title">Aesthetics</p>
            <ul class="pnav-drawer__list">
                <li><a href="#" class="pnav-drawer__step" data-step="area" aria-haspopup="true" aria-expanded="false"
                        aria-controls="pnav-panel-area">Explore by Area <span>→</span></a></li>
                <li><a href="treatments.html">Explore by Treatment <span>→</span></a></li>
                <li><a href="concerns.html">Explore by Concern <span>→</span></a></li>
            </ul>
        </div>

        <!-- Level 3: Explore by Area -->
        <div class="pnav-drawer__panel pnav-drawer__panel--sub" data-panel="area" data-parent="aesthetics"
            id="pnav-panel-area" aria-hidden="true">
            <button type="button" class="pnav-drawer__back" data-back>
                <span aria-hidden="true">←</span> Back
            </button>
            <p class="pnav-drawer__panel-title">Explore by Area</p>
            <ul class="pnav-drawer__list">
                <li><a href="treatments.html#cat-face">Face <span>→</span></a></li>
                <li><a href="treatments.html#cat-body">Body <span>→</span></a></li>
                <li><a href="treatments.html#cat-hair">Hair <span>→</span></a></li>
                <li><a href="treatments.html#cat-anti-ageing">Ageing &amp; Longevity <span>→</span></a></li>
            </ul>
        </div>
    </div>
</aside>`;

    const EMBEDDED_FOOTER = `<!-- ═══════════════════════════════════════════════════════════
     CTA + FOOTER OVERLAP SECTION
     ═══════════════════════════════════════════════════════════ -->
<div class="footer-stack-root">
    <!-- CTA Card -->
    <div class="footer-cta-card-wrapper">
        <div class="footer-cta-card">
            <div class="section-header text-center mb-4">
                <span class="section-subtitle">BEGIN YOUR JOURNEY</span>
                <div class="nemonic-separator mx-auto mb-3">
                    <div class="nemonic-line"></div>
                    <img src="logo-header.png" alt="nemonic" class="nemonic-icon" />
                    <div class="nemonic-line"></div>
                </div>
            </div>
            <h2 class="footer-cta-heading">Ready to reveal your most radiant self?</h2>
            <p class="footer-cta-sub">Join thousands who've discovered the art of effortless confidence — crafted for your skin, your story.</p>
            <a href="../newthree.html#book" class="dz-cta footer-cta-btn">
                <span>Book a Consultation</span>
                <img src="nemonic1.png" class="btn-icon" alt="icon" />
            </a>
        </div>
    </div>

    <!-- Footer Reveal Wrapper -->
    <div class="footer-reveal-wrapper">
        <footer class="site-footer" aria-label="Site footer">
            <div class="footer-top">
                <!-- Brand column -->
                <div class="footer-brand">
                    <a href="index.html" class="footer-logo" aria-label="D'Zen Derma home">
                        <img src="photos/logo1.png" alt="D'Zen Derma" style="display: block; height: 64px; width: auto; margin: 0 0 18px;" />
                    </a>
                    <p class="footer-tagline">
                        Where the finest techniques in aesthetic medicine reveal your most luminous, confident self. Crafted for your skin, your story.
                    </p>
                    <div class="footer-socials">
                        <a href="https://instagram.com/dzenderma" class="footer-social-icon" aria-label="Instagram" target="_blank" rel="noopener">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                <circle cx="12" cy="12" r="4"></circle>
                                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"></circle>
                            </svg>
                        </a>
                        <a href="https://www.facebook.com/DZenDerma/" class="footer-social-icon" aria-label="Facebook" target="_blank" rel="noopener">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                            </svg>
                        </a>
                        <a href="https://www.youtube.com/@DZenDerma" class="footer-social-icon" aria-label="YouTube" target="_blank" rel="noopener">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                            </svg>
                        </a>
                    </div>
                </div>

                <!-- Nav columns -->
                <div class="footer-nav-col">
                    <ul class="footer-nav-list">
                        <li><a href="treatments.html">AESTHETICS</a></li>
                        <li><a href="treatments.html#cat-wellness">FUNCTIONAL MEDICINE</a></li>
                        <li><a href="treatments.html#cat-wellness">INTEGRATIVE WELLNESS &amp; LONGEVITY</a></li>
                        <li><a href="treatments.html#cat-anti-ageing">REGENERATIVE AESTHETICS</a></li>
                        <li><a href="workshops-training.html">DOCTOR EDUCATION &amp; WORKSHOPS</a></li>
                    </ul>
                </div>
                <div class="footer-nav-col">
                    <ul class="footer-nav-list">
                        <li><a href="our-philosophy.html">WHO WE ARE</a></li>
                        <li><a href="treatments.html">TREATMENTS</a></li>
                        <li><a href="concerns.html">CONCERNS</a></li>
                        <li><a href="#">TESTIMONIALS</a></li>
                        <li><a href="contact.html">CONTACT US</a></li>
                    </ul>
                </div>

                <!-- Contact info column -->
                <div class="footer-contact-col">
                    <div class="footer-contact-row">
                        <div class="footer-contact-item">
                            <span class="footer-contact-label">Gurgaon Clinic</span>
                            <span class="footer-contact-value">Golf Course Road, Sector 28, Gurugram</span>
                        </div>
                        <div class="footer-contact-item">
                            <span class="footer-contact-label">Delhi Clinic</span>
                            <span class="footer-contact-value">Lajpat Nagar 4, New Delhi</span>
                        </div>
                        <div class="footer-contact-item">
                            <span class="footer-contact-label">Phone &amp; WhatsApp</span>
                            <a href="tel:+919773771610" class="footer-contact-value footer-contact-link">+91-9773771610</a>
                        </div>
                        <div class="footer-contact-item">
                            <span class="footer-contact-label">Email</span>
                            <a href="mailto:rahul@dzenderma.com" class="footer-contact-value footer-contact-link">rahul@dzenderma.com</a>
                        </div>
                    </div>
                </div>
            </div>

            <div class="footer-divider"></div>

            <div class="footer-disclaimer">
                <p class="footer-disclaimer-title">DISCLAIMER:</p>
                <p class="footer-disclaimer-text">This website's information is exclusively intended to educate and raise awareness about dermatology. This is not to be considered a substitute for professional medical advice or a prescription. Since each individual and case is unique, the outcomes of any of the treatments indicated on the page may vary.</p>
            </div>

            <div class="footer-bottom">
                <p class="footer-copyright">© 2026, D'Zen Derma | All Rights Reserved | All prices are exclusive of tax</p>
                <div class="footer-legal-links">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms &amp; Conditions</a>
                    <a href="#">Booking &amp; Cancellation Policy</a>
                </div>
            </div>

            <div class="footer-bottom-strip"></div>
        </footer>
    </div>
</div>

<!-- Embossed Brand Section -->
<section class="embossed-section" id="brandSection">
    <div class="embossed-grain"></div>
    <div class="embossed-lighting"></div>

    <!-- Book Now Pill Button -->
    <a href="../newthree.html#book" class="book-pill-btn" aria-label="Book appointment">
        BOOK NOW
        <img src="nemonic1.png" alt="icon" class="btn-icon">
    </a>

    <!-- Debossed Typography Block -->
    <div class="typography-stage">
        <h1 class="deboss-wordmark" id="wordmark">D'ZEN DERMA</h1>
        <p class="deboss-tagline">Elevating You Inside Out</p>
    </div>
</section>
`;

    // Initialize Pill Navigation interactions
    function initPillNav() {
        const nav = document.getElementById('pill-nav');
        if (!nav) return;

        const burger = document.getElementById('pnav-burger');
        const closeBtn = document.getElementById('pnav-close');
        const drawer = document.getElementById('pnav-drawer');
        const overlay = document.getElementById('pnav-overlay');

        if (!burger || !drawer) return;

        if (burger._hasPnavListener) return;
        burger._hasPnavListener = true;

        function openDrawer() {
            drawer?.classList.add('is-open');
            overlay?.classList.add('is-open');
            burger?.classList.add('is-active');
        }
        function closeDrawer() {
            drawer?.classList.remove('is-open');
            overlay?.classList.remove('is-open');
            burger?.classList.remove('is-active');
        }

        burger.addEventListener('click', function (e) {
            e.stopPropagation();
            if (drawer.classList.contains('is-open')) closeDrawer();
            else openDrawer();
        });

        closeBtn?.addEventListener('click', function (e) {
            e.stopPropagation();
            closeDrawer();
        });

        overlay?.addEventListener('click', function (e) {
            e.stopPropagation();
            closeDrawer();
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeDrawer();
        });

        // ── Step menu: a level-1 item marked .pnav-drawer__step opens its own
        //    panel (data-panel = its data-step); the panel's Back button returns.
        // Panels can nest (data-parent = the panel that opened it). The active
        // panel is shown; its ancestors sit "behind" (slid left); all others are off.
        function parentsOf(panel) {
            const chain = [];
            let p = panel;
            while (p) {
                const name = p.getAttribute('data-parent');
                if (!name || name === 'root') break;
                p = drawer.querySelector('.pnav-drawer__panel--sub[data-panel="' + name + '"]');
                if (p) chain.push(p);
            }
            return chain;
        }
        function openStep(name, focusBack) {
            const panel = drawer.querySelector('.pnav-drawer__panel--sub[data-panel="' + name + '"]');
            if (!panel) return;
            const behind = parentsOf(panel);
            drawer.querySelectorAll('.pnav-drawer__panel--sub').forEach(function (p) {
                const isActive = p === panel;
                const isBehind = behind.indexOf(p) !== -1;
                p.classList.toggle('is-active', isActive);
                p.classList.toggle('is-behind', isBehind);
                p.setAttribute('aria-hidden', isActive ? 'false' : 'true');
            });
            drawer.classList.add('is-stepped');
            drawer.querySelectorAll('.pnav-drawer__step').forEach(function (t) {
                const n = t.getAttribute('data-step');
                const open = n === name || behind.some(function (p) { return p.getAttribute('data-panel') === n; });
                t.setAttribute('aria-expanded', open ? 'true' : 'false');
            });
            drawer.scrollTop = 0;
            if (focusBack !== false) {
                const first = panel.querySelector('.pnav-drawer__back');
                if (first) first.focus({ preventScroll: true });
            }
        }
        function closeStep(returnFocusTo) {
            drawer.classList.remove('is-stepped');
            drawer.querySelectorAll('.pnav-drawer__panel--sub').forEach(function (p) {
                p.classList.remove('is-active', 'is-behind');
                p.setAttribute('aria-hidden', 'true');
            });
            drawer.querySelectorAll('.pnav-drawer__step').forEach(function (t) {
                t.setAttribute('aria-expanded', 'false');
            });
            if (returnFocusTo) returnFocusTo.focus({ preventScroll: true });
        }
        drawer.addEventListener('click', function (e) {
            const step = e.target.closest('.pnav-drawer__step');
            if (step) {
                e.preventDefault();
                openStep(step.getAttribute('data-step'));
                return;
            }
            const back = e.target.closest('[data-back]');
            if (back) {
                e.preventDefault();
                const panel = back.closest('.pnav-drawer__panel--sub');
                const name = panel && panel.getAttribute('data-panel');
                const parent = panel && panel.getAttribute('data-parent');
                const trigger = name && drawer.querySelector('.pnav-drawer__step[data-step="' + name + '"]');
                if (parent && parent !== 'root') {
                    openStep(parent, false);            // one level up
                    if (trigger) trigger.focus({ preventScroll: true });
                } else {
                    closeStep(trigger);                 // back to the main list
                }
            }
        });
        // Closing the drawer always returns it to level 1 for the next open
        // (after the slide-out so the reset is not visible).
        const _closeDrawer = closeDrawer;
        closeDrawer = function () {
            _closeDrawer();
            setTimeout(function () { closeStep(); }, 450);
        };

        // Scroll listener for sticky & opaque transition
        let ticking = false;
        function onScroll() {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(function () {
                const y = window.scrollY;
                nav.classList.toggle('is-scrolled', y > 30);
                ticking = false;
            });
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        // Highlight active page link in the drawer
        const currentFile = window.location.pathname.split('/').pop() || 'index.html';
        const drawerLinks = drawer.querySelectorAll('.pnav-drawer__list a');
        drawerLinks.forEach(function (link) {
            const href = link.getAttribute('href');
            if (href && (href === currentFile || href.endsWith('/' + currentFile))) {
                link.classList.add('active');
            }
        });
    }

    // Expose init function globally so script.js can also call it
    window.initPillNav = initPillNav;

    // Fetch and inject an include snippet
    async function loadPartial(containerId, filename, callback) {
        const container = document.getElementById(containerId);
        if (!container) return;

        // Skip if already populated
        if (container.children && container.children.length > 0) {
            if (typeof callback === 'function') callback();
            return;
        }

        let loaded = false;
        const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';

        if (isHttp) {
            const candidatePaths = [
                'include/' + filename,
                'includes/' + filename,
                '../include/' + filename,
                '../includes/' + filename
            ];
            for (const path of candidatePaths) {
                try {
                    const res = await fetch(path + '?v=' + Date.now());
                    if (res.ok) {
                        const html = await res.text();
                        container.innerHTML = html;
                        loaded = true;
                        break;
                    }
                } catch (err) {
                    // Try next candidate
                }
            }
        }

        // On file:/// or fallback, initialize embedded HTML if container is empty
        if (!loaded) {
            const fallback = filename === 'header.html' ? EMBEDDED_HEADER : EMBEDDED_FOOTER;
            if (fallback && (!container.innerHTML || container.innerHTML.trim() === '')) {
                container.innerHTML = fallback;
            }
        }

        if (typeof callback === 'function') {
            callback();
        }
    }

    // Run loader
    function initIncludes() {
        loadPartial('site-header', 'header.html', initPillNav);
        loadPartial('site-footer', 'footer.html');
    }

    // Run immediately if containers are already in DOM, else on DOMContentLoaded
    if (document.getElementById('site-header') || document.getElementById('site-footer')) {
        initIncludes();
    } else if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initIncludes);
    } else {
        initIncludes();
    }
})();
