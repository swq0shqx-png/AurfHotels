
    // Mobile Menu Functionality
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    const accountlink = document.querySelector('.account-link');
    const headerRight = document.querySelector('.header-right');
    const body = document.body;

    
    // Create mobile menu elements
    const mobileNav = document.createElement('div');
    mobileNav.className = 'mobile-nav';
    
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    
    // Copy navigation links to mobile menu
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const mobileLink = link.cloneNode(true);
        mobileNav.appendChild(mobileLink);
    });
    
    // Copy account link to mobile menu
    const mobileAccountLink = accountLink.cloneNode(true);
    mobileNav.appendChild(mobileAccountLink);
    
    // Add mobile menu and overlay to body
    body.appendChild(mobileNav);
    body.appendChild(overlay);
    
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', function() {
        mobileNav.classList.toggle('active');
        overlay.classList.toggle('active');
        body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
        
        // Animate hamburger icon
        const spans = this.querySelectorAll('span');
        if (mobileNav.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
    
    // Close mobile menu when clicking overlay
    overlay.addEventListener('click', function() {
        mobileNav.classList.remove('active');
        overlay.classList.remove('active');
        body.style.overflow = '';
        
        // Reset hamburger icon
        const spans = mobileMenuBtn.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
    
    // Close mobile menu when clicking a link
    mobileNav.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') && this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    // Close mobile menu
                    mobileNav.classList.remove('active');
                    overlay.classList.remove('active');
                    body.style.overflow = '';
                    
                    // Reset hamburger icon
                    const spans = mobileMenuBtn.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                    
                    // Scroll to section
                    setTimeout(() => {
                        targetSection.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }, 300);
                }
            }
        });
    });
    
    // FAQ Functionality
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    otherAnswer.style.maxHeight = '0';
                    otherAnswer.style.paddingTop = '0';
                }
            });
            
            // Toggle current item
            const isActive = item.classList.contains('active');
            const answer = item.querySelector('.faq-answer');
            
            if (isActive) {
                item.classList.remove('active');
                answer.style.maxHeight = '0';
                answer.style.paddingTop = '0';
            } else {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
                answer.style.paddingTop = '20px';
            }
        });
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Header scroll effect
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // CTA buttons functionality
    const ctaButtons = document.querySelectorAll('.cta-button, .room-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Animation effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Scroll to rooms section if it's a "Выбрать номер" button
            if (this.textContent.includes('Выбрать номер') || this.textContent.includes('Подробнее про номер')) {
                const roomsSection = document.getElementById('rooms');
                if (roomsSection) {
                    roomsSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Hotels dropdown functionality for footer
    const hotelsLinks = document.querySelectorAll('.hotels-link-footer');
    hotelsLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // Trigger hotels dropdown in header
            const headerHotelsLink = document.querySelector('.hotels-link');
            if (headerHotelsLink) {
                headerHotelsLink.click();
            }
        });
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
   // Observe elements for animation
const animatedElements = document.querySelectorAll('.feature-card, .service-card, .room-card');

// Сначала скрываем элементы
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
});

// Затем показываем с анимацией (с небольшой задержкой)
setTimeout(() => {
    animatedElements.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
    });
}, 100);

// FAQ Functionality
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const plusIcon = item.querySelector('.plus-icon');
        const minusIcon = item.querySelector('.minus-icon');
        
        // Устанавливаем начальную высоту ответа в 0
        answer.style.maxHeight = '0';
        answer.style.paddingTop = '0';
        answer.style.paddingBottom = '0';
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Закрываем все остальные FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    closeFAQItem(otherItem);
                }
            });
            
            // Переключаем текущий item
            if (isActive) {
                closeFAQItem(item);
            } else {
                openFAQItem(item);
            }
        });
    });
    
    function openFAQItem(item) {
        const answer = item.querySelector('.faq-answer');
        const plusIcon = item.querySelector('.plus-icon');
        const minusIcon = item.querySelector('.minus-icon');
        
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        answer.style.paddingTop = '20px';
        answer.style.paddingBottom = '20px';
        
        if (plusIcon) plusIcon.style.display = 'none';
        if (minusIcon) minusIcon.style.display = 'block';
    }
    
    function closeFAQItem(item) {
        const answer = item.querySelector('.faq-answer');
        const plusIcon = item.querySelector('.plus-icon');
        const minusIcon = item.querySelector('.minus-icon');
        
        item.classList.remove('active');
        answer.style.maxHeight = '0';
        answer.style.paddingTop = '0';
        answer.style.paddingBottom = '0';
        
        if (plusIcon) plusIcon.style.display = 'block';
        if (minusIcon) minusIcon.style.display = 'none';
    }
    
    // Автоматически открыть первый FAQ item
    if (faqItems.length > 0) {
        
    }
}

