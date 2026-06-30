// ============================================================
// MAIN.JS — Zen Zero – The Living Planet of Om
// All scripts compiled, with enhanced interactivity & animations
// ============================================================

// ---------- Data Loader ----------
let worldData = null;
const DATA_URL = new URL('./zenData/zenzero-completeworld.min.json', import.meta.url);

async function loadWorldData() {
    if (worldData) return worldData;
    try {
        const response = await fetch(DATA_URL);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        worldData = await response.json();
        return worldData;
    } catch (error) {
        console.error('Failed to load Zen Zero data:', error);
        worldData = getDummyData();
        return worldData;
    }
}

function getContinents() {
    const continents = asArray(worldData?.continents);
    const continentIndex = new Map(asArray(worldData?.continentIndex).map(c => [c.id, c]));
    if (continents.length > 0) {
        return continents.map(c => normalizeEntity({ ...continentIndex.get(c.id), ...c }));
    }
    return asArray(worldData?.continentIndex).map(c => normalizeEntity(c));
}

function getAllCountries() {
    const nested = getCountriesFromContinents();
    if (nested.length > 0) return nested;
    return asArray(worldData?.politicalAtlas?.continents).flatMap(cont =>
        asArray(cont.countries).map(c => normalizeEntity(c, {
            continentName: cont.continentName,
            continentId: cont.continentId,
            accentColor: getContinentById(cont.continentId)?.accentColor
        }))
    );
}

function getAllHeroes() {
    const indexed = asArray(worldData?.charactersAtlas?.heroes).map(h => normalizeEntity(h, {
        continentName: getContinentName(h.continentId),
        type: 'hero'
    }));
    if (indexed.length > 0) return indexed;
    return getAllCountries().flatMap(c =>
        asArray(c.heroes).map(h => normalizeEntity(h, {
            countryName: c.name,
            continentName: c.continentName,
            continentId: c.continentId,
            type: 'hero'
        }))
    );
}

function getAllRulers() {
    const indexed = asArray(worldData?.charactersAtlas?.rulers).map(r => normalizeEntity(r, {
        continentName: getContinentName(r.continentId),
        type: 'ruler'
    }));
    if (indexed.length > 0) return indexed;
    return getAllCountries()
        .filter(c => c.ruler)
        .map(c => normalizeEntity(c.ruler, {
            countryName: c.name,
            continentName: c.continentName,
            continentId: c.continentId,
            type: 'ruler'
        }));
}

function getGods() {
    const indexed = asArray(worldData?.divineCosmologyIndex?.continents).flatMap(cont => {
        const ctx = { continentName: cont.continentName, continentId: cont.continentId, group: 'divine' };
        return [
            cont.overseeing && normalizeEntity(cont.overseeing, { ...ctx, type: 'overseeing-god' }),
            ...asArray(cont.helpers).map(g => normalizeEntity(g, { ...ctx, type: 'helper-god' })),
            cont.balancer && normalizeEntity(cont.balancer, { ...ctx, type: 'balancer' })
        ].filter(Boolean);
    });
    if (indexed.length > 0) return indexed;
    return [
        ...asArray(worldData?.cosmology?.overseeingGods).map(g => normalizeEntity(g, { type: 'overseeing-god' })),
        ...getContinents().flatMap(c =>
            asArray(c.divine?.helperGods).map(g => normalizeEntity(g, {
                continentName: c.name,
                continentId: c.id,
                type: 'helper-god'
            }))
        )
    ];
}

function getDemons() {
    const indexed = asArray(worldData?.antiDivineIndex?.continents).flatMap(cont => {
        const ctx = { continentName: cont.continentName, continentId: cont.continentId, group: 'anti-divine' };
        return [
            cont.overseeing && normalizeEntity(cont.overseeing, { ...ctx, type: 'anti-god' }),
            ...asArray(cont.demonHelpers).map(d => normalizeEntity(d, { ...ctx, type: 'demon-helper' }))
        ].filter(Boolean);
    });
    if (indexed.length > 0) return indexed;
    return [
        ...asArray(worldData?.cosmology?.antiGods).map(d => normalizeEntity(d, { type: 'anti-god' })),
        ...getContinents().flatMap(c =>
            asArray(c.antiDivine?.demonHelpers).map(d => normalizeEntity(d, {
                continentName: c.name,
                continentId: c.id,
                type: 'demon-helper'
            }))
        )
    ];
}

