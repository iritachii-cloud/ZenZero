(() => {
  'use strict';

  const ROOT = document.body.dataset.root || './';
  const PAGE = document.body.dataset.page || 'home';
  const DATA_URL = ROOT + 'data/world-of-nepal.json';
  const LOADER_KEY = 'nepalaya-seven-world-loader-seen-at';
  const LOADER_TTL = 60 * 60 * 1000;
  const LOADER_MS = 12500;

  const state = { data: null, catalogs: {}, visible: 30, pointer: { x: 0, y: 0 } };

  const typeInfo = {
    continents: ['Continents', 'Continent', 'Seven planetary continents inspired by Nepal as a whole fantasy world.'],
    regions: ['Regions', 'Region', 'Twenty-eight contrasting regions, four per continent.'],
    countries: ['Countries', 'Country', 'At least five countries per region, each with ruler, heroes, landmarks, and lore.'],
    gods: ['Gods', 'God', 'Each region has one supreme good god and seven helping good gods.'],
    demons: ['Demons', 'Demon God', 'Each region has one supreme demon god and seven helping demon gods.'],
    heroes: ['Heroes', 'Hero', 'Every country has at least three heroes, with stories, abilities, stats, and evolution.'],
    rulers: ['Rulers', 'Ruler', 'Every country has one ruler, mostly female sovereigns, all with full lore.'],
    beasts: ['Beasts', 'Beast', 'Twenty mythic beasts per continent.'],
    races: ['Races', 'Race', 'Forty fantasy races per continent, inspired respectfully by Nepalese diversity.'],
    classes: ['Classes', 'Class', 'Playable class systems with stats and evolution routes.'],
    evolutions: ['Evolution', 'Evolution', 'Evolution systems with three main paths and hidden mythic routes.'],
    landmarks: ['Landmarks', 'Landmark', 'At least eight landmarks per country, inspired by Nepalese sacred and historical spaces.'],
    all: ['All Archive', 'Entity', 'Everything in the database in one archive.']
  };

  const fallback = {
    wide: ROOT + 'assets/images/fallbacks/nepalaya-16x9.svg',
    portrait: ROOT + 'assets/images/fallbacks/nepalaya-9x16.svg',
    square: ROOT + 'assets/images/fallbacks/nepalaya-4x4.svg'
  };

  const swiperEffects = {
    continents: 'effect-mandala',
    regions: 'effect-dropgate',
    gods: 'effect-halo',
    demons: 'effect-mask',
    countries: 'effect-banner',
    rulers: 'effect-crown',
    heroes: 'effect-dash',
    beasts: 'effect-roar',
    races: 'effect-rune',
    classes: 'effect-scroll',
    evolutions: 'effect-ascend',
    landmarks: 'effect-temple'
  };

  document.addEventListener('DOMContentLoaded', init);

  async function init() {
    setupNav();
    setupBg();
    setupModal();
    setupEffects();
    await runHomeLoader();
    state.data = await fetch(DATA_URL, { cache: 'no-store' }).then((r) => r.json());
    state.catalogs = buildCatalogs(state.data);
    route();
    setupReveal();
    bindMagneticButtons();
  }

  function buildCatalogs(data) {
    const catalogs = {};
    Object.keys(typeInfo).forEach((type) => {
      if (type === 'all') return;
      catalogs[type] = (data[type] || []).map((entity) => normalize(entity, type));
    });
    catalogs.all = Object.values(catalogs).flat();
    return catalogs;
  }

  function normalize(entity, type) {
    const rating = entity.rating || ratingFrom(entity);
    const continentId = entity.continentId || entity.id || 'nepalaya';
    return {
      ...entity,
      type,
      rating,
      stars: stars(rating),
      tier: rating >= 9 ? 'gold' : rating >= 7 ? 'silver' : 'bronze',
      theme: 'theme-' + slug(continentId),
      accent: entity.accent || entity.accentColor || accentFromId(continentId)
    };
  }

  function accentFromId(id = '') {
    const palette = ['#ffd166', '#ff5c7a', '#65f0b4', '#8ec7ff', '#c58cff', '#ff9f43', '#f6f0d3'];
    let n = 0;
    String(id).split('').forEach((ch) => { n += ch.charCodeAt(0); });
    return palette[n % palette.length];
  }

  function score(entity) {
    const rankScore = { 'X': 100, 'X-': 96, 'SS+': 93, 'SS': 89, 'SS-': 85, 'S+': 80, 'S': 74, 'S-': 69, 'A+': 63, 'A': 56, Location: 52 };
    return rankScore[entity.rank] || Math.min(98, 40 + (entity.level || 0) / 12);
  }

  function ratingFrom(entity) {
    return Math.max(4, Math.min(10, Math.round(score(entity) / 10)));
  }

  function stars(rating) {
    let out = '';
    for (let i = 1; i <= 10; i++) out += i <= rating ? '★' : '☆';
    return out;
  }

  async function runHomeLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;

    const last = Number(sessionStorage.getItem(LOADER_KEY) || 0);
    if (Date.now() - last < LOADER_TTL) {
      loader.classList.add('hide');
      return;
    }

    const quotes = [
      'Kumari watches the city without needing a sword.',
      'Lakhey dances so fear learns discipline.',
      'Bhairav judges oath, not costume.',
      'Machindranath calls rain through chariot wheels.',
      'Sagarmatha is not a mountain here; it is a continent breathing.',
      'Every country has a gate, every gate has a witness.',
      'The gacha mandala opens when the pilgrim accepts consequence.',
      'A ruler is only a crown if the people still have bread.',
      'Rivers are roads, deities, borders, and memories.',
      'The seven continents turn like prayer wheels around the living sky.'
    ];

    const quote = document.getElementById('loaderQuote');
    const bar = document.getElementById('loaderBar');
    const percent = document.getElementById('loaderPercent');
    const start = Date.now();

    await new Promise((resolve) => {
      const interval = setInterval(() => {
        const progress = Math.min(1, (Date.now() - start) / LOADER_MS);
        bar.style.width = (progress * 100).toFixed(0) + '%';
        percent.textContent = (progress * 100).toFixed(0) + '%';
        quote.textContent = quotes[Math.floor(progress * quotes.length) % quotes.length];
        loader.style.setProperty('--loader-progress', progress);
        if (progress >= 1) {
          clearInterval(interval);
          sessionStorage.setItem(LOADER_KEY, String(Date.now()));
          loader.classList.add('hide');
          setTimeout(resolve, 760);
        }
      }, 45);
    });
  }

  function route() {
    if (PAGE === 'home') return renderHome();
    if (PAGE === 'detail') return renderDetail();
    if (PAGE === 'gacha') return renderGacha();
    return renderCatalog(PAGE);
  }

  function renderHome() {
    document.getElementById('heroCard').innerHTML = card(state.catalogs.continents[0], false);
    document.querySelectorAll('[data-carousel]').forEach((el, index) => {
      const type = el.dataset.carousel;
      const items = (state.catalogs[type] || []).slice(0, 15);
      el.outerHTML = renderSwiper(type, items, index);
    });
    document.getElementById('statsGrid').innerHTML = ['continents', 'regions', 'countries', 'gods', 'demons', 'heroes', 'rulers', 'beasts', 'races', 'landmarks']
      .map((type, index) => `<div class="stat-tile reveal-stagger" style="--i:${index}"><strong>${state.catalogs[type].length}</strong><span>${typeInfo[type][0]}</span></div>`)
      .join('');
    bindCards();
    window.MythicSwipers?.initAll();
  }

  function renderSwiper(type, items, index) {
    const title = typeInfo[type]?.[0] || cap(type);
    const effect = swiperEffects[type] || 'effect-mandala';
    const speed = 4300 + (index % 5) * 700;
    return `
      <div class="swiper mythic-swiper ${effect}" data-swiper-type="${type}" data-speed="${speed}" data-start="${items.length > 2 ? 1 : 0}">
        <div class="swiper-aura" aria-hidden="true"></div>
        <div class="swiper-viewport">
          <div class="swiper-track">
            ${items.map((item) => `<div class="swiper-slide">${card(item)}</div>`).join('')}
          </div>
        </div>
        <div class="swiper-controls">
          <button class="swiper-arrow" type="button" data-swiper-prev aria-label="Previous ${title}">‹</button>
          <div class="swiper-pagination" aria-label="${title} pagination"></div>
          <button class="swiper-arrow" type="button" data-swiper-next aria-label="Next ${title}">›</button>
        </div>
      </div>`;
  }

  function renderCatalog(type) {
    const info = typeInfo[type] || typeInfo.all;
    $('#pageTitle').textContent = info[0];
    $('#pageDesc').textContent = info[2];
    state.visible = 30;
    const root = $('#catalogRoot');
    root.innerHTML = `
      <div class="filters reveal-drop">
        <input id="q" placeholder="Search ${info[0]}...">
        <select id="continent"><option value="all">All Continents</option>${state.catalogs.continents.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}</select>
        <select id="region"><option value="all">All Regions</option>${state.catalogs.regions.map((r) => `<option value="${r.id}">${r.name}</option>`).join('')}</select>
        <select id="country"><option value="all">All Countries</option>${state.catalogs.countries.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}</select>
        <select id="rank"><option value="all">All Ranks</option>${['X-', 'SS+', 'SS', 'SS-', 'S+', 'S', 'S-', 'A+', 'A', 'Location', 'F- to SS+', 'A+ to SS+'].map((r) => `<option value="${r}">${r}</option>`).join('')}</select>
        <select id="sort"><option value="power">Power / Rating</option><option value="name">Name</option><option value="continent">Continent</option><option value="region">Region</option></select>
        <a class="btn" href="gacha.html">Gacha</a>
      </div>
      <div class="grid" id="grid"></div>
      <button class="btn load-more" id="loadMore">Load More</button>`;
    ['q', 'continent', 'region', 'country', 'rank', 'sort'].forEach((id) => $('#' + id, root).addEventListener('input', () => drawCatalog(type)));
    $('#loadMore', root).addEventListener('click', () => { state.visible += 30; drawCatalog(type); });
    drawCatalog(type);
  }

  function drawCatalog(type) {
    const root = $('#catalogRoot');
    const q = ($('#q', root).value || '').toLowerCase();
    const continent = $('#continent', root).value;
    const region = $('#region', root).value;
    const country = $('#country', root).value;
    const rank = $('#rank', root).value;
    const sort = $('#sort', root).value;

    let entries = [...(state.catalogs[type] || [])].filter((item) =>
      (!q || JSON.stringify(item).toLowerCase().includes(q)) &&
      (continent === 'all' || item.continentId === continent || item.id === continent) &&
      (region === 'all' || item.regionId === region || item.id === region) &&
      (country === 'all' || item.countryId === country || item.id === country) &&
      (rank === 'all' || item.rank === rank)
    );

    if (sort === 'name') entries.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === 'continent') entries.sort((a, b) => (a.continentName || a.name).localeCompare(b.continentName || b.name));
    else if (sort === 'region') entries.sort((a, b) => (a.regionName || '').localeCompare(b.regionName || ''));
    else entries.sort((a, b) => score(b) - score(a));

    $('#grid').innerHTML = entries.slice(0, state.visible).map(card).join('') || '<p class="empty-note">No matching entries.</p>';
    $('#loadMore', root).style.display = entries.length > state.visible ? 'block' : 'none';
    bindCards();
    setupReveal($('#grid'));
  }

  function card(item, actions = true) {
    const img = getImg(item, 'cover');
    return `<article class="card ${item.theme}" style="--accent:${item.accent || '#ffd166'}" data-id="${item.id}" data-type="${item.type}">
      <div class="card-sigil" aria-hidden="true">${sigilFor(item.type)}</div>
      <div class="card-media"><img src="${img}" onerror="this.src='${fallback.wide}'" alt="${escapeHtml(item.name)} visual"></div>
      <div class="card-body">
        <div class="card-kicker">${label(item.type)} • ${item.continentName || item.title || 'Nepalaya'}</div>
        <h3>${item.name}</h3>
        <div class="badge-row"><span class="badge">${item.rank || item.kind || item.role || 'Lore'}</span><span class="badge">${item.level ? ('Lv ' + item.level) : item.regionName || item.type}</span></div>
        <div class="stars ${item.tier}">${item.stars}</div>
        <p>${item.description || item.subtitle || item.domain || ''}</p>
      </div>
      ${actions ? `<div class="card-actions"><button class="small-btn" data-open>View Modal</button><a class="small-btn" href="${ROOT}pages/detail.html?type=${item.type}&id=${item.id}">Full Page</a></div>` : ''}
    </article>`;
  }

  function sigilFor(type) {
    return { continents: '☸', regions: '◇', countries: '▰', gods: '✦', demons: '◈', heroes: '⚔', rulers: '♛', beasts: '𑁍', races: '✧', classes: '◆', evolutions: '↟', landmarks: '⌂' }[type] || '✦';
  }

  function label(type) { return (typeInfo[type] || [type, type])[1]; }

  function getImg(item, kind = 'cover') {
    const images = item.images || {};
    if (images[kind]) return ROOT + images[kind];
    if (kind === 'cover' && images.real) return ROOT + images.real;
    if (Array.isArray(images.gallery) && images.gallery[0]) return ROOT + images.gallery[0];
    return ['real', 'anime', 'nineties', 'pixel'].includes(kind) ? fallback.portrait : (kind === 'icon' ? fallback.square : fallback.wide);
  }

  function bindCards(root = document) {
    root.querySelectorAll('.card').forEach((cardEl) => {
      if (cardEl.dataset.bound) return;
      cardEl.dataset.bound = '1';
      cardEl.addEventListener('mousemove', tilt);
      cardEl.addEventListener('mouseleave', (e) => { e.currentTarget.style.transform = ''; });
      cardEl.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const item = find(cardEl.dataset.type, cardEl.dataset.id);
        if (item) openModal(item);
      });
    });
  }

  function tilt(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.setProperty('--card-x', `${(x + 0.5) * 100}%`);
    e.currentTarget.style.setProperty('--card-y', `${(y + 0.5) * 100}%`);
    e.currentTarget.style.transform = `perspective(1100px) rotateX(${-y * 7}deg) rotateY(${x * 8}deg) translateY(-8px) scale(1.012)`;
  }

  function find(type, id) {
    return (state.catalogs[type] || []).find((x) => x.id === id) || state.catalogs.all.find((x) => x.id === id);
  }

  function openModal(item) {
    const root = $('#modalRoot');
    root.innerHTML = `<div class="modal-backdrop"><div class="modal reveal-modal" style="--accent:${item.accent}">
      <div class="modal-head"><div><span class="eyebrow">${label(item.type)} • ${item.continentName || 'Nepalaya'}</span><h2 class="modal-title">${item.name}</h2></div><button class="close" data-close>✕</button></div>
      <div class="modal-grid"><div>${visual(item)}<a class="btn" style="margin-top:12px;width:100%" href="${ROOT}pages/detail.html?type=${item.type}&id=${item.id}">Open Full Page</a></div><div>${details(item)}</div></div>
    </div></div>`;
    bindModal(root, item);
  }

  function visual(item) {
    const tabs = ['cover', 'real', 'anime', 'nineties', 'pixel', 'map', 'emblem', 'icon'];
    return `<div class="visual-frame"><div class="visual-shine"></div><img id="visualImg" src="${getImg(item, 'real')}" onerror="this.src='${fallback.portrait}'" alt="${escapeHtml(item.name)} image"></div><div class="visual-tabs">${tabs.map((tab, i) => `<button class="${i === 1 ? 'active' : ''}" data-imgtab="${tab}">${tab === 'nineties' ? '90s' : tab}</button>`).join('')}</div>`;
  }

  function details(item) {
    return `<div class="meta-grid">
        <div class="meta"><b>Rank</b>${item.rank || 'Lore'}</div><div class="meta"><b>Level</b>${item.level || '—'}</div><div class="meta"><b>Continent</b>${item.continentName || item.name}</div><div class="meta"><b>Rating</b><span class="stars ${item.tier}">${item.stars}</span></div>
      </div>
      <p>${item.description || ''}</p>
      ${item.visualDescription ? `<p><b>Visual:</b> ${item.visualDescription}</p>` : ''}
      ${item.inspiration ? `<p><b>Inspiration:</b> ${item.inspiration}</p>` : ''}
      ${item.domain ? `<p><b>Domain:</b> ${item.domain}</p>` : ''}
      ${statsHtml(item)}${abilitiesHtml(item)}${evolutionHtml(item)}${storyHtml(item)}${gallery(item)}`;
  }

  function statsHtml(item) {
    const stats = item.stats || {};
    if (!Object.keys(stats).length) return '';
    return `<h3>Stats</h3><div class="stat-bars">${Object.entries(stats).map(([key, value], i) => `<div class="statbar" style="--i:${i}"><span>${cap(key)}</span><div class="track"><div class="fill" style="width:${value}%"></div></div><b>${value}</b></div>`).join('')}</div>`;
  }

  function abilitiesHtml(item) {
    const abilities = item.abilities;
    if (!abilities) return '';
    const moves = [abilities.passive, ...(abilities.basicMoves || []), abilities.rareAbility, abilities.specialMove, abilities.ultimate].filter(Boolean);
    return `<h3>Abilities</h3><div class="ability-list">${moves.map((move, i) => `<article style="--i:${i}"><b>${move.name}</b><p>${move.description}</p></article>`).join('')}</div>`;
  }

  function evolutionHtml(item) {
    const evolutions = item.evolution || item.paths;
    if (!evolutions) return '';
    return `<h3>Evolution Paths</h3><div class="evo-list">${evolutions.map((path, i) => `<article style="--i:${i}"><b>${path.name}${path.hidden ? ' • Hidden' : ''}</b>${(path.phases || []).map((phase) => `<p><span>${phase.phase} / ${phase.tier}</span> — ${phase.description}</p>`).join('')}</article>`).join('')}</div>`;
  }

  function storyHtml(item) {
    const story = item.story;
    if (!story) return '';
    return `<h3>10-Part Background Story</h3><div class="story-list">${story.map((chapter) => `<details><summary>${chapter.part}. ${chapter.title}</summary><p>${chapter.text}</p></details>`).join('')}</div>`;
  }

  function gallery(item) {
    const imgs = [getImg(item, 'cover'), ...((item.images?.gallery || []).map((x) => ROOT + x))].slice(0, 8);
    return `<h3>Gallery</h3><div class="gallery">${imgs.map((src, i) => `<img style="--i:${i}" src="${src}" onerror="this.src='${fallback.square}'" alt="gallery image">`).join('')}</div>`;
  }

  function bindModal(root, item) {
    root.querySelector('[data-close]').onclick = () => { root.innerHTML = ''; };
    root.querySelectorAll('[data-imgtab]').forEach((button) => {
      button.onclick = () => {
        root.querySelectorAll('[data-imgtab]').forEach((x) => x.classList.remove('active'));
        button.classList.add('active');
        $('#visualImg', root).src = getImg(item, button.dataset.imgtab);
      };
    });
    root.querySelectorAll('img').forEach((img) => { img.onclick = () => openViewer(img.src); });
  }

  function openViewer(src) {
    $('#imageViewer').innerHTML = `<div class="viewer-backdrop"><div class="viewer"><button class="close">✕</button><img src="${src}" alt="full view"></div></div>`;
    $('#imageViewer .close').onclick = () => { $('#imageViewer').innerHTML = ''; };
  }

  function renderDetail() {
    const params = new URLSearchParams(location.search);
    const item = find(params.get('type'), params.get('id'));
    const root = $('#detailRoot');
    if (!item) { root.innerHTML = '<h1>Not found</h1>'; return; }
    root.innerHTML = `<div class="detail-hero" style="--accent:${item.accent}"><div>${visual(item)}</div><div><p class="eyebrow">${label(item.type)}</p><h1>${item.name}</h1>${details(item)}</div></div>`;
    bindModal(root, item);
    setupReveal(root);
  }

  function renderGacha() {
    const root = $('#gachaRoot');
    root.innerHTML = `<div class="gacha-panel reveal-drop">
      <div class="filters"><select id="gType"><option value="all">All Types</option>${Object.keys(typeInfo).filter((t) => t !== 'all').map((t) => `<option value="${t}">${typeInfo[t][0]}</option>`).join('')}</select><select id="gCont"><option value="all">All Continents</option>${state.catalogs.continents.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}</select><select id="gRegion"><option value="all">All Regions</option>${state.catalogs.regions.map((r) => `<option value="${r.id}">${r.name}</option>`).join('')}</select><select id="gCountry"><option value="all">All Countries</option>${state.catalogs.countries.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}</select><select id="gRating"><option value="all">All Ratings</option>${[10, 9, 8, 7, 6, 5, 4].map((r) => `<option value="${r}">${r}+ stars</option>`).join('')}</select></div>
      <div class="summon-ring"><span>☸</span><i></i><i></i><i></i></div><div class="hero-actions"><button class="btn primary" id="summonOne">Summon x1</button><button class="btn" id="summonTen">Summon x10</button></div><div class="grid" id="gResults"></div></div>`;
    $('#summonOne').onclick = () => summon(1);
    $('#summonTen').onclick = () => summon(10);
    summon(1);
  }

  function summon(count) {
    const type = $('#gType').value;
    const continent = $('#gCont').value;
    const region = $('#gRegion').value;
    const country = $('#gCountry').value;
    const rating = $('#gRating').value;
    const source = type === 'all' ? state.catalogs.all : state.catalogs[type];
    const pool = source.filter((item) =>
      (continent === 'all' || item.continentId === continent || item.id === continent) &&
      (region === 'all' || item.regionId === region || item.id === region) &&
      (country === 'all' || item.countryId === country || item.id === country) &&
      (rating === 'all' || item.rating >= Number(rating))
    );
    const out = [];
    for (let i = 0; i < count && pool.length; i++) out.push(pool[Math.floor(Math.random() * pool.length)]);
    $('#gResults').innerHTML = out.map(card).join('') || '<p>No summon matches filter.</p>';
    $('#gResults').classList.remove('summoned');
    void $('#gResults').offsetWidth;
    $('#gResults').classList.add('summoned');
    bindCards($('#gResults'));
    setupReveal($('#gResults'));
  }

  function setupNav() {
    const button = $('#hamburger');
    const links = $('#navLinks');
    if (button) {
      button.onclick = () => {
        links.classList.toggle('show');
        button.classList.toggle('is-open');
        document.body.classList.toggle('nav-open', links.classList.contains('show'));
      };
    }
    links?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
      links.classList.remove('show');
      button?.classList.remove('is-open');
      document.body.classList.remove('nav-open');
    }));
    const dropdown = $('#sectionDropdown');
    if (dropdown) {
      const sections = PAGE === 'home' ? ['home', 'about', 'continents', 'regions', 'deities', 'shadows', 'characters', 'systems'] : ['top', 'catalogRoot', 'gachaRoot', 'detailRoot'];
      dropdown.innerHTML = sections.map((s) => `<a href="#${s}">${cap(s.replace('Root', ''))}</a>`).join('');
    }
    const dropdownButton = $('#sectionDropBtn');
    if (dropdownButton) dropdownButton.onclick = () => $('#sectionDropdown').classList.toggle('show');
    document.addEventListener('click', (e) => { if (!e.target.closest('.nav-menu')) $('#sectionDropdown')?.classList.remove('show'); });
  }

  function setupBg() {
    const canvas = $('#bgCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let glyphs = [];
    const glyphSet = ['☸', 'ॐ', '𑁍', '✦', '◇', '✧'];

    function resize() {
      canvas.width = innerWidth * devicePixelRatio;
      canvas.height = innerHeight * devicePixelRatio;
      canvas.style.width = innerWidth + 'px';
      canvas.style.height = innerHeight + 'px';
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      particles = Array.from({ length: Math.min(180, Math.floor(innerWidth / 7)) }, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: Math.random() * 2.2 + 0.3,
        vx: (Math.random() - 0.5) * 0.15,
        vy: -(Math.random() * 0.45 + 0.08),
        a: Math.random() * 0.55 + 0.12
      }));
      glyphs = Array.from({ length: Math.min(20, Math.floor(innerWidth / 70)) }, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        s: glyphSet[Math.floor(Math.random() * glyphSet.length)],
        size: Math.random() * 18 + 16,
        spin: Math.random() * Math.PI * 2,
        vy: Math.random() * 0.18 + 0.05
      }));
    }

    function drawMandala(time) {
      const cx = innerWidth * 0.5;
      const cy = innerHeight * 0.45;
      const radius = Math.min(innerWidth, innerHeight) * 0.32;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.000035);
      for (let i = 0; i < 24; i++) {
        ctx.rotate((Math.PI * 2) / 24);
        const grad = ctx.createLinearGradient(0, 0, radius, 0);
        grad.addColorStop(0, 'rgba(255,209,102,0.00)');
        grad.addColorStop(0.55, 'rgba(255,209,102,0.08)');
        grad.addColorStop(1, 'rgba(215,59,82,0.00)');
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(radius * 0.18, 0);
        ctx.quadraticCurveTo(radius * 0.52, Math.sin(time * 0.001 + i) * 22, radius, 0);
        ctx.stroke();
      }
      ctx.restore();
    }

    resize();
    addEventListener('resize', resize);
    (function loop(time = 0) {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      drawMandala(time);
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) p.y = innerHeight + 10;
        if (p.x < -10) p.x = innerWidth + 10;
        if (p.x > innerWidth + 10) p.x = -10;
        ctx.fillStyle = `rgba(255,209,102,${p.a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        const partner = particles[i + 3];
        if (partner) {
          const dx = p.x - partner.x;
          const dy = p.y - partner.y;
          const d = Math.hypot(dx, dy);
          if (d < 105) {
            ctx.strokeStyle = `rgba(255,209,102,${0.08 * (1 - d / 105)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(partner.x, partner.y);
            ctx.stroke();
          }
        }
      });
      glyphs.forEach((g) => {
        g.y -= g.vy;
        g.spin += 0.003;
        if (g.y < -50) g.y = innerHeight + 50;
        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.rotate(Math.sin(g.spin) * 0.25);
        ctx.font = `${g.size}px serif`;
        ctx.fillStyle = 'rgba(255,255,255,0.07)';
        ctx.fillText(g.s, 0, 0);
        ctx.restore();
      });
      requestAnimationFrame(loop);
    })();
  }

  function setupModal() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        $('#modalRoot').innerHTML = '';
        $('#imageViewer').innerHTML = '';
      }
    });
  }

  function setupReveal(root = document) {
    if (!('IntersectionObserver' in window)) return;
    const variants = ['reveal-fade', 'reveal-rise', 'reveal-drop', 'reveal-zoom', 'reveal-veil'];
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

    root.querySelectorAll('section,.card,.stat-tile,.page-hero,.filters,.ability-list article,.evo-list article,.gallery img').forEach((el, i) => {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal', variants[i % variants.length]);
        el.style.setProperty('--i', i % 12);
      }
      io.observe(el);
    });
  }

  function setupEffects() {
    const glow = document.createElement('div');
    glow.className = 'cursor-myth-glow';
    document.body.appendChild(glow);
    window.addEventListener('pointermove', (e) => {
      state.pointer.x = e.clientX;
      state.pointer.y = e.clientY;
      document.documentElement.style.setProperty('--mx', e.clientX + 'px');
      document.documentElement.style.setProperty('--my', e.clientY + 'px');
      glow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    });
  }

  function bindMagneticButtons(root = document) {
    root.querySelectorAll('.btn,.small-btn,.swiper-arrow,.visual-tabs button').forEach((button) => {
      if (button.dataset.magnetic) return;
      button.dataset.magnetic = '1';
      button.addEventListener('mousemove', (e) => {
        const r = button.getBoundingClientRect();
        button.style.setProperty('--bx', `${e.clientX - r.left}px`);
        button.style.setProperty('--by', `${e.clientY - r.top}px`);
      });
    });
  }

  function cap(value) { return String(value).replace(/[-_]/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase()); }
  function slug(value) { return String(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function escapeHtml(value) { return String(value).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function $(selector, root = document) { return root.querySelector(selector); }
})();
