// scripts/main.js
import { initNavbar } from './navbar.js';
import { initHero } from './hero.js';
import { initContinentSwiper } from './continent-swiper.js';
import { initCountrySwiper } from './country-swiper.js';
import { initCardSwipers } from './card-swiper.js';

let initialized = false;

function initApp() {
    if (initialized) return;
    initialized = true;

    // Initialize all components
    initNavbar();
    initHero();
    initContinentSwiper();
    initCountrySwiper();
    initCardSwipers();
    console.log('Zen Zero website fully initialized.');
}

document.addEventListener('zenZeroLoaded', initApp);

if (window.zenZeroReady) initApp();