function getAllBeasts() {
    const indexed = asArray(worldData?.bestiaryIndex?.allCreatures).map(b => normalizeEntity(b, {
        continentName: b.continentName || getContinentName(b.continentId),
        type: 'beast'
    }));
    if (indexed.length > 0) return indexed;
    return getContinents().flatMap(c =>
        [
            ...asArray(c.fauna).map(b => normalizeEntity(b, { continentName: c.name, continentId: c.id, type: 'beast' })),
            ...asArray(c.regions).flatMap(r =>
                [
                    ...asArray(r.fauna),
                    ...asArray(r.legendaryMonsters),
                    ...asArray(r.bestiary)
                ].map(b => normalizeEntity(b, {
                    continentName: c.name,
                    continentId: c.id,
                    regionName: r.name,
                    type: 'beast'
                }))
            )
        ]
    );
}

function getImagePath(entity, preferredKeys = ['default', 'real', 'cover', 'banner', 'portrait', 'icon', 'thumbnail']) {
    const images = entity?.images;
    if (typeof entity?.image === 'string') return normalizeAssetPath(entity.image);
    if (typeof images === 'string') return normalizeAssetPath(images);
    if (!images || typeof images !== 'object') return '';
    for (const key of preferredKeys) {
        if (typeof images[key] === 'string') return normalizeAssetPath(images[key]);
    }
    if (Array.isArray(images.gallery) && typeof images.gallery[0] === 'string') {
        return normalizeAssetPath(images.gallery[0]);
    }
    return '';
}

function getCountriesFromContinents() {
    return getContinents().flatMap(c =>
        asArray(c.regions).flatMap(r =>
            asArray(r.countries).map(country => normalizeEntity(country, {
                continentName: c.name,
                continentId: c.id,
                regionName: r.name,
                accentColor: c.accentColor
            }))
        )
    );
}

function getContinentById(id) { return getContinents().find(c => c.id === id); }
function getContinentName(id) { return getContinentById(id)?.name || ''; }

function normalizeEntity(entity = {}, context = {}) {
    return {
        ...entity,
        id: entity.id || slugify(entity.name),
        image: entity.image || getImagePath(entity),
        description: getEntityDescription(entity),
        ...context
    };
}

function getEntityDescription(entity = {}) {
    return entity.description || entity.background || entity.personality ||
           entity.domain || entity.role || entity.physicalDescription?.overview ||
           entity.summary || '';
}

function normalizeAssetPath(path) {
    if (!path) return '';
    if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
    return path.replace(/^\/+/, '');
}

function asArray(value) { return value ? (Array.isArray(value) ? value : [value]) : []; }

