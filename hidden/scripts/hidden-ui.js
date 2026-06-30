/* ============================================================
   HIDDEN-UI.JS — premium hidden continent pages, catalogs, modal, gacha
   ============================================================ */
(() => {
  'use strict';
  const Auth = window.ZenHiddenAuth;
  const Data = window.ZenHiddenData;
  const state = {
    realm: null,
    bundle: null,
    activeType: 'continents',
    q: '', continent: 'all', country: 'all', region: 'all', rank: 'all', kind: 'all', sort: 'name',
    visible: 48,
    lastDraw: null
  };
  const CATALOG_TYPES = ['all','continents','regions','countries','gods','demons','heroes','rulers','leaders','beasts','landmarks','cults'];

  document.addEventListener('DOMContentLoaded', init);

  async function init() {
    Auth?.setupBasicMobileNav();
    setupModalEvents();
    setupSectionDropdown();
    setupAdvancedInteractions();
    highlightHiddenNav();
    const page = document.body.dataset.hiddenPage || 'index';
    if (page === 'index') return renderHiddenIndex();
    const params = new URLSearchParams(location.search);
    state.realm = document.body.dataset.realm || params.get('realm') || 'hidden5';
    state.activeType = document.body.dataset.catalogType || params.get('type') || 'continents';
    if (!Auth.isUnlocked(state.realm)) {
      renderGate(state.realm);
      return;
    }
    await loadAndRender(page);
  }

  function renderHiddenIndex() {
    const host = document.querySelector('[data-hidden-index]');
    if (!host) return;
    const sUnlocked = Auth.isUnlocked('swnargah');
    const hUnlocked = Auth.isUnlocked('hidden5');
    host.innerHTML = `
      <div class="hidden-realm-grid">
        ${realmCard('swnargah', 'Swnargah', 'The Hidden Heaven-Hell Continent', 'Mercy and punishment, gods and demons, heaven and hell in one vertical verdict realm.', sUnlocked, 'swnargah.html')}
        ${realmCard('hidden5', 'Five Hidden Continents', 'Gekos · Hinde · Sawisteria · Chicofuka · Neplos', 'Five premium continents inspired by civic myth, divine epics, spirit Japan, Buddhist heavens, and Nepal legend.', hUnlocked, 'five-hidden.html')}
      </div>
      <section class="hidden-panel" id="premium-pages">
        <p class="hidden-eyebrow">Premium Archives</p>
        <h2>Direct Hidden Catalog Pages</h2>
        <p>After unlocking a realm, open every hidden type as its own page. Add <code>?realm=swnargah</code> or <code>?realm=hidden5</code> to switch the archive.</p>
        <div class="hidden-link-grid">
          ${CATALOG_TYPES.map(type => `<a href="${type === 'all' ? 'all.html' : `${type}.html`}?realm=hidden5"><span>${Data.TYPE_CONFIG[type].icon}</span>${Data.TYPE_CONFIG[type].label}</a>`).join('')}
          <a href="gacha.html?realm=hidden5"><span>✺</span>Hidden Gacha</a>
        </div>
      </section>`;
    setupArchiveSections();
  }

  function realmCard(realm, title, subtitle, desc, unlocked, link) {
    const cls = realm === 'swnargah' ? 'hidden-realm-swnargah' : 'hidden-realm-gekos';
    const accent = realm === 'swnargah' ? '#f2b84b' : '#a875ff';
    return `<article class="hidden-realm-card ${cls}" style="--accent:${accent}">
      <span class="hidden-status-pill">${unlocked ? 'Unlocked' : 'Premium Locked'}</span>
      <p class="hidden-eyebrow">Mystery Gate</p>
      <h2>${escapeHTML(title)}</h2>
      <p><strong>${escapeHTML(subtitle)}</strong></p>
      <p>${escapeHTML(desc)}</p>
      <div class="hidden-actions">
        <a class="btn" href="${escapeAttr(link)}">${unlocked ? 'Enter Realm →' : 'Unlock Realm →'}</a>
        <span class="pill">Oath-key required</span>
      </div>
    </article>`;
  }

  function renderGate(realm) {
    const gate = document.querySelector('[data-premium-gate]');
    const app = document.querySelector('[data-hidden-app]');
    if (app) app.hidden = true;
    if (!gate) return;
    const label = Auth.REALM_LABELS[realm] || 'Premium Realm';
    gate.hidden = false;
    gate.innerHTML = `<form class="gate-form" data-gate-form>
      <p class="hidden-eyebrow">Premium Authentication</p>
      <h2>${escapeHTML(label)} is sealed.</h2>
      <p class="text-muted">Enter the correct premium password. The hidden JSON is fetched only after this oath-gate opens.</p>
      <div class="gate-input-row">
        <input class="input" type="password" name="password" autocomplete="current-password" placeholder="Premium password" required />
        <button class="btn" type="submit">Unlock Hidden Realm</button>
      </div>
      <p class="gate-message" data-gate-message>Awaiting oath-key…</p>
      <div class="hidden-actions"><a class="btn secondary" href="index.html">Back to Hidden Gates</a></div>
    </form>`;
    gate.querySelector('[data-gate-form]')?.addEventListener('submit', async event => {
      event.preventDefault();
      const msg = gate.querySelector('[data-gate-message]');
      const password = new FormData(event.currentTarget).get('password');
      msg.textContent = 'Checking oath-key against the sealed gate…';
      msg.className = 'gate-message';
      try {
        const ok = await Auth.unlock(realm, password);
        if (!ok) {
          msg.textContent = 'Wrong password. The hidden continent refuses to appear.';
          msg.className = 'gate-message error';
          return;
        }
        msg.textContent = 'Unlocked. Fetching hidden continent data…';
        msg.className = 'gate-message success';
        setTimeout(() => loadAndRender(document.body.dataset.hiddenPage || 'realm'), 350);
      } catch (error) {
        msg.textContent = error.message || 'Authentication failed.';
        msg.className = 'gate-message error';
      }
    });
  }

  async function loadAndRender(page) {
    const gate = document.querySelector('[data-premium-gate]');
    const app = document.querySelector('[data-hidden-app]');
    if (gate) gate.hidden = true;
    if (app) app.hidden = false;
    state.bundle = await Data.loadRealm(state.realm);
    updateRealmLinks();
    renderRealmSwitch();
    if (page === 'continent-detail') return renderContinentDetail();
    if (page === 'entity-detail') return renderEntityDetail();
    if (page === 'catalog') return renderCatalogPage();
    if (page === 'gacha') return renderGachaPage();
    renderRealmArchive();
  }

  function renderRealmArchive() {
    const first = state.bundle.continents[0];
    const rootAccent = state.realm === 'swnargah' ? '#f2b84b' : '#a875ff';
    document.documentElement.style.setProperty('--page-accent', first?.accentColor || rootAccent);
    setText('hiddenTitle', state.realm === 'swnargah' ? 'Swnargah' : 'Five Hidden Continents');
    setText('hiddenSubtitle', state.realm === 'swnargah' ? 'The sealed heaven-hell verdict continent.' : 'Gekos, Hinde, Sawisteria, Chicofuka, and Neplos: five sealed premium continents.');
    setText('hiddenCopy', trim(first?.overview || state.bundle.raw.description || 'Hidden continent archive loaded.', 580));
    renderCounts();
    renderTabs();
    renderControls();
    renderGrid();
    setupArchiveSections();
  }

  function renderCatalogPage() {
    if (!CATALOG_TYPES.includes(state.activeType)) state.activeType = 'all';
    const cfg = Data.TYPE_CONFIG[state.activeType] || Data.TYPE_CONFIG.all;
    const first = state.bundle.continents[0];
    document.documentElement.style.setProperty('--page-accent', first?.accentColor || '#a875ff');
    setText('hiddenTitle', `${cfg.label} Archive`);
    setText('hiddenSubtitle', `${state.realmLabel || realmLabel()} · Premium filtered ${cfg.label.toLowerCase()} database.`);
    setText('hiddenCopy', `Browse all unlocked hidden ${cfg.label.toLowerCase()} with search, continent, country, region, rank, kind, sorting, modal popups, full pages, stat bars, ratings, image tabs, and gallery support.`);
    renderCounts();
    renderControls({ forceType: state.activeType, allowType: state.activeType === 'all' });
    renderGrid();
    setupArchiveSections();
  }

  function renderGachaPage() {
    const first = state.bundle.continents[0];
    document.documentElement.style.setProperty('--page-accent', first?.accentColor || '#a875ff');
    setText('hiddenTitle', 'Hidden Gacha Summon');
    setText('hiddenSubtitle', `${realmLabel()} · draw rulers, gods, demons, heroes, beasts, countries, regions, landmarks, or everything.`);
    setText('hiddenCopy', 'Filter the premium hidden archive by type, continent, country, region, rank, and kind. Then summon a random entry with a mystery animation.');
    renderCounts();
    const host = document.querySelector('[data-hidden-gacha]');
    if (!host) return;
    host.innerHTML = `<div class="gacha-machine hidden-realm-${Data.slugify(first?.id || state.realm)}">
      <div class="gacha-orbit" aria-hidden="true"><span>ॐ</span><i></i><i></i><i></i><i></i></div>
      <div class="gacha-controls" data-gacha-controls></div>
      <div class="gacha-stage" data-gacha-stage>
        <div class="gacha-empty"><strong>✺</strong><p>Choose filters, then press summon.</p></div>
      </div>
      <div class="hidden-actions"><button class="btn gacha-summon" type="button" data-gacha-roll>Summon Hidden Entry</button><button class="btn secondary" type="button" data-gacha-roll-ten>Draw 10</button></div>
      <div class="gacha-history" data-gacha-history></div>
    </div>`;
    renderGachaControls();
    host.querySelector('[data-gacha-roll]')?.addEventListener('click', () => runGacha(1));
    host.querySelector('[data-gacha-roll-ten]')?.addEventListener('click', () => runGacha(10));
    setupArchiveSections();
  }

  function renderGachaControls() {
    const wrap = document.querySelector('[data-gacha-controls]');
    if (!wrap) return;
    const items = getAllFilterItems();
    const types = CATALOG_TYPES.filter(t => t !== 'cults' && (t === 'all' || (state.bundle.catalogs[t] || []).length));
    const continents = unique(items.map(i => i.continentName || (i.type === 'continents' ? i.name : '')).filter(Boolean)).sort();
    const countries = unique(items.map(i => i.countryName).filter(Boolean)).sort();
    const regions = unique(items.map(i => i.regionName).filter(Boolean)).sort();
    const ranks = unique(items.map(i => i.rank).filter(Boolean)).sort(rankSort);
    const kinds = unique(items.map(i => i.kind).filter(Boolean)).sort();
    wrap.innerHTML = `<div class="hidden-toolbar gacha-toolbar">
      <select class="select" id="gachaType">${types.map(t => `<option value="${escapeAttr(t)}" ${state.activeType === t ? 'selected' : ''}>${escapeHTML(Data.TYPE_CONFIG[t].label)}</option>`).join('')}</select>
      <select class="select" id="gachaContinent"><option value="all">All Continents</option>${continents.map(v => `<option value="${escapeAttr(v)}" ${state.continent === v ? 'selected' : ''}>${escapeHTML(v)}</option>`).join('')}</select>
      <select class="select" id="gachaCountry"><option value="all">All Countries</option>${countries.map(v => `<option value="${escapeAttr(v)}" ${state.country === v ? 'selected' : ''}>${escapeHTML(v)}</option>`).join('')}</select>
      <select class="select" id="gachaRegion"><option value="all">All Regions</option>${regions.map(v => `<option value="${escapeAttr(v)}" ${state.region === v ? 'selected' : ''}>${escapeHTML(v)}</option>`).join('')}</select>
      <select class="select" id="gachaRank"><option value="all">All Ranks</option>${ranks.map(v => `<option value="${escapeAttr(v)}" ${state.rank === v ? 'selected' : ''}>Rank ${escapeHTML(v)}</option>`).join('')}</select>
      <select class="select" id="gachaKind"><option value="all">All Kinds</option>${kinds.slice(0,220).map(v => `<option value="${escapeAttr(v)}" ${state.kind === v ? 'selected' : ''}>${escapeHTML(v)}</option>`).join('')}</select>
    </div>
    <p class="text-muted">${filteredGachaItems().length} entries are currently summonable.</p>`;
    ['Type','Continent','Country','Region','Rank','Kind'].forEach(label => {
      const el = wrap.querySelector(`#gacha${label}`);
      if (!el) return;
      el.addEventListener('change', e => {
        const map = { Type: 'activeType', Continent: 'continent', Country: 'country', Region: 'region', Rank: 'rank', Kind: 'kind' };
        state[map[label]] = e.target.value;
        renderGachaControls();
      });
    });
  }

  function runGacha(count = 1) {
    const stage = document.querySelector('[data-gacha-stage]');
    const history = document.querySelector('[data-gacha-history]');
    const pool = filteredGachaItems();
    if (!pool.length) {
      if (stage) stage.innerHTML = '<div class="empty-state">No entries match the current gacha filters.</div>';
      return;
    }
    const draws = [];
    for (let i = 0; i < count; i++) draws.push(pool[Math.floor(Math.random() * pool.length)]);
    if (stage) {
      stage.classList.add('is-summoning');
      stage.innerHTML = `<div class="gacha-rift"><span>ॐ</span><b></b><b></b><b></b><p>Opening hidden meridian…</p></div>`;
      setTimeout(() => {
        stage.classList.remove('is-summoning');
        const main = draws[0];
        stage.innerHTML = count === 1 ? `<div class="gacha-result">${cardHTML(main, main.type, true)}</div>` : `<div class="hidden-grid gacha-ten">${draws.map(d => cardHTML(d, d.type, true)).join('')}</div>`;
        window.ZenHiddenEffects?.refresh?.();
      }, 1050);
    }
    if (history) {
      const newRows = draws.map(d => `<button type="button" data-open-hidden-modal data-type="${escapeAttr(d.type)}" data-id="${escapeAttr(d.id)}"><span>${escapeHTML(Data.TYPE_CONFIG[d.type]?.icon || '✺')}</span>${escapeHTML(d.name)} <small>${escapeHTML(d.continentName || d.kind || '')}</small></button>`).join('');
      history.innerHTML = `<h3>Recent Summons</h3><div>${newRows}${history.querySelector('div')?.innerHTML || ''}</div>`;
    }
  }

  function renderCounts() {
    const host = document.querySelector('[data-hidden-counts]');
    if (!host || !state.bundle) return;
    const c = state.bundle.catalogs;
    const entries = [['Continents', c.continents.length], ['Regions', c.regions.length], ['Countries', c.countries.length], ['Heroes', c.heroes.length], ['Rulers', c.rulers.length], ['Gods', c.gods.length], ['Demons', c.demons.length], ['Beasts', c.beasts.length], ['Landmarks', c.landmarks.length]];
    host.innerHTML = entries.map(([label, count]) => `<div class="hidden-count"><strong>${count}</strong><span>${escapeHTML(label)}</span></div>`).join('');
  }

  function renderTabs() {
    const host = document.querySelector('[data-hidden-tabs]');
    if (!host || !state.bundle) return;
    const c = state.bundle.catalogs;
    const types = CATALOG_TYPES.filter(t => c[t]?.length);
    if (!types.includes(state.activeType)) state.activeType = types[0] || 'continents';
    host.innerHTML = types.map(t => `<button class="hidden-tab ${t === state.activeType ? 'is-active' : ''}" type="button" data-type-tab="${escapeAttr(t)}">${escapeHTML(Data.TYPE_CONFIG[t].label)} <span>${c[t].length}</span></button>`).join('');
    host.querySelectorAll('[data-type-tab]').forEach(btn => btn.addEventListener('click', () => {
      state.activeType = btn.dataset.typeTab; state.visible = 48; state.q = ''; state.country = 'all'; state.region = 'all'; state.rank = 'all'; state.kind = 'all';
      renderTabs(); renderControls(); renderGrid();
    }));
  }

  function renderControls(options = {}) {
    const host = document.querySelector('[data-hidden-controls]');
    if (!host || !state.bundle) return;
    const type = options.forceType || state.activeType;
    const items = type === 'all' ? state.bundle.catalogs.all : (state.bundle.catalogs[type] || []);
    const continents = unique(items.map(i => i.continentName || (i.type === 'continents' ? i.name : '')).filter(Boolean)).sort();
    const countries = unique(items.map(i => i.countryName).filter(Boolean)).sort();
    const regions = unique(items.map(i => i.regionName).filter(Boolean)).sort();
    const ranks = unique(items.map(i => i.rank).filter(Boolean)).sort(rankSort);
    const kinds = unique(items.map(i => i.kind).filter(Boolean)).sort();
    const typeSelect = options.allowType ? `<select class="select" id="hiddenType">${CATALOG_TYPES.filter(t => t !== 'cults').map(t => `<option value="${escapeAttr(t)}" ${state.activeType === t ? 'selected' : ''}>${escapeHTML(Data.TYPE_CONFIG[t].label)}</option>`).join('')}</select>` : '';
    host.innerHTML = `<div class="hidden-toolbar">
      ${typeSelect}
      <input class="input" id="hiddenSearch" type="search" placeholder="Search hidden ${escapeAttr(Data.TYPE_CONFIG[type]?.label || type)}…" value="${escapeAttr(state.q)}" />
      <select class="select" id="hiddenContinent"><option value="all">All Continents</option>${continents.map(v => `<option value="${escapeAttr(v)}" ${state.continent === v ? 'selected' : ''}>${escapeHTML(v)}</option>`).join('')}</select>
      <select class="select" id="hiddenCountry"><option value="all">All Countries</option>${countries.map(v => `<option value="${escapeAttr(v)}" ${state.country === v ? 'selected' : ''}>${escapeHTML(v)}</option>`).join('')}</select>
      <select class="select" id="hiddenRegion"><option value="all">All Regions</option>${regions.map(v => `<option value="${escapeAttr(v)}" ${state.region === v ? 'selected' : ''}>${escapeHTML(v)}</option>`).join('')}</select>
      <select class="select" id="hiddenRank"><option value="all">All Ranks</option>${ranks.map(v => `<option value="${escapeAttr(v)}" ${state.rank === v ? 'selected' : ''}>Rank ${escapeHTML(v)}</option>`).join('')}</select>
      <select class="select" id="hiddenKind"><option value="all">All Kinds</option>${kinds.slice(0,220).map(v => `<option value="${escapeAttr(v)}" ${state.kind === v ? 'selected' : ''}>${escapeHTML(v)}</option>`).join('')}</select>
      <select class="select" id="hiddenSort"><option value="name" ${state.sort === 'name' ? 'selected' : ''}>Sort Name</option><option value="rating" ${state.sort === 'rating' ? 'selected' : ''}>Sort Rating</option><option value="rank" ${state.sort === 'rank' ? 'selected' : ''}>Sort Rank</option></select>
    </div>
    <p class="text-muted" data-hidden-result-count></p>`;
    const rerender = debounce(() => { state.visible = 48; renderGrid(); }, 100);
    host.querySelector('#hiddenType')?.addEventListener('change', e => { state.activeType = e.target.value; state.visible = 48; renderControls({ allowType: true }); renderGrid(); });
    host.querySelector('#hiddenSearch')?.addEventListener('input', e => { state.q = e.target.value.trim().toLowerCase(); rerender(); });
    host.querySelector('#hiddenContinent')?.addEventListener('change', e => { state.continent = e.target.value; state.visible = 48; renderGrid(); });
    host.querySelector('#hiddenCountry')?.addEventListener('change', e => { state.country = e.target.value; state.visible = 48; renderGrid(); });
    host.querySelector('#hiddenRegion')?.addEventListener('change', e => { state.region = e.target.value; state.visible = 48; renderGrid(); });
    host.querySelector('#hiddenRank')?.addEventListener('change', e => { state.rank = e.target.value; state.visible = 48; renderGrid(); });
    host.querySelector('#hiddenKind')?.addEventListener('change', e => { state.kind = e.target.value; state.visible = 48; renderGrid(); });
    host.querySelector('#hiddenSort')?.addEventListener('change', e => { state.sort = e.target.value; renderGrid(); });
  }

  function renderGrid() {
    const grid = document.querySelector('[data-hidden-grid]');
    if (!grid || !state.bundle) return;
    const type = state.activeType || 'continents';
    const items = filterItems(type === 'all' ? state.bundle.catalogs.all : (state.bundle.catalogs[type] || []));
    const count = document.querySelector('[data-hidden-result-count]');
    if (count) count.textContent = `${items.length} hidden ${Data.TYPE_CONFIG[type]?.label || type} match this view. Showing ${Math.min(items.length, state.visible)}.`;
    grid.innerHTML = items.length ? items.slice(0, state.visible).map(item => cardHTML(item, item.type || type)).join('') : `<div class="empty-state">No hidden entries match this search.</div>`;
    window.ZenHiddenEffects?.refresh?.();
    const existing = document.querySelector('[data-load-more-hidden]');
    if (existing) existing.remove();
    if (items.length > state.visible) {
      const btn = document.createElement('button');
      btn.className = 'btn hidden-load-more';
      btn.type = 'button';
      btn.dataset.loadMoreHidden = 'true';
      btn.textContent = `Load More (${items.length - state.visible} left)`;
      btn.addEventListener('click', () => { state.visible += 48; renderGrid(); });
      grid.after(btn);
    }
  }

  function filterItems(items) {
    let out = [...items];
    if (state.q) out = out.filter(i => i.searchText.includes(state.q));
    if (state.continent !== 'all') out = out.filter(i => (i.continentName || (i.type === 'continents' ? i.name : '')) === state.continent);
    if (state.country !== 'all') out = out.filter(i => i.countryName === state.country || i.name === state.country);
    if (state.region !== 'all') out = out.filter(i => i.regionName === state.region || i.name === state.region);
    if (state.rank !== 'all') out = out.filter(i => i.rank === state.rank);
    if (state.kind !== 'all') out = out.filter(i => i.kind === state.kind);
    return sortItems(out);
  }

  function sortItems(items) {
    if (state.sort === 'rating') return items.sort((a,b) => Data.ratingFor(b, b.type) - Data.ratingFor(a, a.type) || String(a.name).localeCompare(String(b.name)));
    if (state.sort === 'rank') return items.sort((a,b) => rankValue(b.rank) - rankValue(a.rank) || Number(b.level || 0) - Number(a.level || 0));
    return items.sort((a,b) => String(a.name).localeCompare(String(b.name)));
  }

  function filteredGachaItems() {
    return filterItems(state.activeType === 'all' ? state.bundle.catalogs.all : (state.bundle.catalogs[state.activeType] || []));
  }
  function getAllFilterItems() { return state.bundle?.catalogs?.all || []; }

  function cardHTML(item, type, gacha = false) {
    type = item.type || type;
    const rating = Data.ratingFor(item, type);
    const variant = Data.getVisualVariants(item, type, 'card')[0];
    const realmClass = `hidden-realm-${Data.slugify(item.continentId || item.continentName || item.id || 'swnargah')}`;
    const typeLabel = Data.TYPE_CONFIG[type]?.singular || type;
    return `<article class="hidden-card type-${escapeAttr(type)} ${realmClass} ${gacha ? 'gacha-card-pulled' : ''}" style="--accent:${safeColor(item.accentColor)}" data-open-hidden-modal data-type="${escapeAttr(type)}" data-id="${escapeAttr(item.id)}" tabindex="0">
      <div class="hidden-card-media">
        <img src="${escapeAttr(Data.assetUrl(variant.path))}" data-fallback-src="${escapeAttr(Data.assetUrl(variant.fallbackPath || variant.path))}" alt="${escapeAttr(item.name)}" loading="lazy" onerror="const fb=this.dataset.fallbackSrc;if(fb && this.src!==fb){this.src=fb;}" />
        <span class="hidden-card-type">${escapeHTML(typeLabel)}</span>
      </div>
      <div class="hidden-card-body">
        <p class="hidden-eyebrow">${escapeHTML(item.continentName || item.regionName || item.kind || 'Hidden')}</p>
        <h3>${escapeHTML(item.name)}</h3>
        <p>${escapeHTML(trim(item.title || item.description || '', 140))}</p>
        <div class="rating-row">${Data.stars(rating)}<span class="rating-score">${rating.toFixed(1)}/10</span></div>
        <div class="hidden-card-actions"><button class="btn" type="button" data-open-hidden-modal data-type="${escapeAttr(type)}" data-id="${escapeAttr(item.id)}">See More</button><a class="btn secondary" href="${escapeAttr(Data.detailLink(type, item, state.realm))}">Full Page</a></div>
      </div>
    </article>`;
  }

  function renderContinentDetail() {
    const params = new URLSearchParams(location.search);
    const id = params.get('id') || state.bundle.catalogs.continents[0]?.id;
    const item = state.bundle.catalogs.continents.find(i => i.id === id) || state.bundle.catalogs.continents[0];
    if (!item) return renderError('No hidden continent found.');
    document.documentElement.style.setProperty('--page-accent', item.accentColor || '#f2b84b');
    const shell = document.querySelector('[data-hidden-detail]');
    const related = relatedByContinent(item.id);
    if (!shell) return;
    shell.innerHTML = `
      <article class="hidden-panel hidden-detail-grid ${`hidden-realm-${Data.slugify(item.id)}`}" style="--page-accent:${safeColor(item.accentColor)}">
        <div>${visualHTML(item, 'continents', 'detail')}</div>
        <div>
          <p class="hidden-eyebrow">Premium Continent Detail</p>
          <h1 class="hidden-title">${escapeHTML(item.name)}</h1>
          <p class="hidden-subtitle">${escapeHTML(item.title || item.subtitle || '')}</p>
          <div class="rating-row">${Data.stars(Data.ratingFor(item, 'continents'))}<span class="rating-score">${Data.ratingFor(item, 'continents').toFixed(1)}/10</span></div>
          ${paragraphs(item.overview || item.description)}
          <div class="hidden-page-tabs"><a href="${archiveUrl()}">Back to Hidden Archive</a><a href="regions.html?realm=${escapeAttr(state.realm)}">Regions</a><a href="gacha.html?realm=${escapeAttr(state.realm)}">Gacha</a></div>
        </div>
      </article>
      ${panel('Visual Description', item.visualDescription)}
      ${panel('Geography', item.geography)}
      ${panel('History', item.history)}
      ${panel('Gallery', galleryHTML(item, 'continents'))}
      ${relatedSection('Regions', related.regions, 'regions')}
      ${relatedSection('Countries', related.countries, 'countries')}
      ${relatedSection('Gods', related.gods, 'gods')}
      ${relatedSection('Demons', related.demons, 'demons')}
      ${relatedSection('Heroes', related.heroes, 'heroes')}
      ${relatedSection('Rulers', related.rulers, 'rulers')}
      ${relatedSection('Beasts', related.beasts, 'beasts')}
      ${relatedSection('Landmarks', related.landmarks, 'landmarks')}`;
    setupArchiveSections();
  }

  function renderEntityDetail() {
    const params = new URLSearchParams(location.search);
    const type = params.get('type') || 'heroes';
    const id = params.get('id');
    const item = (state.bundle.catalogs[type] || []).find(i => i.id === id) || (state.bundle.catalogs[type] || [])[0];
    if (!item) return renderError('No hidden entity found.');
    document.documentElement.style.setProperty('--page-accent', item.accentColor || '#f2b84b');
    const shell = document.querySelector('[data-hidden-detail]');
    if (!shell) return;
    const rating = Data.ratingFor(item, type);
    shell.innerHTML = `
      <article class="hidden-panel hidden-detail-grid ${`hidden-realm-${Data.slugify(item.continentId || item.continentName)}`}" style="--page-accent:${safeColor(item.accentColor)}">
        <div>${visualHTML(item, type, 'detail')}</div>
        <div>
          <p class="hidden-eyebrow">Premium ${escapeHTML(Data.TYPE_CONFIG[type]?.singular || type)} Detail</p>
          <h1 class="hidden-title">${escapeHTML(item.name)}</h1>
          <p class="hidden-subtitle">${escapeHTML(item.title || item.role || item.kind || '')}</p>
          <div class="rating-row">${Data.stars(rating)}<span class="rating-score">${rating.toFixed(1)}/10</span></div>
          ${paragraphs(item.description || item.background || item.personality)}
          <div class="hidden-page-tabs"><a href="${archiveUrl()}">Back to Hidden Archive</a><a href="${type}.html?realm=${escapeAttr(state.realm)}">Back to ${escapeHTML(Data.TYPE_CONFIG[type]?.label || type)}</a>${item.continentId ? `<a href="continent.html?realm=${escapeAttr(state.realm)}&id=${escapeAttr(item.continentId)}">Open ${escapeHTML(item.continentName || 'Continent')}</a>` : ''}</div>
        </div>
      </article>
      ${panel('Core Data', kvList(item, ['continentName','regionName','countryName','rank','level','race','gender','age','domain','role','kind','classification','habitat','armyName']))}
      ${panel('Stats', statsHTML(item, type))}
      ${panel('Appearance', renderValue(item.appearance || item.physicalDescription))}
      ${panel('Personality', item.personality)}
      ${panel('Background', item.background || item.backstory)}
      ${panel('Abilities', renderValue(item.abilities))}
      ${panel('Gallery', galleryHTML(item, type))}`;
    setupArchiveSections();
  }

  function openModal(item, type) {
    const back = document.getElementById('hiddenModal');
    if (!back) return;
    type = item.type || type;
    const rating = Data.ratingFor(item, type);
    back.innerHTML = `<div class="hidden-modal" role="dialog" aria-modal="true" aria-labelledby="hiddenModalTitle" style="--page-accent:${safeColor(item.accentColor)}">
      <div class="hidden-modal-head">
        <div><p class="hidden-eyebrow">Premium ${escapeHTML(Data.TYPE_CONFIG[type]?.singular || type)} Codex</p><h2 class="hidden-modal-title" id="hiddenModalTitle">${escapeHTML(item.name)}</h2><p class="text-muted">${escapeHTML(item.title || item.role || item.kind || '')}</p><div class="rating-row">${Data.stars(rating)}<span class="rating-score">${rating.toFixed(1)}/10</span></div></div>
        <button class="modal-close hidden-modal-close" type="button" data-hidden-modal-close aria-label="Close modal">✕</button>
      </div>
      <div class="hidden-modal-body">
        <div class="hidden-modal-layout">
          <div>${visualHTML(item, type, 'modal')}</div>
          <div>
            ${panel('About', item.description || item.background || item.personality || 'No description available.')}
            ${panel('Stats', statsHTML(item, type))}
            ${panel('System Data', kvList(item, ['continentName','regionName','countryName','rank','level','race','gender','domain','role','kind','classification','habitat']))}
            ${panel('Abilities', renderValue(item.abilities))}
            ${panel('Gallery', galleryHTML(item, type))}
            <div class="hidden-actions"><a class="btn" href="${escapeAttr(Data.detailLink(type, item, state.realm))}">Open Full Page →</a><button class="btn secondary" type="button" data-hidden-modal-close>Close</button></div>
          </div>
        </div>
      </div>
    </div>`;
    back.classList.add('is-open');
    document.body.classList.add('modal-open');
  }

  function visualHTML(item, type, mode = 'detail') {
    const actual = item.type || type;
    const variants = Data.getVisualVariants(item, actual, mode);
    const active = variants[0];
    const id = `vt-${Math.random().toString(36).slice(2)}`;
    const realmClass = `hidden-realm-${Data.slugify(item.continentId || item.continentName || item.id || state.realm || 'hidden')}`;
    return `<div class="hidden-visual-wrap ${realmClass}" data-hidden-visual-tabs id="${id}">
      <div class="${mode === 'modal' ? 'hidden-modal-visual' : 'hidden-detail-visual'} ${realmClass}" data-hidden-lightbox>
        <img data-hidden-visual-img data-hidden-lightbox src="${escapeAttr(Data.assetUrl(active.path))}" data-fallback-src="${escapeAttr(Data.assetUrl(active.fallbackPath || active.path))}" alt="${escapeAttr(item.name)} ${escapeAttr(active.label)} visual" loading="lazy" onerror="const fb=this.dataset.fallbackSrc;if(fb && this.src!==fb){this.src=fb;}" />
      </div>
      ${variants.length > 1 ? `<div class="visual-tab-list hidden-page-tabs" role="tablist">${variants.map((v,i) => `<button class="visual-tab ${i === 0 ? 'is-active' : ''}" type="button" data-hidden-image-tab data-src="${escapeAttr(Data.assetUrl(v.path))}" data-fallback="${escapeAttr(Data.assetUrl(v.fallbackPath || v.path))}">${escapeHTML(v.label)}</button>`).join('')}</div>` : ''}
    </div>`;
  }

  function galleryHTML(item, type) {
    type = item.type || type;
    const gallery = Data.getGallery(item, type);
    if (!gallery.length) return '';
    return `<div class="hidden-gallery">${gallery.map((path, i) => `<figure><img data-hidden-lightbox src="${escapeAttr(Data.assetUrl(path))}" data-fallback-src="${escapeAttr(Data.assetUrl(Data.getVisualVariants(item, type, 'card')[0]?.fallbackPath || path))}" alt="${escapeAttr(item.name)} gallery ${i + 1}" loading="lazy" onerror="const fb=this.dataset.fallbackSrc;if(fb && this.src!==fb){this.src=fb;}" /><figcaption>${String(i + 1).padStart(2,'0')}</figcaption></figure>`).join('')}</div>`;
  }

  function statsHTML(item, type) {
    type = item.type || type;
    const stats = Data.statsFor(item, type);
    return `<div class="stat-bars">${Object.entries(stats).map(([k,v], i) => `<div class="stat-bar" style="--stat:${Math.round(v)}%;--delay:${i*70}ms"><div class="stat-bar-head"><span>${escapeHTML(k)}</span><strong>${Math.round(v)}</strong></div><div class="stat-track"><span class="stat-fill"></span></div></div>`).join('')}</div>`;
  }

  function relatedByContinent(continentId) {
    const out = {};
    Object.keys(Data.TYPE_CONFIG).forEach(type => out[type] = (state.bundle.catalogs[type] || []).filter(i => i.continentId === continentId || i.id === continentId));
    return out;
  }
  function relatedSection(title, items, type) {
    if (!items || !items.length) return '';
    return `<section class="hidden-panel" id="related-${Data.slugify(title)}"><h2>${escapeHTML(title)}</h2><div class="hidden-grid">${items.slice(0, 12).map(item => cardHTML(item, type)).join('')}</div><div class="hidden-actions"><a class="btn secondary" href="${escapeAttr(type)}.html?realm=${escapeAttr(state.realm)}">Open All ${escapeHTML(title)}</a></div></section>`;
  }

  function setupModalEvents() {
    document.addEventListener('click', event => {
      const tab = event.target.closest('[data-hidden-image-tab]');
      if (tab) {
        event.preventDefault();
        const wrap = tab.closest('[data-hidden-visual-tabs]');
        const img = wrap?.querySelector('[data-hidden-visual-img]');
        wrap?.querySelectorAll('[data-hidden-image-tab]').forEach(t => t.classList.toggle('is-active', t === tab));
        if (img) { img.dataset.fallbackSrc = tab.dataset.fallback || ''; img.src = tab.dataset.src || ''; }
        return;
      }
      const lightImg = event.target.closest('[data-hidden-lightbox]');
      if (lightImg) { event.preventDefault(); openLightbox(lightImg); return; }
      if (event.target.matches('[data-hidden-lightbox-close]') || event.target.classList?.contains('hidden-lightbox')) { closeLightbox(); return; }
      const trigger = event.target.closest('[data-open-hidden-modal]');
      if (trigger) {
        const interactive = event.target.closest('a[href], button, input, select, textarea');
        if (!interactive || event.target.closest('button[data-open-hidden-modal]')) {
          event.preventDefault();
          const type = trigger.dataset.type;
          const id = trigger.dataset.id;
          const item = findItem(type, id);
          if (item) openModal(item, item.type || type);
        }
        return;
      }
      if (event.target.matches('[data-hidden-modal-close]') || event.target.classList?.contains('hidden-modal-backdrop')) closeModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeLightbox(); closeModal(); }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-open-hidden-modal]')) {
        e.preventDefault();
        const item = findItem(e.target.dataset.type, e.target.dataset.id);
        if (item) openModal(item, item.type || e.target.dataset.type);
      }
    });
  }
  function findItem(type, id) {
    return (state.bundle?.catalogs[type] || []).find(i => i.id === id) || (state.bundle?.catalogs.all || []).find(i => i.id === id && (!type || i.type === type));
  }
  function closeModal() { document.getElementById('hiddenModal')?.classList.remove('is-open'); document.body.classList.remove('modal-open'); }
  function openLightbox(img) {
    img = img?.matches?.('img') ? img : img?.querySelector?.('img');
    const src = img?.currentSrc || img?.src || img?.dataset?.fallbackSrc || '';
    if (!src) return;
    let box = document.getElementById('hiddenLightbox');
    if (!box) { box = document.createElement('div'); box.id = 'hiddenLightbox'; box.className = 'hidden-lightbox'; box.innerHTML = '<button class="btn secondary" type="button" data-hidden-lightbox-close>✕</button><img alt="Full hidden visual" />'; document.body.appendChild(box); }
    const full = box.querySelector('img');
    full.src = src;
    full.alt = img?.alt || 'Full hidden visual';
    box.classList.add('is-open');
  }
  function closeLightbox() { document.getElementById('hiddenLightbox')?.classList.remove('is-open'); }

  function setupSectionDropdown() {
    document.addEventListener('click', event => {
      const btn = event.target.closest('.section-dropdown-btn, .mobile-section-toggle');
      if (!btn) return;
      const wrap = btn.closest('[data-section-dropdown], [data-mobile-sections]');
      if (!wrap) return;
      const open = !wrap.classList.contains('is-open');
      wrap.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  function setupArchiveSections() {
    const desktop = document.querySelector('[data-page-section-menu]');
    const mobile = document.querySelector('[data-mobile-page-section-menu]');
    const sections = Array.from(document.querySelectorAll('main section[id], .hidden-panel[id]')).map(s => ({ id: s.id, label: trim(s.querySelector('h1,h2,h3,.hidden-title')?.textContent || s.id, 30) })).slice(0, 18);
    const html = sections.map(s => `<a href="#${escapeAttr(s.id)}">${escapeHTML(s.label)}</a>`).join('') || '<a href="#main">Top</a>';
    if (desktop) desktop.innerHTML = html;
    if (mobile) mobile.innerHTML = html;
  }
  function highlightHiddenNav() { document.querySelectorAll('[data-nav="hidden"]').forEach(a => a.classList.add('is-active')); }
  function updateRealmLinks() {
    document.querySelectorAll('[data-realm-link]').forEach(a => {
      const base = a.getAttribute('href')?.split('?')[0] || 'index.html';
      a.href = `${base}?realm=${encodeURIComponent(state.realm)}`;
    });
  }
  function renderRealmSwitch() {
    const hosts = document.querySelectorAll('[data-realm-switch]');
    if (!hosts.length) return;
    const pageFile = location.pathname.split('/').pop() || 'index.html';
    hosts.forEach(host => host.innerHTML = `<div class="realm-switch"><span>Realm:</span><a class="${state.realm === 'swnargah' ? 'is-active' : ''}" href="${escapeAttr(pageFile)}?realm=swnargah">Swnargah</a><a class="${state.realm === 'hidden5' ? 'is-active' : ''}" href="${escapeAttr(pageFile)}?realm=hidden5">Five Hidden</a></div>`);
  }
  function setupAdvancedInteractions() {
    document.addEventListener('pointermove', e => {
      document.documentElement.style.setProperty('--mx', `${(e.clientX / Math.max(1, innerWidth) * 100).toFixed(2)}%`);
      document.documentElement.style.setProperty('--my', `${(e.clientY / Math.max(1, innerHeight) * 100).toFixed(2)}%`);
    }, { passive: true });
  }

  function panel(title, content) { if (!content) return ''; return `<section class="hidden-panel"><h2>${escapeHTML(title)}</h2>${typeof content === 'string' && !content.trim().startsWith('<') ? paragraphs(content) : content}</section>`; }
  function kvList(item, keys) { return `<div class="nested">${keys.map(k => item[k] ? `<div class="kv"><span>${escapeHTML(Data.label(k))}</span><strong>${escapeHTML(String(item[k]))}</strong></div>` : '').join('')}</div>`; }
  function renderValue(value) {
    if (!value) return '';
    if (typeof value === 'string' || typeof value === 'number') return paragraphs(String(value));
    if (Array.isArray(value)) return `<div class="nested">${value.slice(0, 18).map((v,i) => typeof v === 'object' ? `<details ${i < 1 ? 'open' : ''}><summary>${escapeHTML(v.name || v.title || `Entry ${i+1}`)}</summary>${renderValue(v)}</details>` : `<span class="pill">${escapeHTML(String(v))}</span>`).join('')}</div>`;
    if (typeof value === 'object') return `<div class="nested">${Object.entries(value).filter(([k]) => !['images','image','searchText'].includes(k)).slice(0, 42).map(([k,v]) => typeof v === 'object' ? `<details><summary>${escapeHTML(Data.label(k))}</summary>${renderValue(v)}</details>` : `<div class="kv"><span>${escapeHTML(Data.label(k))}</span><strong>${escapeHTML(String(v))}</strong></div>`).join('')}</div>`;
    return '';
  }
  function paragraphs(text) { return String(text || '').split(/\n{2,}/).filter(Boolean).map(p => `<p>${escapeHTML(p.trim())}</p>`).join(''); }
  function renderError(message) { const main = document.querySelector('main') || document.body; main.innerHTML = `<section class="hidden-panel"><h1>${escapeHTML(message)}</h1></section>`; }
  function setText(id, value) { const el = document.getElementById(id); if (el) el.textContent = value; }
  function escapeHTML(v='') { return String(v).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
  function escapeAttr(v='') { return escapeHTML(v).replace(/'/g, '&#39;'); }
  function trim(v='', n=160) { const s = String(v || '').replace(/\s+/g,' ').trim(); return s.length > n ? `${s.slice(0, n-1)}…` : s; }
  function safeColor(v) { return /^#[0-9a-f]{3,8}$/i.test(String(v||'')) ? v : '#f2b84b'; }
  function unique(arr) { return [...new Set(arr.filter(Boolean))]; }
  function debounce(fn, ms) { let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); }; }
  function rankValue(rank='') { const s=String(rank).toUpperCase(); let v=0; if (s.includes('X')) v=1000; else if (s.includes('SSS')) v=900; else if (s.includes('SS')) v=800; else if (s.includes('S')) v=700; else if (s.includes('A')) v=600; else if (s.includes('B')) v=500; else if (s.includes('C')) v=400; else if (s.includes('D')) v=300; else if (s.includes('E')) v=200; else if (s.includes('F')) v=100; if (s.endsWith('+')) v+=20; if (s.endsWith('-')) v-=10; return v; }
  function rankSort(a,b) { return rankValue(b) - rankValue(a) || String(a).localeCompare(String(b)); }
  function realmLabel() { return state.realm === 'swnargah' ? 'Swnargah' : 'Five Hidden Continents'; }
  function archiveUrl() { return state.realm === 'swnargah' ? 'swnargah.html' : 'five-hidden.html'; }
})();
