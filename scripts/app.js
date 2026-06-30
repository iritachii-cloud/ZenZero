(() => {
  'use strict';

  const DATA_FILE = 'zenzero-completeworld.min.json';
  const ROOT = document.body.dataset.root || './';
  const PAGE_DIR = document.body.dataset.pageDir || (ROOT === './' ? 'pages/' : '');
  const PAGE = document.body.dataset.page || 'home';
  const HOME_LOADER_MIN_MS = 12000;
  const HOME_LOADER_TTL_MS = 60 * 60 * 1000;
  const HOME_LOADER_SESSION_KEY = 'zz-home-loader-seen-at';
  const state = {
    data: null,
    catalogs: {},
    visible: 24,
    currentType: null,
    currentItems: [],
    filters: { q: '', continent: 'all', rank: 'all', kind: 'all', sort: 'name' }
  };

  const TYPE_CONFIG = {
    continents: {
      label: 'Continents', singular: 'Continent', accent: '#d8b760', icon: '◈',
      desc: 'The great living petals of Zen Zero. Hero and About stay full-width; this archive is capped at 1440px for clean reading.'
    },
    countries: {
      label: 'Countries', singular: 'Country', accent: '#8fd6ff', icon: '◇',
      desc: 'Nations, protectorates, kingdoms, empires, theocracies, and living political bodies across the six known continents.'
    },
    gods: {
      label: 'Gods', singular: 'God', accent: '#f2df9d', icon: '☀',
      desc: 'Overseeing gods, helper gods, balancers, divine forces, sacred sites, symbols, worship systems, and abilities.'
    },
    demons: {
      label: 'Demons', singular: 'Demon', accent: '#ff6b9a', icon: '☾',
      desc: 'Anti-divine mirrors, demon helpers, corruption forces, cults, erosion signs, and abyssal philosophies.'
    },
    heroes: {
      label: 'Heroes', singular: 'Hero', accent: '#83f7c5', icon: '✦',
      desc: 'Named heroes with rank, level, race, personality, background, abilities, continent, country, and modal lore.'
    },
    rulers: {
      label: 'Rulers', singular: 'Ruler', accent: '#c59bff', icon: '♛',
      desc: 'Rulers from every polity, including royal identities, rank, race, rule style, history, and standout features.'
    },
    beasts: {
      label: 'Beasts', singular: 'Beast', accent: '#ffb86b', icon: '♞',
      desc: 'Creatures, legendary monsters, fauna, rank systems, drops, habitats, affinities, stats, and evolution notes.'
    },
    landmarks: {
      label: 'Landmarks', singular: 'Landmark', accent: '#6bdcff', icon: '⌂',
      desc: 'Capitals, sacred sites, settlements, key locations, city districts, and places for modal exploration.'
    },
    leaders: {
      label: 'Army Leaders', singular: 'Army Leader', accent: '#b7ff6b', icon: '⚔',
      desc: 'Commanders, captains, generals, armies, and military guardians connected to the political atlas.'
    }
  };

  const DEFAULT_LOADING_QUOTES = [
    { quote: 'Before the stars learned to burn, there was only Om.', source: 'Zen Zero World Overview' },
    { quote: 'Every element is a teacher; every breath is a gate.', source: 'Syncretic Way' },
    { quote: 'The storm is not outside you. It is waiting for your rhythm.', source: 'Peklos Wind Sutra' },
    { quote: 'Shadow is not evil. It is the truth you have not faced yet.', source: 'Seika Grey Path' }
  ];

  const CHARACTER_TYPES = new Set(['heroes', 'rulers', 'leaders', 'gods', 'demons', 'beasts']);

  const GLOBAL_FALLBACKS = {
    wide: 'assets/images/fallbacks/global/commingsoonzenzero16x9.png',
    square: 'assets/images/fallbacks/global/commingsoonzenzero4x4.png',
    portrait: 'assets/images/fallbacks/global/commingsoonzenzero9x16.png',
    characterWide: 'assets/images/fallbacks/global/character-comingsoon-16x9.png',
    characterSquare: 'assets/images/fallbacks/global/character-comingsoon-4x4.png',
    characterPortrait: 'assets/images/fallbacks/global/character-comingsoon-9x16.png'
  };

  const CONTINENT_FALLBACKS = {
    peklos: {
      wide: 'assets/images/fallbacks/continents/peklos/peklos-16x9.png',
      square: 'assets/images/fallbacks/continents/peklos/peklos-4x4.png',
      portrait: 'assets/images/fallbacks/continents/peklos/peklos-9x16.png',
      map: 'assets/images/fallbacks/continents/peklos/map.png'
    },
    myampaks: {
      wide: 'assets/images/fallbacks/continents/myampaks/myampaks-16x9.png',
      square: 'assets/images/fallbacks/continents/myampaks/myampaks-4x4.png',
      portrait: 'assets/images/fallbacks/continents/myampaks/myampaks-9x16.png',
      map: 'assets/images/fallbacks/continents/myampaks/map.png'
    },
    fyamji: {
      wide: 'assets/images/fallbacks/continents/fyamji/fyamji-16x9.png',
      square: 'assets/images/fallbacks/continents/fyamji/fyamji-4x4.png',
      portrait: 'assets/images/fallbacks/continents/fyamji/fyamji-9x16.png',
      map: 'assets/images/fallbacks/continents/fyamji/map.png'
    },
    'lah-mika': {
      wide: 'assets/images/fallbacks/continents/lah-mika/lah-mika-16x9.png',
      square: 'assets/images/fallbacks/continents/lah-mika/lah-mika-4x4.png',
      portrait: 'assets/images/fallbacks/continents/lah-mika/lah-mika-9x16.png',
      map: 'assets/images/fallbacks/continents/lah-mika/map.png'
    },
    jaduuh: {
      wide: 'assets/images/fallbacks/continents/jaduuh/jaduuh-16x9.png',
      square: 'assets/images/fallbacks/continents/jaduuh/jaduuh-4x4.png',
      portrait: 'assets/images/fallbacks/continents/jaduuh/jaduuh-9x16.png',
      map: 'assets/images/fallbacks/continents/jaduuh/map.png'
    },
    seika: {
      wide: 'assets/images/fallbacks/continents/seika/seika-16x9.png',
      square: 'assets/images/fallbacks/continents/seika/seika-4x4.png',
      portrait: 'assets/images/fallbacks/continents/seika/seika-9x16.png',
      map: 'assets/images/fallbacks/continents/seika/map.png'
    }
  };

  document.addEventListener('DOMContentLoaded', init);

  async function init() {
    setupNav();
    setupModal();
    setActiveNav();
    setLoading(true);
    try {
      state.data = await loadWorldData();
      state.catalogs = buildCatalogs(state.data);
      state.loadingQuotes = buildLoadingQuotes();
      setLoaderQuote(0);
      fillGlobalCounts();
      await route();
      setupReveal();
      setupSectionDropdown();
    } catch (error) {
      console.error(error);
      renderFatalError(error);
    } finally {
      await setLoading(false);
    }
  }

  async function loadWorldData() {
    const candidates = [
      `${ROOT}data/${DATA_FILE}`,
      `./data/${DATA_FILE}`,
      `../data/${DATA_FILE}`,
      `${ROOT}zenData/${DATA_FILE}`,
      `./zenData/${DATA_FILE}`,
      `../zenData/${DATA_FILE}`,
      `./${DATA_FILE}`
    ];
    let lastError = null;
    for (const url of [...new Set(candidates)]) {
      try {
        const response = await fetch(url, { cache: 'no-store' });
        if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
        return await response.json();
      } catch (error) {
        lastError = error;
      }
    }
    throw new Error(`Could not load ${DATA_FILE}. Run the project with a local server, for example: python -m http.server 8000. Last error: ${lastError?.message || 'unknown'}`);
  }

  function buildCatalogs(data) {
    const continentIndex = new Map(asArray(data.continentIndex).map(c => [c.id, c]));
    const continents = asArray(data.continents).map((continent, index) => {
      const indexed = continentIndex.get(continent.id) || {};
      return normalizeEntity({ ...indexed, ...continent }, 'continents', { order: index });
    });
    const continentMap = new Map(continents.map(c => [c.id, c]));

    const detailedCountries = [];
    continents.forEach(continent => {
      const regionGroup = continent.regions || {};
      const countries = asArray(regionGroup.countries);
      countries.forEach((country, index) => {
        detailedCountries.push(normalizeEntity(country, 'countries', {
          continentId: continent.id,
          continentName: continent.name,
          regionName: regionGroup.name || 'Sacred Regions',
          accentColor: continent.accentColor,
          order: index
        }));
      });
    });

    const politicalCountries = asArray(data.politicalAtlas?.continents).flatMap(continent =>
      asArray(continent.countries).map((country, index) => normalizeEntity(country, 'countries', {
        continentId: continent.continentId,
        continentName: continent.continentName,
        accentColor: continentMap.get(continent.continentId)?.accentColor,
        order: index
      }))
    );
    const countries = mergeById(detailedCountries, politicalCountries);

    const heroes = asArray(data.charactersAtlas?.heroes).map((hero, index) => normalizeEntity(hero, 'heroes', {
      continentName: continentMap.get(hero.continentId)?.name || hero.continentName,
      accentColor: continentMap.get(hero.continentId)?.accentColor,
      order: index
    }));
    const rulers = asArray(data.charactersAtlas?.rulers).map((ruler, index) => normalizeEntity(ruler, 'rulers', {
      continentName: continentMap.get(ruler.continentId)?.name || ruler.continentName,
      accentColor: continentMap.get(ruler.continentId)?.accentColor,
      order: index
    }));
    const leaders = asArray(data.charactersAtlas?.armyLeaders).map((leader, index) => normalizeEntity(leader, 'leaders', {
      continentName: continentMap.get(leader.continentId)?.name || leader.continentName,
      accentColor: continentMap.get(leader.continentId)?.accentColor,
      order: index
    }));

    const gods = asArray(data.divineCosmologyIndex?.continents).flatMap((continent, ci) => {
      const accentColor = continentMap.get(continent.continentId)?.accentColor;
      const ctx = { continentId: continent.continentId, continentName: continent.continentName, accentColor };
      return [
        continent.overseeing && normalizeEntity(continent.overseeing, 'gods', { ...ctx, kind: 'Overseeing God', order: ci * 10 }),
        ...asArray(continent.helpers).map((god, index) => normalizeEntity(god, 'gods', { ...ctx, kind: 'Helper God', order: ci * 10 + index + 1 })),
        continent.balancer && normalizeEntity(continent.balancer, 'gods', { ...ctx, kind: 'Balancer', order: ci * 10 + 8 })
      ].filter(Boolean);
    });

    const demons = asArray(data.antiDivineIndex?.continents).flatMap((continent, ci) => {
      const accentColor = continentMap.get(continent.continentId)?.accentColor || '#ff6b9a';
      const ctx = { continentId: continent.continentId, continentName: continent.continentName, accentColor };
      return [
        continent.overseeing && normalizeEntity(continent.overseeing, 'demons', { ...ctx, kind: 'Overseeing Anti-God', order: ci * 10, erosionThreat: continent.erosionThreat, corruptionSigns: continent.corruptionSigns }),
        ...asArray(continent.demonHelpers).map((demon, index) => normalizeEntity(demon, 'demons', { ...ctx, kind: 'Demon Helper', order: ci * 10 + index + 1 }))
      ].filter(Boolean);
    });

    const beasts = asArray(data.bestiaryIndex?.allCreatures).map((creature, index) => normalizeEntity(creature, 'beasts', {
      continentName: creature.continentName || continentMap.get(creature.continentId)?.name,
      accentColor: continentMap.get(creature.continentId)?.accentColor || '#ffb86b',
      order: index,
      kind: creature.classification || creature.species
    }));

    const landmarks = collectLandmarks(continents, countries, continentMap);

    return { continents, countries, gods, demons, heroes, rulers, leaders, beasts, landmarks, allCharacters: [...heroes, ...rulers, ...leaders, ...gods, ...demons] };
  }

  function collectLandmarks(continents, countries, continentMap) {
    const out = [];
    countries.forEach(country => {
      const accentColor = country.accentColor || continentMap.get(country.continentId)?.accentColor;
      if (country.capital) {
        out.push(normalizeEntity(country.capital, 'landmarks', {
          kind: 'Capital',
          continentId: country.continentId,
          continentName: country.continentName,
          countryId: country.id,
          countryName: country.name,
          accentColor
        }));
        asArray(country.capital.keyLocations).forEach((place, index) => out.push(normalizeEntity(place, 'landmarks', {
          kind: place.type || 'Capital Key Location',
          continentId: country.continentId,
          continentName: country.continentName,
          countryId: country.id,
          countryName: country.name,
          capitalName: country.capital.name,
          accentColor,
          order: index
        })));
      }
      asArray(country.settlements).forEach((place, index) => out.push(normalizeEntity(place, 'landmarks', {
        kind: place.type || 'Settlement',
        continentId: country.continentId,
        continentName: country.continentName,
        countryId: country.id,
        countryName: country.name,
        accentColor,
        order: index
      })));
    });
    continents.forEach(continent => {
      const regionGroup = continent.regions || {};
      if (regionGroup.name) {
        out.push(normalizeEntity(regionGroup, 'landmarks', {
          kind: 'Regional Atlas',
          continentId: continent.id,
          continentName: continent.name,
          accentColor: continent.accentColor
        }));
      }
    });
    return dedupe(out, item => `${item.type}:${item.continentId}:${item.countryId || ''}:${item.name}`);
  }

  function normalizeEntity(raw = {}, type, context = {}) {
    const entity = { ...raw, ...context };
    const name = entity.name || entity.title || entity.armyName || entity.species || entity.id || 'Unknown Entity';
    const continentId = entity.continentId || entity.id;
    const id = entity.id || slugify(`${type}-${continentId || ''}-${entity.countryId || ''}-${name}-${context.order ?? ''}`);
    const title = entity.title || entity.subtitle || entity.role || entity.species || entity.classification || entity.kind || '';
    const description = getDescription(entity);
    const accentColor = entity.accentColor || continentAccent(entity.continentId) || TYPE_CONFIG[type]?.accent || '#d8b760';
    const rank = entity.rank || entity.rulerRank || '';
    const level = entity.level || '';
    const kind = entity.kind || entity.type || entity.classification || entity.role || type;
    const searchText = makeSearchText({ ...entity, id, type, name, title, description, kind });
    return { ...entity, id, type, name, title, description, accentColor, rank, level, kind, searchText };
  }

  function getDescription(entity = {}) {
    return firstString(
      entity.description,
      entity.overview,
      entity.visualDescription,
      entity.background,
      entity.personality,
      entity.domain,
      entity.role,
      entity.summary,
      entity.backstory,
      entity.physicalDescription?.overview,
      entity.geography,
      entity.history
    );
  }

  function continentAccent(continentId) {
    const c = state.catalogs?.continents?.find(item => item.id === continentId);
    return c?.accentColor;
  }

  async function route() {
    if (PAGE === 'home') return renderHome();
    if (PAGE === 'continent-detail') return renderContinentDetail();
    if (PAGE === 'entity-detail') return renderEntityDetail();
    if (PAGE === 'hero') return renderHeroBrowser();
    if (TYPE_CONFIG[PAGE]) return renderCatalogPage(PAGE);
    return renderCatalogPage('continents');
  }

  function renderHome() {
    const featured = state.catalogs.gods[0] || state.catalogs.heroes[0] || state.catalogs.continents[0];
    document.documentElement.style.setProperty('--hero-accent', featured?.accentColor || '#d8b760');
    setText('heroEyebrow', state.data?.title || 'The Living Planet of Om');
    setText('heroTitle', state.data?.name || 'Zen Zero');
    setText('heroSubtitle', state.data?.subtitle || 'A complete world database');
    setText('heroCopy', trimText(state.data?.sourceDocumentArchive?.[0]?.summaryExtract || state.data?.canonStatus || 'A world of six continents, gods, demons, heroes, rulers, beasts, sacred countries, and living lore.', 360));
    const heroFeature = document.getElementById('heroFeature');
    if (heroFeature && featured) {
      heroFeature.innerHTML = `
        <div class="stat-grid">
          ${statBox('Featured', escapeHTML(featured.name))}
          ${statBox('Rank', escapeHTML(featured.rank || featured.kind || 'World'))}
          ${statBox('Continent', escapeHTML(featured.continentName || featured.name || 'Zen Zero'))}
          ${statBox('Type', escapeHTML(TYPE_CONFIG[featured.type]?.singular || featured.type))}
        </div>`;
    }

    setText('aboutTitle', 'A living myth database built from your real Zen Zero JSON.');
    setText('aboutCopy', 'The homepage hero and about sections are now true full-width cinematic sections. The archive sections below are intentionally constrained to a readable 1440px max-width. Every card, slider, filter, and modal is loaded from the provided zenzero-completeworld.min.json file, not from one-card dummy data.');
    const aboutStats = document.getElementById('aboutStats');
    if (aboutStats) aboutStats.innerHTML = renderStatsPills();

    renderPreview('continents', state.catalogs.continents);
    renderPreview('gods', state.catalogs.gods);
    renderPreview('demons', state.catalogs.demons);
    renderPreview('heroes', state.catalogs.heroes);
    renderPreview('rulers', state.catalogs.rulers);
    renderPreview('beasts', state.catalogs.beasts);
    renderPreview('landmarks', state.catalogs.landmarks);
  }

  function renderHeroBrowser() {
    const hero = state.catalogs.heroes[0];
    document.documentElement.style.setProperty('--page-accent', '#83f7c5');
    setPageHero('Hero Archive', 'Featured Hero Browser', 'A dedicated hero page with the same search, filter, card, modal, and full detail systems as the larger heroes archive.');
    renderCatalog('heroes', state.catalogs.heroes, { enableControls: true });
    const showcase = document.querySelector('[data-hero-showcase]');
    if (showcase && hero) {
      showcase.innerHTML = `<div class="detail-hero mt-2" style="--accent:${safeCssColor(hero.accentColor)}" data-initial="${escapeAttr(initial(hero.name))}">
        <p class="eyebrow">Featured Hero</p>
        <h2 class="page-title">${escapeHTML(hero.name)}</h2>
        <p class="page-desc">${escapeHTML(hero.description)}</p>
        <div class="about-pill-list">${badges(hero).map(b => `<span class="pill">${b}</span>`).join('')}</div>
      </div>`;
    }
  }

  function renderCatalogPage(type) {
    const config = TYPE_CONFIG[type];
    document.documentElement.style.setProperty('--page-accent', config.accent);
    setPageHero(config.label, `${config.singular} Archive`, config.desc);
    renderCatalog(type, state.catalogs[type] || [], { enableControls: true });
  }

  function renderCatalog(type, items, options = {}) {
    state.currentType = type;
    state.currentItems = items || [];
    state.visible = 24;
    const shell = document.querySelector('[data-catalog-shell]');
    if (!shell) return;
    shell.innerHTML = `
      <div class="catalog-toolbar" data-catalog-controls ${options.enableControls === false ? 'data-hidden="true"' : ''}>
        <input class="input" id="catalogSearch" type="search" placeholder="Search ${escapeAttr(TYPE_CONFIG[type]?.label || type)} by name, rank, continent, role..." autocomplete="off" />
        <select class="select" id="continentFilter" aria-label="Filter by continent"></select>
        <select class="select" id="rankFilter" aria-label="Filter by rank"></select>
        <select class="select" id="kindFilter" aria-label="Filter by type"></select>
      </div>
      <div class="catalog-info">
        <span id="catalogCount">Loading…</span>
        <button class="btn secondary" type="button" id="resetFilters">Reset Filters</button>
      </div>
      <div class="cards-grid" id="catalogGrid"></div>
      <div class="load-more-wrap"><button class="btn secondary" type="button" id="loadMoreBtn">Load More</button></div>`;
    populateFilters(type, items);
    bindCatalogControls(type);
    applyCatalogFilters(type);
  }

  function populateFilters(type, items) {
    const continentFilter = document.getElementById('continentFilter');
    const rankFilter = document.getElementById('rankFilter');
    const kindFilter = document.getElementById('kindFilter');
    if (!continentFilter || !rankFilter || !kindFilter) return;
    const continents = unique(items.map(i => i.continentName || (i.type === 'continents' ? i.name : '')).filter(Boolean)).sort();
    const ranks = unique(items.map(i => i.rank).filter(Boolean)).sort(rankSort);
    const kinds = unique(items.map(i => displayKind(i)).filter(Boolean)).sort();
    continentFilter.innerHTML = `<option value="all">All Continents</option>${continents.map(c => `<option value="${escapeAttr(c)}">${escapeHTML(c)}</option>`).join('')}`;
    rankFilter.innerHTML = `<option value="all">All Ranks</option>${ranks.map(r => `<option value="${escapeAttr(r)}">Rank ${escapeHTML(r)}</option>`).join('')}`;
    kindFilter.innerHTML = `<option value="all">All Types</option>${kinds.map(k => `<option value="${escapeAttr(k)}">${escapeHTML(k)}</option>`).join('')}`;
    state.filters = { q: '', continent: 'all', rank: 'all', kind: 'all', sort: 'name' };
  }

  function bindCatalogControls(type) {
    const search = document.getElementById('catalogSearch');
    const continentFilter = document.getElementById('continentFilter');
    const rankFilter = document.getElementById('rankFilter');
    const kindFilter = document.getElementById('kindFilter');
    const reset = document.getElementById('resetFilters');
    const loadMore = document.getElementById('loadMoreBtn');
    const rerender = debounce(() => { state.visible = 24; applyCatalogFilters(type); }, 120);
    search?.addEventListener('input', event => { state.filters.q = event.target.value.trim().toLowerCase(); rerender(); });
    continentFilter?.addEventListener('change', event => { state.filters.continent = event.target.value; rerender(); });
    rankFilter?.addEventListener('change', event => { state.filters.rank = event.target.value; rerender(); });
    kindFilter?.addEventListener('change', event => { state.filters.kind = event.target.value; rerender(); });
    reset?.addEventListener('click', () => {
      state.filters = { q: '', continent: 'all', rank: 'all', kind: 'all', sort: 'name' };
      if (search) search.value = '';
      if (continentFilter) continentFilter.value = 'all';
      if (rankFilter) rankFilter.value = 'all';
      if (kindFilter) kindFilter.value = 'all';
      state.visible = 24;
      applyCatalogFilters(type);
    });
    loadMore?.addEventListener('click', () => { state.visible += 24; applyCatalogFilters(type); });
  }

  function applyCatalogFilters(type) {
    const grid = document.getElementById('catalogGrid');
    const count = document.getElementById('catalogCount');
    const loadMore = document.getElementById('loadMoreBtn');
    if (!grid) return;
    const f = state.filters;
    let items = [...state.currentItems];
    if (f.q) items = items.filter(item => item.searchText.includes(f.q));
    if (f.continent !== 'all') items = items.filter(item => (item.continentName || (item.type === 'continents' ? item.name : '')) === f.continent);
    if (f.rank !== 'all') items = items.filter(item => item.rank === f.rank);
    if (f.kind !== 'all') items = items.filter(item => displayKind(item) === f.kind);
    items.sort((a, b) => String(a.name).localeCompare(String(b.name)));
    const shown = items.slice(0, state.visible);
    grid.innerHTML = shown.length ? shown.map(item => cardHTML(item, type)).join('') : `<div class="empty-state">No ${escapeHTML(TYPE_CONFIG[type]?.label || type)} match your current filters.</div>`;
    if (count) count.textContent = `${shown.length} shown / ${items.length} matching / ${state.currentItems.length} total`;
    if (loadMore) loadMore.hidden = state.visible >= items.length;
  }

  function renderPreview(type, items) {
    const host = document.querySelector(`[data-preview="${type}"]`);
    if (!host) return;
    const config = TYPE_CONFIG[type] || { label: type };
    const previewItems = (items || []).slice(0, Math.min(Math.max((items || []).length, 1), 18));
    host.innerHTML = `
      <div class="section-head">
        <div>
          <p class="section-kicker">${escapeHTML(config.singular || type)} System</p>
          <h2 class="section-title">${escapeHTML(config.label || type)}</h2>
          <p class="section-desc">${escapeHTML(config.desc || '')}</p>
        </div>
        <div class="section-actions"><a class="btn secondary" href="${pageLink(type)}">Open ${escapeHTML(config.label || type)} →</a></div>
      </div>
      <div class="preview-swiper swiper swiper-${escapeAttr(type)}" id="swiper-${type}" data-swiper-type="${escapeAttr(type)}">
        <div class="swiper-wrapper">
          ${previewItems.map(item => `<div class="swiper-slide">${cardHTML(item, type)}</div>`).join('')}
        </div>
        <div class="swiper-pagination"></div>
        <div class="swiper-button-prev"></div>
        <div class="swiper-button-next"></div>
      </div>`;
    initSwiper(`#swiper-${type}`, type);
  }

  function initSwiper(selector, type = 'default') {
    if (window.ZenZeroSwipers?.init) {
      return window.ZenZeroSwipers.init(selector, type);
    }
    const el = document.querySelector(selector);
    if (!el || typeof window.Swiper === 'undefined') return null;
    return new Swiper(selector, {
      slidesPerView: 1,
      spaceBetween: 18,
      loop: false,
      rewind: false,
      centeredSlides: false,
      grabCursor: true,
      watchOverflow: true,
      pagination: { el: `${selector} .swiper-pagination`, clickable: true },
      navigation: { nextEl: `${selector} .swiper-button-next`, prevEl: `${selector} .swiper-button-prev` },
      breakpoints: {
        680: { slidesPerView: Math.min(1.35, el.querySelectorAll('.swiper-slide').length || 2), spaceBetween: 20, centeredSlides: false },
        820: { slidesPerView: Math.min(2.18, el.querySelectorAll('.swiper-slide').length || 2), spaceBetween: 24, centeredSlides: true, centeredSlidesBounds: false },
        1080: { slidesPerView: Math.min(3, el.querySelectorAll('.swiper-slide').length || 3), spaceBetween: 28, centeredSlides: true, centeredSlidesBounds: false }
      }
    });
  }


  function cardHTML(item, fallbackType) {
    const type = item.type || fallbackType;
    const config = TYPE_CONFIG[type] || { singular: type, icon: '✦' };
    const title = item.name || 'Unknown';
    const subtitle = item.title || item.role || item.species || item.kind || '';
    const desc = trimText(item.description || '', 170);
    const accent = safeCssColor(item.accentColor || config.accent || '#d8b760');
    const detail = detailLink(type, item);
    const cardBadges = badges(item).slice(0, 4);
    const rating = ratingForItem(item, type);
    return `<article class="card type-${escapeAttr(type)} ${escapeAttr(themeClassFor(item, type))} ${escapeAttr(clipClassFor(item, type))}" style="--accent:${accent}" data-open-modal data-type="${escapeAttr(type)}" data-id="${escapeAttr(item.id)}" tabindex="0" role="button" aria-label="Open ${escapeAttr(title)} codex modal">
      ${cardMediaHTML(item, type)}
      <div class="card-body">
        <div class="card-info">
        <div class="card-topline">
          <span class="card-type">${escapeHTML(config.singular || type)}</span>
          ${item.rank ? `<span class="rank-badge">${escapeHTML(item.rank)}${item.level ? ` · Lv ${escapeHTML(item.level)}` : ''}</span>` : `<span class="rank-badge">${escapeHTML(displayKind(item))}</span>`}
        </div>
        <h3 class="card-title">${escapeHTML(title)}</h3>
        ${subtitle ? `<p class="card-subtitle">${escapeHTML(trimText(subtitle, 72))}</p>` : ''}
        <div class="rating-row">${starsHTML(rating)}<span class="rating-score">${rating.toFixed(1)}/10</span></div>
        ${desc ? `<p class="card-desc">${escapeHTML(desc)}</p>` : ''}
        <div class="card-meta">${cardBadges.map(text => `<span class="meta-chip">${text}</span>`).join('')}</div>
        <div class="card-actions">
          <button class="btn" type="button" data-open-modal data-type="${escapeAttr(type)}" data-id="${escapeAttr(item.id)}">See More</button>
          <a class="btn secondary" href="${escapeAttr(detail)}">Full Page</a>
        </div>
        </div>
      </div>
    </article>`;
  }

  function renderContinentDetail() {
    const id = new URLSearchParams(location.search).get('id') || state.catalogs.continents[0]?.id;
    const continent = state.catalogs.continents.find(c => c.id === id) || state.catalogs.continents[0];
    if (!continent) return renderFatalError(new Error('No continent data found.'));
    document.documentElement.style.setProperty('--page-accent', continent.accentColor || '#d8b760');
    const shell = document.querySelector('[data-detail-shell]');
    if (!shell) return;
    const related = getRelatedByContinent(continent.id);
    const rating = ratingForItem(continent, 'continents');
    shell.innerHTML = `
      <article class="detail-hero detail-hero-with-visual" style="--accent:${safeCssColor(continent.accentColor)}" data-initial="${escapeAttr(initial(continent.name))}">
        <div class="detail-hero-copy">
          <p class="eyebrow">Continent Detail</p>
          <h1 class="page-title">${escapeHTML(continent.name)}</h1>
          <p class="hero-subtitle">${escapeHTML(continent.title || continent.subtitle || '')}</p>
          <div class="rating-row detail-rating">${starsHTML(rating)}<span class="rating-score">${rating.toFixed(1)}/10</span></div>
          <p class="page-desc">${escapeHTML(continent.overview || continent.description || '')}</p>
          <div class="about-pill-list">${badges(continent).map(b => `<span class="pill">${b}</span>`).join('')}</div>
        </div>
        <div class="detail-hero-art">${visualTabsHTML(continent, 'continents', 'detail')}</div>
      </article>
      <div class="detail-grid">
        <section class="detail-panel"><h2>About ${escapeHTML(continent.name)}</h2>${paragraphs(continent.overview || continent.description)}${paragraphs(continent.visualDescription || '')}</section>
        <aside class="detail-panel"><h3>Continent Data</h3>${kvList(continent, ['principle','pronunciation','countryCount','settlementCount','heroCount','bestiaryCreatureCount','divineOverseer','antiDivineOverseer','balancer','erosionThreat'])}</aside>
      </div>
      <div class="detail-grid">
        <section class="detail-panel"><h2>Geography</h2>${paragraphs(continent.geography || 'No geography entry found.')}</section>
        <section class="detail-panel"><h2>History</h2>${paragraphs(continent.history || 'No history entry found.')}</section>
      </div>
      ${galleryHTML(continent, 'continents')}
      ${relatedBlock('Countries', related.countries.slice(0, 12), 'countries')}
      ${relatedBlock('Gods', related.gods.slice(0, 12), 'gods')}
      ${relatedBlock('Demons', related.demons.slice(0, 12), 'demons')}
      ${relatedBlock('Heroes', related.heroes.slice(0, 12), 'heroes')}
      ${relatedBlock('Rulers', related.rulers.slice(0, 12), 'rulers')}
      ${relatedBlock('Beasts', related.beasts.slice(0, 12), 'beasts')}
      ${relatedBlock('Landmarks', related.landmarks.slice(0, 12), 'landmarks')}`;
  }

  function renderEntityDetail() {
    const params = new URLSearchParams(location.search);
    const requestedType = params.get('type') || 'heroes';
    const id = params.get('id');
    const type = TYPE_CONFIG[requestedType] ? requestedType : 'heroes';
    const item = (state.catalogs[type] || []).find(entity => entity.id === id) || (state.catalogs[type] || [])[0];
    if (!item) return renderFatalError(new Error(`No ${type} data found.`));
    document.documentElement.style.setProperty('--page-accent', item.accentColor || TYPE_CONFIG[type]?.accent || '#d8b760');
    const shell = document.querySelector('[data-detail-shell]');
    if (!shell) return;
    const related = getRelatedForItem(item, type);
    const rating = ratingForItem(item, type);
    shell.innerHTML = `
      <article class="detail-hero detail-hero-with-visual" style="--accent:${safeCssColor(item.accentColor)}" data-initial="${escapeAttr(initial(item.name))}">
        <div class="detail-hero-copy">
          <p class="eyebrow">${escapeHTML(TYPE_CONFIG[type]?.singular || type)} Detail</p>
          <h1 class="page-title">${escapeHTML(item.name)}</h1>
          <p class="hero-subtitle">${escapeHTML(item.title || item.role || item.kind || '')}</p>
          <div class="rating-row detail-rating">${starsHTML(rating)}<span class="rating-score">${rating.toFixed(1)}/10</span></div>
          <p class="page-desc">${escapeHTML(item.description || '')}</p>
          <div class="about-pill-list">${badges(item).map(b => `<span class="pill">${b}</span>`).join('')}</div>
        </div>
        <div class="detail-hero-art">${visualTabsHTML(item, type, 'detail')}</div>
      </article>
      <div class="detail-grid">
        <section class="detail-panel"><h2>Overview</h2>${paragraphs(item.description || item.background || item.personality || 'No overview available.')}</section>
        <aside class="detail-panel"><h3>Core Data</h3>${kvList(item, ['continentName','countryName','rank','level','race','gender','age','apparentAge','domain','faction','role','kind','classification','elementalAffinity','habitat'])}</aside>
      </div>
      <section class="detail-panel mt-1"><h2>Stats</h2>${statsPanelHTML(item, type)}</section>
      ${detailPanel('Appearance', item.appearance || item.physicalDescription)}
      ${detailPanel('Personality', item.personality)}
      ${detailPanel('Background', item.background || item.backstory)}
      ${detailPanel('Abilities', item.abilities)}
      ${detailPanel('Relationships', item.relationships)}
      ${galleryHTML(item, type)}
      ${relatedBlock('Related to this Entity', related.slice(0, 12), related[0]?.type || type)}`;
  }

  function relatedBlock(title, items, type) {
    if (!items || !items.length) return '';
    return `<section class="related-section content-section">
      <div class="section-head"><div><p class="section-kicker">Related Data</p><h2 class="section-title">${escapeHTML(title)}</h2></div>${TYPE_CONFIG[type] ? `<a class="btn secondary" href="${pageLink(type)}">Open All</a>` : ''}</div>
      <div class="cards-grid">${items.map(item => cardHTML(item, item.type || type)).join('')}</div>
    </section>`;
  }

  function getRelatedByContinent(continentId) {
    const output = {};
    for (const type of ['countries','gods','demons','heroes','rulers','leaders','beasts','landmarks']) {
      output[type] = (state.catalogs[type] || []).filter(item => item.continentId === continentId || item.id === continentId);
    }
    return output;
  }

  function getRelatedForItem(item, type) {
    const related = [];
    if (item.continentId) {
      const continent = state.catalogs.continents.find(c => c.id === item.continentId);
      if (continent) related.push(continent);
      for (const group of ['countries','gods','demons','heroes','rulers','leaders','beasts','landmarks']) {
        const found = (state.catalogs[group] || []).filter(other => other.id !== item.id && other.continentId === item.continentId).slice(0, 2);
        related.push(...found);
      }
    }
    if (item.countryId) {
      related.push(...state.catalogs.countries.filter(country => country.id === item.countryId).slice(0, 1));
    }
    return dedupe(related, entry => `${entry.type}:${entry.id}`).slice(0, 14);
  }

  function setupModal() {
    document.addEventListener('click', event => {
      const imageTrigger = event.target.closest('[data-lightbox-image]');
      if (imageTrigger) {
        event.preventDefault();
        event.stopPropagation();
        openImageLightbox(imageTrigger);
        return;
      }
      const lightboxClose = event.target.closest('[data-lightbox-close]');
      if (lightboxClose || event.target.classList?.contains('image-lightbox')) {
        event.preventDefault();
        closeImageLightbox();
        return;
      }
      const imageTab = event.target.closest('[data-image-tab]');
      if (imageTab) {
        event.preventDefault();
        switchVisualTab(imageTab);
        return;
      }

      const trigger = event.target.closest('[data-open-modal]');
      if (trigger) {
        const interactive = event.target.closest('a[href], button, input, select, textarea, summary');
        if (!interactive || event.target.closest('button[data-open-modal]')) {
          event.preventDefault();
          const type = trigger.dataset.type;
          const id = trigger.dataset.id;
          const item = (state.catalogs[type] || []).find(entity => entity.id === id);
          if (item) openModal(item, type);
          return;
        }
      }
      if (event.target.matches('[data-modal-close]') || event.target.matches('.modal-backdrop')) closeModal();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        const lightbox = document.getElementById('imageLightbox');
        if (lightbox?.classList.contains('is-open')) closeImageLightbox();
        else closeModal();
      }
      if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.card[data-open-modal]')) {
        event.preventDefault();
        const type = event.target.dataset.type;
        const id = event.target.dataset.id;
        const item = (state.catalogs[type] || []).find(entity => entity.id === id);
        if (item) openModal(item, type);
      }
    });
  }

  function openModal(item, type) {
    const backdrop = document.getElementById('entityModal');
    if (!backdrop) return;
    const config = TYPE_CONFIG[type] || { singular: type };
    const rating = ratingForItem(item, type);
    backdrop.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle" style="--accent:${safeCssColor(item.accentColor || config.accent)}">
      <div class="modal-head">
        <div>
          <p class="eyebrow">${escapeHTML(config.singular || type)} Codex</p>
          <h2 class="modal-title" id="modalTitle">${escapeHTML(item.name)}</h2>
          <p class="modal-sub">${escapeHTML(item.title || item.role || item.kind || '')}</p>
          <div class="rating-row modal-rating">${starsHTML(rating)}<span class="rating-score">${rating.toFixed(1)}/10</span></div>
        </div>
        <button class="modal-close" type="button" data-modal-close aria-label="Close modal">✕</button>
      </div>
      <div class="modal-body">
        <div class="modal-layout">
          <div>
            ${visualTabsHTML(item, type, 'modal')}
            <div class="about-pill-list mt-1">${badges(item).map(b => `<span class="pill">${b}</span>`).join('')}</div>
          </div>
          <div class="modal-content-grid">
            <div class="info-box"><h3>About</h3>${paragraphs(item.description || item.background || item.personality || 'No description available.')}</div>
            <div class="info-box"><h3>Stats</h3>${statsPanelHTML(item, type)}</div>
            <div class="info-box"><h3>System Data</h3><div class="info-kv">${modalKvs(item)}</div></div>
            ${modalInfoBox('Appearance', item.appearance || item.physicalDescription)}
            ${modalInfoBox('Abilities', item.abilities)}
            ${modalInfoBox('World Links', pick(item, ['continentName','countryName','capitalName','faction','domain','habitat','location','sacredSites','symbols']))}
            ${galleryHTML(item, type, 'modal')}
            <div class="hero-actions"><a class="btn" href="${escapeAttr(detailLink(type, item))}">Open Full Page →</a><button class="btn secondary" type="button" data-modal-close>Close</button></div>
          </div>
        </div>
      </div>
    </div>`;
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    backdrop.querySelector('[data-modal-close]')?.focus();
  }

  function closeModal() {
    const backdrop = document.getElementById('entityModal');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  function openImageLightbox(target) {
    const img = target?.matches?.('img') ? target : target?.querySelector?.('img');
    const src = img?.currentSrc || img?.src || img?.dataset?.fallbackSrc || '';
    if (!src) return;
    let box = document.getElementById('imageLightbox');
    if (!box) {
      box = document.createElement('div');
      box.id = 'imageLightbox';
      box.className = 'image-lightbox';
      box.setAttribute('aria-hidden', 'true');
      box.innerHTML = '<button class="image-lightbox-close" type="button" data-lightbox-close aria-label="Close full image">✕</button><img alt="Full size Zen Zero visual" />';
      document.body.appendChild(box);
    }
    const full = box.querySelector('img');
    full.src = src;
    full.alt = img?.alt || 'Full size Zen Zero visual';
    box.classList.add('is-open');
    box.setAttribute('aria-hidden', 'false');
    document.body.classList.add('image-open');
  }

  function closeImageLightbox() {
    const box = document.getElementById('imageLightbox');
    if (!box) return;
    box.classList.remove('is-open');
    box.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('image-open');
  }

  function setupNav() {
    const btn = document.getElementById('hamburgerBtn');
    const panel = document.getElementById('mobilePanel');
    if (!btn || !panel) return;
    const close = () => {
      btn.setAttribute('aria-expanded', 'false');
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('nav-open');
    };
    const open = () => {
      btn.setAttribute('aria-expanded', 'true');
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      document.body.classList.add('nav-open');
    };
    btn.addEventListener('click', () => btn.getAttribute('aria-expanded') === 'true' ? close() : open());
    panel.addEventListener('click', event => { if (event.target.closest('a')) close(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 1180) close(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
  }

  function setActiveNav() {
    const current = PAGE === 'hero' ? 'heroes' : PAGE.replace('-detail', 's');
    document.querySelectorAll('[data-nav]').forEach(link => {
      const target = link.dataset.nav;
      const active = target === PAGE || target === current || (PAGE === 'home' && target === 'home');
      link.classList.toggle('is-active', active);
    });
  }

  function setupSectionDropdown() {
    const main = document.querySelector('main');
    if (!main) return;
    document.querySelectorAll('[data-preview]').forEach(el => {
      const section = el.closest('section');
      if (section && !section.id) section.id = el.dataset.preview;
    });
    document.querySelector('.page-hero:not([id])')?.setAttribute('id', 'overview');
    document.querySelector('.catalog-section:not([id])')?.setAttribute('id', 'archive');
    document.querySelector('.detail-section:not([id])')?.setAttribute('id', 'codex');
    document.querySelector('.detail-hero:not([id])')?.setAttribute('id', 'overview');
    document.querySelectorAll('.detail-panel, .related-section').forEach((panel, index) => {
      if (panel.id) return;
      const heading = panel.querySelector('h2,h3');
      const text = heading?.textContent || `section-${index + 1}`;
      panel.id = `section-${slugify(text).slice(0, 42)}`;
    });

    const sectionMap = collectPageSections();
    const desktop = document.querySelector('.nav-links');
    const mobile = document.querySelector('.mobile-links');
    if (desktop && sectionMap.length && !desktop.querySelector('[data-section-dropdown]')) {
      desktop.insertAdjacentHTML('beforeend', `
        <div class="section-dropdown" data-section-dropdown>
          <button class="section-dropdown-btn" type="button" aria-expanded="false">Sections <span>▾</span></button>
          <div class="section-dropdown-menu">${sectionMap.map(link => `<a href="#${escapeAttr(link.id)}">${escapeHTML(link.label)}</a>`).join('')}</div>
        </div>`);
    }
    if (mobile && sectionMap.length && !mobile.querySelector('[data-mobile-sections]')) {
      mobile.insertAdjacentHTML('beforeend', `
        <li class="mobile-section-drop" data-mobile-sections>
          <button class="mobile-section-toggle" type="button" aria-expanded="false">Page Sections <span>▾</span></button>
          <div class="mobile-section-menu">${sectionMap.map(link => `<a href="#${escapeAttr(link.id)}">${escapeHTML(link.label)}</a>`).join('')}</div>
        </li>`);
    }
    document.querySelectorAll('.section-dropdown-btn, .mobile-section-toggle').forEach(button => {
      if (button.dataset.bound) return;
      button.dataset.bound = 'true';
      button.addEventListener('click', () => {
        const expanded = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        button.closest('[data-section-dropdown], [data-mobile-sections]')?.classList.toggle('is-open', !expanded);
      });
    });
    if (!state.sectionDropdownOutsideBound) {
      state.sectionDropdownOutsideBound = true;
      document.addEventListener('click', event => {
        if (event.target.closest('[data-section-dropdown], [data-mobile-sections]')) return;
        document.querySelectorAll('[data-section-dropdown].is-open, [data-mobile-sections].is-open').forEach(drop => {
          drop.classList.remove('is-open');
          drop.querySelector('button')?.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  function collectPageSections() {
    const sections = [];
    document.querySelectorAll('main section[id], .detail-hero[id], .detail-panel[id], .related-section[id]').forEach(section => {
      if (!section.id) return;
      if (section.id.startsWith('section-core-data')) return;
      let labelText = section.querySelector('.section-title,.page-title,.about-title,h1,h2,h3')?.textContent?.trim() || section.id;
      labelText = trimText(labelText.replace(/\s+/g, ' '), 32);
      sections.push({ id: section.id, label: labelText });
    });
    return dedupe(sections, item => item.id).slice(0, 14);
  }

  function fillGlobalCounts() {
    document.querySelectorAll('[data-count]').forEach(el => {
      const type = el.dataset.count;
      el.textContent = String(state.catalogs[type]?.length || 0);
    });
  }

  function setPageHero(title, kicker, desc) {
    setText('pageTitle', title);
    setText('pageKicker', kicker);
    setText('pageDesc', desc);
  }

  function setupReveal() {
    const items = document.querySelectorAll('.content-section, .about-section, .detail-panel, .card');
    if (!('IntersectionObserver' in window)) {
      items.forEach(item => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .08 });
    items.forEach(item => observer.observe(item));
  }

  function setLoading(isLoading) {
    const screen = document.getElementById('loadingScreen');
    if (PAGE !== 'home') {
      clearInterval(state.loadingTimer);
      clearInterval(state.loadingQuoteTimer);
      document.body.classList.remove('loading-open');
      if (screen) {
        screen.classList.add('is-hidden');
        screen.setAttribute('aria-hidden', 'true');
      }
      return Promise.resolve();
    }
    if (!screen) return Promise.resolve();
    if (isLoading) {
      if (shouldSkipHomeLoader()) {
        state.skipLoadingExperience = true;
        clearInterval(state.loadingTimer);
        clearInterval(state.loadingQuoteTimer);
        document.body.classList.remove('loading-open');
        screen.classList.add('is-hidden');
        screen.setAttribute('aria-hidden', 'true');
        return Promise.resolve();
      }
      state.skipLoadingExperience = false;
      startLoadingExperience(screen);
      return Promise.resolve();
    }
    if (state.skipLoadingExperience) {
      document.body.classList.remove('loading-open');
      screen.classList.add('is-hidden');
      screen.setAttribute('aria-hidden', 'true');
      return Promise.resolve();
    }
    return finishLoadingExperience(screen);
  }

  function shouldSkipHomeLoader() {
    try {
      const last = Number(sessionStorage.getItem(HOME_LOADER_SESSION_KEY) || 0);
      return last > 0 && Date.now() - last < HOME_LOADER_TTL_MS;
    } catch (error) {
      return false;
    }
  }

  function rememberHomeLoaderSeen() {
    try { sessionStorage.setItem(HOME_LOADER_SESSION_KEY, String(Date.now())); } catch (error) { /* ignore private-mode storage errors */ }
  }

  function startLoadingExperience(screen) {
    clearInterval(state.loadingTimer);
    clearInterval(state.loadingQuoteTimer);
    state.loaderStartedAt = performance.now();
    state.loadingProgress = 0;
    state.loadingQuoteIndex = 0;
    document.body.classList.add('loading-open');
    screen.classList.remove('is-hidden', 'is-sealing');
    screen.setAttribute('aria-hidden', 'false');
    setLoaderProgress(0);
    setLoaderQuote(0);
    state.loadingTimer = setInterval(() => {
      const elapsed = performance.now() - (state.loaderStartedAt || performance.now());
      const timeRatio = Math.min(.94, elapsed / HOME_LOADER_MIN_MS);
      const pulse = Math.sin(elapsed / 520) * 1.7;
      const next = Math.min(96, Math.max(state.loadingProgress || 0, timeRatio * 96 + pulse));
      setLoaderProgress(next);
    }, 180);
    state.loadingQuoteTimer = setInterval(() => {
      const quotes = state.loadingQuotes?.length ? state.loadingQuotes : DEFAULT_LOADING_QUOTES;
      setLoaderQuote(((state.loadingQuoteIndex || 0) + 1) % quotes.length);
    }, 1650);
  }

  function finishLoadingExperience(screen) {
    const elapsed = performance.now() - (state.loaderStartedAt || performance.now());
    const remaining = Math.max(0, HOME_LOADER_MIN_MS - elapsed);
    return new Promise(resolve => {
      setTimeout(() => {
        clearInterval(state.loadingTimer);
        clearInterval(state.loadingQuoteTimer);
        screen.classList.add('is-sealing');
        setLoaderProgress(100);
        setLoaderQuote(((state.loadingQuoteIndex || 0) + 1) % (state.loadingQuotes?.length || DEFAULT_LOADING_QUOTES.length));
        setTimeout(() => {
          rememberHomeLoaderSeen();
          screen.classList.add('is-hidden');
          screen.setAttribute('aria-hidden', 'true');
          document.body.classList.remove('loading-open');
          resolve();
        }, 880);
      }, remaining);
    });
  }

  function setLoaderProgress(value) {
    state.loadingProgress = value;
    const fill = document.getElementById('loadingBarFill');
    const percent = document.getElementById('loadingPercent');
    const clean = Math.max(0, Math.min(100, Math.round(value)));
    if (fill) fill.style.width = `${clean}%`;
    if (percent) percent.textContent = `${clean}%`;
  }

  function setLoaderQuote(index = 0) {
    const box = document.getElementById('loadingQuote');
    if (!box) return;
    const quotes = state.loadingQuotes?.length ? state.loadingQuotes : DEFAULT_LOADING_QUOTES;
    const item = quotes[index % quotes.length] || DEFAULT_LOADING_QUOTES[0];
    state.loadingQuoteIndex = index % quotes.length;
    box.classList.remove('is-changing');
    void box.offsetWidth;
    box.innerHTML = `<p>“${escapeHTML(trimText(item.quote, 150))}”</p><span class="quote-source">— ${escapeHTML(item.source || 'Zen Zero')}</span>`;
    box.classList.add('is-changing');
  }

  function buildLoadingQuotes() {
    const pools = ['heroes', 'rulers', 'beasts', 'gods', 'demons'];
    const quotes = [];
    pools.forEach(type => {
      asArray(state.catalogs[type]).slice(0, 12).forEach(item => {
        const quote = firstString(
          item.quote,
          item.standoutFeature,
          item.personality,
          item.domain,
          item.background,
          item.backstory,
          item.description,
          item.abilities?.ultimate?.name,
          item.abilities?.specialMove?.name,
          item.abilities?.passive?.name
        );
        if (quote) quotes.push({ quote, source: `${item.name} · ${TYPE_CONFIG[type]?.singular || type}` });
      });
    });
    return [...DEFAULT_LOADING_QUOTES, ...quotes].slice(0, 48);
  }

  function renderFatalError(error) {
    const main = document.querySelector('main') || document.body;
    main.innerHTML = `<section class="detail-section"><div class="detail-shell"><div class="empty-state"><h1>Project data could not load.</h1><p>${escapeHTML(error.message)}</p><p>Use a local server from the project folder: <code>python -m http.server 8000</code></p></div></div></section>`;
  }

  function detailPanel(title, value) {
    if (!value || (typeof value === 'object' && Object.keys(value).length === 0)) return '';
    return `<section class="detail-panel mt-1"><h2>${escapeHTML(title)}</h2>${renderValue(value)}</section>`;
  }

  function modalInfoBox(title, value) {
    if (!value || (typeof value === 'object' && Object.keys(value).length === 0)) return '';
    return `<div class="info-box"><h3>${escapeHTML(title)}</h3>${renderValue(value)}</div>`;
  }

  function renderValue(value) {
    if (typeof value === 'string' || typeof value === 'number') return paragraphs(String(value));
    if (Array.isArray(value)) {
      if (!value.length) return '';
      if (value.every(v => typeof v !== 'object')) return `<div class="about-pill-list">${value.map(v => `<span class="pill">${escapeHTML(String(v))}</span>`).join('')}</div>`;
      return `<div class="nested">${value.slice(0, 12).map((v, i) => `<details ${i < 2 ? 'open' : ''}><summary>${escapeHTML(v.name || v.title || v.type || `Entry ${i + 1}`)}</summary>${renderValue(v)}</details>`).join('')}</div>`;
    }
    if (typeof value === 'object') {
      return `<div class="nested">${Object.entries(value).filter(([k]) => !['images','image','searchText'].includes(k)).slice(0, 30).map(([key, val]) => {
        if (val == null || val === '') return '';
        if (typeof val === 'object') return `<details><summary>${label(key)}</summary>${renderValue(val)}</details>`;
        return `<div class="kv"><span>${label(key)}</span><strong>${escapeHTML(String(val))}</strong></div>`;
      }).join('')}</div>`;
    }
    return '';
  }

  function themeClassFor(item, type = item.type) {
    const id = guessContinentId(item, type);
    return id ? `theme-${id}` : 'theme-zenzero';
  }

  function clipClassFor(item, type = item.type) {
    const typeKey = slugify(type || item?.type || 'entity');
    return `clip-${typeKey}`;
  }

  function imagePathsHTML(item) {
    const paths = collectImagePaths(item).slice(0, 24);
    if (!paths.length) return '<p class="text-muted">No planned image paths found for this item.</p>';
    return `<div class="path-list">${paths.map(path => `<code>${escapeHTML(path)}</code>`).join('')}</div>`;
  }

  function cardMediaHTML(item, type) {
    const variant = getVisualVariants(item, type, 'card')[0];
    const src = variant?.path ? assetUrl(variant.path) : '';
    const fallbackSrc = variant?.fallbackPath ? assetUrl(variant.fallbackPath) : '';
    return `<div class="card-media ${src ? 'has-image' : 'image-missing'}" data-initial="${escapeAttr(initial(item.name))}">
      ${src ? `<img class="card-image" src="${escapeAttr(src)}" data-fallback-src="${escapeAttr(fallbackSrc)}" alt="${escapeAttr(item.name)} ${escapeAttr(variant.label)} image" loading="lazy" onload="this.parentElement.classList.remove('image-missing')" onerror="const fb=this.dataset.fallbackSrc;if(fb && this.src!==fb){this.src=fb;this.parentElement.classList.remove('image-missing');}else{this.parentElement.classList.add('image-missing')}" />` : ''}
      <span class="card-initial" aria-hidden="true">${escapeHTML(initial(item.name))}</span>
      <span class="card-image-label">${escapeHTML(variant?.label || 'Visual')}</span>
    </div>`;
  }

  function visualTabsHTML(item, type, mode = 'detail') {
    const variants = getVisualVariants(item, type, mode);
    const active = variants[0];
    const src = active?.path ? assetUrl(active.path) : '';
    const fallbackSrc = active?.fallbackPath ? assetUrl(active.fallbackPath) : '';
    return `<div class="visual-tabs visual-tabs-${escapeAttr(mode)} ${escapeAttr(themeClassFor(item, type))}" data-visual-tabs>
      <div class="visual-stage ${src ? '' : 'image-missing'} ${escapeAttr(themeClassFor(item, type))}" style="--accent:${safeCssColor(item.accentColor || TYPE_CONFIG[type]?.accent)}" data-lightbox-image>
        ${src ? `<img src="${escapeAttr(src)}" data-fallback-src="${escapeAttr(fallbackSrc)}" alt="${escapeAttr(item.name)} ${escapeAttr(active.label)} visual" loading="lazy" data-visual-img data-lightbox-image onload="this.parentElement.classList.remove('image-missing')" onerror="const fb=this.dataset.fallbackSrc;if(fb && this.src!==fb){this.src=fb;this.parentElement.classList.remove('image-missing');}else{this.parentElement.classList.add('image-missing')}" />` : ''}
        <div class="visual-fallback" aria-hidden="true"><strong>${escapeHTML(initial(item.name))}</strong><span>${escapeHTML(item.name || 'Zen Zero')}</span></div>
      </div>
      ${variants.length > 1 ? `<div class="visual-tab-list" role="tablist" aria-label="Image style variants">
        ${variants.map((variant, index) => `<button class="visual-tab ${index === 0 ? 'is-active' : ''}" type="button" data-image-tab data-image-src="${escapeAttr(assetUrl(variant.path))}" data-fallback-src="${escapeAttr(assetUrl(variant.fallbackPath || variant.path))}" data-image-label="${escapeAttr(variant.label)}" role="tab" aria-selected="${index === 0 ? 'true' : 'false'}">${escapeHTML(variant.label)}</button>`).join('')}
      </div>` : ''}
    </div>`;
  }

  function switchVisualTab(button) {
    const wrapper = button.closest('[data-visual-tabs]');
    if (!wrapper) return;
    wrapper.querySelectorAll('[data-image-tab]').forEach(tab => {
      const active = tab === button;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const stage = wrapper.querySelector('.visual-stage');
    const img = wrapper.querySelector('[data-visual-img]');
    if (stage) stage.classList.remove('image-missing');
    if (img) {
      img.alt = `${button.dataset.imageLabel || 'Selected'} visual`;
      if (button.dataset.fallbackSrc) img.dataset.fallbackSrc = button.dataset.fallbackSrc;
      img.src = button.dataset.imageSrc || '';
    }
  }

  function normalizeAssetPath(path) {
    if (!path) return '';
    let clean = String(path).replace(/\\/g, '/');
    const idx = clean.indexOf('assets/');
    if (idx >= 0) clean = clean.slice(idx);
    clean = clean.replace(/^\.\//, '').replace(/^\/+/, '');
    while (clean.startsWith('../')) clean = clean.slice(3);
    return clean;
  }

  function fallbackBundleFor(item, type) {
    const continentId = guessContinentId(item, type);
    const continentBundle = CONTINENT_FALLBACKS[continentId] || {};
    const isCharacter = CHARACTER_TYPES.has(type);
    return {
      wide: continentBundle.wide || (isCharacter ? GLOBAL_FALLBACKS.characterWide : GLOBAL_FALLBACKS.wide),
      square: continentBundle.square || (isCharacter ? GLOBAL_FALLBACKS.characterSquare : GLOBAL_FALLBACKS.square),
      portrait: continentBundle.portrait || (isCharacter ? GLOBAL_FALLBACKS.characterPortrait : GLOBAL_FALLBACKS.portrait),
      map: continentBundle.map || continentBundle.square || GLOBAL_FALLBACKS.square
    };
  }

  function guessContinentId(item, type) {
    return slugify(item?.continentId || item?.continentName || (type === 'continents' ? item?.id || item?.name : '') || '');
  }

  function fallbackPathForVariant(item, type, mode = 'detail', key = '') {
    const bundle = fallbackBundleFor(item, type);
    if (mode === 'card') return bundle.square;
    if (key === 'map' || key === 'continentMap' || key === 'emblem' || key === 'icon' || key === 'thumbnail' || key === 'cover') return bundle.map || bundle.square;
    if (mode === 'modal' || key === 'portrait') return bundle.portrait;
    if (key === 'pixel' || key === 'nineties' || key === '90s') return bundle.square;
    return bundle.wide;
  }

  function fallbackVariantsFor(item, type, mode = 'detail') {
    const bundle = fallbackBundleFor(item, type);
    if (mode === 'card') {
      return [{ key: 'fallback-square', label: 'Fallback', path: bundle.square, fallbackPath: bundle.square, displayPath: bundle.square, isFallback: true }];
    }
    if (CHARACTER_TYPES.has(type)) {
      const synthetic = synthesizeImageVariants(item, type);
      const byKey = Object.fromEntries(synthetic.map(v => [v.key, v]));
      return [
        { key: 'real', label: 'Real', path: byKey.real?.path || bundle.portrait, fallbackPath: bundle.portrait, displayPath: byKey.real?.path || bundle.portrait, isFallback: true },
        { key: 'anime', label: 'Anime', path: byKey.anime?.path || bundle.portrait, fallbackPath: bundle.portrait, displayPath: byKey.anime?.path || bundle.portrait, isFallback: true },
        { key: 'nineties', label: '90s', path: byKey.nineties?.path || bundle.square, fallbackPath: bundle.square, displayPath: byKey.nineties?.path || bundle.square, isFallback: true },
        { key: 'pixel', label: 'Pixel', path: byKey.pixel?.path || bundle.square, fallbackPath: bundle.square, displayPath: byKey.pixel?.path || bundle.square, isFallback: true },
        { key: 'fallback-wide', label: 'Wide Poster', path: bundle.wide, fallbackPath: bundle.wide, displayPath: bundle.wide, isFallback: true }
      ];
    }
    return dedupe([
      { key: 'fallback-wide', label: 'Wide Poster', path: bundle.wide, fallbackPath: bundle.wide, displayPath: bundle.wide, isFallback: true },
      { key: 'fallback-square', label: 'Square Poster', path: bundle.square, fallbackPath: bundle.square, displayPath: bundle.square, isFallback: true },
      { key: 'fallback-portrait', label: 'Portrait Poster', path: bundle.portrait, fallbackPath: bundle.portrait, displayPath: bundle.portrait, isFallback: true },
      { key: 'fallback-map', label: 'Map Poster', path: bundle.map, fallbackPath: bundle.map, displayPath: bundle.map, isFallback: true }
    ], variant => variant.path);
  }

  function getVisualVariants(item, type, mode = 'detail') {
    const images = item.images && typeof item.images === 'object' ? item.images : {};
    const desired = [
      ['real', 'Real'],
      ['anime', 'Anime'],
      ['animated', 'Anime'],
      ['nineties', '90s'],
      ['90s', '90s'],
      ['pixel', 'Pixel'],
      ['default', 'Default'],
      ['portrait', 'Portrait'],
      ['cover', 'Cover'],
      ['banner', 'Banner'],
      ['icon', 'Icon'],
      ['map', 'Map'],
      ['continentMap', 'Continent Map'],
      ['emblem', 'Emblem'],
      ['symbol', 'Symbol'],
      ['thumbnail', 'Thumbnail']
    ];
    const out = [];
    const addVariant = (key, labelText, path, fallbackKey = key, isFallback = false) => {
      if (!path) return;
      out.push({
        key,
        label: labelText,
        path: normalizeAssetPath(path),
        displayPath: path,
        fallbackPath: fallbackPathForVariant(item, type, mode, fallbackKey),
        isFallback
      });
    };
    desired.forEach(([key, labelText]) => {
      if (typeof images[key] === 'string') addVariant(key, labelText, images[key]);
    });
    if (typeof item.image === 'string') addVariant('image', 'Image', item.image, 'image');

    if (mode === 'card') {
      const preferred = out.find(v => ['icon','thumbnail','cover','portrait','default','image','real','anime'].includes(v.key));
      if (preferred) {
        preferred.fallbackPath = fallbackPathForVariant(item, type, 'card', preferred.key);
        return [preferred];
      }
      return fallbackVariantsFor(item, type, 'card');
    }

    if (CHARACTER_TYPES.has(type)) {
      const synthetic = synthesizeImageVariants(item, type);
      const required = [
        ['real', 'Real'],
        ['anime', 'Anime'],
        ['nineties', '90s'],
        ['pixel', 'Pixel']
      ];
      required.forEach(([key, labelText]) => {
        const present = out.some(v => v.key === key || (key === 'anime' && v.key === 'animated') || (key === 'nineties' && v.key === '90s'));
        if (!present) {
          const planned = synthetic.find(v => v.key === key);
          if (planned) addVariant(key, labelText, planned.path, key, true);
        }
      });
    }

    if (!out.length) return fallbackVariantsFor(item, type, mode).slice(0, 10);
    // If a non-character has only one JSON path, still give square/portrait/map fallback tabs for exploration.
    if (!CHARACTER_TYPES.has(type)) {
      fallbackVariantsFor(item, type, mode).forEach(v => {
        if (!out.some(existing => normalizeAssetPath(existing.path) === normalizeAssetPath(v.path))) out.push(v);
      });
    }
    return dedupe(out, v => `${v.key}:${normalizeAssetPath(v.path)}`).slice(0, 10);
  }

  function galleryHTML(item, type, mode = 'detail') {
    const gallery = getGalleryPaths(item, type);
    if (!gallery.length) return '';
    const tag = mode === 'modal' ? 'div' : 'section';
    const klass = mode === 'modal' ? 'info-box modal-gallery-box' : 'detail-panel mt-1';
    return `<${tag} class="${klass}"><h${mode === 'modal' ? '3' : '2'}>Gallery</h${mode === 'modal' ? '3' : '2'}>
      <div class="gallery-grid ${mode === 'modal' ? 'gallery-grid-compact' : ''}">
        ${gallery.map((path, index) => { const fallbackPath = galleryFallbackPath(item, type, index); return `<figure class="gallery-card" style="--accent:${safeCssColor(item.accentColor || TYPE_CONFIG[type]?.accent)}">
          <img src="${escapeAttr(assetUrl(path))}" data-lightbox-image data-fallback-src="${escapeAttr(assetUrl(fallbackPath))}" alt="${escapeAttr(item.name)} gallery image ${index + 1}" loading="lazy" onload="this.parentElement.classList.remove('image-missing')" onerror="const fb=this.dataset.fallbackSrc;if(fb && this.src!==fb){this.src=fb;this.parentElement.classList.remove('image-missing');}else{this.parentElement.classList.add('image-missing')}" />
          <figcaption>Gallery ${String(index + 1).padStart(2, '0')}</figcaption>
          <code>${escapeHTML(path)}</code>
        </figure>`; }).join('')}
      </div></${tag}>`;
  }

  function galleryFallbackPath(item, type, index = 0) {
    const bundle = fallbackBundleFor(item, type);
    return [bundle.wide, bundle.square, bundle.portrait][index % 3];
  }

  function getGalleryPaths(item, type) {
    const images = item.images && typeof item.images === 'object' ? item.images : {};
    let gallery = Array.isArray(images.gallery) ? images.gallery.filter(v => typeof v === 'string') : [];
    if (!gallery.length) {
      const bundle = fallbackBundleFor(item, type);
      gallery = [bundle.wide, bundle.square, bundle.portrait, bundle.map].filter(Boolean);
    }
    return unique(gallery).slice(0, 8);
  }

  function collectImagePaths(item) {
    const out = [];
    const walk = value => {
      if (!value) return;
      if (typeof value === 'string') {
        if (/\.(png|jpe?g|webp|gif|svg)$/i.test(value) || value.includes('assets/images')) out.push(value);
        return;
      }
      if (Array.isArray(value)) return value.forEach(walk);
      if (typeof value === 'object') Object.entries(value).forEach(([key, val]) => {
        if (key.toLowerCase().includes('image') || key === 'images' || key === 'gallery' || key === 'icon' || key === 'cover' || key === 'banner' || key === 'assetRoot' || key === 'map' || key === 'default' || key === 'real' || key === 'anime' || key === 'nineties' || key === 'pixel') walk(val);
      });
    };
    walk(item.images || item.image || item);
    if (!out.length) synthesizeImageVariants(item, item.type).forEach(v => out.push(v.path));
    return unique(out);
  }

  function synthesizeImageVariants(item, type = item.type || 'entities') {
    const continent = item.continentId || slugify(item.continentName || 'world');
    const baseType = (type || 'entities').replace(/s$/, '');
    const slug = slugify(item.name || item.id || 'unknown');
    const base = `assets/images/zenZero/${continent}/${baseType}s/${slug}`;
    return [
      { key: 'real', label: 'Real', path: `${base}/real.png` },
      { key: 'anime', label: 'Anime', path: `${base}/anime.png` },
      { key: 'nineties', label: '90s', path: `${base}/90s.png` },
      { key: 'pixel', label: 'Pixel', path: `${base}/pixel.png` },
      { key: 'gallery01', label: 'Gallery 01', path: `${base}/gallery/01.png` },
      { key: 'gallery02', label: 'Gallery 02', path: `${base}/gallery/02.png` },
      { key: 'gallery03', label: 'Gallery 03', path: `${base}/gallery/03.png` }
    ];
  }

  function assetUrl(path) {
    if (!path) return '';
    if (/^(https?:)?\/\//.test(path) || path.startsWith('data:') || path.startsWith('blob:')) return path;
    return `${ROOT}${String(path).replace(/^\.\//, '').replace(/^\/+/,'')}`;
  }

  function statsPanelHTML(item, type = item.type) {
    const stats = statsForItem(item, type);
    const entries = Object.entries(stats);
    if (!entries.length) return '<p class="text-muted">No stats available.</p>';
    return `<div class="stat-bars">${entries.map(([key, value], index) => {
      const percent = Math.max(0, Math.min(100, Math.round(value)));
      return `<div class="stat-bar" style="--stat:${percent}%;--delay:${index * 70}ms">
        <div class="stat-bar-head"><span>${escapeHTML(key)}</span><strong>${percent}</strong></div>
        <div class="stat-track"><span class="stat-fill"></span></div>
      </div>`;
    }).join('')}</div>`;
  }

  function statsForItem(item, type = item.type) {
    const raw = item.stats;
    if (raw && typeof raw === 'object') {
      const values = Object.values(raw).filter(v => typeof v === 'number');
      const max = values.length ? Math.max(...values) : 100;
      const scale = max <= 15 ? 100 / 15 : max <= 20 ? 5 : max <= 100 ? 1 : 100 / max;
      return Object.fromEntries(Object.entries(raw).filter(([,v]) => typeof v === 'number').map(([k, v]) => [k, Math.round(v * scale)]));
    }
    const rating = ratingForItem(item, type);
    const base = rating * 9;
    const seed = hashNumber(`${item.name}-${item.rank}-${item.level}-${type}`);
    const vary = n => Math.max(8, Math.min(100, Math.round(base + ((seed >> n) % 19) - 7)));
    const typeBias = {
      gods: { HP: 8, MP: 14, STR: 4, INT: 10, AGI: 2, END: 8, ZEN: 16, ELE: 12 },
      demons: { HP: 10, MP: 8, STR: 10, INT: 4, AGI: 6, END: 10, ZEN: 8, ELE: 14 },
      rulers: { HP: 7, MP: 4, STR: 6, INT: 14, AGI: 3, END: 8, ZEN: 10, ELE: 6 },
      heroes: { HP: 6, MP: 5, STR: 8, INT: 6, AGI: 10, END: 7, ZEN: 8, ELE: 7 },
      beasts: { HP: 12, MP: -2, STR: 12, INT: -4, AGI: 8, END: 12, ZEN: 2, ELE: 6 },
      leaders: { HP: 8, MP: 2, STR: 9, INT: 9, AGI: 5, END: 9, ZEN: 6, ELE: 5 }
    }[type] || { HP: 5, MP: 5, STR: 5, INT: 5, AGI: 5, END: 5, ZEN: 5, ELE: 5 };
    return Object.fromEntries(['HP','MP','STR','INT','AGI','END','ZEN','ELE'].map((key, index) => [key, Math.max(5, Math.min(100, vary(index + 1) + (typeBias[key] || 0)))]));
  }

  function ratingForItem(item, type = item.type) {
    const rankScore = rankPowerScore(item.rank);
    const level = Number(item.level || 0);
    const levelBoost = level ? Math.min(1.1, Math.log10(level + 1) / 2.6) : 0;
    const typeBoost = { gods: .9, demons: .85, rulers: .35, heroes: .15, beasts: 0, continents: .75, countries: .25, landmarks: .05 }[type] || 0;
    const countBoost = (Number(item.heroCount || 0) + Number(item.countryCount || 0) + Number(item.bestiaryCreatureCount || 0)) ? .45 : 0;
    return Math.max(0, Math.min(10, rankScore + levelBoost + typeBoost + countBoost));
  }

  function rankPowerScore(rank) {
    if (!rank) return 4.8;
    const order = ['F-','F','F+','E-','E','E+','D-','D','D+','C-','C','C+','B-','B','B+','A-','A','A+','S-','S','S+','SS-','SS','SS+','SSS-','SSS','SSS+','X+','X','X-'];
    const index = order.indexOf(String(rank).toUpperCase());
    if (index < 0) return 5.2;
    return 1 + (index / (order.length - 1)) * 8.6;
  }

  function starsHTML(rating) {
    const tier = rating >= 7.8 ? 'gold' : rating >= 5.2 ? 'silver' : 'bronze';
    const stars = Array.from({ length: 10 }, (_, i) => {
      const diff = rating - i;
      return diff >= .85 ? '★' : diff >= .35 ? '⯪' : '☆';
    }).join('');
    return `<span class="stars stars-${tier}" aria-label="Rating ${rating.toFixed(1)} out of 10">${stars}</span>`;
  }

  function hashNumber(value) {
    let h = 2166136261;
    for (const char of String(value)) {
      h ^= char.charCodeAt(0);
      h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
    }
    return Math.abs(h >>> 0);
  }

  function modalKvs(item) {
    const keys = ['continentName','countryName','rank','level','race','gender','age','apparentAge','kind','role','domain','classification','species','elementalAffinity','temperament','habitat'];
    return keys.map(key => item[key] ? `<div class="kv"><span>${label(key)}</span><strong>${escapeHTML(String(item[key]))}</strong></div>` : '').join('') || '<p class="text-muted">No system data available.</p>';
  }

  function kvList(item, keys) {
    const rows = keys.filter(key => item[key] != null && item[key] !== '').map(key => `<li><strong>${label(key)}</strong><span>${escapeHTML(String(item[key]))}</span></li>`);
    return rows.length ? `<ul class="detail-list">${rows.join('')}</ul>` : '<p class="text-muted">No indexed values found.</p>';
  }

  function paragraphs(text) {
    if (!text) return '';
    return String(text).split(/\n{2,}|\r?\n/).filter(Boolean).slice(0, 8).map(p => `<p>${escapeHTML(p)}</p>`).join('');
  }

  function renderStatsPills() {
    const entries = [
      ['Continents', state.catalogs.continents.length],
      ['Countries', state.catalogs.countries.length],
      ['Gods', state.catalogs.gods.length],
      ['Demons', state.catalogs.demons.length],
      ['Heroes', state.catalogs.heroes.length],
      ['Rulers', state.catalogs.rulers.length],
      ['Beasts', state.catalogs.beasts.length],
      ['Landmarks', state.catalogs.landmarks.length]
    ];
    return entries.map(([name, count]) => `<span class="pill"><strong>${count}</strong> ${name}</span>`).join('');
  }

  function statBox(labelText, value) {
    return `<div class="stat-box"><span class="stat-number">${value}</span><span class="stat-label">${labelText}</span></div>`;
  }

  function badges(item) {
    const out = [];
    if (item.continentName) out.push(escapeHTML(item.continentName));
    if (item.countryName) out.push(escapeHTML(trimText(item.countryName, 30)));
    if (item.rank) out.push(`Rank <strong>${escapeHTML(item.rank)}</strong>`);
    if (item.level) out.push(`Lv <strong>${escapeHTML(item.level)}</strong>`);
    if (item.race) out.push(escapeHTML(trimText(item.race, 36)));
    if (item.kind) out.push(escapeHTML(trimText(displayKind(item), 34)));
    if (item.countryCount) out.push(`<strong>${escapeHTML(String(item.countryCount))}</strong> Countries`);
    if (item.heroCount) out.push(`<strong>${escapeHTML(String(item.heroCount))}</strong> Heroes`);
    return unique(out).slice(0, 7);
  }

  function displayKind(item) {
    return firstString(item.kind, item.type, item.classification, item.role, item.species, TYPE_CONFIG[item.type]?.singular || 'Entry');
  }

  function pageLink(type) {
    const table = {
      home: `${ROOT}index.html`,
      continents: `${PAGE_DIR}continents.html`,
      countries: `${PAGE_DIR}countries.html`,
      gods: `${PAGE_DIR}gods.html`,
      demons: `${PAGE_DIR}demons.html`,
      hero: `${PAGE_DIR}hero.html`,
      heroes: `${PAGE_DIR}heroes.html`,
      rulers: `${PAGE_DIR}rulers.html`,
      beasts: `${PAGE_DIR}beasts.html`,
      landmarks: `${PAGE_DIR}continents.html`
    };
    return table[type] || `${PAGE_DIR}${type}.html`;
  }

  function detailLink(type, item) {
    if (type === 'continents') return `${PAGE_DIR}continent.html?id=${encodeURIComponent(item.id)}`;
    return `${PAGE_DIR}entity.html?type=${encodeURIComponent(type)}&id=${encodeURIComponent(item.id)}`;
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text || '';
  }

  function asArray(value) {
    if (!value) return [];
    if (Array.isArray(value)) return value;
    if (typeof value === 'object') {
      if ('name' in value || 'id' in value || 'description' in value) return [value];
      return Object.values(value);
    }
    return [value];
  }

  function mergeById(primary, secondary) {
    const map = new Map();
    secondary.forEach(item => map.set(item.id, item));
    primary.forEach(item => map.set(item.id, { ...(map.get(item.id) || {}), ...item }));
    return [...map.values()];
  }

  function dedupe(items, fn = x => x) {
    const seen = new Set();
    return items.filter(item => {
      const key = fn(item);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function unique(items) { return [...new Set(items.filter(v => v != null && v !== ''))]; }

  function pick(obj, keys) {
    const out = {};
    keys.forEach(key => { if (obj[key] != null && obj[key] !== '') out[key] = obj[key]; });
    return out;
  }

  function firstString(...values) {
    for (const value of values) {
      if (typeof value === 'string' && value.trim()) return value.trim();
      if (typeof value === 'number') return String(value);
    }
    return '';
  }

  function makeSearchText(item) {
    const parts = [];
    ['name','title','subtitle','role','kind','rank','level','race','continentName','countryName','domain','faction','classification','species','elementalAffinity','temperament','habitat','description','background','personality'].forEach(key => {
      if (item[key]) parts.push(String(item[key]));
    });
    return parts.join(' ').toLowerCase();
  }

  function label(key) {
    return String(key).replace(/([A-Z])/g, ' $1').replace(/[_-]+/g, ' ').replace(/^./, s => s.toUpperCase());
  }

  function slugify(value) {
    return String(value || 'unknown').toLowerCase().replace(/['"]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'unknown';
  }

  function initial(value) {
    const words = String(value || 'Z').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return 'Z';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  function trimText(value, max = 120) {
    const text = String(value || '').replace(/\s+/g, ' ').trim();
    return text.length > max ? `${text.slice(0, max - 1).trim()}…` : text;
  }

  function safeCssColor(value) {
    const color = String(value || '#d8b760').trim();
    return /^#[0-9a-f]{3,8}$/i.test(color) || /^rgba?\(/i.test(color) || /^[a-z]+$/i.test(color) ? color : '#d8b760';
  }

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  }

  function escapeAttr(value) { return escapeHTML(value).replace(/`/g, '&#96;'); }

  function rankSort(a, b) {
    const order = ['F-','F','F+','E-','E','E+','D-','D','D+','C-','C','C+','B-','B','B+','A-','A','A+','S-','S','S+','SS-','SS','SS+','SSS-','SSS','SSS+','X-','X','X+'];
    const ai = order.indexOf(a), bi = order.indexOf(b);
    if (ai === -1 && bi === -1) return String(a).localeCompare(String(b));
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  }

  function debounce(fn, wait) {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => fn(...args), wait);
    };
  }
})();