function slugify(value = '') {
    return String(value).trim().toLowerCase()
        .replace(/['"]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'unknown';
}

function getDummyData() {
    return {
        continents: [{
            id: 'peklos',
            name: 'Peklos',
            title: 'The Tempest Throne',
            overview: 'A continent of breath, storm, oath, and motion.',
            regions: [{
                name: 'Cyclone Cradle',
                countries: [{
                    id: 'eyeward-protectorate',
                    name: 'Eyeward Protectorate',
                    description: 'A storm-eye nation guarding sacred weather routes.',
                    ruler: { name: 'Myra Windspun', rank: 'SS+', title: 'High-Cycloner' },
                    heroes: [{ name: 'Zephrael', rank: 'S+' }]
                }]
            }]
        }],
        cosmology: {
            overseeingGods: [{ name: 'Vajra-Om', rank: 'X-', title: 'Primordial Breath' }],
            antiGods: [{ name: 'Zephyrax', rank: 'X-', title: 'Suffocating Silence' }]
        }
    };
}

// ---------- Loading Screen ----------
const loadingScreen = document.getElementById('loading-screen');
const loadingBarFill = document.getElementById('loadingBarFill');
const loadingPercent = document.getElementById('loadingPercent');
const loadingQuote = document.getElementById('loadingQuote');

const quotes = [
    { text: '“Before the stars learned to burn, there was only Om.”', source: '— World Overview' },
    { text: '“Every storm is a breath of Vajra-Om.”', source: '— Cloud-Elf saying' },
    { text: '“What survives the flame?”', source: '— Fyamji proverb' },
    { text: '“Blood remembers what mouths deny.”', source: '— Lah Mika legal maxim' },
    { text: '“A spell is not finished when it is cast. It is finished when its consequences are answered for.”', source: '— Jaduuh lexicographer' },
    { text: '“The whole face changes and remains whole.”', source: '— Seika mirror axiom' },
    { text: '“Om is the first vibration; Kha-Vash is the vessel that holds all without clinging.”', source: '— Zen Zero cosmology' },
    { text: '“The sky does not ask whether you wish to change. It asks what remains after you do.”', source: '— Storm Giant elder' },
    { text: '“Healing that begins with theft becomes another wound.”', source: '— Blood-Coral Warden' },
    { text: '“Every word changes the world. Speak carefully.”', source: '— Grammarian Council' },
];

let quoteIndex = 0;
let progress = 0;
const totalDuration = 15000;
const interval = 300;

function startLoading(dataPromise = Promise.resolve()) {
    const readyWhenDataLoads = Promise.resolve(dataPromise).catch(e => console.error('Data preload failed:', e));
    if (!loadingScreen) {
        readyWhenDataLoads.finally(finishLoading);
        return;
    }
    loadingScreen.style.display = 'flex';
    const startTime = Date.now();
    const timer = setInterval(() => {
        const elapsed = Date.now() - startTime;
        progress = Math.min((elapsed / totalDuration) * 100, 100);
        if (loadingBarFill) loadingBarFill.style.width = progress + '%';
        if (loadingPercent) loadingPercent.textContent = Math.round(progress) + '%';
        if (Math.floor(elapsed / 2000) > quoteIndex) {
            quoteIndex = Math.floor(elapsed / 2000) % quotes.length;
            const q = quotes[quoteIndex];
            if (loadingQuote) {
                loadingQuote.innerHTML = `<p>${q.text}</p><span class="quote-source">${q.source}</span>`;
            }
        }
        if (progress >= 100) {
            clearInterval(timer);
            readyWhenDataLoads.finally(() => setTimeout(finishLoading, 500));
        }
    }, interval);
}

let hasFinishedLoading = false;
function finishLoading() {
    if (hasFinishedLoading) return;
    hasFinishedLoading = true;
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
        setTimeout(() => { loadingScreen.style.display = 'none'; }, 800);
    }
    window.zenZeroReady = true;
    document.dispatchEvent(new Event('zenZeroLoaded'));
}

// ---------- Navbar ----------
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileClose = document.getElementById('mobileCloseBtn');
    const dropdownBtn = document.querySelector('.nav-dropdown-btn');
    const dropdownMenu = document.getElementById('sectionDropdown');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-links a, .nav-dropdown-menu a');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.pageYOffset > 50);
    });

    hamburger.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileClose.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    });

    document.querySelectorAll('.mobile-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    dropdownBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const expanded = dropdownBtn.getAttribute('aria-expanded') === 'true' ? 'false' : 'true';
        dropdownBtn.setAttribute('aria-expanded', expanded);
        dropdownMenu.style.display = expanded ? 'block' : 'none';
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-dropdown')) {
            dropdownBtn.setAttribute('aria-expanded', 'false');
            dropdownMenu.style.display = 'none';
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(targetId);
                if (target) {
                    const omOverlay = document.createElement('div');
                    omOverlay.className = 'om-transition';
                    omOverlay.textContent = 'ॐ';
                    document.body.appendChild(omOverlay);
                    setTimeout(() => {
                        omOverlay.classList.add('fade');
                        setTimeout(() => omOverlay.remove(), 800);
                    }, 300);
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            if (section.getBoundingClientRect().top <= 150) current = section.id;
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
        });
    });
}

