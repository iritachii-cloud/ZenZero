// scripts/card-swiper.js
import { getGods, getDemons, getAllHeroes, getAllRulers, getAllBeasts } from './data-loader.js';

export function initCardSwipers() {
    // Map of swiper IDs to data getters and configs
    const configs = [
        { id: 'godsSwiper', wrapper: 'godsWrapper', getter: getGods, label: 'Gods', pagination: '.gods-pagination' },
        { id: 'demonsSwiper', wrapper: 'demonsWrapper', getter: getDemons, label: 'Demons', pagination: '.demons-pagination' },
        { id: 'heroesSwiper', wrapper: 'heroesWrapper', getter: getAllHeroes, label: 'Heroes', pagination: '.heroes-pagination' },
        { id: 'rulersSwiper', wrapper: 'rulersWrapper', getter: getAllRulers, label: 'Rulers', pagination: '.rulers-pagination' },
        { id: 'beastsSwiper', wrapper: 'beastsWrapper', getter: getAllBeasts, label: 'Beasts', pagination: '.beasts-pagination' },
    ];

    configs.forEach(cfg => {
        const swiperEl = document.getElementById(cfg.id);
        if (!swiperEl) return;
        const wrapper = document.getElementById(cfg.wrapper);
        if (!wrapper) return;

        const items = cfg.getter() || [];
        // Take a sample (first 10) for demonstration
        const display = items.slice(0, 10);
        wrapper.innerHTML = '';

        display.forEach(item => {
            const card = document.createElement('div');
            card.className = 'swiper-slide card-slide';
            // Build star rating (out of 10) based on some stat (e.g., rank or level)
            const rating = getRating(item);
            const stars = renderStars(rating);
            const origin = item.countryName || item.continent || item.region || 'Unknown';
            const initials = getInitials(item.name);

            card.innerHTML = `
                <div class="card-3d">
                    <div class="card-rank ribbon">${item.rank || '???'}</div>
                    <div class="card-icon">
                        <span class="card-initial">${initials}</span>
                    </div>
                    <h4 class="card-name">${item.name}</h4>
                    <div class="card-stars">${stars}</div>
                    <p class="card-origin">${origin}</p>
                    <a href="/character/${item.id || item.name}" class="card-link">View →</a>
                </div>
            `;
            wrapper.appendChild(card);
        });

        if (typeof Swiper === 'undefined') {
            console.warn(`Swiper is not loaded; ${cfg.label} cards are shown without carousel controls.`);
            return;
        }

        // Initialize Swiper with 3D effect
        new Swiper(swiperEl, {
            effect: 'coverflow',
            grabCursor: true,
            centeredSlides: true,
            slidesPerView: 'auto',
            coverflowEffect: {
                rotate: 30,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: true,
            },
            pagination: { el: cfg.pagination, clickable: true },
            loop: display.length > 1,
            breakpoints: {
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
            }
        });
    });
}

function getRating(item) {
    // Use level or rank to generate a rating out of 10
    const level = item.level || 0;
    const rank = item.rank || '';
    let base = 5;
    if (rank.includes('X')) base = 10;
    else if (rank.includes('SSS')) base = 9;
    else if (rank.includes('SS')) base = 8;
    else if (rank.includes('S')) base = 7;
    else if (rank.includes('A')) base = 6;
    else base = 5;
    // Adjust by level if available
    if (level > 0) base += Math.min(level / 100, 2);
    return Math.min(Math.max(Math.round(base), 1), 10);
}

function renderStars(rating) {
    const full = Math.floor(rating / 2); // because out of 10, we show 5 stars max
    const half = rating % 2 === 1 ? 1 : 0;
    const empty = 5 - full - half;
    let html = '';
    for (let i = 0; i < full; i++) html += '★';
    if (half) html += '⯪';
    for (let i = 0; i < empty; i++) html += '☆';
    return html;
}

function getInitials(name = '') {
    return String(name)
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map(part => part[0])
        .join('')
        .toUpperCase() || '?';
}
