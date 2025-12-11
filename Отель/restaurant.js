// Дождаться полной загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    // Элементы модального окна
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const bookTableBtn = document.getElementById('bookTableBtn');
    const bookingForm = document.getElementById('bookingForm');
    
    // Элементы мобильного меню
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    
    // Элементы dropdown меню
    const hotelsLink = document.querySelector('.hotels-link');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    
    // ============ МОДАЛЬНОЕ ОКНО ============
    
    // Открытие модального окна
    if (bookTableBtn) {
        bookTableBtn.addEventListener('click', function() {
            modalOverlay.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Закрытие модального окна
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            modalOverlay.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // Закрытие при клике на оверлей
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                modalOverlay.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Закрытие на Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalOverlay.style.display === 'flex') {
            modalOverlay.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Обработка формы бронирования
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Получаем значения полей
            const name = this.querySelector('input[type="text"]').value;
            const phone = this.querySelector('input[type="tel"]').value;
            const date = this.querySelector('input[type="date"]').value;
            const guests = this.querySelectorAll('select')[0].value;
            const time = this.querySelectorAll('select')[1].value;
            
            // Проверка заполнения полей
            if (!name || !phone || !date || !guests || !time) {
                alert('Пожалуйста, заполните все поля формы');
                return;
            }
            
            // В реальном проекте здесь будет отправка на сервер
            console.log('Данные бронирования:', {
                name: name,
                phone: phone,
                date: date,
                guests: guests,
                time: time
            });
            
            // Показываем сообщение об успехе
            alert('Спасибо! Ваш столик успешно забронирован. Мы свяжемся с вами для подтверждения.');
            
            // Закрываем модальное окно
            modalOverlay.style.display = 'none';
            document.body.style.overflow = 'auto';
            
            // Сбрасываем форму
            this.reset();
            
            // Устанавливаем текущую дату
            const today = new Date().toISOString().split('T')[0];
            this.querySelector('input[type="date"]').value = today;
        });
    }
    
    // Установка текущей даты в форме
    const dateInput = document.querySelector('input[type="date"]');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.value = today;
        dateInput.min = today;
    }
    
    // ============ МОБИЛЬНОЕ МЕНЮ ============
    
    // Переключение мобильного меню
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            mainNav.classList.toggle('active');
            
            // Блокируем/разблокируем прокрутку
            if (mainNav.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Закрытие меню при клике на ссылку (кроме dropdown)
    const navLinks = document.querySelectorAll('.nav-link:not(.hotels-link)');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 992) {
                mobileMenuBtn.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });
    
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
    
    // Закрытие меню при клике вне его
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 992) {
            const isClickInsideNav = mainNav.contains(e.target);
            const isClickOnMenuBtn = mobileMenuBtn && mobileMenuBtn.contains(e.target);
            
            if (!isClickInsideNav && !isClickOnMenuBtn && mainNav.classList.contains('active')) {
                mobileMenuBtn.classList.remove('active');
                mainNav.classList.remove('active');
                dropdownMenu.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        }
    });
    
    // ============ ПЛАВНАЯ ПРОКРУТКА ============
    
    // Плавная прокрутка для якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
                
                // Закрываем мобильное меню после клика
                if (window.innerWidth <= 992) {
                    mobileMenuBtn.classList.remove('active');
                    mainNav.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            }
        });
    });
    
    // ============ СОЦИАЛЬНЫЕ ИКОНКИ ============
    
    // Обработка кликов по соц. иконкам
    const socialIcons = document.querySelectorAll('.social-icon');
    if (socialIcons) {
        socialIcons.forEach(icon => {
            icon.addEventListener('click', function() {
                // В реальном проекте здесь будут ссылки на соц. сети
                alert('В реальном проекте здесь будет переход на страницу социальной сети');
            });
        });
    }
    
    // ============ РЕСАЙЗ ОКНА ============
    
    // Обработка изменения размера окна
    window.addEventListener('resize', function() {
        // Скрываем мобильное меню при переходе на десктоп
        if (window.innerWidth > 992) {
            if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
            if (mainNav) mainNav.classList.remove('active');
            if (dropdownMenu) dropdownMenu.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // ============ ИНИЦИАЛИЗАЦИЯ ============
    
    console.log('Сайт ресторана "Гармония" загружен успешно!');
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

    // Дропдауны в хедере
        document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
            dropdown.addEventListener('mouseenter', () => {
                this.showDropdown(dropdown);
            });
            
            dropdown.addEventListener('mouseleave', () => {
                this.hideDropdown(dropdown);
            });
        });
        
        // Закрытие меню при клике вне
        document.addEventListener('click', (e) => {
            this.handleOutsideClick(e);
        });
        
        // Закрытие по ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeAllModals();
                if (this.state.mobileMenuOpen) {
                    this.toggleMobileMenu();
                }
            }
        });
    