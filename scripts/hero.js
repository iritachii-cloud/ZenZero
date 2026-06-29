// scripts/hero.js
import { getAllHeroes, getAllRulers, getGods, getDemons, getAllBeasts, getContinents } from './data-loader.js';

let characters = [];
let currentIndex = 0;
let heroInterval;

export function initHero() {
    // Combine all character types
    const heroes = getAllHeroes();
    const rulers = getAllRulers();
    const gods = getGods();
    const demons = getDemons();
    const beasts = getAllBeasts();

    // Merge and assign a type label
    characters = [
        ...heroes.map(h => ({ ...h, type: 'Hero' })),
        ...rulers.map(r => ({ ...r, type: 'Ruler' })),
        ...gods.map(g => ({ ...g, type: 'God' })),
        ...demons.map(d => ({ ...d, type: 'Demon' })),
        ...beasts.map(b => ({ ...b, type: 'Beast' })),
    ];

    if (characters.length === 0) {
        // fallback
        characters = [
            { name: 'Vajra-Om', title: 'Primordial Breath', rank: 'X-', description: 'Keeper of the First Exhalation.', stats: { STR: 92, AGI: 78, END: 95, INT: 88, ZEN: 99, ELE: 97 } }
        ];
    }

    // Pick a random start
    currentIndex = Math.floor(Math.random() * characters.length);
    showCharacter(currentIndex);

    // Auto-rotate every 8 seconds
    if (heroInterval) clearInterval(heroInterval);
    heroInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % characters.length;
        showCharacter(currentIndex);
        updateDots(currentIndex);
    }, 8000);

    // Dots navigation
    const dots = document.querySelectorAll('.hero-dot');
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            clearInterval(heroInterval);
            currentIndex = idx;
            showCharacter(idx);
            updateDots(idx);
            // Restart auto-rotate
            heroInterval = setInterval(() => {
                currentIndex = (currentIndex + 1) % characters.length;
                showCharacter(currentIndex);
                updateDots(currentIndex);
            }, 8000);
        });
    });

    // CTA click
    document.getElementById('heroCta').addEventListener('click', (e) => {
        e.preventDefault();
        const char = characters[currentIndex];
        // Redirect to character page (placeholder)
        alert(`Navigate to ${char.name} page (simulated)`);
    });
}

function showCharacter(index) {
    const char = characters[index];
    if (!char) return;

    // Update title, subtitle, description
    document.getElementById('heroTitle').textContent = char.name || 'Unknown';
    document.getElementById('heroSubtitle').textContent = char.title || char.role || char.type || '';
    document.getElementById('heroDesc').textContent = char.description || char.background || 'A being of legend.';

    // Update stats
    const stats = char.stats || { STR: 70, AGI: 70, END: 70, INT: 70, ZEN: 70, ELE: 70 };
    const statItems = document.querySelectorAll('.stat-item');
    const statLabels = ['STR', 'AGI', 'END', 'INT', 'ZEN', 'ELE'];
    statItems.forEach((item, idx) => {
        const label = statLabels[idx];
        const value = stats[label] || 70;
        const fill = item.querySelector('.stat-fill');
        fill.style.width = value + '%';
    });

    // Update rank
    document.getElementById('heroRank').textContent = `Rank: ${char.rank || '???'}`;

    // Update background
    const backdrop = document.getElementById('heroBackdrop');
    backdrop.style.backgroundImage = getCharacterBackground(char);
}

function updateDots(activeIndex) {
    const dots = document.querySelectorAll('.hero-dot');
    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === activeIndex);
    });
}

function getCharacterBackground(char) {
    const accent = getCharacterAccent(char);
    const softAccent = hexToRgba(accent, 0.34);
    const faintAccent = hexToRgba(accent, 0.12);

    return [
        `radial-gradient(circle at 24% 34%, ${softAccent}, transparent 34%)`,
        'radial-gradient(circle at 78% 18%, rgba(143, 214, 255, 0.14), transparent 30%)',
        `linear-gradient(135deg, rgba(10, 10, 18, 0.96), ${faintAccent}, rgba(10, 10, 18, 0.92))`
    ].join(', ');
}

function getCharacterAccent(char) {
    const continentAccent = getContinents().find(continent => continent.id === char.continentId)?.accentColor;
    if (continentAccent) return continentAccent;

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
