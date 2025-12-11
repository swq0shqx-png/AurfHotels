// ===== ГЛАВНЫЙ ОБЪЕКТ ПРИЛОЖЕНИЯ =====
const ProfileApp = {
    
    // ===== КОНФИГУРАЦИЯ =====
    config: {
        localStorageKey: 'aura_hotels_profile',
        defaultCurrency: '₽'
    },
    
    // ===== СОСТОЯНИЕ =====
    state: {
        user: {
            fullName: 'Иван Иванов',
            email: 'ivan_ivanov2120@gmail.com',
            phone: '+7 (999) 555-77-22',
            birthDate: '2000-06-21',
            loyaltyLevel: 'gold',
            loyaltyPoints: 15000
        },
        bookings: [
            {
                id: 'BK-2024-001',
                hotel: 'Aura Premium Москва',
                room: 'Люкс с видом на город',
                checkIn: '2024-04-12',
                checkOut: '2024-04-18',
                guests: 2,
                status: 'active',
                price: 45000,
                currency: '₽',
                amenities: ['WiFi', 'Завтрак', 'SPA доступ']
            },
            {
                id: 'BK-2024-002',
                hotel: 'Aura СПб Нева',
                room: 'Стандарт двухместный',
                checkIn: '2024-05-25',
                checkOut: '2024-06-01',
                guests: 2,
                status: 'upcoming',
                price: 28500,
                currency: '₽',
                amenities: ['WiFi', 'Завтрак']
            }
        ],
        mobileMenuOpen: false,
        modalOpen: false
    },
    
    // ===== ИНИЦИАЛИЗАЦИЯ =====
    init() {
        console.log('🚀 Инициализация личного кабинета...');
        
        // Загрузка данных из localStorage
        this.loadData();
        
        // Настройка всех обработчиков событий
        this.setupEventListeners();
        
        // Инициализация прогресса лояльности
        this.initLoyaltyProgress();
        
        // Обновление интерфейса
        this.updateUI();
        
        console.log('✅ Приложение готово!');
    },
    
    // ===== ЗАГРУЗКА ДАННЫХ =====
    loadData() {
        try {
            const savedData = localStorage.getItem(this.config.localStorageKey);
            if (savedData) {
                const parsedData = JSON.parse(savedData);
                this.state.user = { ...this.state.user, ...parsedData.user };
                console.log('📂 Данные загружены из localStorage');
            }
        } catch (error) {
            console.error('❌ Ошибка загрузки данных:', error);
        }
    },
    
    // ===== СОХРАНЕНИЕ ДАННЫХ =====
    saveData() {
        try {
            localStorage.setItem(this.config.localStorageKey, JSON.stringify({
                user: this.state.user
            }));
        } catch (error) {
            console.error('❌ Ошибка сохранения данных:', error);
        }
    },
    
    // ===== НАСТРОЙКА ОБРАБОТЧИКОВ СОБЫТИЙ =====
    setupEventListeners() {
        // Кнопка редактирования профиля
        const editBtn = document.getElementById('editProfileBtn');
        if (editBtn) {
            editBtn.addEventListener('click', () => this.openEditModal());
        }
        
        // Кнопки бронирований
        document.querySelectorAll('.view-booking-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.showBookingDetails(e.target.closest('.booking-card'));
            });
        });
        
        document.querySelectorAll('.edit-booking-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.editBooking(e.target.closest('.booking-card'));
            });
        });
        
        // Кнопки быстрых действий
        document.querySelectorAll('.action-card').forEach(card => {
            card.addEventListener('click', () => {
                const action = card.querySelector('span').textContent;
                this.handleQuickAction(action);
            });
        });
        
        // Кнопка выхода
        const logoutBtn = document.querySelector('.logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.logout();
            });
        }
        
        // Мобильное меню
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', () => this.toggleMobileMenu());
        }
        
        // Навигация в сайдбаре
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleNavClick(item);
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
    },
    
    // ===== МОБИЛЬНОЕ МЕНЮ =====
    toggleMobileMenu() {
        const nav = document.querySelector('.nav');
        const menuBtn = document.querySelector('.mobile-menu-btn');
        
        this.state.mobileMenuOpen = !this.state.mobileMenuOpen;
        
        if (this.state.mobileMenuOpen) {
            nav.classList.add('mobile-open');
            menuBtn.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            nav.classList.remove('mobile-open');
            menuBtn.classList.remove('active');
            document.body.style.overflow = '';
        }
    },
    
    // ===== ОБРАБОТКА КЛИКОВ ВНЕ ЭЛЕМЕНТОВ =====
    handleOutsideClick(e) {
        // Закрытие мобильного меню
        const nav = document.querySelector('.nav');
        const menuBtn = document.querySelector('.mobile-menu-btn');
        
        if (this.state.mobileMenuOpen && 
            !nav.contains(e.target) && 
            !menuBtn.contains(e.target)) {
            this.toggleMobileMenu();
        }
        
        // Закрытие выпадающих меню
        const dropdowns = document.querySelectorAll('.nav-dropdown');
        dropdowns.forEach(dropdown => {
            if (!dropdown.contains(e.target)) {
                this.hideDropdown(dropdown);
            }
        });
    },
    
    // ===== ВЫПАДАЮЩИЕ МЕНЮ =====
    showDropdown(dropdown) {
        const menu = dropdown.querySelector('.dropdown-menu');
        if (menu) {
            menu.style.display = 'flex';
            setTimeout(() => {
                menu.style.opacity = '1';
                menu.style.transform = 'translateY(0)';
            }, 10);
        }
    },
    
    hideDropdown(dropdown) {
        const menu = dropdown.querySelector('.dropdown-menu');
        if (menu) {
            menu.style.opacity = '0';
            menu.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                menu.style.display = 'none';
            }, 300);
        }
    },
    
    // ===== МОДАЛЬНОЕ ОКНО РЕДАКТИРОВАНИЯ =====
    openEditModal() {
        const modalHTML = `
            <div class="modal active" id="editModal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>Редактировать профиль</h2>
                        <button class="close-modal">&times;</button>
                    </div>
                    <form class="edit-form" id="editForm">
                        <div class="form-group">
                            <label>Полное имя</label>
                            <input type="text" name="fullName" value="${this.state.user.fullName}" required>
                        </div>
                        <div class="form-group">
                            <label>Email</label>
                            <input type="email" name="email" value="${this.state.user.email}" required>
                        </div>
                        <div class="form-group">
                            <label>Телефон</label>
                            <input type="tel" name="phone" value="${this.state.user.phone}" required 
                                   pattern="\\+7 \\(\\d{3}\\) \\d{3}-\\d{2}-\\d{2}"
                                   placeholder="+7 (999) 999-99-99">
                        </div>
                        <div class="form-group">
                            <label>Дата рождения</label>
                            <input type="date" name="birthDate" value="${this.state.user.birthDate}" required>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="cancel-btn">Отмена</button>
                            <button type="submit" class="save-btn">Сохранить изменения</button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.state.modalOpen = true;
        
        this.setupEditModal();
    },
    
    setupEditModal() {
        const modal = document.getElementById('editModal');
        const form = document.getElementById('editForm');
        const closeBtn = modal.querySelector('.close-modal');
        const cancelBtn = modal.querySelector('.cancel-btn');
        
        // Форматирование телефона
        const phoneInput = form.querySelector('input[name="phone"]');
        phoneInput.addEventListener('input', (e) => {
            this.formatPhoneInput(e.target);
        });
        
        // Обработка закрытия
        closeBtn.addEventListener('click', () => this.closeModal());
        cancelBtn.addEventListener('click', () => this.closeModal());
        
        // Обработка клика вне модального окна
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal();
            }
        });
        
        // Обработка отправки формы
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveProfileChanges(form);
        });
    },
    
    // ===== ФОРМАТИРОВАНИЕ ТЕЛЕФОНА =====
    formatPhoneInput(input) {
        let value = input.value.replace(/\D/g, '');
        
        if (value.length === 0) return '';
        
        let formattedValue = '+7 (';
        
        if (value.length > 1) {
            formattedValue += value.substring(1, 4);
        }
        if (value.length >= 4) {
            formattedValue += ') ' + value.substring(4, 7);
        }
        if (value.length >= 7) {
            formattedValue += '-' + value.substring(7, 9);
        }
        if (value.length >= 9) {
            formattedValue += '-' + value.substring(9, 11);
        }
        
        input.value = formattedValue;
    },
    
    // ===== СОХРАНЕНИЕ ИЗМЕНЕНИЙ ПРОФИЛЯ =====
    saveProfileChanges(form) {
        const formData = new FormData(form);
        const errors = this.validateForm(formData);
        
        if (errors.length > 0) {
            this.showFormErrors(errors);
            return;
        }
        
        const saveBtn = form.querySelector('.save-btn');
        saveBtn.classList.add('loading');
        saveBtn.disabled = true;
        
        // Имитация API запроса
        setTimeout(() => {
            // Обновляем данные пользователя
            this.state.user = {
                ...this.state.user,
                fullName: formData.get('fullName'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                birthDate: formData.get('birthDate')
            };
            
            // Сохраняем в localStorage
            this.saveData();
            
            // Обновляем интерфейс
            this.updateUI();
            
            // Закрываем модальное окно
            this.closeModal();
            
            // Показываем уведомление
            this.showToast('Профиль успешно обновлен!', 'success');
            
            saveBtn.classList.remove('loading');
            saveBtn.disabled = false;
        }, 1000);
    },
    
    // ===== ВАЛИДАЦИЯ ФОРМЫ =====
    validateForm(formData) {
        const errors = [];
        const fullName = formData.get('fullName');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const birthDate = formData.get('birthDate');
        
        if (!fullName || fullName.trim().length < 2) {
            errors.push('Имя должно содержать минимум 2 символа');
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            errors.push('Введите корректный email');
        }
        
        const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
        if (!phone || !phoneRegex.test(phone)) {
            errors.push('Введите телефон в формате: +7 (999) 999-99-99');
        }
        
        if (birthDate) {
            const birthDateObj = new Date(birthDate);
            const today = new Date();
            const age = today.getFullYear() - birthDateObj.getFullYear();
            
            if (age < 18) {
                errors.push('Вы должны быть старше 18 лет');
            }
        }
        
        return errors;
    },
    
    // ===== ПОКАЗ ОШИБОК ФОРМЫ =====
    showFormErrors(errors) {
        let errorContainer = document.querySelector('.form-errors');
        
        if (!errorContainer) {
            errorContainer = document.createElement('div');
            errorContainer.className = 'form-errors';
            document.querySelector('#editForm').prepend(errorContainer);
        }
        
        errorContainer.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-triangle"></i>
                <ul>
                    ${errors.map(error => `<li>${error}</li>`).join('')}
                </ul>
            </div>
        `;
        
        setTimeout(() => {
            errorContainer.remove();
        }, 5000);
    },
    
    // ===== ЗАКРЫТИЕ МОДАЛЬНОГО ОКНА =====
    closeModal() {
        const modal = document.getElementById('editModal');
        if (modal) {
            modal.remove();
            this.state.modalOpen = false;
            document.body.style.overflow = '';
        }
    },
    
    closeAllModals() {
        const modals = document.querySelectorAll('.modal.active');
        modals.forEach(modal => modal.remove());
        this.state.modalOpen = false;
        document.body.style.overflow = '';
    },
    
    // ===== ПРОСМОТР ДЕТАЛЕЙ БРОНИРОВАНИЯ =====
    showBookingDetails(bookingCard) {
        const bookingId = bookingCard.querySelector('h3').textContent;
        const booking = this.state.bookings.find(b => b.hotel === bookingId);
        
        if (!booking) return;
        
        const modalHTML = `
            <div class="modal active">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>Детали бронирования</h2>
                        <button class="close-modal">&times;</button>
                    </div>
                    <div style="padding: 30px;">
                        <h3 style="margin-bottom: 20px; color: var(--primary-color);">${booking.hotel}</h3>
                        
                        <div style="display: grid; gap: 15px; margin-bottom: 25px;">
                            <div style="display: flex; justify-content: space-between; padding-bottom: 10px; border-bottom: 1px solid var(--gray-light);">
                                <span style="font-weight: 500;">Номер бронирования:</span>
                                <span style="color: var(--gray-dark);">${booking.id}</span>
                            </div>
                            
                            <div style="display: flex; justify-content: space-between; padding-bottom: 10px; border-bottom: 1px solid var(--gray-light);">
                                <span style="font-weight: 500;">Статус:</span>
                                <span class="booking-status ${booking.status}" style="font-size: 14px;">
                                    ${booking.status === 'active' ? 'Активно' : 'Скоро'}
                                </span>
                            </div>
                            
                            <div style="display: flex; justify-content: space-between;">
                                <span style="font-weight: 500;">Даты проживания:</span>
                                <span>${this.formatDate(booking.checkIn)} - ${this.formatDate(booking.checkOut)}</span>
                            </div>
                            
                            <div style="display: flex; justify-content: space-between;">
                                <span style="font-weight: 500;">Тип номера:</span>
                                <span>${booking.room}</span>
                            </div>
                            
                            <div style="display: flex; justify-content: space-between;">
                                <span style="font-weight: 500;">Количество гостей:</span>
                                <span>${booking.guests} человека</span>
                            </div>
                            
                            <div style="display: flex; justify-content: space-between;">
                                <span style="font-weight: 500;">Включенные услуги:</span>
                                <span>${booking.amenities.join(', ')}</span>
                            </div>
                            
                            <div style="display: flex; justify-content: space-between; padding-top: 15px; border-top: 2px solid var(--primary-color);">
                                <span style="font-weight: 700; font-size: 18px;">Общая стоимость:</span>
                                <span style="font-weight: 700; font-size: 20px; color: var(--primary-color);">
                                    ${this.formatPrice(booking.price)}
                                </span>
                            </div>
                        </div>
                        
                        <div style="text-align: center;">
                            <button class="action-btn" style="margin-right: 10px;" onclick="ProfileApp.printBooking('${booking.id}')">
                                <i class="fas fa-print"></i> Распечатать
                            </button>
                            <button class="action-btn" onclick="ProfileApp.closeModal()">
                                <i class="fas fa-times"></i> Закрыть
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.setupBookingModal();
    },
    
    // ===== РЕДАКТИРОВАНИЕ БРОНИРОВАНИЯ =====
    editBooking(bookingCard) {
        const bookingId = bookingCard.querySelector('h3').textContent;
        
        this.showToast('Функция изменения бронирования временно недоступна', 'info');
        
        // В реальном приложении здесь будет открытие формы редактирования
        setTimeout(() => {
            console.log('Редактирование бронирования:', bookingId);
        }, 100);
    },
    
    // ===== НАСТРОЙКА МОДАЛЬНОГО ОКНА БРОНИРОВАНИЯ =====
    setupBookingModal() {
        const modal = document.querySelector('.modal:last-child');
        const closeBtn = modal.querySelector('.close-modal');
        
        closeBtn.addEventListener('click', () => {
            modal.remove();
            this.state.modalOpen = false;
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
                this.state.modalOpen = false;
            }
        });
    },
    
    // ===== ПЕЧАТЬ БРОНИРОВАНИЯ =====
    printBooking(bookingId) {
        const booking = this.state.bookings.find(b => b.id === bookingId);
        if (!booking) return;
        
        const printContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Бронирование ${bookingId}</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    .header { text-align: center; margin-bottom: 30px; }
                    .info { margin: 15px 0; }
                    .total { font-size: 18px; font-weight: bold; margin-top: 20px; }
                    .footer { margin-top: 40px; text-align: center; font-size: 12px; color: #666; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>Aura Hotels</h1>
                    <h2>Подтверждение бронирования</h2>
                </div>
                <div class="info">
                    <p><strong>Номер бронирования:</strong> ${booking.id}</p>
                    <p><strong>Отель:</strong> ${booking.hotel}</p>
                    <p><strong>Даты:</strong> ${this.formatDate(booking.checkIn)} - ${this.formatDate(booking.checkOut)}</p>
                    <p><strong>Тип номера:</strong> ${booking.room}</p>
                    <p><strong>Количество гостей:</strong> ${booking.guests}</p>
                    <p><strong>Статус:</strong> ${booking.status === 'active' ? 'Активно' : 'Скоро'}</p>
                </div>
                <div class="total">
                    <p>Итоговая стоимость: ${this.formatPrice(booking.price)}</p>
                </div>
                <div class="footer">
                    <p>Спасибо за выбор Aura Hotels!</p>
                    <p>Контактный телефон: 8-800-555-35-35</p>
                    <p>Email: support@aurahotels.ru</p>
                </div>
            </body>
            </html>
        `;
        
        const printWindow = window.open('', '_blank');
        printWindow.document.write(printContent);
        printWindow.document.close();
        printWindow.print();
    },
    
    // ===== БЫСТРЫЕ ДЕЙСТВИЯ =====
    handleQuickAction(action) {
        switch(action) {
            case 'Новое бронирование':
                this.showToast('Переход к поиску отелей...', 'info');
                setTimeout(() => {
                    // В реальном приложении - переход на страницу поиска
                    console.log('Поиск отелей...');
                }, 500);
                break;
                
            case 'Найти отель':
                this.showToast('Поиск отелей...', 'info');
                setTimeout(() => {
                    // В реальном приложении - открытие формы поиска
                    console.log('Открытие формы поиска...');
                }, 500);
                break;
                
            case 'Использовать баллы':
                this.showLoyaltyRewards();
                break;
                
            case 'Помощь и поддержка':
                this.showHelpCenter();
                break;
                
            default:
                console.log('Действие:', action);
        }
    },
    
    // ===== НАГРАДЫ ЛОЯЛЬНОСТИ =====
    showLoyaltyRewards() {
        const modalHTML = `
            <div class="modal active">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>Использование баллов</h2>
                        <button class="close-modal">&times;</button>
                    </div>
                    <div style="padding: 30px;">
                        <div style="text-align: center; margin-bottom: 30px;">
                            <div class="level-icon gold" style="margin: 0 auto 15px;">
                                <i class="fas fa-crown"></i>
                            </div>
                            <h3 style="margin-bottom: 10px;">У вас ${this.formatNumber(this.state.user.loyaltyPoints)} баллов</h3>
                            <p style="color: var(--gray-dark);">Gold Member</p>
                        </div>
                        
                        <div style="display: grid; gap: 20px;">
                            <div style="background: var(--gray-light); padding: 20px; border-radius: 20px;">
                                <h4 style="margin-bottom: 15px;">Доступные награды:</h4>
                                <ul style="list-style: none; padding: 0;">
                                    <li style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--gray-medium);">
                                        <span>Бесплатный завтрак</span>
                                        <span style="color: var(--primary-color); font-weight: 500;">5,000 баллов</span>
                                    </li>
                                    <li style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--gray-medium);">
                                        <span>Апгрейд номера</span>
                                        <span style="color: var(--primary-color); font-weight: 500;">10,000 баллов</span>
                                    </li>
                                    <li style="display: flex; justify-content: space-between; padding: 10px 0;">
                                        <span>Скидка 20% на проживание</span>
                                        <span style="color: var(--primary-color); font-weight: 500;">15,000 баллов</span>
                                    </li>
                                </ul>
                            </div>
                            
                            <div style="text-align: center;">
                                <button class="action-btn" style="padding: 15px 30px;" onclick="ProfileApp.exchangePoints()">
                                    <i class="fas fa-exchange-alt"></i> Обменять баллы
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.setupGenericModal();
    },
    
    // ===== ОБМЕН БАЛЛОВ =====
    exchangePoints() {
        if (this.state.user.loyaltyPoints < 5000) {
            this.showToast('Недостаточно баллов для обмена', 'error');
            return;
        }
        
        this.showToast('Выберите награду для обмена баллов', 'info');
        // В реальном приложении здесь будет форма выбора награды
    },
    
    // ===== ЦЕНТР ПОМОЩИ =====
    showHelpCenter() {
        const modalHTML = `
            <div class="modal active">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>Помощь и поддержка</h2>
                        <button class="close-modal">&times;</button>
                    </div>
                    <div style="padding: 30px;">
                        <div style="margin-bottom: 30px;">
                            <h3 style="margin-bottom: 20px;">Часто задаваемые вопросы</h3>
                            <div style="background: var(--gray-light); border-radius: 15px; padding: 20px; margin-bottom: 15px;">
                                <h4 style="margin-bottom: 10px;">Как изменить бронирование?</h4>
                                <p>Вы можете изменить даты или тип номера в разделе "Мои бронирования"</p>
                            </div>
                            <div style="background: var(--gray-light); border-radius: 15px; padding: 20px;">
                                <h4 style="margin-bottom: 10px;">Как получить статус Platinum?</h4>
                                <p>Необходимо накопить 50,000 баллов за бронирования</p>
                            </div>
                        </div>
                        
                        <div>
                            <h3 style="margin-bottom: 15px;">Контакты поддержки</h3>
                            <div style="display: grid; gap: 10px;">
                                <div style="display: flex; align-items: center; gap: 10px;">
                                    <i class="fas fa-phone" style="color: var(--secondary-color);"></i>
                                    <span>8-800-555-35-35</span>
                                </div>
                                <div style="display: flex; align-items: center; gap: 10px;">
                                    <i class="fas fa-envelope" style="color: var(--secondary-color);"></i>
                                    <span>support@aurahotels.ru</span>
                                </div>
                                <div style="display: flex; align-items: center; gap: 10px;">
                                    <i class="fas fa-clock" style="color: var(--secondary-color);"></i>
                                    <span>Круглосуточно, 24/7</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.setupGenericModal();
    },
    
    // ===== НАСТРОЙКА УНИВЕРСАЛЬНОГО МОДАЛЬНОГО ОКНА =====
    setupGenericModal() {
        const modal = document.querySelector('.modal:last-child');
        const closeBtn = modal.querySelector('.close-modal');
        
        closeBtn.addEventListener('click', () => {
            modal.remove();
            this.state.modalOpen = false;
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
                this.state.modalOpen = false;
            }
        });
    },
    
    // ===== ВЫХОД ИЗ АККАУНТА =====
    logout() {
        if (confirm('Вы уверены, что хотите выйти из аккаунта?')) {
            // Имитация запроса на сервер
            this.showToast('Выход из системы...', 'info');
            
            setTimeout(() => {
                // Очищаем localStorage
                localStorage.removeItem(this.config.localStorageKey);
                
                // Редирект на главную страницу
                this.showToast('Вы успешно вышли из аккаунта', 'success');
                
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            }, 1000);
        }
    },
    
    // ===== НАВИГАЦИЯ В САЙДБАРЕ =====
    handleNavClick(navItem) {
        // Убираем активный класс у всех элементов
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Добавляем активный класс выбранному элементу
        navItem.classList.add('active');
        
        const page = navItem.querySelector('span').textContent;
        this.showToast(`Переход на страницу: ${page}`, 'info');
        
        // В реальном приложении здесь будет загрузка соответствующего контента
        console.log(`Загрузка страницы: ${page}`);
    },
    
    // ===== ОБНОВЛЕНИЕ ИНТЕРФЕЙСА =====
    updateUI() {
        // Обновление имени пользователя
        document.querySelectorAll('.user-name').forEach(el => {
            el.textContent = this.state.user.fullName;
        });
        
        // Обновление приветствия
        const welcomeTitle = document.querySelector('.welcome-title');
        if (welcomeTitle) {
            const firstName = this.state.user.fullName.split(' ')[0];
            welcomeTitle.textContent = `Добрый день, ${firstName}!`;
        }
        
        // Обновление данных в карточке профиля
        const infoValues = document.querySelectorAll('.info-value');
        if (infoValues[0]) infoValues[0].textContent = this.state.user.fullName;
        if (infoValues[1]) infoValues[1].textContent = this.formatDate(this.state.user.birthDate);
        if (infoValues[2]) infoValues[2].textContent = this.state.user.phone;
        if (infoValues[3]) infoValues[3].textContent = this.state.user.email;
    },
    
    // ===== ПРОГРЕСС ЛОЯЛЬНОСТИ =====
    initLoyaltyProgress() {
        const progressFill = document.querySelector('.progress-fill');
        if (progressFill) {
            const percentage = (this.state.user.loyaltyPoints / 50000) * 100;
            progressFill.style.width = `${Math.min(percentage, 100)}%`;
        }
        
        // Обновляем текст прогресса
        const progressText = document.querySelector('.progress-header span:last-child');
        if (progressText) {
            progressText.textContent = `${this.formatNumber(this.state.user.loyaltyPoints)} / 50,000 баллов`;
        }
    },
    
    // ===== TOAST УВЕДОМЛЕНИЯ =====
    showToast(message, type = 'info') {
        // Создаем элемент toast
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const icon = type === 'success' ? 'check-circle' : 
                    type === 'error' ? 'exclamation-circle' : 'info-circle';
        
        toast.innerHTML = `
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        `;
        
        // Добавляем в DOM
        document.body.appendChild(toast);
        
        // Анимация появления
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);
        
        // Автоматическое скрытие
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    },
    
    // ===== УТИЛИТЫ ДЛЯ ФОРМАТИРОВАНИЯ =====
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    },
    
    formatPrice(price) {
        return new Intl.NumberFormat('ru-RU').format(price) + ' ' + this.config.defaultCurrency;
    },
    
    formatNumber(number) {
        return new Intl.NumberFormat('ru-RU').format(number);
    },
    
    // ===== ДОПОЛНИТЕЛЬНЫЕ МЕТОДЫ ДЛЯ ГЛОБАЛЬНОЙ ОБЛАСТИ ВИДИМОСТИ =====
    printBookingGlobal(bookingId) {
        this.printBooking(bookingId);
    },
    
    exchangePointsGlobal() {
        this.exchangePoints();
    }
};

// ===== ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ СТРАНИЦЫ =====
document.addEventListener('DOMContentLoaded', function() {
    // Инициализируем приложение
    ProfileApp.init();
    
    // Делаем методы доступными глобально для обработчиков в HTML
    window.ProfileApp = ProfileApp;
    
    // Обработка закрытия страницы с несохраненными изменениями
    window.addEventListener('beforeunload', function(e) {
        if (ProfileApp.state.modalOpen) {
            e.preventDefault();
            e.returnValue = 'У вас есть несохраненные изменения. Вы уверены, что хотите покинуть страницу?';
            return 'У вас есть несохраненные изменения. Вы уверены, что хотите покинуть страницу?';
        }
    });
});