// ---------- Hero ----------
let characters = [];
let currentIndex = 0;
let heroInterval;

function initHero() {
    const heroes = getAllHeroes();
    const rulers = getAllRulers();
    const gods = getGods();
    const demons = getDemons();
    const beasts = getAllBeasts();

    characters = [
        ...heroes.map(h => ({ ...h, type: 'Hero' })),
        ...rulers.map(r => ({ ...r, type: 'Ruler' })),
        ...gods.map(g => ({ ...g, type: 'God' })),
        ...demons.map(d => ({ ...d, type: 'Demon' })),
        ...beasts.map(b => ({ ...b, type: 'Beast' })),
    ];

    if (characters.length === 0) {
        characters = [
            { name: 'Vajra-Om', title: 'Primordial Breath', rank: 'X-', description: 'Keeper of the First Exhalation.', stats: { STR: 92, AGI: 78, END: 95, INT: 88, ZEN: 99, ELE: 97 } }
        ];
    }

    currentIndex = Math.floor(Math.random() * characters.length);
    showCharacter(currentIndex);

    if (heroInterval) clearInterval(heroInterval);
    heroInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % characters.length;
        showCharacter(currentIndex);
        updateDots(currentIndex);
    }, 8000);

    const dots = document.querySelectorAll('.hero-dot');
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            clearInterval(heroInterval);
            currentIndex = idx;
            showCharacter(idx);
            updateDots(idx);
            heroInterval = setInterval(() => {
                currentIndex = (currentIndex + 1) % characters.length;
                showCharacter(currentIndex);
                updateDots(currentIndex);
            }, 8000);
        });
    });

    document.getElementById('heroCta').addEventListener('click', (e) => {
        e.preventDefault();
        const char = characters[currentIndex];
        showToast(`<strong>${char.name}</strong> — full character page coming soon.`);
    });
}

function showCharacter(index) {
    const char = characters[index];
    if (!char) return;
    document.getElementById('heroTitle').textContent = char.name || 'Unknown';
    document.getElementById('heroSubtitle').textContent = char.title || char.role || char.type || '';
    document.getElementById('heroDesc').textContent = char.description || char.background || 'A being of legend.';

    const stats = char.stats || { STR: 70, AGI: 70, END: 70, INT: 70, ZEN: 70, ELE: 70 };
    const statItems = document.querySelectorAll('.stat-item');
    const statLabels = ['STR', 'AGI', 'END', 'INT', 'ZEN', 'ELE'];
    statItems.forEach((item, idx) => {
        const label = statLabels[idx];
        const value = stats[label] || 70;
        const fill = item.querySelector('.stat-fill');
        const valueEl = item.querySelector('.stat-value');
        fill.style.width = value + '%';
        if (valueEl) animateNumber(valueEl, value, 1100);
    });

    document.getElementById('heroRank').textContent = `Rank: ${char.rank || '???'}`;
    const backdrop = document.getElementById('heroBackdrop');
    backdrop.style.backgroundImage = getCharacterBackground(char);
}

function updateDots(activeIndex) {
    const dots = document.querySelectorAll('.hero-dot');
    dots.forEach((dot, idx) => dot.classList.toggle('active', idx === activeIndex));
}

function getCharacterBackground(char) {
    const accent = getCharacterAccent(char);
    const soft = hexToRgba(accent, 0.34);
    const faint = hexToRgba(accent, 0.12);
    return [
        `radial-gradient(circle at 24% 34%, ${soft}, transparent 34%)`,
        'radial-gradient(circle at 78% 18%, rgba(143, 214, 255, 0.14), transparent 30%)',
        `linear-gradient(135deg, rgba(10, 10, 18, 0.96), ${faint}, rgba(10, 10, 18, 0.92))`
    ].join(', ');
}

