// booking.js - Полный рабочий код для страницы бронирования

// Глобальные переменные
let selectedRooms = [];
let bookingData = {
    city: '',
    checkin: '',
    checkout: '',
    adults: 2,
    children: 0,
    roomType: 'all',
    nights: 3
};

// Данные о номерах
const roomsData = [
    {
        id: 1,
        type: 'standard',
        title: 'Стандарт',
        description: 'Уютный интерьер, компактная кровать, функциональная зона, душевая кабина, вид во внутренний двор. Идеально подходит для короткого пребывания.',
        price: 4500,
        capacity: 2,
        features: ['Wi-Fi', 'Кондиционер', 'Телевизор', 'Сейф', 'Душ'],
        image: 'images/hotel room base.jpg',
        featured: false
    },
    {
        id: 2,
        type: 'comfort',
        title: 'Комфорт',
        description: 'Просторная комната с king-size кроватью, рабочей зоной с креслом, ванной комнатой с душевой и панорамным видом на город.',
        price: 7500,
        capacity: 2,
        features: ['Wi-Fi', 'Кондиционер', 'Телевизор', 'Сейф', 'Мини-бар', 'Завтрак включен'],
        image: 'images/hotel room comfort.jpg',
        featured: true
    },
    {
        id: 3,
        type: 'luxury',
        title: 'Люкс с гостиной зоной',
        description: 'Раздельная комната с гостиной и спальней, большая кровать, диванная зона, просторная ванная с джакузи, вид на исторический центр.',
        price: 12000,
        capacity: 4,
        features: ['Wi-Fi', 'Кондиционер', 'Телевизор', 'Сейф', 'Мини-бар', 'Завтрак', 'Хамам', 'Гидромассаж'],
        image: 'images/hotel rome luxury.jpg',
        featured: true
    },
    {
        id: 4,
        type: 'standard',
        title: 'Стандарт Плюс',
        description: 'Улучшенный стандартный номер с современной мебелью, видом на парк и повышенным комфортом.',
        price: 5500,
        capacity: 2,
        features: ['Wi-Fi', 'Кондиционер', 'Телевизор', 'Сейф', 'Чайная станция'],
        image: 'images/hotel room base.jpg',
        featured: false
    },
    {
        id: 5,
        type: 'comfort',
        title: 'Комфорт Премиум',
        description: 'Просторный номер с отдельной рабочей зоной, панорамными окнами и премиальными удобствами.',
        price: 8500,
        capacity: 3,
        features: ['Wi-Fi', 'Кондиционер', 'Телевизор', 'Сейф', 'Мини-бар', 'Завтрак', 'Кофемашина', 'Халаты'],
        image: 'images/hotel room comfort.jpg',
        featured: true
    },
    {
        id: 6,
        type: 'luxury',
        title: 'Президентский люкс',
        description: 'Эксклюзивный номер с двумя спальнями, гостиной, столовой зоной и личным дворецким.',
        price: 25000,
        capacity: 6,
        features: ['Wi-Fi', 'Кондиционер', 'Телевизор', 'Сейф', 'Мини-бар', 'Завтрак', 'Джакузи', 'Терраса', 'Личный дворецкий'],
        image: 'images/hotel rome luxury.jpg',
        featured: true
    }
];

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    initBookingPage();
    initEventListeners();
});

// Инициализация страницы бронирования
function initBookingPage() {
    // Установка дат по умолчанию
    setDefaultDates();
    
    // Инициализация счетчиков
    initCounters();
    
    // Добавление обработчиков фокуса для полей формы
    initFormFocusHandlers();
    
    // Обновление боковой панели
    updateBookingSidebar();
    
    // Добавление стилей для состояний формы
    addFormStyles();
}

