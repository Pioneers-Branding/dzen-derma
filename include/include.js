/**
 * D'Zen Derma - Dynamic Partials Include Loader
 * Loads include/header.html and include/footer.html into #site-header and #site-footer.
 * When changes are made to header.html or footer.html, every page reflects them automatically.
 */
(function () {
    'use strict';

    // Remember the page the visitor is on, so the thank-you page can send them
    // back here after a form is submitted (the form service's redirect hides the referrer).
    try {
        if (!/thank-you(\.html)?\/?$/i.test(location.pathname)) {
            sessionStorage.setItem('dzReturnUrl', location.href);
        }
    } catch (e) { /* storage blocked: thank-you page falls back to the homepage */ }

    // Fallback embedded markup for offline or direct file:/// access where CORS blocks fetch
    const EMBEDDED_HEADER = `<!-- ═══════ Floating Pill Navbar v3 ═══════ -->
<nav id="pill-nav" class="pnav" aria-label="Main navigation">
    <!-- Left: Book Now + Left Nav Links -->
    <div class="pnav__left">
        <a href="contact" class="pnav__cta">
            Book
            <img src="nemonic1.png" class="btn-icon" alt="icon" />
        </a>
        <ul class="pnav__links pnav__links--left" aria-label="Left navigation">
            <li class="pnav__item--has-drop">
                <a href="#" class="pnav__drop-toggle" aria-haspopup="true" aria-expanded="false">
                    Who We Are
                    <svg class="pnav__caret" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7"
                        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M2.5 4.5L6 8l3.5-3.5" />
                    </svg>
                </a>
                <ul class="pnav__dropdown" role="menu" aria-label="Who We Are">
                    <li role="none"><a href="#" role="menuitem">Brand Story &amp; Core Values</a></li>
                    <li role="none"><a href="#" role="menuitem">About Clinic</a></li>
                    <li role="none"><a href="#" role="menuitem">Rahul Bhandari</a></li>
                    <li role="none"><a href="#" role="menuitem">Dr. Aarushi Passi</a></li>
                </ul>
            </li>
            <li class="pnav__item--has-drop pnav__item--has-mega">
                <a href="#" class="pnav__drop-toggle" aria-haspopup="true" aria-expanded="false">
                    Aesthetics
                    <svg class="pnav__caret" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7"
                        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M2.5 4.5L6 8l3.5-3.5" />
                    </svg>
                </a>
                <div class="pnav__mega" role="region" aria-label="Aesthetics Menu">
                    <div class="pnav__mega-layout">
                        <!-- Left: Vertical Category Stack -->
                        <div class="pnav__mega-sidebar" role="tablist" aria-label="Aesthetics Categories">
                            <button type="button" class="pnav__mega-tab is-active" data-mega-target="area"
                                role="tab" aria-selected="true" aria-controls="pnav-mega-panel-area">
                                <span>By Area</span>
                                <span class="pnav__mega-arrow" aria-hidden="true">→</span>
                            </button>
                            <button type="button" class="pnav__mega-tab" data-mega-target="treatment"
                                role="tab" aria-selected="false" aria-controls="pnav-mega-panel-treatment">
                                <span>By Treatment</span>
                                <span class="pnav__mega-arrow" aria-hidden="true">→</span>
                            </button>
                            <button type="button" class="pnav__mega-tab" data-mega-target="concern"
                                role="tab" aria-selected="false" aria-controls="pnav-mega-panel-concern">
                                <span>By Concern</span>
                                <span class="pnav__mega-arrow" aria-hidden="true">→</span>
                            </button>
                            <a href="#" class="pnav__mega-tab pnav__mega-tab--link">
                                <span>Men's Aesthetics</span>
                            </a>
                            <a href="#" class="pnav__mega-tab pnav__mega-tab--link">
                                <span>Pre-Bridal</span>
                            </a>
                            <a href="#" class="pnav__mega-tab pnav__mega-tab--link">
                                <span>Signature Treatments</span>
                            </a>
                        </div>

                        <!-- Right: Content Panels (By Area active by default) -->
                        <div class="pnav__mega-content">
                            <div class="pnav__mega-panel is-active" data-mega-panel="area" id="pnav-mega-panel-area" role="tabpanel">
                                <span class="pnav__mega-eyebrow">EXPLORE</span>
                                <h4 class="pnav__mega-title">By Area</h4>
                                <ul class="pnav__mega-list pnav__mega-list--area">
                                    <li><a href="face">Face <span>→</span></a></li>
                                    <li><a href="body">Body <span>→</span></a></li>
                                    <li><a href="hair">Hair <span>→</span></a></li>
                                    <li><a href="ageing">Ageing &amp; Longevity <span>→</span></a></li>
                                </ul>
                            </div>

                            <div class="pnav__mega-panel" data-mega-panel="treatment" id="pnav-mega-panel-treatment" role="tabpanel" hidden>
                                <span class="pnav__mega-eyebrow">EXPLORE</span>
                                <h4 class="pnav__mega-title">By Treatment</h4>
                                <ul class="pnav__mega-list pnav__mega-list--cols">
                                    <li><a href="#">Botox</a></li>
                                    <li><a href="#">Dermal Fillers</a></li>
                                    <li><a href="#">Skin Boosters</a></li>
                                    <li><a href="#">Hydrafacial</a></li>
                                    <li><a href="#">Laser Hair Reduction</a></li>
                                    <li><a href="#">RF Microneedling</a></li>
                                    <li><a href="#">RIFU (HIFU + RF)</a></li>
                                    <li><a href="#">Chemical Peels</a></li>
                                    <li><a href="#">Regenerative Mesotherapy</a></li>
                                </ul>
                                <a href="treatments" class="pnav__mega-all">View All Treatments <span>→</span></a>
                            </div>

                            <div class="pnav__mega-panel" data-mega-panel="concern" id="pnav-mega-panel-concern" role="tabpanel" hidden>
                                <span class="pnav__mega-eyebrow">EXPLORE</span>
                                <h4 class="pnav__mega-title">By Concern</h4>
                                <ul class="pnav__mega-list pnav__mega-list--cols">
                                    <li><a href="acne-scars">Acne Scars</a></li>
                                    <li><a href="pigmentation">Pigmentation</a></li>
                                    <li><a href="/under-eye-darkness">Under Eye Darkness</a></li>
                                    <li><a href="fine-lines-and-wrinkles">Fine Lines &amp; Wrinkles</a></li>
                                    <li><a href="sagging-skin">Sagging Skin</a></li>
                                    <li><a href="double-chin">Double Chin</a></li>
                                    <li><a href="bulky-face">Bulky Face</a></li>
                                    <li><a href="/thin-lip-augmentation">Thin Lip Augmentation</a></li>
                                    <li><a href="/uneven-skin-texture">Uneven Skin Texture</a></li>
                                </ul>
                                <a href="concerns" class="pnav__mega-all">View All Concerns <span>→</span></a>
                            </div>
                        </div>
                    </div>
                </div>
            </li>
            <li><a href="#">Functional Medicine</a></li>
        </ul>
    </div>

    <!-- Center: logo -->
    <a href="https://dzenderma.com/" class="pnav__logo" aria-label="Home">
        <img src="photos/logo1.png" alt="D'Zen Derma" />
    </a>

    <!-- Right: Right Nav Links + hamburger -->
    <div class="pnav__right">
        <ul class="pnav__links pnav__links--right" aria-label="Right navigation">
            <li><a href="#">Wellness &amp; Longevity</a></li>
            <li><a href="#">Regenerative Aesthetics</a></li>
            <li><a href="/results-gallery">Results Gallery</a></li>
        </ul>
        <button class="pnav__burger" id="pnav-burger" aria-label="Open menu">
            <span></span><span></span><span></span>
        </button>
    </div>
</nav>

<!-- Mobile drawer -->
<div class="pnav-overlay" id="pnav-overlay"></div>
<aside class="pnav-drawer" id="pnav-drawer" aria-label="Menu">
    <div class="pnav-drawer__header">
        <a href="contact" class="pnav-drawer__cta">
            Book
            <img src="nemonic1.png" class="btn-icon" alt="icon" />
        </a>
        <a href="https://dzenderma.com/" class="pnav-drawer__logo" aria-label="Home">
            <img src="photos/logo1.png" alt="D'Zen Derma" />
        </a>
        <button class="pnav-drawer__close" id="pnav-close" aria-label="Close menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
            </svg>
        </button>
    </div>
    <div class="pnav-drawer__body">
    <div class="pnav-drawer__panels">
        <!-- Level 1 -->
        <ul class="pnav-drawer__list pnav-drawer__panel pnav-drawer__panel--root" data-panel="root">
            <li class="pnav-drawer__item--mobile-only"><a href="#" class="pnav-drawer__step" data-step="who" aria-haspopup="true"
                    aria-expanded="false" aria-controls="pnav-panel-who">Who We Are <span>→</span></a></li>
            <li class="pnav-drawer__item--mobile-only"><a href="#" class="pnav-drawer__step" data-step="aesthetics" aria-haspopup="true"
                    aria-expanded="false" aria-controls="pnav-panel-aesthetics">Aesthetics <span>→</span></a></li>
            <li class="pnav-drawer__item--mobile-only"><a href="#">Functional Medicine <span>→</span></a></li>
            <li class="pnav-drawer__item--mobile-only"><a href="#">Wellness &amp; Longevity <span>→</span></a></li>
            <li class="pnav-drawer__item--mobile-only"><a href="#">Regenerative Aesthetics <span>→</span></a></li>
            <li><a href="#">Signature Treatments <span>→</span></a></li>
            <li><a href="#">Men's Aesthetics <span>→</span></a></li>
            <li><a href="#">Pre-Bridal <span>→</span></a></li>
            <li class="pnav-drawer__item--mobile-only"><a href="/results-gallery">Results Gallery <span>→</span></a></li>
            <li><a href="#">Testimonials <span>→</span></a></li>
            <li><a href="#">In the Media <span>→</span></a></li>
            <li><a href="blog">Journal <span>→</span></a></li>
            <li class="pnav-drawer__item--mobile-only"><a href="contact">Contact Us <span>→</span></a></li>
        </ul>

        <!-- Level 2: Who We Are (step menu) -->
        <div class="pnav-drawer__panel pnav-drawer__panel--sub" data-panel="who" data-parent="root" id="pnav-panel-who"
            aria-hidden="true">
            <button type="button" class="pnav-drawer__back" data-back>
                <span aria-hidden="true">←</span> Back
            </button>
            <p class="pnav-drawer__panel-title">Who We Are</p>
            <ul class="pnav-drawer__list">
                <li><a href="#">Brand Story &amp; Core Values <span>→</span></a></li>
                <li><a href="#">About Clinic <span>→</span></a></li>
                <li><a href="#">Rahul Bhandari <span>→</span></a></li>
                <li><a href="#">Dr. Aarushi Passi <span>→</span></a></li>
            </ul>
        </div>

        <!-- Level 2: Aesthetics (step menu) -->
        <div class="pnav-drawer__panel pnav-drawer__panel--sub" data-panel="aesthetics" data-parent="root" id="pnav-panel-aesthetics"
            aria-hidden="true">
            <button type="button" class="pnav-drawer__back" data-back>
                <span aria-hidden="true">←</span> Back
            </button>
            <p class="pnav-drawer__panel-title">Aesthetics</p>
            <ul class="pnav-drawer__list">
                <li><a href="concerns">Explore by Concern <span>→</span></a></li>
                <li><a href="#" class="pnav-drawer__step" data-step="area" aria-haspopup="true" aria-expanded="false"
                        aria-controls="pnav-panel-area">Explore by Area <span>→</span></a></li>
                <li><a href="treatments">Explore by Treatment <span>→</span></a></li>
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
                <li><a href="face">Face <span>→</span></a></li>
                <li><a href="body">Body <span>→</span></a></li>
                <li><a href="hair">Hair <span>→</span></a></li>
                <li><a href="ageing">Ageing &amp; Longevity <span>→</span></a></li>
            </ul>
        </div>
    </div>

    <!-- Desktop drawer footer cards: clinic locations & online booking -->
    <div class="pnav-drawer__quick" aria-label="Clinic locations and quick booking">
        <div class="pnav-drawer__quick-card">
            <div class="pnav-drawer__quick-info">
                <span class="pnav-drawer__quick-city">GURUGRAM</span>
                <p class="pnav-drawer__quick-addr">Golf Course Road, Near DLF Phase 1, Sector 28, Gurugram.</p>
            </div>
            <div class="pnav-drawer__quick-actions">
                <a href="https://wa.me/919773771610?text=Hi%20D%27Zen%20Derma%2C%20I%27d%20like%20to%20book%20a%20consultation%20at%20your%20Gurugram%20clinic."
                    target="_blank" rel="noopener" class="pnav-drawer__quick-icon" aria-label="WhatsApp Gurugram clinic">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                        <path d="M9.5 9.2c.2-.3.5-.3.7-.2l1.1.7c.2.1.3.4.2.6l-.4.7c.5.9 1.2 1.6 2.1 2.1l.7-.4c.2-.1.5 0 .6.2l.7 1.1c.1.2.1.5-.2.7-.6.5-1.4.6-2.2.3-2-.7-3.8-2.5-4.5-4.5-.3-.8-.2-1.6.2-2.3z" fill="currentColor" stroke="none"/>
                    </svg>
                </a>
                <a href="tel:+919773771610" class="pnav-drawer__quick-icon" aria-label="Call Gurugram clinic">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/>
                    </svg>
                </a>
            </div>
        </div>

        <a href="contact" class="pnav-drawer__quick-card pnav-drawer__quick-card--book">
            <span class="pnav-drawer__quick-book-label">Book Online</span>
            <span class="pnav-drawer__quick-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                </svg>
            </span>
        </a>

        <div class="pnav-drawer__quick-card">
            <div class="pnav-drawer__quick-info">
                <span class="pnav-drawer__quick-city">DELHI</span>
                <p class="pnav-drawer__quick-addr">18A, Ring Rd, Near Havells, Lajpat Nagar 4, New Delhi.</p>
            </div>
            <div class="pnav-drawer__quick-actions">
                <a href="https://wa.me/919773771610?text=Hi%20D%27Zen%20Derma%2C%20I%27d%20like%20to%20book%20a%20consultation%20at%20your%20Delhi%20clinic."
                    target="_blank" rel="noopener" class="pnav-drawer__quick-icon" aria-label="WhatsApp Delhi clinic">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                        <path d="M9.5 9.2c.2-.3.5-.3.7-.2l1.1.7c.2.1.3.4.2.6l-.4.7c.5.9 1.2 1.6 2.1 2.1l.7-.4c.2-.1.5 0 .6.2l.7 1.1c.1.2.1.5-.2.7-.6.5-1.4.6-2.2.3-2-.7-3.8-2.5-4.5-4.5-.3-.8-.2-1.6.2-2.3z" fill="currentColor" stroke="none"/>
                    </svg>
                </a>
                <a href="tel:+919773771610" class="pnav-drawer__quick-icon" aria-label="Call Delhi clinic">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/>
                    </svg>
                </a>
            </div>
        </div>
    </div>
    </div>
</aside>`;

    const EMBEDDED_FOOTER = `<style>
    /* Shared clinic locations section (loaded on every page via footer include) */
    .clinic-locations-section .container {
        max-width: 1550px !important;
        width: 100% !important;
        margin-left: auto !important;
        margin-right: auto !important;
        padding-left: var(--dz-header-px) !important;
        padding-right: var(--dz-header-px) !important;
    }
</style>

<!-- ═══════ Clinic Locations Section ═══════ -->
<section class="clinic-locations-section" id="locations" aria-labelledby="locations-heading"
    style="padding-top: 25px !important;">
    <div class="container">
        <div class="section-header text-center mb-4 mb-lg-4">
            <span class="section-subtitle">OUR CLINICS</span>
            <div class="nemonic-separator">
                <div class="nemonic-line"></div>
                <img loading="lazy" decoding="async" src="logo-header.png" alt="nemonic" class="nemonic-icon" />
                <div class="nemonic-line"></div>
            </div>
            <h2 id="locations-heading" class="section-title">Two Locations. One Philosophy</h2>
            <p class="section-desc mx-auto" style="max-width: 760px; color: #5C4A3A;">
                Experience D’Zen Derma in South Delhi and Gurugram, where clinical expertise meets personalised
                aesthetic and wellness care.
            </p>
        </div>

        <!-- Tab Pills for Mobile View -->
        <div class="clinic-tabs" role="tablist" aria-label="Select Clinic Location">
            <div class="clinic-tabs__pill">
                <button class="clinic-tab active" role="tab" aria-selected="true" data-clinic="0">
                    <img loading="lazy" decoding="async" class="clinic-tab__img"
                        src="images/delhi-location-img.jpg" alt="Delhi Clinic" />
                    <span class="clinic-tab__info">
                        <span class="clinic-tab__name">New Delhi</span>
                        <span class="clinic-tab__role">Lajpat Nagar 4</span>
                    </span>
                </button>
                <button class="clinic-tab" role="tab" aria-selected="false" data-clinic="1">
                    <img loading="lazy" decoding="async" class="clinic-tab__img"
                        src="images/gurgaon-location-img.png" alt="Gurgaon Clinic" />
                    <span class="clinic-tab__info">
                        <span class="clinic-tab__name">Gurgaon</span>
                        <span class="clinic-tab__role">Golf Course Rd</span>
                    </span>
                </button>
            </div>
        </div>

        <div class="row g-4 justify-content-center clinic-locations-grid">
            <!-- Delhi Clinic -->
            <div class="col-lg-6 col-md-6 clinic-loc-col active" data-clinic-index="0">
                <article class="clinic-loc-card">
                    <div class="clinic-loc-card__media">
                        <img loading="lazy" decoding="async" src="images/delhi-location-img.jpg"
                            alt="D'Zen Derma Clinic, Lajpat Nagar 4, New Delhi" class="clinic-loc-card__img" />
                    </div>
                    <div class="clinic-loc-card__body">
                        <span class="clinic-loc-card__eyebrow">NEW DELHI</span>
                        <h3 class="clinic-loc-card__title">D'Zen Derma, Lajpat Nagar</h3>
                        <ul class="clinic-loc-card__info">
                            <li>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                                <span>18A, Ring Rd, Near Havells, Lajpat Nagar 4, New Delhi</span>
                            </li>
                            <li>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path
                                        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                                <a href="tel:+919773771610">+91-9773771610</a>
                            </li>
                            <li>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                    <path d="m22 7-10 6L2 7" />
                                </svg>
                                <a href="mailto:care@dzenderma.com">care@dzenderma.com</a>
                            </li>
                        </ul>
                        <div class="clinic-loc-card__actions">
                            <a href="https://www.google.com/maps/place/D'Zen+Derma+by+Dr.+Aarushi+Passi:+Cosmetic+%26+Integrative+Skin+Clinic+in+Lajpat+Nagar,+Delhi/@28.5607867,77.2357829,728m/data=!3m2!1e3!4b1!4m6!3m5!1s0x390ce3e6ec57fafb:0xdad55619fcec33ab!8m2!3d28.5607867!4d77.2383578!16s%2Fg%2F11vxtv92jj?entry=ttu&amp;g_ep=EgoyMDI2MTEwOC4wIKXMDSoASAFQAw%3D%3D"
                                target="_blank" rel="noopener" class="dz-cta">
                                <span>Get Directions</span>
                                <img loading="lazy" decoding="async" src="nemonic1.png" class="btn-icon"
                                    style="width: 14px; height: 14px; object-fit: contain;" alt="icon" />
                            </a>
                        </div>
                    </div>
                </article>
            </div>

            <!-- Gurgaon Clinic -->
            <div class="col-lg-6 col-md-6 clinic-loc-col" data-clinic-index="1">
                <article class="clinic-loc-card">
                    <div class="clinic-loc-card__media">
                        <img loading="lazy" decoding="async" src="images/gurgaon-location-img.png"
                            alt="D'Zen Derma Clinic, Golf Course Road, Gurgaon" class="clinic-loc-card__img" />

                    </div>
                    <div class="clinic-loc-card__body">
                        <span class="clinic-loc-card__eyebrow">GURUGRAM</span>
                        <h3 class="clinic-loc-card__title">D'Zen Derma, Golf Course Road</h3>
                        <ul class="clinic-loc-card__info">
                            <li>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                                <span>Golf Course Road, Near DLF Phase 1, Sector 28, Gurugram, Haryana</span>
                            </li>
                            <li>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path
                                        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                                <a href="tel:+919773771610">+91-9773771610</a>
                            </li>
                            <li>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                    <path d="m22 7-10 6L2 7" />
                                </svg>
                                <a href="mailto:care@dzenderma.com">care@dzenderma.com</a>
                            </li>
                        </ul>
                        <div class="clinic-loc-card__actions">
                            <a href="https://www.google.com/maps/place/D'Zen+Derma+by+Dr.+Aarushi+Passi:+Cosmetic+%26+Integrative+Skin+Clinic+in+Gurgaon/@28.4719351,77.0908131,729m/data=!3m2!1e3!4b1!4m6!3m5!1s0x390d1960b0f6defd:0x3b2b5d165c87cb08!8m2!3d28.4719304!4d77.093388!16s%2Fg%2F11ll_3fb86?entry=ttu&amp;g_ep=EgoyMDI2MTEwOC4wIKXMDSoASAFQAw%3D%3D"
                                target="_blank" rel="noopener" class="dz-cta">
                                <span>Get Directions</span>
                                <img loading="lazy" decoding="async" src="nemonic1.png" class="btn-icon"
                                    style="width: 14px; height: 14px; object-fit: contain;" alt="icon" />
                            </a>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    </div>
</section>

    <!-- ═══════════════════════════════════════════════════════════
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
            <a href="contact" class="dz-cta footer-cta-btn">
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
                    <a href="https://dzenderma.com/" class="footer-logo" aria-label="D'Zen Derma home">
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
                        <li><a href="#">AESTHETICS</a></li>
                        <li><a href="#">FUNCTIONAL MEDICINE</a></li>
                        <li><a href="#">INTEGRATIVE WELLNESS &amp; LONGEVITY</a></li>
                        <li><a href="#">REGENERATIVE AESTHETICS</a></li>
                        <li><a href="#">DOCTOR EDUCATION &amp; WORKSHOPS</a></li>
                    </ul>
                </div>
                <div class="footer-nav-col">
                    <ul class="footer-nav-list">
                        <li><a href="#">WHO WE ARE</a></li>
                        <li><a href="treatments">TREATMENTS</a></li>
                        <li><a href="concerns">CONCERNS</a></li>
                        <li><a href="#">TESTIMONIALS</a></li>
                        <li><a href="contact">CONTACT US</a></li>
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
    <a href="contact" class="book-pill-btn" aria-label="Book appointment">
        BOOK NOW
        <img src="nemonic1.png" alt="icon" class="btn-icon">
    </a>

    <!-- Debossed Typography Block -->
    <div class="typography-stage">
        <div class="deboss-wordmark" id="wordmark">D'ZEN DERMA</div>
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
            const drawerBody = drawer.querySelector('.pnav-drawer__body');
            if (drawerBody) drawerBody.scrollTop = 0;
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

        // Aesthetics mega-menu vertical tabs (By Area shown by default)
        const megaMenu = nav.querySelector('.pnav__mega');
        function activateMegaPanel(target) {
            if (!megaMenu) return;
            megaMenu.querySelectorAll('.pnav__mega-tab[data-mega-target]').forEach(function (tab) {
                const match = tab.getAttribute('data-mega-target') === target;
                tab.classList.toggle('is-active', match);
                tab.setAttribute('aria-selected', match ? 'true' : 'false');
            });
            megaMenu.querySelectorAll('.pnav__mega-panel[data-mega-panel]').forEach(function (panel) {
                const match = panel.getAttribute('data-mega-panel') === target;
                panel.classList.toggle('is-active', match);
                panel.hidden = !match;
            });
        }
        if (megaMenu) {
            megaMenu.querySelectorAll('.pnav__mega-tab[data-mega-target]').forEach(function (tab) {
                const target = tab.getAttribute('data-mega-target');
                tab.addEventListener('mouseenter', function () {
                    activateMegaPanel(target);
                });
                tab.addEventListener('click', function (e) {
                    e.preventDefault();
                    activateMegaPanel(target);
                    tab.blur();
                });
            });
        }

        // Desktop top-bar dropdown toggle (hover + grace timer)
        function closeDesktopDrops() {
            nav.querySelectorAll('.pnav__item--has-drop').forEach(function (item) {
                if (item._hoverTimer) {
                    clearTimeout(item._hoverTimer);
                    item._hoverTimer = null;
                }
                item.classList.remove('is-open');
                const t = item.querySelector('.pnav__drop-toggle');
                if (t) t.setAttribute('aria-expanded', 'false');
            });
            activateMegaPanel('area');
        }
        nav.querySelectorAll('.pnav__drop-toggle').forEach(function (toggle) {
            const parent = toggle.closest('.pnav__item--has-drop');
            toggle.addEventListener('click', function (e) {
                e.preventDefault();
                toggle.blur();
            });
            if (parent) {
                parent.addEventListener('mouseenter', function () {
                    if (parent._hoverTimer) {
                        clearTimeout(parent._hoverTimer);
                        parent._hoverTimer = null;
                    }
                    nav.querySelectorAll('.pnav__item--has-drop.is-open').forEach(function (item) {
                        if (item !== parent) {
                            item.classList.remove('is-open');
                            const t = item.querySelector('.pnav__drop-toggle');
                            if (t) t.setAttribute('aria-expanded', 'false');
                        }
                    });
                    parent.classList.add('is-open');
                    toggle.setAttribute('aria-expanded', 'true');
                });
                parent.addEventListener('mouseleave', function () {
                    if (parent._hoverTimer) clearTimeout(parent._hoverTimer);
                    parent._hoverTimer = setTimeout(function () {
                        parent.classList.remove('is-open');
                        toggle.setAttribute('aria-expanded', 'false');
                        if (parent.classList.contains('pnav__item--has-mega')) {
                            activateMegaPanel('area');
                        }
                    }, 220);
                });
            }
        });
        document.addEventListener('click', function (e) {
            if (!nav.contains(e.target)) closeDesktopDrops();
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeDesktopDrops();
        });

        // Highlight active page link in the drawer
        const currentFile = (window.location.pathname.split('/').pop() || 'index').replace(/\.html$/i, '') || 'index';
        const drawerLinks = drawer.querySelectorAll('.pnav-drawer__list a');
        drawerLinks.forEach(function (link) {
            const href = (link.getAttribute('href') || '').replace(/\.html$/i, '');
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

    // Clinic location tabs (Delhi / Gurgaon) — delegated so it works after the footer is injected
    function initClinicTabs() {
        // If the page already has its own locations section, drop the footer copy to avoid duplicates
        const footer = document.getElementById('site-footer');
        const footerSection = footer && footer.querySelector('.clinic-locations-section');
        if (footerSection) {
            const pageHasOwn = Array.prototype.some.call(
                document.querySelectorAll('.clinic-locations-section'),
                function (s) { return !footer.contains(s); }
            );
            if (pageHasOwn) footerSection.remove();
        }

        if (document._hasClinicTabListener) return;
        document._hasClinicTabListener = true;

        document.addEventListener('click', function (e) {
            const tab = e.target.closest('.clinic-tab');
            if (!tab) return;
            const section = tab.closest('.clinic-locations-section');
            if (!section) return;

            const target = parseInt(tab.getAttribute('data-clinic'), 10);
            section.querySelectorAll('.clinic-tab').forEach(function (t, i) {
                t.classList.toggle('active', i === target);
                t.setAttribute('aria-selected', i === target ? 'true' : 'false');
            });
            section.querySelectorAll('.clinic-locations-grid .clinic-loc-col').forEach(function (c, i) {
                c.classList.toggle('active', i === target);
            });
        });
    }

    // Run loader
    function initIncludes() {
        loadPartial('site-header', 'header.html', initPillNav);
        loadPartial('site-footer', 'footer.html', initClinicTabs);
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