function getCharacterAccent(char) {
    const contAccent = getContinents().find(c => c.id === char.continentId)?.accentColor;
    if (contAccent) return contAccent;
    const type = String(char.type || '').toLowerCase();
    if (type.includes('demon') || type.includes('anti')) return '#a855f7';
    if (type.includes('god') || type.includes('balancer')) return '#c9a84c';
    if (type.includes('beast')) return '#4fd66f';
    if (type.includes('ruler')) return '#8fd6ff';
    return '#c9a84c';
}

function hexToRgba(hex, alpha) {
    const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!match) return `rgba(201, 168, 76, ${alpha})`;
    const [, r, g, b] = match;
    return `rgba(${parseInt(r, 16)}, ${parseInt(g, 16)}, ${parseInt(b, 16)}, ${alpha})`;
}

// ---------- Continent Swiper ----------
function initContinentSwiper() {
    const swiperEl = document.getElementById('continentSwiper');
    if (!swiperEl) return;
    const continents = getContinents();
    const wrapper = document.getElementById('continentWrapper');
    wrapper.innerHTML = '';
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
        console.warn('Swiper not loaded; continent slides shown without controls.');
        return;
    }
    new Swiper(swiperEl, {
        slidesPerView: 1,
        spaceBetween: 2,
        loop: continents.length > 1,
        pagination: { el: '.continent-pagination', clickable: true },
        navigation: { nextEl: '.continent-next', prevEl: '.continent-prev' },
        breakpoints: {
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        }
    });
}

