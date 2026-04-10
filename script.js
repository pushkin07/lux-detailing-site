const translations = {
    ru: {
        nav_services: "Услуги",
        nav_prices: "Цены",
        nav_gallery: "Галерея",
        nav_booking: "Запись",
        hero_title: "Совершенство",
        hero_subtitle: "в каждой детали",
        hero_desc: "Премиальный детейлинг в Риге. Вернем вашему автомобилю облик нового за один визит.",
        btn_book: "Записаться сейчас",
        btn_more: "Наши услуги",
        services_title: "Наши Услуги",
        s1_title: "Детейлинг мойка",
        s1_desc: "Бережная очистка кузова и дисков с использованием премиальной химии.",
        s2_title: "Полировка кузова",
        s2_desc: "Удаление царапин и восстановление зеркального блеска лакокрасочного покрытия.",
        s3_title: "Защитные покрытия",
        s3_desc: "Керамика и жидкое стекло для защиты от химии, выцветания и мелких царапин.",
        prices_title: "Прайс-лист",
        th_service: "Услуга",
        th_price: "Цена от",
        p1_name: "Комплексная мойка",
        p2_name: "Легкая полировка кузова",
        p3_name: "Керамическое покрытие 9H",
        p4_name: "Химчистка салона",
        gallery_title: "Наши работы",
        gallery_subtitle: "Результат, который говорит сам за себя",
        faq_title: "Часто задаваемые вопросы",
        q1: "Сколько времени занимает полировка?",
        a1: "Обычно процесс занимает от 1 до 2 рабочих дней в зависимости от состояния ЛКП.",
        q2: "Зачем нужна керамика?",
        a2: "Она создает прочный защитный слой, который облегчает мойку и защищает краску от выцветания.",
        book_title: "Запишитесь на сервис",
        book_desc: "Оставьте заявку, и наш менеджер перезвонит вам в течение 15 минут для уточнения деталей.",
        form_name: "Ваше имя",
        form_phone: "Телефон",
        form_service: "Выберите услугу",
        btn_send: "Отправить заявку",
        success_msg: "Заявка успешно отправлена!"
    },
    en: {
        nav_services: "Services",
        nav_prices: "Pricing",
        nav_gallery: "Gallery",
        nav_booking: "Booking",
        hero_title: "Perfection",
        hero_subtitle: "in every detail",
        hero_desc: "Premium detailing in Riga. Get your car looking like new in just one visit.",
        btn_book: "Book Now",
        btn_more: "Our Services",
        services_title: "Our Services",
        s1_title: "Detailing Wash",
        s1_desc: "Gentle cleaning of the body and wheels using premium chemicals.",
        s2_title: "Paint Correction",
        s2_desc: "Removing scratches and restoring mirror shine to the paintwork.",
        s3_title: "Protective Coatings",
        s3_desc: "Ceramic and liquid glass protection against chemicals and fading.",
        prices_title: "Price List",
        th_service: "Service",
        th_price: "Price from",
        p1_name: "Comprehensive Wash",
        p2_name: "Light Paint Correction",
        p3_name: "9H Ceramic Coating",
        p4_name: "Interior Dry Cleaning",
        gallery_title: "Our Projects",
        gallery_subtitle: "Results that speak for themselves",
        faq_title: "FAQ",
        q1: "How long does polishing take?",
        a1: "Usually, the process takes 1 to 2 working days depending on the condition of the paint.",
        q2: "Why do I need ceramics?",
        a2: "It creates a durable protective layer that makes washing easier and protects against fading.",
        book_title: "Book Your Service",
        book_desc: "Leave a request, and our manager will call you back within 15 minutes.",
        form_name: "Your Name",
        form_phone: "Phone Number",
        form_service: "Choose Service",
        btn_send: "Submit Request",
        success_msg: "Application sent successfully!"
    }
};

function initIcons() {
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function setLang(lang) {
    document.querySelectorAll('[data-t]').forEach((el) => {
        const key = el.getAttribute('data-t');
        if (translations[lang] && translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => btn.classList.remove('active'));
    const activeBtn = document.getElementById(`btn-${lang}`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    localStorage.setItem('lang', lang);
}

function toggleFaq(el) {
    const content = el.querySelector('div:last-child');
    const icon = el.querySelector('i');
    content.classList.toggle('hidden');
    icon.style.transform = content.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(45deg)';
}

function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach((item) => {
        const windowHeight = window.innerHeight;
        const elementTop = item.getBoundingClientRect().top;
        const elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
            item.classList.add('active');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initIcons();

    const burgerBtn = document.getElementById('burger-btn');
    const closeMenu = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const bookingForm = document.getElementById('booking-form');

    if (burgerBtn && mobileMenu) {
        burgerBtn.addEventListener('click', () => mobileMenu.classList.add('open'));
    }

    if (closeMenu && mobileMenu) {
        closeMenu.addEventListener('click', () => mobileMenu.classList.remove('open'));
    }

    mobileLinks.forEach((link) => {
        link.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });

    if (bookingForm) {
        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();
            this.classList.add('opacity-50', 'pointer-events-none');
            const currentLang = localStorage.getItem('lang') || 'ru';

            setTimeout(() => {
                this.classList.add('hidden');
                const success = document.getElementById('success-msg');
                success.innerText = translations[currentLang].success_msg;
                success.classList.remove('hidden');
            }, 1000);
        });
    }

    window.addEventListener('scroll', reveal);

    const savedLang = localStorage.getItem('lang') || 'ru';
    setLang(savedLang);
    reveal();
});

window.setLang = setLang;
window.toggleFaq = toggleFaq;
