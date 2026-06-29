// scripts/loading.js
import { loadWorldData } from './data-loader.js';

const loadingScreen = document.getElementById('loading-screen');
const loadingBarFill = document.getElementById('loadingBarFill');
const loadingPercent = document.getElementById('loadingPercent');
const loadingQuote = document.getElementById('loadingQuote');

// Predefined quotes from the world (some from the overview)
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
const totalDuration = 15000; // 15 seconds
const interval = 300; // update every 300ms

export function startLoading(dataPromise = Promise.resolve()) {
    const readyWhenDataLoads = Promise.resolve(dataPromise).catch(error => {
        console.error('Zen Zero data preload failed:', error);
    });

    if (!loadingScreen) {
        readyWhenDataLoads.finally(finishLoading);
        return;
    }

    // Show loading screen
    loadingScreen.style.display = 'flex';

    // Start progress
    const startTime = Date.now();
    const timer = setInterval(() => {
        const elapsed = Date.now() - startTime;
        progress = Math.min((elapsed / totalDuration) * 100, 100);
        if (loadingBarFill) loadingBarFill.style.width = progress + '%';
        if (loadingPercent) loadingPercent.textContent = Math.round(progress) + '%';

        // Rotate quotes every ~2 seconds (about 7-8 quotes)
        if (Math.floor(elapsed / 2000) > quoteIndex) {
            quoteIndex = Math.floor(elapsed / 2000) % quotes.length;
            const q = quotes[quoteIndex];
            if (loadingQuote) {
                loadingQuote.innerHTML = `<p>${q.text}</p><span class="quote-source">${q.source}</span>`;
            }
        }

        if (progress >= 100) {
            clearInterval(timer);
            readyWhenDataLoads.finally(() => {
                setTimeout(finishLoading, 500);
            });
        }
    }, interval);
}

let hasFinishedLoading = false;

function finishLoading() {
    if (hasFinishedLoading) return;
    hasFinishedLoading = true;

    if (loadingScreen) loadingScreen.style.display = 'none';
    window.zenZeroReady = true;
    document.dispatchEvent(new Event('zenZeroLoaded'));
}

// Auto-start when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Preload data in background
    const dataPromise = loadWorldData().then(() => {
        console.log('World data loaded');
    });
    startLoading(dataPromise);
});