// Установка дат по умолчанию
function setDefaultDates() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const weekLater = new Date(today);
    weekLater.setDate(today.getDate() + 7);
    
    // Форматирование даты в YYYY-MM-DD
    const formatDate = (date) => {
        return date.toISOString().split('T')[0];
    };
    
    // Установка значений
    const checkinInput = document.getElementById('checkinDate');
    const checkoutInput = document.getElementById('checkoutDate');
    
    if (checkinInput && checkoutInput) {
        checkinInput.value = formatDate(tomorrow);
        checkoutInput.value = formatDate(weekLater);
        
        // Установка минимальных дат
        checkinInput.min = formatDate(today);
        checkoutInput.min = formatDate(tomorrow);
        
        // Сохранение в bookingData
        bookingData.checkin = formatDate(tomorrow);
        bookingData.checkout = formatDate(weekLater);
        bookingData.nights = calculateNights(tomorrow, weekLater);
        
        // Обработчики изменения дат
        checkinInput.addEventListener('change', function() {
            const checkinDate = new Date(this.value);
            const minCheckout = new Date(checkinDate);
            minCheckout.setDate(minCheckout.getDate() + 1);
            
            checkoutInput.min = formatDate(minCheckout);
            bookingData.checkin = this.value;
            
            // Если текущая дата выезда меньше новой минимальной, обновляем её
            const currentCheckout = new Date(checkoutInput.value);
            if (currentCheckout < minCheckout) {
                checkoutInput.value = formatDate(minCheckout);
                bookingData.checkout = formatDate(minCheckout);
            }
            
            bookingData.nights = calculateNights(checkinDate, new Date(checkoutInput.value));
            updateBookingSidebar();
            updateFormGroupState('datesGroup');
        });
        
        checkoutInput.addEventListener('change', function() {
            bookingData.checkout = this.value;
            bookingData.nights = calculateNights(
                new Date(checkinInput.value), 
                new Date(this.value)
            );
            updateBookingSidebar();
            updateFormGroupState('datesGroup');
        });
    }
}

// Расчет количества ночей
function calculateNights(checkin, checkout) {
    const diffTime = Math.abs(checkout - checkin);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
}

// Инициализация счетчиков
function initCounters() {
    // Обработчики для взрослых
    document.querySelectorAll('[data-target="adults"]').forEach(btn => {
        btn.addEventListener('click', function() {
            const adultsCount = document.getElementById('adultsCount');
            let currentValue = parseInt(adultsCount.textContent);
            
            if (this.classList.contains('minus-btn') && currentValue > 1) {
                adultsCount.textContent = currentValue - 1;
                bookingData.adults = currentValue - 1;
                updateFormGroupState('guestsGroup');
            } else if (this.classList.contains('plus-btn') && currentValue < 8) {
                adultsCount.textContent = currentValue + 1;
                bookingData.adults = currentValue + 1;
                updateFormGroupState('guestsGroup');
            }
        });
    });
    
    // Обработчики для детей
    document.querySelectorAll('[data-target="children"]').forEach(btn => {
        btn.addEventListener('click', function() {
            const childrenCount = document.getElementById('childrenCount');
            let currentValue = parseInt(childrenCount.textContent);
            
            if (this.classList.contains('minus-btn') && currentValue > 0) {
                childrenCount.textContent = currentValue - 1;
                bookingData.children = currentValue - 1;
                updateFormGroupState('guestsGroup');
            } else if (this.classList.contains('plus-btn') && currentValue < 6) {
                childrenCount.textContent = currentValue + 1;
                bookingData.children = currentValue + 1;
                updateFormGroupState('guestsGroup');
            }
        });
    });
}

// Инициализация обработчиков фокуса
function initFormFocusHandlers() {
    const formGroups = document.querySelectorAll('.booking-form-group');
    
    formGroups.forEach(group => {
        const inputs = group.querySelectorAll('input, select');
        
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                group.classList.add('focused');
            });
            
            input.addEventListener('blur', () => {
                group.classList.remove('focused');
                updateFormGroupState(group.id);
            });
            
            input.addEventListener('change', () => {
                if (input.id === 'citySelect' || input.id === 'roomTypeSelect') {
                    updateFormGroupState(group.id);
                    
                    // Сохраняем данные в bookingData
                    if (input.id === 'citySelect') {
                        const selectedOption = input.options[input.selectedIndex];
                        bookingData.city = selectedOption ? selectedOption.text : '';
                    } else if (input.id === 'roomTypeSelect') {
                        bookingData.roomType = input.value;
                    }
                }
            });
        });
    });
}

// Обновление состояния группы формы
function updateFormGroupState(groupId) {
    const group = document.getElementById(groupId);
    if (!group) return;
    
    let isFilled = false;
    
    if (groupId === 'cityGroup') {
        const citySelect = document.getElementById('citySelect');
        isFilled = citySelect ? !!citySelect.value : false;
    } else if (groupId === 'datesGroup') {
        const checkin = document.getElementById('checkinDate');
        const checkout = document.getElementById('checkoutDate');
        isFilled = checkin && checkout ? !!(checkin.value && checkout.value) : false;
    } else if (groupId === 'guestsGroup') {
        const adultsCount = document.getElementById('adultsCount');
        isFilled = adultsCount ? parseInt(adultsCount.textContent) > 0 : false;
    } else if (groupId === 'roomTypeGroup') {
        const roomTypeSelect = document.getElementById('roomTypeSelect');
        isFilled = roomTypeSelect ? !!roomTypeSelect.value : false;
    }
    
    group.classList.toggle('filled', isFilled);
    group.classList.remove('error');
}