// ---------- Country Swiper ----------
function initCountrySwiper() {
    const swiperEl = document.getElementById('countrySwiper');
    if (!swiperEl) return;
    const countries = getAllCountries();
    const wrapper = document.getElementById('countryWrapper');
    wrapper.innerHTML = '';
    countries.forEach(country => {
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
        console.warn('Swiper not loaded; country slides shown without controls.');
        return;
    }
    new Swiper(swiperEl, {
        slidesPerView: 1,
        spaceBetween: 2,
        loop: countries.length > 1,
        pagination: { el: '.country-pagination', clickable: true },
        navigation: { nextEl: '.country-next', prevEl: '.country-prev' },
        breakpoints: {
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        }
    });
}

// ---------- Themed Card Builder (shared markup, per-category styling) ----------
function buildCardSlide(item, typeClass) {
    const slide = document.createElement('div');
    slide.className = 'swiper-slide card-slide';
    const rating = getRating(item);
    const stars = renderStars(rating);
    const origin = item.countryName || item.continentName || item.continent || item.region || 'Unknown';
    const initials = getInitials(item.name);
    slide.innerHTML = `
        <div class="card-3d ${typeClass}">
            <div class="card-spark"></div>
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
    return slide;
}

function renderCardWrapper(wrapperId, items, typeClass) {
    const wrapper = document.getElementById(wrapperId);
    if (!wrapper) return;
    wrapper.innerHTML = '';
    items.forEach(item => wrapper.appendChild(buildCardSlide(item, typeClass)));
}

const coverflowBreakpoints = {
    640: { slidesPerView: 2 },
    1024: { slidesPerView: 3 }
};

// ---------- Gods Swiper (Divine) ----------
function initGodsSwiper() {
    const swiperEl = document.getElementById('godsSwiper');
    if (!swiperEl) return;
    const items = getGods();
    renderCardWrapper('godsWrapper', items, 'card-god');
    if (typeof Swiper === 'undefined') return;
    new Swiper(swiperEl, {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        speed: 700,
        coverflowEffect: { rotate: 22, stretch: 0, depth: 130, modifier: 1, slideShadows: false },
        pagination: { el: '.gods-pagination', clickable: true },
        autoplay: { delay: 4200, disableOnInteraction: true },
        loop: items.length > 2,
        breakpoints: coverflowBreakpoints
    });
}

// ---------- Demons Swiper (Abyssal) ----------
function initDemonsSwiper() {
    const swiperEl = document.getElementById('demonsSwiper');
    if (!swiperEl) return;
    const items = getDemons();
    renderCardWrapper('demonsWrapper', items, 'card-demon');
    if (typeof Swiper === 'undefined') return;
    new Swiper(swiperEl, {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        speed: 500,
        coverflowEffect: { rotate: 38, stretch: 0, depth: 90, modifier: 1, slideShadows: false },
        pagination: { el: '.demons-pagination', clickable: true },
        loop: items.length > 2,
        breakpoints: coverflowBreakpoints
    });
}

// ---------- Heroes Swiper ----------
function initHeroesSwiper() {
    const swiperEl = document.getElementById('heroesSwiper');
    if (!swiperEl) return;
    const items = getAllHeroes();
    renderCardWrapper('heroesWrapper', items, 'card-hero');
    if (typeof Swiper === 'undefined') return;
    new Swiper(swiperEl, {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        speed: 600,
        coverflowEffect: { rotate: 28, stretch: 0, depth: 110, modifier: 1, slideShadows: false },
        pagination: { el: '.heroes-pagination', clickable: true },
        loop: items.length > 2,
        breakpoints: coverflowBreakpoints
    });
}

// ---------- Rulers Swiper ----------
function initRulersSwiper() {
    const swiperEl = document.getElementById('rulersSwiper');
    if (!swiperEl) return;
    const items = getAllRulers();
    renderCardWrapper('rulersWrapper', items, 'card-ruler');
    if (typeof Swiper === 'undefined') return;
    new Swiper(swiperEl, {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        speed: 650,
        coverflowEffect: { rotate: 20, stretch: 0, depth: 140, modifier: 1, slideShadows: false },
        pagination: { el: '.rulers-pagination', clickable: true },
        loop: items.length > 2,
        breakpoints: coverflowBreakpoints
    });
}

// ---------- Beasts Swiper ----------
function initBeastsSwiper() {
    const swiperEl = document.getElementById('beastsSwiper');
    if (!swiperEl) return;
    const items = getAllBeasts().slice(0, 120); // capped for DOM/perf; full bestiary lives in worldData
    renderCardWrapper('beastsWrapper', items, 'card-beast');
    if (typeof Swiper === 'undefined') return;
    new Swiper(swiperEl, {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        speed: 550,
        coverflowEffect: { rotate: 32, stretch: 0, depth: 95, modifier: 1, slideShadows: false },
        pagination: { el: '.beasts-pagination', clickable: true },
        loop: items.length > 2,
        breakpoints: coverflowBreakpoints
    });
}

function getRating(item) {
    const level = item.level || 0;
    const rank = item.rank || '';
    let base = 5;
    if (rank.includes('X')) base = 10;
    else if (rank.includes('SSS')) base = 9;
    else if (rank.includes('SS')) base = 8;
    else if (rank.includes('S')) base = 7;
    else if (rank.includes('A')) base = 6;
    else base = 5;
    if (level > 0) base += Math.min(level / 100, 2);
    return Math.min(Math.max(Math.round(base), 1), 10);
}

function renderStars(rating) {
    const full = Math.floor(rating / 2);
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
        .map(p => p[0])
        .join('')
        .toUpperCase() || '?';
}

// ---------- Number Count-up Animation ----------
function animateNumber(el, target, duration = 1000) {
    const start = Number(el.textContent) || 0;
    const startTime = performance.now();
    function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(start + (target - start) * eased);
        el.textContent = current;
        if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

// ---------- Dynamic Section Counts ----------
function updateDynamicCounts() {
    const setText = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    };
    const countryCount = worldData?.politicalAtlas?.totalCountriesAndPolities || getAllCountries().length;
    const godCount = getGods().length;
    const demonCount = getDemons().length;
    const heroCount = getAllHeroes().length;
    const rulerCount = getAllRulers().length;
    const beastCount = worldData?.bestiaryIndex?.totalCreatures || getAllBeasts().length;

    if (countryCount) setText('countriesSub', `${countryCount} documented states`);
    if (godCount) setText('godsSub', `${godCount} gods & helper gods`);
    if (demonCount) setText('demonsSub', `${demonCount} anti-gods & demon helpers`);
    if (heroCount) setText('heroesSub', `${heroCount} champions across the six continents`);
    if (rulerCount) setText('rulersSub', `${rulerCount} rulers of the great nations`);
    if (beastCount) setText('beastsSub', `${beastCount} monsters, leviathans & sacred creatures`);
}

// ---------- Toast Notifications ----------
function showToast(message, { duration = 3200 } = {}) {
    const stack = document.getElementById('toastStack');
    if (!stack) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = message;
    stack.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, duration);
}

// ---------- Ambient Starfield ----------
function initParticles() {
    const canvas = document.getElementById('bgParticles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let width, height;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    function createParticles() {
        const count = Math.round((width * height) / 22000);
        particles = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 1.4 + 0.3,
            speed: Math.random() * 0.15 + 0.03,
            drift: (Math.random() - 0.5) * 0.12,
            alpha: Math.random() * 0.5 + 0.15
        }));
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = '#c9a84c';
        particles.forEach(p => {
            ctx.globalAlpha = p.alpha;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
            p.y -= p.speed;
            p.x += p.drift;
            if (p.y < -5) { p.y = height + 5; p.x = Math.random() * width; }
            if (p.x < -5) p.x = width + 5;
            if (p.x > width + 5) p.x = -5;
        });
        ctx.globalAlpha = 1;
        requestAnimationFrame(draw);
    }

    resize();
    createParticles();
    draw();
    window.addEventListener('resize', () => { resize(); createParticles(); });
}

// ---------- Cursor Glow ----------
function initCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    if (!glow || window.matchMedia('(hover: none)').matches) return;
    let active = false;
    window.addEventListener('mousemove', (e) => {
        glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
        if (!active) { glow.classList.add('active'); active = true; }
    });
    window.addEventListener('mouseleave', () => glow.classList.remove('active'));
}

// ---------- Scroll Reveal ----------
function initScrollReveal() {
    const targets = document.querySelectorAll(
        '.section-header, .about-text, .about-image, .continent-card, .country-card, .card-3d, .closing-container'
    );
    targets.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    targets.forEach(el => observer.observe(el));
}

// Re-observe newly injected swiper slides after data renders
function refreshScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.continent-card, .country-card, .card-3d').forEach(el => {
        if (!el.classList.contains('reveal')) el.classList.add('reveal');
        if (!el.classList.contains('in-view')) observer.observe(el);
    });
}

// ---------- 3D Card Tilt ----------
// Replaced by pure-CSS hover sheen (see .card-3d::after in main2.css)
// for a cleaner, more reliable "swipe" feel across many card categories.

// ---------- Main App Initialization ----------
let initialized = false;
function initApp() {
    if (initialized) return;
    initialized = true;
    initNavbar();
    initHero();
    initContinentSwiper();
    initCountrySwiper();
    initGodsSwiper();
    initDemonsSwiper();
    initHeroesSwiper();
    initRulersSwiper();
    initBeastsSwiper();
    updateDynamicCounts();
    initParticles();
    initCursorGlow();
    initScrollReveal();
    requestAnimationFrame(() => requestAnimationFrame(refreshScrollReveal));
    console.log('Zen Zero website fully initialized.');
}

document.addEventListener('zenZeroLoaded', initApp);
if (window.zenZeroReady) initApp();

// Auto-start loading and data fetch
document.addEventListener('DOMContentLoaded', () => {
    const dataPromise = loadWorldData().then(() => console.log('World data loaded'));
    startLoading(dataPromise);
});