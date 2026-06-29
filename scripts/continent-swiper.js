// scripts/continent-swiper.js
import { getContinents } from './data-loader.js';

export function initContinentSwiper() {
    const swiperEl = document.getElementById('continentSwiper');
    if (!swiperEl) return;

    const continents = getContinents();
    const wrapper = document.getElementById('continentWrapper');
    wrapper.innerHTML = ''; // clear

    continents.forEach(cont => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide continent-slide';
        const accentColor = cont.accentColor || '#c9a84c';
        slide.innerHTML = `
            <div class="continent-card">
                <div class="continent-image" style="--accent-color: ${accentColor};"></div>
                <div class="continent-info">
                    <h3>${cont.name}</h3>
                    <p class="continent-title">${cont.title || ''}</p>
                    <p class="continent-desc">${(cont.overview || '').slice(0, 150)}...</p>
                    <a href="/continent/${cont.id}" class="see-more">See More →</a>
                </div>
            </div>
        `;
        wrapper.appendChild(slide);
    });

    if (typeof Swiper === 'undefined') {
        console.warn('Swiper is not loaded; continent slides are shown without carousel controls.');
        return;
    }

    new Swiper(swiperEl, {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: continents.length > 1,
        pagination: { el: '.continent-pagination', clickable: true },
        navigation: { nextEl: '.continent-next', prevEl: '.continent-prev' },
        breakpoints: {
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        }
    });
}