// Инициализация обработчиков событий
function initEventListeners() {
    // Кнопка поиска
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', searchRooms);
    }
    
    // Кнопка подтверждения бронирования
    const confirmBtn = document.getElementById('confirmBookingBtn');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', confirmBooking);
    }
    
    // Обработчик выбора города
    const citySelect = document.getElementById('citySelect');
    if (citySelect) {
        citySelect.addEventListener('change', function() {
            const selectedOption = this.options[this.selectedIndex];
            bookingData.city = selectedOption ? selectedOption.text : '';
            updateFormGroupState('cityGroup');
        });
    }
    
    // Обработчик выбора типа номера
    const roomTypeSelect = document.getElementById('roomTypeSelect');
    if (roomTypeSelect) {
        roomTypeSelect.addEventListener('change', function() {
            bookingData.roomType = this.value;
            updateFormGroupState('roomTypeGroup');
        });
    }
}

// Поиск номеров
function searchRooms() {
    // Валидация формы
    if (!validateForm()) {
        showNotification('Пожалуйста, заполните все обязательные поля', 'error');
        return;
    }
    
    // Сохранение данных
    const citySelect = document.getElementById('citySelect');
    if (citySelect) {
        const selectedOption = citySelect.options[citySelect.selectedIndex];
        bookingData.city = selectedOption ? selectedOption.text : '';
    }
    
    const roomTypeSelect = document.getElementById('roomTypeSelect');
    if (roomTypeSelect) {
        bookingData.roomType = roomTypeSelect.value;
    }
    
    // Анимация кнопки поиска
    const searchBtn = document.getElementById('searchBtn');
    if (!searchBtn) return;
    
    const originalText = searchBtn.innerHTML;
    searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Поиск...';
    searchBtn.disabled = true;
    
    // Имитация задержки поиска
    setTimeout(() => {
        // Поиск и отображение номеров
        const filteredRooms = filterRooms();
        displayRooms(filteredRooms);
        
        // Показ секции результатов
        const resultsSection = document.getElementById('resultsSection');
        if (resultsSection) {
            resultsSection.style.display = 'block';
            
            // Прокрутка к результатам
            resultsSection.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
        
        // Восстановление кнопки
        searchBtn.innerHTML = originalText;
        searchBtn.disabled = false;
        
        // Показ уведомления
        showNotification(`Найдено ${filteredRooms.length} номеров`, 'success');
    }, 800);
}

// Валидация формы
function validateForm() {
    let isValid = true;
    
    // Проверка города
    const citySelect = document.getElementById('citySelect');
    if (!citySelect || !citySelect.value) {
        document.getElementById('cityGroup')?.classList.add('error');
        isValid = false;
    } else {
        document.getElementById('cityGroup')?.classList.remove('error');
    }
    
    // Проверка дат
    const checkinInput = document.getElementById('checkinDate');
    const checkoutInput = document.getElementById('checkoutDate');
    
    if (!checkinInput || !checkoutInput || !checkinInput.value || !checkoutInput.value) {
        document.getElementById('datesGroup')?.classList.add('error');
        isValid = false;
    } else if (new Date(checkoutInput.value) <= new Date(checkinInput.value)) {
        document.getElementById('datesGroup')?.classList.add('error');
        showNotification('Дата выезда должна быть позже даты заезда', 'error');
        isValid = false;
    } else {
        document.getElementById('datesGroup')?.classList.remove('error');
    }
    
    return isValid;
}

// Фильтрация номеров
function filterRooms() {
    const totalGuests = bookingData.adults + bookingData.children;
    
    return roomsData.filter(room => {
        // Фильтр по типу номера
        if (bookingData.roomType !== 'all' && room.type !== bookingData.roomType) {
            return false;
        }
        
        // Фильтр по количеству гостей
        if (room.capacity < totalGuests) {
            return false;
        }
        
        return true;
    });
}

// Отображение номеров
function displayRooms(rooms) {
    const roomsGrid = document.getElementById('roomsGrid');
    if (!roomsGrid) return;
    
    roomsGrid.innerHTML = '';
    
    // Обновление счетчика найденных номеров
    const roomsFound = document.getElementById('roomsFound');
    if (roomsFound) {
        roomsFound.textContent = rooms.length;
    }
    
    if (rooms.length === 0) {
        roomsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px;">
                <i class="fas fa-bed" style="font-size: 80px; color: var(--gray-dark); margin-bottom: 20px;"></i>
                <h3 style="font-size: 28px; color: var(--text-color); margin-bottom: 20px;">Нет доступных номеров</h3>
                <p style="font-size: 18px; color: var(--gray-dark); max-width: 500px; margin: 0 auto;">
                    Попробуйте изменить параметры поиска или выберите другие даты
                </p>
            </div>
        `;
        return;
    }
    
    // Создание карточек номеров
    rooms.forEach(room => {
        const isSelected = selectedRooms.some(selected => selected.id === room.id);
        const roomCard = createRoomCard(room, isSelected);
        roomsGrid.appendChild(roomCard);
    });
    
    // Показ боковой панели
    const bookingSidebar = document.getElementById('bookingSidebar');
    if (bookingSidebar) {
        bookingSidebar.style.display = 'block';
    }
}

// Создание карточки номера
function createRoomCard(room, isSelected = false) {
    const totalPrice = room.price * bookingData.nights;
    const isFeatured = room.featured;
    
    const card = document.createElement('div');
    card.className = `room-result-card ${isFeatured ? 'featured' : ''}`;
    card.dataset.id = room.id;
    
    card.innerHTML = `
        <div class="room-image-container">
            <img src="${room.image}" alt="${room.title}" class="room-image" onerror="this.src='https://via.placeholder.com/500x300/ECECEC/0B1956?text=Aura+Hotels'">
            ${isFeatured ? '<div style="position: absolute; top: 20px; right: 20px; background: var(--secondary-color); color: white; padding: 8px 16px; border-radius: 30px; font-size: 14px; font-weight: 500;">Популярный</div>' : ''}
        </div>
        <div class="room-content">
            <div class="room-header">
                <h3 class="room-title">${room.title}</h3>
                <div class="room-price">
                    ${room.price.toLocaleString('ru-RU')} ₽
                    <span class="room-price-period">/ ночь</span>
                </div>
            </div>
            <p class="room-description">${room.description}</p>
            <div class="room-features">
                ${room.features.slice(0, 4).map(feature => `
                    <div class="room-feature">
                        <i class="fas fa-check-circle"></i>
                        <span>${feature}</span>
                    </div>
                `).join('')}
                ${room.features.length > 4 ? `<div class="room-feature">+ еще ${room.features.length - 4}</div>` : ''}
            </div>
            <div class="room-actions">
                <button class="room-select-btn ${isSelected ? 'selected' : ''}" data-id="${room.id}">
                    ${isSelected ? '✓ Выбрано' : 'Выбрать номер'}
                </button>
                <a href="#" class="room-details-link" data-id="${room.id}">
                    Подробнее
                    <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    `;
    
    // Обработчик кнопки выбора
    const selectBtn = card.querySelector('.room-select-btn');
    selectBtn.addEventListener('click', function(e) {
        e.preventDefault();
        toggleRoomSelection(room.id, this);
    });
    
    // Обработчик ссылки "Подробнее"
    const detailsLink = card.querySelector('.room-details-link');
    detailsLink.addEventListener('click', function(e) {
        e.preventDefault();
        showRoomDetails(room);
    });
    
    return card;
}

// Переключение выбора номера
function toggleRoomSelection(roomId, button) {
    const room = roomsData.find(r => r.id === roomId);
    if (!room) return;
    
    const totalGuests = bookingData.adults + bookingData.children;
    
    // Проверяем, выбран ли уже этот номер
    const index = selectedRooms.findIndex(r => r.id === roomId);
    
    if (index !== -1) {
        // Удаляем из выбранных
        selectedRooms.splice(index, 1);
        button.textContent = 'Выбрать номер';
        button.classList.remove('selected');
        
        // Обновляем все кнопки выбора для этого номера
        document.querySelectorAll(`.room-select-btn[data-id="${roomId}"]`).forEach(btn => {
            btn.textContent = 'Выбрать номер';
            btn.classList.remove('selected');
        });
    } else {
        // Проверяем, достаточно ли мест
        const selectedCapacity = selectedRooms.reduce((sum, room) => sum + room.capacity, 0);
        
        if (selectedCapacity + room.capacity < totalGuests) {
            // Можно добавить больше номеров
            selectedRooms.push(room);
            button.textContent = '✓ Выбрано';
            button.classList.add('selected');
            
            // Обновляем все кнопки выбора для этого номера
            document.querySelectorAll(`.room-select-btn[data-id="${roomId}"]`).forEach(btn => {
                btn.textContent = '✓ Выбрано';
                btn.classList.add('selected');
            });
        } else {
            // Достаточно номеров для всех гостей
            showNotification('Выбранных номеров достаточно для размещения всех гостей', 'info');
            return;
        }
    }
    
    // Обновляем боковую панель
    updateBookingSidebar();
    
    // Анимация добавления/удаления
    const roomCard = button.closest('.room-result-card');
    if (roomCard) {
        roomCard.style.transform = 'scale(0.98)';
        setTimeout(() => {
            roomCard.style.transform = '';
        }, 200);
    }
}

// Показ деталей номера
function showRoomDetails(room) {
    const totalPrice = room.price * bookingData.nights;
    const isSelected = selectedRooms.some(r => r.id === room.id);
    
    const modalHTML = `
        <div class="room-details-modal" style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.8); z-index: 10000; display: flex; align-items: center; justify-content: center; padding: 20px;">
            <div style="background: white; border-radius: 40px; max-width: 800px; width: 100%; max-height: 90vh; overflow-y: auto; position: relative;">
                <button class="close-modal" style="position: absolute; top: 20px; right: 20px; background: none; border: none; font-size: 30px; color: var(--text-color); cursor: pointer; z-index: 10; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 50%; transition: background-color 0.3s;">
                    ×
                </button>
                <div style="height: 300px; overflow: hidden; border-radius: 40px 40px 0 0;">
                    <img src="${room.image}" alt="${room.title}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='https://via.placeholder.com/800x300/ECECEC/0B1956?text=Aura+Hotels'">
                </div>
                <div style="padding: 40px;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 30px;">
                        <h2 style="font-size: 36px; font-family: 'Novelist', 'Georgia', serif; color: var(--text-color);">${room.title}</h2>
                        <div style="font-size: 32px; font-weight: 600; color: var(--primary-color);">${room.price.toLocaleString('ru-RU')} ₽ <span style="font-size: 18px; color: var(--gray-dark);">/ ночь</span></div>
                    </div>
                    <p style="font-size: 18px; color: var(--text-color); line-height: 1.6; margin-bottom: 40px;">${room.description}</p>
                    <h3 style="font-size: 24px; color: var(--text-color); margin-bottom: 20px;">Удобства номера</h3>
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 40px;">
                        ${room.features.map(feature => `
                            <div style="display: flex; align-items: center; gap: 10px; font-size: 16px; color: var(--text-color);">
                                <i class="fas fa-check" style="color: var(--secondary-color);"></i>
                                <span>${feature}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 30px; border-top: 2px solid var(--gray-light);">
                        <div>
                            <div style="font-size: 20px; color: var(--text-color); margin-bottom: 10px;">Общая стоимость за ${bookingData.nights} ночей:</div>
                            <div style="font-size: 32px; font-weight: 600; color: var(--primary-color);">${totalPrice.toLocaleString('ru-RU')} ₽</div>
                        </div>
                        <button class="select-room-btn-modal" data-id="${room.id}" style="padding: 15px 40px; background: ${isSelected ? '#4CAF50' : 'var(--primary-color)'}; color: white; border: none; border-radius: 50px; font-size: 18px; font-weight: 500; cursor: pointer; transition: all 0.3s ease;">
                            ${isSelected ? '✓ Выбрано' : 'Выбрать номер'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = modalHTML;
    document.body.appendChild(modalContainer);
    
    // Обработчики для модального окна
    const closeBtn = modalContainer.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => {
        document.body.removeChild(modalContainer);
    });
    
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.backgroundColor = 'rgba(0,0,0,0.1)';
    });
    
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.backgroundColor = 'transparent';
    });
    
    const selectBtn = modalContainer.querySelector('.select-room-btn-modal');
    selectBtn.addEventListener('click', () => {
        toggleRoomSelection(room.id, selectBtn);
        document.body.removeChild(modalContainer);
    });
    
    // Закрытие при клике на фон
    modalContainer.addEventListener('click', (e) => {
        if (e.target === modalContainer) {
            document.body.removeChild(modalContainer);
        }
    });
    
    // Закрытие по Escape
    const closeModalHandler = (e) => {
        if (e.key === 'Escape') {
            document.body.removeChild(modalContainer);
            document.removeEventListener('keydown', closeModalHandler);
        }
    };
    document.addEventListener('keydown', closeModalHandler);
}

// Обновление боковой панели
function updateBookingSidebar() {
    const selectedRoomsList = document.getElementById('selectedRoomsList');
    const summaryRoomsCount = document.getElementById('summaryRoomsCount');
    const summaryRoomsPrice = document.getElementById('summaryRoomsPrice');
    const summaryTotalPrice = document.getElementById('summaryTotalPrice');
    const summaryNights = document.getElementById('summaryNights');
    const confirmBtn = document.getElementById('confirmBookingBtn');
    
    if (!selectedRoomsList) return;
    
    // Обновление количества ночей
    if (summaryNights) {
        summaryNights.textContent = bookingData.nights;
    }
    
    // Очистка списка
    selectedRoomsList.innerHTML = '';
    
    if (selectedRooms.length === 0) {
        selectedRoomsList.innerHTML = `
            <div style="text-align: center; padding: 40px; color: var(--gray-dark);">
                <i class="fas fa-bed" style="font-size: 48px; margin-bottom: 20px; opacity: 0.5;"></i>
                <p style="font-size: 18px;">Выберите номера из списка</p>
            </div>
        `;
        
        if (summaryRoomsCount) summaryRoomsCount.textContent = '0';
        if (summaryRoomsPrice) summaryRoomsPrice.textContent = '0 ₽';
        if (summaryTotalPrice) summaryTotalPrice.textContent = '0 ₽';
        if (confirmBtn) confirmBtn.disabled = true;
        return;
    }
    
    // Обновление списка выбранных номеров
    let totalPrice = 0;
    
    selectedRooms.forEach(room => {
        const roomTotalPrice = room.price * bookingData.nights;
        totalPrice += roomTotalPrice;
        
        const roomItem = document.createElement('div');
        roomItem.className = 'selected-room-item';
        roomItem.innerHTML = `
            <div class="selected-room-info">
                <h4>${room.title}</h4>
                <p>${room.price.toLocaleString('ru-RU')} ₽ × ${bookingData.nights} ночей</p>
            </div>
            <div class="selected-room-price">${roomTotalPrice.toLocaleString('ru-RU')} ₽</div>
            <button class="remove-room-btn" data-id="${room.id}">
                <i class="fas fa-times"></i>
            </button>
        `;
        selectedRoomsList.appendChild(roomItem);
        
        // Обработчик удаления номера
        const removeBtn = roomItem.querySelector('.remove-room-btn');
        removeBtn.addEventListener('click', function() {
            const roomId = parseInt(this.getAttribute('data-id'));
            removeRoomSelection(roomId);
        });
    });
    
    // Обновление сводки
    if (summaryRoomsCount) summaryRoomsCount.textContent = selectedRooms.length;
    if (summaryRoomsPrice) summaryRoomsPrice.textContent = totalPrice.toLocaleString('ru-RU') + ' ₽';
    if (summaryTotalPrice) summaryTotalPrice.textContent = totalPrice.toLocaleString('ru-RU') + ' ₽';
    
    // Проверка, достаточно ли номеров для всех гостей
    const totalGuests = bookingData.adults + bookingData.children;
    const selectedCapacity = selectedRooms.reduce((sum, room) => sum + room.capacity, 0);
    
    if (confirmBtn) {
        confirmBtn.disabled = selectedCapacity < totalGuests;
        
        if (confirmBtn.disabled) {
            confirmBtn.title = `Недостаточно номеров. Выбрано мест: ${selectedCapacity}, требуется: ${totalGuests}`;
        } else {
            confirmBtn.title = '';
        }
    }
}

// Удаление выбранного номера
function removeRoomSelection(roomId) {
    // Удаляем из массива
    const index = selectedRooms.findIndex(r => r.id === roomId);
    if (index !== -1) {
        selectedRooms.splice(index, 1);
    }
    
    // Обновляем все кнопки выбора для этого номера
    document.querySelectorAll(`.room-select-btn[data-id="${roomId}"]`).forEach(btn => {
        btn.textContent = 'Выбрать номер';
        btn.classList.remove('selected');
    });
    
    // Обновляем боковую панель
    updateBookingSidebar();
    
    showNotification('Номер удален из бронирования', 'info');
}

// Подтверждение бронирования
function confirmBooking() {
    // Проверка валидности данных
    if (selectedRooms.length === 0) {
        showNotification('Пожалуйста, выберите хотя бы один номер', 'error');
        return;
    }
    
    const totalGuests = bookingData.adults + bookingData.children;
    const selectedCapacity = selectedRooms.reduce((sum, room) => sum + room.capacity, 0);
    
    if (selectedCapacity < totalGuests) {
        showNotification(`Недостаточно номеров для размещения всех гостей. Выбрано мест: ${selectedCapacity}, требуется: ${totalGuests}`, 'error');
        return;
    }
    
    // Генерация номера бронирования
    const bookingNumber = 'AU-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    
    // Расчет общей стоимости
    const totalPrice = selectedRooms.reduce((sum, room) => sum + room.price, 0) * bookingData.nights;
    
    // Форматирование даты
    const formatDateForDisplay = (dateString) => {
        const date = new Date(dateString);
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        return date.toLocaleDateString('ru-RU', options);
    };
    
    // Показ модального окна подтверждения
    const confirmationModal = document.createElement('div');
    confirmationModal.innerHTML = `
        <div class="confirmation-modal" style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.8); z-index: 10000; display: flex; align-items: center; justify-content: center; padding: 20px;">
            <div style="background: white; border-radius: 40px; max-width: 600px; width: 100%; position: relative; overflow: hidden;">
                <div style="background: var(--primary-color); padding: 40px; text-align: center; color: white;">
                    <i class="fas fa-check-circle" style="font-size: 80px; margin-bottom: 20px;"></i>
                    <h2 style="font-size: 36px; font-family: 'Novelist', 'Georgia', serif; margin-bottom: 10px;">Бронирование подтверждено!</h2>
                    <p style="font-size: 18px; opacity: 0.9;">Номер бронирования: <strong>${bookingNumber}</strong></p>
                </div>
                <div style="padding: 40px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 30px;">
                        <div>
                            <div style="font-size: 14px; color: var(--gray-dark); margin-bottom: 5px;">Город</div>
                            <div style="font-size: 18px; font-weight: 500;">${bookingData.city}</div>
                        </div>
                        <div>
                            <div style="font-size: 14px; color: var(--gray-dark); margin-bottom: 5px;">Даты</div>
                            <div style="font-size: 18px; font-weight: 500;">${formatDateForDisplay(bookingData.checkin)} — ${formatDateForDisplay(bookingData.checkout)}</div>
                        </div>
                        <div>
                            <div style="font-size: 14px; color: var(--gray-dark); margin-bottom: 5px;">Гости</div>
                            <div style="font-size: 18px; font-weight: 500;">${bookingData.adults} взрослых     <div style="font-size: 18px; font-weight: 500;">${bookingData.adults} взрослых${bookingData.children > 0 ? `, ${bookingData.children} детей` : ''}</div>
                        </div>
                        <div>
                            <div style="font-size: 14px; color: var(--gray-dark); margin-bottom: 5px;">Номеров</div>
                            <div style="font-size: 18px; font-weight: 500;">${selectedRooms.length}</div>
                        </div>
                    </div>
                    <div style="background: var(--gray-light); border-radius: 20px; padding: 25px; margin-bottom: 30px;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <div style="font-size: 20px; font-weight: 500; color: var(--text-color);">Общая стоимость</div>
                                <div style="font-size: 14px; color: var(--gray-dark);">Включая все налоги и сборы</div>
                            </div>
                            <div style="font-size: 36px; font-weight: 600; color: var(--primary-color);">${totalPrice.toLocaleString('ru-RU')} ₽</div>
                        </div>
                    </div>
                    <div style="display: flex; gap: 20px;">
                        <button id="printConfirmation" style="flex: 1; padding: 15px; background: var(--primary-color); color: white; border: none; border-radius: 40px; font-size: 16px; font-weight: 500; cursor: pointer; transition: all 0.3s ease;">
                            <i class="fas fa-print"></i> Распечатать
                        </button>
                        <button id="closeConfirmation" style="flex: 1; padding: 15px; background: var(--gray-light); color: var(--text-color); border: none; border-radius: 40px; font-size: 16px; font-weight: 500; cursor: pointer; transition: all 0.3s ease;">
                            Закрыть
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(confirmationModal);
    
    // Обработчики кнопок
    const printBtn = confirmationModal.querySelector('#printConfirmation');
    const closeBtn = confirmationModal.querySelector('#closeConfirmation');
    
    printBtn.addEventListener('click', () => {
        window.print();
    });
    
    closeBtn.addEventListener('click', () => {
        document.body.removeChild(confirmationModal);
        resetBookingForm();
    });
    
    // Закрытие при клике на фон
    confirmationModal.addEventListener('click', (e) => {
        if (e.target === confirmationModal) {
            document.body.removeChild(confirmationModal);
            resetBookingForm();
        }
    });
    
    // Закрытие по Escape
    const closeModalHandler = (e) => {
        if (e.key === 'Escape') {
            document.body.removeChild(confirmationModal);
            document.removeEventListener('keydown', closeModalHandler);
            resetBookingForm();
        }
    };
    document.addEventListener('keydown', closeModalHandler);
    
    // В реальном проекте здесь была бы отправка данных на сервер
    console.log('Бронирование отправлено:', {
        bookingNumber,
        ...bookingData,
        selectedRooms: selectedRooms.map(room => ({
            id: room.id,
            title: room.title,
            price: room.price
        })),
        totalPrice
    });
    
    showNotification('Бронирование успешно подтверждено!', 'success');
}

// Сброс формы бронирования
function resetBookingForm() {
    // Сброс выбранных номеров
    selectedRooms = [];
    
    // Обновление UI
    updateBookingSidebar();
    
    // Сброс кнопок выбора
    document.querySelectorAll('.room-select-btn').forEach(btn => {
        btn.textContent = 'Выбрать номер';
        btn.classList.remove('selected');
    });
    
    // Скрытие боковой панели
    const bookingSidebar = document.getElementById('bookingSidebar');
    if (bookingSidebar) {
        bookingSidebar.style.display = 'none';
    }
    
    // Скрытие секции результатов
    const resultsSection = document.getElementById('resultsSection');
    if (resultsSection) {
        resultsSection.style.display = 'none';
    }
    
    // Сброс формы
    document.getElementById('citySelect').value = '';
    document.getElementById('roomTypeSelect').value = 'all';
    document.getElementById('adultsCount').textContent = '2';
    document.getElementById('childrenCount').textContent = '0';
    
    // Сброс данных
    bookingData = {
        city: '',
        checkin: '',
        checkout: '',
        adults: 2,
        children: 0,
        roomType: 'all',
        nights: 3
    };
    
    // Установка дат по умолчанию
    setDefaultDates();
    
    // Сброс состояния групп формы
    ['cityGroup', 'datesGroup', 'guestsGroup', 'roomTypeGroup'].forEach(groupId => {
        const group = document.getElementById(groupId);
        if (group) {
            group.classList.remove('filled', 'error', 'focused');
        }
    });
}

// Показ уведомлений
function showNotification(message, type = 'info') {
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">&times;</button>
    `;
    
    // Стили для уведомления
    if (!document.querySelector('.notification-styles')) {
        const style = document.createElement('style');
        style.className = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: white;
                border-radius: 12px;
                padding: 20px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.15);
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 15px;
                z-index: 9999;
                max-width: 400px;
                animation: slideIn 0.3s ease;
                border-left: 4px solid #0B1956;
            }
            
            .notification-success {
                border-left-color: #4CAF50;
            }
            
            .notification-error {
                border-left-color: #f44336;
            }
            
            .notification-info {
                border-left-color: #2196F3;
            }
            
            .notification-warning {
                border-left-color: #ff9800;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 12px;
                flex: 1;
            }
            
            .notification-content i {
                font-size: 20px;
            }
            
            .notification-success .notification-content i {
                color: #4CAF50;
            }
            
            .notification-error .notification-content i {
                color: #f44336;
            }
            
            .notification-info .notification-content i {
                color: #2196F3;
            }
            
            .notification-warning .notification-content i {
                color: #ff9800;
            }
            
            .notification-close {
                background: none;
                border: none;
                font-size: 24px;
                cursor: pointer;
                color: #666;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: background-color 0.3s;
            }
            
            .notification-close:hover {
                background-color: #f5f5f5;
            }
            
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Добавляем уведомление на страницу
    document.body.appendChild(notification);
    
    // Удаляем уведомление через 5 секунд
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
    
    // Обработчик закрытия уведомления
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
}

// Получение иконки для типа уведомления
function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

// Добавление стилей для состояний формы
function addFormStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .booking-form-group.filled {
            outline-color: var(--white);
            background: rgba(255, 255, 255, 0.1);
        }
        
        .booking-form-group.error {
            outline-color: #f44336;
            animation: shake 0.5s ease;
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        
        .booking-form-group.focused {
            outline-color: var(--white);
            background: rgba(255, 255, 255, 0.15);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }
        
        /* Стили для модальных окон */
        .room-details-modal {
            animation: fadeIn 0.3s ease;
        }
        
        .confirmation-modal {
            animation: fadeIn 0.3s ease;
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: scale(0.95);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
        
        /* Стили для кнопок при наведении */
        #printConfirmation:hover {
            background: #1a2a7a;
            transform: translateY(-2px);
        }
        
        #closeConfirmation:hover {
            background: #e0e0e0;
            transform: translateY(-2px);
        }
    `;
    document.head.appendChild(style);
}

// Экспорт функций для использования в консоли (для отладки)
if (typeof window !== 'undefined') {
    window.bookingAPI = {
        getSelectedRooms: () => selectedRooms,
        getBookingData: () => bookingData,
        searchRooms: searchRooms,
        resetForm: resetBookingForm,
        showNotification: showNotification
    };
}