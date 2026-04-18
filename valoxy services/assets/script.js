// Script for Energy Market clone - sliders, interactions

// Swiper init after DOM load
document.addEventListener('DOMContentLoaded', function() {
    // Hero slider
    new Swiper('.swiper-hero', {
        loop: true,
        autoplay: { delay: 5000 },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    });

    // Categories
    new Swiper('.swiper-categories', {
        slidesPerView: 'auto',
        spaceBetween: 20,
        navigation: { nextEl: '.swiper-categories .swiper-button-next', prevEl: '.swiper-categories .swiper-button-prev' },
        breakpoints: {
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 6 }
        }
    });

    // Brands
    new Swiper('.swiper-brandsPinned', {
        slidesPerView: 'auto',
        spaceBetween: 20,
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }
    });

    // Promotions and products sliders similarly
    new Swiper('.swiper-promo', { loop: true, slidesPerView: 4, spaceBetween: 20, navigation: true });
    new Swiper('.swiper-normal', { loop: true, slidesPerView: 4, spaceBetween: 20, navigation: true });
});

// Mobile menu toggle
document.querySelectorAll('[data-mobile-menu-open-btn]').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.sidebar').classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

document.querySelector('[data-mobile-menu-close-btn]')?.addEventListener('click', () => {
    document.querySelector('.sidebar').classList.remove('active');
    document.body.style.overflow = '';
});

// Fake cart badge
function updateCartBadge(count = 0) {
    const badge = document.getElementById('my-cart-badge');
    if (badge) {
        badge.textContent = count;
        badge.classList.toggle('d-none', count === 0);
    }
}

// Fake add to cart
document.addEventListener('click', e => {
    if (e.target.closest('.add-to-cart')) {
        updateCartBadge(1);
    }
});

// Search toggle mobile
document.getElementById('toggle_search')?.addEventListener('click', () => {
    document.querySelector('.search').classList.toggle('active');
});

// Close sidebar on overlay
document.querySelector('[data-overlay]')?.addEventListener('click', () => {
    document.querySelector('.sidebar').classList.remove('active');
    document.body.style.overflow = '';
});

// Price slider mock (static for now)

