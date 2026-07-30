document.addEventListener('DOMContentLoaded', function () {

    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Sticky header shadow on scroll ---------- */
    var header = document.getElementById('siteHeader');
    function updateHeader() {
        if (window.scrollY > 20) header.classList.add('is-scrolled');
        else header.classList.remove('is-scrolled');
    }
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    /* ---------- Mobile nav ---------- */
    var navToggle = document.getElementById('navToggle');
    var mainNav = document.getElementById('mainNav');
    var navScrim = document.getElementById('navScrim');

    function closeNav() {
        mainNav.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
    }
    function openNav() {
        mainNav.classList.add('is-open');
        navToggle.classList.add('is-open');
        navToggle.setAttribute('aria-expanded', 'true');
        document.body.classList.add('nav-open');
    }
    navToggle.addEventListener('click', function () {
        mainNav.classList.contains('is-open') ? closeNav() : openNav();
    });
    navScrim.addEventListener('click', closeNav);
    mainNav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });

    /* ---------- Scroll reveal ---------- */
    var revealTargets = document.querySelectorAll('.reveal-up, .stat');
    revealTargets.forEach(function (el) { el.classList.add('reveal-up'); });
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealTargets.forEach(function (el) { io.observe(el); });
    } else {
        revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* ---------- Portfolio filter tabs ---------- */
    var filterTabs = document.querySelectorAll('.filter-tab');
    var portItems = document.querySelectorAll('.port-item');
    filterTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            filterTabs.forEach(function (t) { t.classList.remove('is-active'); t.setAttribute('aria-selected', 'false'); });
            tab.classList.add('is-active');
            tab.setAttribute('aria-selected', 'true');
            var filter = tab.getAttribute('data-filter');
            portItems.forEach(function (item) {
                var match = filter === 'all' || item.getAttribute('data-material') === filter;
                if (match) {
                    item.classList.remove('is-hidden');
                } else if (prefersReducedMotion) {
                    item.classList.add('is-hidden');
                } else {
                    item.classList.add('is-fading');
                    setTimeout(function () { item.classList.add('is-hidden'); }, 220);
                }
                if (match) item.classList.remove('is-fading');
            });
        });
    });

    /* ---------- FAQ accordion ---------- */
    document.querySelectorAll('.faq-item').forEach(function (item) {
        var btn = item.querySelector('.faq-question');
        btn.addEventListener('click', function () {
            var isOpen = item.classList.contains('is-open');
            document.querySelectorAll('.faq-item.is-open').forEach(function (openItem) {
                openItem.classList.remove('is-open');
                openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                item.classList.add('is-open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    /* ---------- Lightbox ---------- */
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightboxImg');
    var lightboxCaption = document.getElementById('lightboxCaption');
    var lightboxClose = document.getElementById('lightboxClose');

    document.querySelectorAll('.port-item').forEach(function (item) {
        item.addEventListener('click', function () {
            var full = item.getAttribute('data-full');
            var caption = item.getAttribute('data-caption') || '';
            var alt = item.querySelector('img').getAttribute('alt');
            lightboxImg.setAttribute('src', full);
            lightboxImg.setAttribute('alt', alt);
            lightboxCaption.textContent = caption;
            lightbox.classList.add('is-open');
        });
    });
    function closeLightbox() {
        lightbox.classList.remove('is-open');
        lightboxImg.setAttribute('src', '');
    }
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { closeLightbox(); closeNav(); }
    });

    /* ---------- Magnetic primary buttons ---------- */
    if (!prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
        document.querySelectorAll('.btn--copper, .btn--ghost').forEach(function (btn) {
            btn.addEventListener('mousemove', function (e) {
                var rect = btn.getBoundingClientRect();
                var x = (e.clientX - rect.left - rect.width / 2) * 0.16;
                var y = (e.clientY - rect.top - rect.height / 2) * 0.26;
                btn.style.transform = 'translate(' + x + 'px,' + y + 'px)';
            });
            btn.addEventListener('mouseleave', function () { btn.style.transform = ''; });
        });
    }

    /* ---------- Quote form (front-end only demo) ---------- */
    var form = document.getElementById('quoteForm');
    var formNote = document.getElementById('formNote');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var btn = form.querySelector('button[type="submit"] span');
            var originalText = btn ? btn.textContent : '';
            if (btn) btn.textContent = 'Sending…';
            // Wire this up to an email service or CRM before publishing.
            setTimeout(function () {
                formNote.textContent = "This demo form isn't connected yet — wire it up before launch.";
                if (btn) btn.textContent = originalText;
            }, 500);
        });
    }

});
