/* =====================
   MOBILE MENU
   ===================== */
(function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (!mobileMenuBtn) return;

    const nav = document.querySelector('.nav');
    const accountLink = document.querySelector('.account-link');

    const mobileNav = document.createElement('div');
    mobileNav.className = 'mobile-nav';

    const overlay = document.createElement('div');
    overlay.className = 'overlay';

    document.querySelectorAll('.nav-link').forEach(link => {
        mobileNav.appendChild(link.cloneNode(true));
    });
    if (accountLink) mobileNav.appendChild(accountLink.cloneNode(true));

    document.body.appendChild(mobileNav);
    document.body.appendChild(overlay);

    function openMenu() {
        mobileNav.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        const spans = mobileMenuBtn.querySelectorAll('span');
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    }

    function closeMenu() {
        mobileNav.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        const spans = mobileMenuBtn.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }

    mobileMenuBtn.addEventListener('click', () => {
        mobileNav.classList.contains('active') ? closeMenu() : openMenu();
    });
    overlay.addEventListener('click', closeMenu);
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
})();

/* =====================
   HEADER SCROLL EFFECT
   ===================== */
(function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;

    let lastY = 0;
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const y = window.scrollY;
                header.classList.toggle('scrolled', y > 50);
                if (y > lastY && y > 120) {
                    header.classList.add('hidden');
                } else {
                    header.classList.remove('hidden');
                }
                lastY = y;
                ticking = false;
            });
            ticking = true;
        }
    });
})();

/* =====================
   SCROLL REVEAL
   ===================== */
(function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    els.forEach(el => io.observe(el));
})();

/* =====================
   TICKER DUPLICATION
   ===================== */
(function initTickers() {
    ['tickerTrack', 'marquee1', 'marquee2'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerHTML += el.innerHTML;
    });
})();

/* =====================
   FAQ ACCORDION
   ===================== */
(function initFAQ() {
    const items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer   = item.querySelector('.faq-answer');
        if (!question || !answer) return;

        answer.style.maxHeight  = '0';
        answer.style.opacity    = '0';
        answer.style.overflow   = 'hidden';
        answer.style.transition = 'max-height 0.5s ease, opacity 0.35s ease, padding 0.3s ease';

        question.setAttribute('tabindex', '0');
        question.setAttribute('aria-expanded', 'false');

        const toggle = () => {
            const isOpen = item.classList.contains('active');

            // Close others
            items.forEach(other => {
                if (other !== item && other.classList.contains('active')) {
                    other.classList.remove('active');
                    const a = other.querySelector('.faq-answer');
                    if (a) { a.style.maxHeight = '0'; a.style.opacity = '0'; a.style.paddingBottom = '0'; }
                    const pi = other.querySelector('.plus-icon');
                    const mi = other.querySelector('.minus-icon');
                    if (pi) pi.style.display = 'block';
                    if (mi) mi.style.display = 'none';
                    other.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
                }
            });

            const plusIcon  = item.querySelector('.plus-icon');
            const minusIcon = item.querySelector('.minus-icon');

            if (isOpen) {
                item.classList.remove('active');
                answer.style.maxHeight  = '0';
                answer.style.opacity    = '0';
                answer.style.paddingBottom = '0';
                if (plusIcon)  plusIcon.style.display  = 'block';
                if (minusIcon) minusIcon.style.display = 'none';
                question.setAttribute('aria-expanded', 'false');
            } else {
                item.classList.add('active');
                answer.style.maxHeight  = answer.scrollHeight + 20 + 'px';
                answer.style.opacity    = '1';
                answer.style.paddingBottom = '20px';
                if (plusIcon)  plusIcon.style.display  = 'none';
                if (minusIcon) minusIcon.style.display = 'block';
                question.setAttribute('aria-expanded', 'true');
            }
        };

        question.addEventListener('click', toggle);
        question.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
        });
    });

    // Recalculate open items on resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            items.forEach(item => {
                if (item.classList.contains('active')) {
                    const a = item.querySelector('.faq-answer');
                    if (a) a.style.maxHeight = a.scrollHeight + 20 + 'px';
                }
            });
        }, 200);
    });
})();

/* =====================
   SMOOTH SCROLL
   ===================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

/* =====================
   CTA / ROOM BUTTON RIPPLE
   ===================== */
(function initRipple() {
    document.querySelectorAll('.cta-button, .room-button').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect   = this.getBoundingClientRect();
            const ripple = document.createElement('span');
            const size   = Math.max(rect.width, rect.height);

            ripple.style.cssText = `
                position:absolute; border-radius:50%;
                width:${size}px; height:${size}px;
                top:${e.clientY - rect.top - size/2}px;
                left:${e.clientX - rect.left - size/2}px;
                background:rgba(255,255,255,0.35);
                transform:scale(0); animation:rippleAnim 0.6s linear;
                pointer-events:none;
            `;

            if (!this.style.position || this.style.position === 'static') {
                this.style.position = 'relative';
            }
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            ripple.addEventListener('animationend', () => ripple.remove());
        });
    });

    const style = document.createElement('style');
    style.textContent = '@keyframes rippleAnim{to{transform:scale(3);opacity:0}}';
    document.head.appendChild(style);
})();

/* =====================
   DROPDOWN NAV
   ===================== */
(function initDropdowns() {
    document.querySelectorAll('.dropdown-item').forEach(item => {
        item.addEventListener('click', function() {
            const city = this.textContent.trim();
            // placeholder — в реальном проекте переход на страницу города
            console.log('Выбран город:', city);
        });
    });
})();