// Initialize FAQ when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initFAQ();
});

// Reinitialize FAQ when window is resized (для корректного расчета высоты)
window.addEventListener('resize', function() {
    const activeItems = document.querySelectorAll('.faq-item.active');
    activeItems.forEach(item => {
        const answer = item.querySelector('.faq-answer');
        if (answer) {
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    });
});
// Enhanced FAQ Functionality with smooth animations
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        // Initialize
        answer.style.maxHeight = '0';
        answer.style.opacity = '0';
        answer.style.overflow = 'hidden';
        answer.style.transition = 'max-height 0.5s ease, opacity 0.3s ease, padding 0.3s ease';
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other items (accordion behavior)
            if (!isActive) {
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        closeFAQItem(otherItem);
                    }
                });
            }
            
            // Toggle current item
            if (isActive) {
                closeFAQItem(item);
            } else {
                openFAQItem(item);
            }
        });
        
        // Keyboard accessibility
        question.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    function openFAQItem(item) {
        const answer = item.querySelector('.faq-answer');
        const plusIcon = item.querySelector('.plus-icon');
        const minusIcon = item.querySelector('.minus-icon');
        
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        answer.style.opacity = '1';
        answer.style.paddingTop = '20px';
        answer.style.paddingBottom = '20px';
        
        // Toggle icons
        if (plusIcon) plusIcon.style.display = 'none';
        if (minusIcon) minusIcon.style.display = 'block';
        
        // Add focus for accessibility
        item.setAttribute('aria-expanded', 'true');
    }
    
    function closeFAQItem(item) {
        const answer = item.querySelector('.faq-answer');
        const plusIcon = item.querySelector('.plus-icon');
        const minusIcon = item.querySelector('.minus-icon');
        
        item.classList.remove('active');
        answer.style.maxHeight = '0';
        answer.style.opacity = '0';
        answer.style.paddingTop = '0';
        answer.style.paddingBottom = '0';
        
        // Toggle icons
        if (plusIcon) plusIcon.style.display = 'block';
        if (minusIcon) minusIcon.style.display = 'none';
        
        // Update accessibility
        item.setAttribute('aria-expanded', 'false');
    }
    
    // Auto-open first item (optional)
    // if (faqItems.length > 0) {
    //     setTimeout(() => openFAQItem(faqItems[0]), 500);
    // }
}

// Initialize
document.addEventListener('DOMContentLoaded', initFAQ);

// Handle resize events
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        const activeItems = document.querySelectorAll('.faq-item.active');
        activeItems.forEach(item => {
            const answer = item.querySelector('.faq-answer');
            if (answer) {
                // Temporarily remove max-height to get actual scrollHeight
                answer.style.maxHeight = 'none';
                const scrollHeight = answer.scrollHeight;
                answer.style.maxHeight = scrollHeight + 'px';
            }
        });
    }, 250);
});

// В script.js добавьте:
const accountLink = document.querySelector('.account-link');
const personalCabinet = document.getElementById('personalCabinet');
const mainContent = document.querySelector('body > *:not(#personalCabinet)');

accountLink.addEventListener('click', function(e) {
    e.preventDefault();
    // Скрываем основной контент
    mainContent.style.display = 'none';
    // Показываем личный кабинет
    personalCabinet.style.display = 'block';
});

// Кнопка "Вернуться на сайт" в личном кабинете
const backToSiteBtn = document.querySelector('.back-to-site');
if (backToSiteBtn) {
    backToSiteBtn.addEventListener('click', function(e) {
        e.preventDefault();
        // Показываем основной контент
        mainContent.style.display = 'block';
        // Скрываем личный кабинет
        personalCabinet.style.display = 'none';
    });
}
// ============ DROPDOWN МЕНЮ ============
    
    // Открытие/закрытие dropdown на мобильных
    if (hotelsLink && dropdownMenu) {
        hotelsLink.addEventListener('click', function(e) {
            if (window.innerWidth <= 992) {
                e.preventDefault();
                dropdownMenu.style.display = dropdownMenu.style.display === 'flex' ? 'none' : 'flex';
            }
        });
    }
    
    // Обработка выбора города в dropdown
    if (dropdownItems) {
        dropdownItems.forEach(item => {
            item.addEventListener('click', function() {
                const city = this.textContent.trim();
                alert(`Вы выбрали отель в ${city}. В реальном проекте здесь будет переход на страницу отеля.`);
                
                // Закрываем меню на мобильных
                if (window.innerWidth <= 992) {
                    mobileMenuBtn.classList.remove('active');
                    mainNav.classList.remove('active');
                    dropdownMenu.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }
            });
        });
    }

