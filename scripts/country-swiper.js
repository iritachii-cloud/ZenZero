// scripts/country-swiper.js
import { getAllCountries } from './data-loader.js';

export function initCountrySwiper() {
    const swiperEl = document.getElementById('countrySwiper');
    if (!swiperEl) return;

    const countries = getAllCountries();
    const wrapper = document.getElementById('countryWrapper');
    wrapper.innerHTML = '';

    // Take first 10 or so for demo
    const display = countries.slice(0, 12);
    display.forEach(country => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide country-slide';
        const accentColor = country.accentColor || '#c9a84c';
        slide.innerHTML = `
            <div class="country-card">
                <div class="country-image" style="--accent-color: ${accentColor};"></div>
                <div class="country-info">
                    <h4>${country.name}</h4>
                    <p class="country-continent">${country.continentName || ''}</p>
                    <p class="country-desc">${(country.description || '').slice(0, 120)}...</p>
                    <a href="/country/${country.id}" class="see-more">Explore →</a>
                </div>
            </div>
        `;
        wrapper.appendChild(slide);
    });

    if (typeof Swiper === 'undefined') {
        console.warn('Swiper is not loaded; country slides are shown without carousel controls.');
        return;
    }

    new Swiper(swiperEl, {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: display.length > 1,
        pagination: { el: '.country-pagination', clickable: true },
        navigation: { nextEl: '.country-next', prevEl: '.country-prev' },
        breakpoints: {
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        }
    });
}
