/* ============================================================
   HIDDEN-DATA.JS — normalize Swnargah and five hidden continents
   ============================================================ */
(() => {
  'use strict';
  const ROOT = '../';
  const DATA_URLS = {
    swnargah: `${ROOT}data/hidden/swnargah.hidden.json`,
    hidden5: `${ROOT}data/hidden/five-hidden-continents.hidden.json`
  };
  const TYPE_CONFIG = {
    all: { label: 'All', singular: 'Entry', icon: '✺' },
    continents: { label: 'Continents', singular: 'Continent', icon: '◈' },
    regions: { label: 'Regions', singular: 'Region', icon: '◎' },
    countries: { label: 'Countries', singular: 'Country', icon: '◇' },
    gods: { label: 'Gods', singular: 'God', icon: '☀' },
    demons: { label: 'Demons', singular: 'Demon', icon: '☾' },
    heroes: { label: 'Heroes', singular: 'Hero', icon: '✦' },
    rulers: { label: 'Rulers', singular: 'Ruler', icon: '♛' },
    leaders: { label: 'Army Leaders', singular: 'Army Leader', icon: '⚔' },
    beasts: { label: 'Beasts', singular: 'Beast', icon: '♞' },
    landmarks: { label: 'Landmarks', singular: 'Landmark', icon: '⌂' },
    cults: { label: 'Cults', singular: 'Cult', icon: '✧' }
  };
  const FALLBACKS = {
    wide: 'assets/images/fallbacks/global/commingsoonzenzero16x9.png',
    square: 'assets/images/fallbacks/global/commingsoonzenzero4x4.png',
    portrait: 'assets/images/fallbacks/global/commingsoonzenzero9x16.png',
    characterWide: 'assets/images/fallbacks/global/character-comingsoon-16x9.png',
    characterSquare: 'assets/images/fallbacks/global/character-comingsoon-4x4.png',
    characterPortrait: 'assets/images/fallbacks/global/character-comingsoon-9x16.png'
  };
  const CHARACTER_TYPES = new Set(['heroes','rulers','leaders','gods','demons','beasts']);

  async function loadRealm(realm) {
    const url = DATA_URLS[realm];
    if (!url) throw new Error(`Unknown hidden realm: ${realm}`);
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Could not load hidden data: ${response.status} ${response.statusText}`);
    const raw = await response.json();
    return buildRealm(raw, realm);
  }

  function buildRealm(raw, realm) {
    const continents = raw.hiddenContinents ? raw.hiddenContinents : [raw];
    const normalizedContinents = continents.map((c, i) => normalize(c, 'continents', {
      realm, order: i, continentId: c.id, continentName: c.name, accentColor: c.accentColor, regionName: ''
    }));
    const catalogs = { all: [], continents: normalizedContinents, regions: [], countries: [], gods: [], demons: [], heroes: [], rulers: [], leaders: [], beasts: [], landmarks: [], cults: [] };

    normalizedContinents.forEach(continent => {
      const original = continents.find(c => c.id === continent.id) || continent;
      const r = original.regions || {};
      const ctx = { realm, continentId: original.id, continentName: original.name, accentColor: original.accentColor };
      if (r.name) catalogs.regions.push(normalize(r, 'regions', { ...ctx, kind: 'Hidden Region System', regionId: r.id || slugify(r.name), regionName: r.name }));
      asArray(r.sacredSubregions).forEach((sr, index) => catalogs.regions.push(normalize(sr, 'regions', {
        ...ctx, kind: 'Sacred Subregion', order: index, regionId: sr.id || slugify(sr.name), regionName: sr.name
      })));

      const divine = r.divineForces || {};
      if (divine.overseeing) catalogs.gods.push(normalize(divine.overseeing, 'gods', { ...ctx, regionName: r.name, kind: 'Hidden Overseeing God' }));
      asArray(divine.helpers).forEach((g, index) => catalogs.gods.push(normalize(g, 'gods', { ...ctx, regionName: r.name, kind: 'Hidden Helper God', order: index })));
      if (r.balancer) catalogs.gods.push(normalize(r.balancer, 'gods', { ...ctx, regionName: r.name, kind: 'Hidden Balancer' }));

      const anti = r.antiDivineForces || {};
      if (anti.overseeing) catalogs.demons.push(normalize(anti.overseeing, 'demons', { ...ctx, regionName: r.name, kind: 'Hidden Anti-God' }));
      asArray(anti.demonHelpers).forEach((d, index) => catalogs.demons.push(normalize(d, 'demons', { ...ctx, regionName: r.name, kind: 'Hidden Demon Helper', order: index })));
      if (r.cult) catalogs.cults.push(normalize(r.cult, 'cults', { ...ctx, regionName: r.name, kind: 'Cult' }));

      addBeastCodex(catalogs.beasts, r.fauna, 'Fauna Codex', { ...ctx, regionName: r.name });
      addBeastCodex(catalogs.beasts, r.legendaryMonsters, 'Legendary Monster Codex', { ...ctx, regionName: r.name });
      addBeastCodex(catalogs.beasts, r.bestiary, 'Bestiary Creature', { ...ctx, regionName: r.name }, 'creatures');

      asArray(r.countries).forEach((country, ci) => {
        const countryEntity = normalize(country, 'countries', { ...ctx, order: ci, regionName: r.name, regionId: r.id || slugify(r.name) });
        catalogs.countries.push(countryEntity);
        if (country.ruler) catalogs.rulers.push(normalize(country.ruler, 'rulers', { ...ctx, regionName: r.name, countryId: countryEntity.id, countryName: country.name, kind: 'Ruler' }));
        if (country.army?.leader) catalogs.leaders.push(normalize(country.army.leader, 'leaders', { ...ctx, regionName: r.name, countryId: countryEntity.id, countryName: country.name, armyName: country.army.name, kind: 'Army Leader' }));
        asArray(country.heroes).forEach((hero, hi) => catalogs.heroes.push(normalize(hero, 'heroes', { ...ctx, regionName: r.name, countryId: countryEntity.id, countryName: country.name, order: hi, kind: 'Hero' })));
        if (country.capital) {
          catalogs.landmarks.push(normalize(country.capital, 'landmarks', { ...ctx, regionName: r.name, countryId: countryEntity.id, countryName: country.name, kind: 'Capital' }));
          asArray(country.capital.keyLocations).forEach((loc, li) => catalogs.landmarks.push(normalize(loc, 'landmarks', { ...ctx, regionName: r.name, countryId: countryEntity.id, countryName: country.name, capitalName: country.capital.name, kind: loc.type || 'Key Location', order: li })));
        }
        asArray(country.settlements).forEach((settlement, si) => catalogs.landmarks.push(normalize(settlement, 'landmarks', { ...ctx, regionName: r.name, countryId: countryEntity.id, countryName: country.name, kind: settlement.type || 'Settlement', order: si })));
        addBeastCodex(catalogs.beasts, country.fauna, 'Country Fauna', { ...ctx, regionName: r.name, countryId: countryEntity.id, countryName: country.name });
      });
    });

    for (const key of Object.keys(catalogs)) {
      if (key !== 'all') catalogs[key] = dedupe(catalogs[key], item => `${item.type}:${item.continentId}:${item.countryId || ''}:${item.regionId || ''}:${item.id}`);
    }
    catalogs.all = ['continents','regions','countries','gods','demons','heroes','rulers','leaders','beasts','landmarks','cults'].flatMap(type => catalogs[type] || []);
    return { raw, realm, continents: normalizedContinents, catalogs, typeConfig: TYPE_CONFIG };
  }

  function addBeastCodex(out, value, kind, ctx, collectionKey = 'entries') {
    if (!value) return;
    if (Array.isArray(value)) {
      value.forEach((v, i) => out.push(normalize(v, 'beasts', { ...ctx, kind, order: i })));
      return;
    }
    if (typeof value === 'object') {
      const entries = asArray(value[collectionKey] || value.entries || value.creatures);
      if (entries.length) entries.forEach((v, i) => out.push(normalize(v, 'beasts', { ...ctx, kind: v.classification || kind, order: i })));
      else out.push(normalize(value, 'beasts', { ...ctx, kind }));
    }
  }

  function normalize(raw = {}, type, context = {}) {
    const entity = { ...raw, ...context };
    const name = first(entity.name, entity.title, entity.species, entity.id, 'Unknown Hidden Entity');
    const id = entity.id || slugify(`${type}-${context.continentId || ''}-${context.countryId || ''}-${context.regionId || ''}-${name}-${context.order ?? ''}`);
    const title = first(entity.title, entity.subtitle, entity.role, entity.classification, entity.kind, '');
    const description = first(entity.description, entity.overview, entity.visualDescription, entity.background, entity.personality, entity.geography, entity.history, entity.domain, '');
    const accentColor = entity.accentColor || context.accentColor || '#f2b84b';
    const rank = entity.rank || '';
    const level = entity.level || '';
    const kind = entity.kind || entity.type || entity.classification || TYPE_CONFIG[type]?.singular || type;
    const searchText = makeSearchText({ ...entity, id, type, name, title, description, kind });
    return { ...entity, id, type, name, title, description, accentColor, rank, level, kind, searchText };
  }

  function getVisualVariants(item, type, mode = 'detail') {
    type = item?.type && type === 'all' ? item.type : type;
    const images = item.images && typeof item.images === 'object' ? item.images : {};
    const list = [];
    const add = (key, label, path) => { if (typeof path === 'string' && path) list.push({ key, label, path: normalizeAssetPath(path), fallbackPath: fallbackFor(item, type, key, mode) }); };
    if (mode === 'card') {
      add('cover', 'Cover', images.cover || images.icon || images.real || images.anime || images.nineties || images['90s'] || images.pixel || firstGallery(images));
      if (!list.length) list.push({ key: 'fallback', label: 'Fallback', path: fallbackFor(item, type, 'square', mode), fallbackPath: fallbackFor(item, type, 'square', mode) });
      return list;
    }
    if (CHARACTER_TYPES.has(type)) {
      add('real', 'Real', images.real);
      add('anime', 'Anime', images.anime);
      add('nineties', '90s', images.nineties || images['90s']);
      add('pixel', 'Pixel', images.pixel);
      add('icon', 'Icon', images.icon);
      if (!list.length) {
        const synthetic = synthesizeVariants(item, type);
        return [
          { key: 'real', label: 'Real', path: synthetic.real, fallbackPath: fallbackFor(item, type, 'real', mode) },
          { key: 'anime', label: 'Anime', path: synthetic.anime, fallbackPath: fallbackFor(item, type, 'anime', mode) },
          { key: 'nineties', label: '90s', path: synthetic.nineties, fallbackPath: fallbackFor(item, type, 'nineties', mode) },
          { key: 'pixel', label: 'Pixel', path: synthetic.pixel, fallbackPath: fallbackFor(item, type, 'pixel', mode) }
        ];
      }
      return list;
    }
    add('cover', 'Cover', images.cover);
    add('map', 'Map', images.map);
    add('emblem', 'Emblem', images.emblem);
    add('icon', 'Icon', images.icon);
    add('gallery', 'Gallery', firstGallery(images));
    if (!list.length) list.push({ key: 'fallback', label: 'Fallback', path: fallbackFor(item, type, 'wide', mode), fallbackPath: fallbackFor(item, type, 'wide', mode) });
    return list;
  }

  function getGallery(item, type) {
    type = item?.type && type === 'all' ? item.type : type;
    const images = item.images && typeof item.images === 'object' ? item.images : {};
    let gallery = Array.isArray(images.gallery) ? images.gallery.filter(Boolean).map(normalizeAssetPath) : [];
    if (!gallery.length) gallery = [fallbackFor(item, type, 'wide'), fallbackFor(item, type, 'square'), fallbackFor(item, type, 'portrait')];
    return unique(gallery).slice(0, 8);
  }

  function fallbackFor(item, type, key = '', mode = 'detail') {
    type = item?.type && type === 'all' ? item.type : type;
    const isChar = CHARACTER_TYPES.has(type);
    if (mode === 'card') return isChar ? FALLBACKS.characterSquare : FALLBACKS.square;
    if (key === 'pixel' || key === 'nineties' || key === 'square' || key === 'icon' || key === 'emblem') return isChar ? FALLBACKS.characterSquare : FALLBACKS.square;
    if (key === 'real' || key === 'anime' || key === 'portrait') return isChar ? FALLBACKS.characterPortrait : FALLBACKS.portrait;
    return isChar ? FALLBACKS.characterWide : FALLBACKS.wide;
  }

  function synthesizeVariants(item, type) {
    const continent = item.continentId || slugify(item.continentName || 'hidden');
    const baseType = String(type || 'entities').replace(/s$/, '');
    const slug = slugify(item.name || item.id || 'unknown');
    const base = `assets/images/zenZero/${continent}/${baseType}s/${slug}`;
    return { real: `${base}/real.png`, anime: `${base}/anime.png`, nineties: `${base}/90s.png`, pixel: `${base}/pixel.png` };
  }

  function statsFor(item, type) {
    type = item?.type && type === 'all' ? item.type : type;
    if (item.stats && typeof item.stats === 'object') {
      const nums = Object.values(item.stats).filter(v => typeof v === 'number');
      const max = nums.length ? Math.max(...nums) : 100;
      const scale = max <= 15 ? 100 / 15 : max <= 20 ? 5 : max <= 100 ? 1 : 100 / max;
      return Object.fromEntries(Object.entries(item.stats).filter(([,v]) => typeof v === 'number').map(([k,v]) => [label(k), Math.round(v * scale)]));
    }
    const rating = ratingFor(item, type);
    const seed = hashNumber(`${item.name}-${item.rank}-${item.level}-${type}`);
    const base = rating * 8.7;
    const vary = n => Math.max(8, Math.min(100, Math.round(base + ((seed >> n) % 23) - 8)));
    if (type === 'beasts') return { Ferocity: vary(1), Endurance: vary(3), Instinct: vary(5), Mystery: vary(7), Threat: vary(9) };
    if (type === 'gods' || type === 'demons') return { Divinity: vary(1), Authority: vary(3), Zen: vary(5), Judgment: vary(7), Reality: vary(9) };
    if (type === 'rulers') return { Authority: vary(1), Strategy: vary(3), Aura: vary(5), Endurance: vary(7), Zen: vary(9) };
    if (type === 'heroes' || type === 'leaders') return { Strength: vary(1), Agility: vary(3), Endurance: vary(5), Intelligence: vary(7), Zen: vary(9) };
    return { Influence: vary(1), Mystery: vary(3), Danger: vary(5), Lore: vary(7), Resonance: vary(9) };
  }

  function ratingFor(item, type) {
    type = item?.type && type === 'all' ? item.type : type;
    const rank = String(item.rank || '').toUpperCase();
    const level = Number(item.level || 0);
    let score = 4.8;
    if (rank.includes('X')) score = 9.7;
    else if (rank.includes('SSS')) score = 9.1;
    else if (rank.includes('SS')) score = 8.3;
    else if (rank.includes('S')) score = 7.3;
    else if (rank.includes('A')) score = 6.3;
    else if (type === 'continents') score = 9.2;
    else if (type === 'regions') score = 8.1;
    else if (type === 'countries') score = 6.4;
    score += Math.min(.45, level / 1400);
    if (rank.endsWith('+')) score += .25;
    if (rank.endsWith('-')) score -= .15;
    return Math.max(0, Math.min(10, Math.round(score * 10) / 10));
  }

  function ratingTier(score) { return score >= 8.8 ? 'gold' : score >= 7.0 ? 'silver' : 'bronze'; }
  function stars(score) {
    const full = Math.floor(score);
    const half = score - full >= .5;
    const empty = 10 - full - (half ? 1 : 0);
    return `<span class="stars stars-${ratingTier(score)}">${'★'.repeat(full)}${half ? '⯪' : ''}${'☆'.repeat(empty)}</span>`;
  }

  function detailLink(type, item, realm) {
    const actualType = item?.type && type === 'all' ? item.type : type;
    if (actualType === 'continents') return `continent.html?realm=${encodeURIComponent(realm || item.realm || 'hidden5')}&id=${encodeURIComponent(item.id)}`;
    return `entity.html?realm=${encodeURIComponent(realm || item.realm || 'hidden5')}&type=${encodeURIComponent(actualType)}&id=${encodeURIComponent(item.id)}`;
  }

  function assetUrl(path) {
    if (!path) return '';
    if (/^(https?:)?\/\//.test(path) || path.startsWith('data:') || path.startsWith('blob:')) return path;
    return `${ROOT}${String(path).replace(/^\.\//,'').replace(/^\/+/,'')}`;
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

  function makeSearchText(obj) {
    const out = [];
    const walk = val => {
      if (val == null) return;
      if (typeof val === 'string' || typeof val === 'number') out.push(String(val));
      else if (Array.isArray(val)) val.slice(0, 32).forEach(walk);
      else if (typeof val === 'object') Object.entries(val).forEach(([k,v]) => { if (!['images','searchText'].includes(k)) walk(v); });
    };
    walk(obj);
    return out.join(' ').toLowerCase();
  }
  function asArray(v) { return v ? (Array.isArray(v) ? v : [v]) : []; }
  function first(...vals) { return vals.find(v => typeof v === 'string' && v.trim()) || vals.find(v => v != null) || ''; }
  function firstGallery(images) { return Array.isArray(images?.gallery) ? images.gallery.find(Boolean) : ''; }
  function slugify(v='') { return String(v).trim().toLowerCase().replace(/['"]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'') || 'unknown'; }
  function unique(arr) { return [...new Set(arr.filter(Boolean))]; }
  function dedupe(arr, keyFn) { const seen = new Set(); return arr.filter(item => { const key = keyFn(item); if (seen.has(key)) return false; seen.add(key); return true; }); }
  function hashNumber(value) { let h=0; for (let i=0;i<String(value).length;i++) h=(Math.imul(31,h)+String(value).charCodeAt(i))|0; return Math.abs(h); }
  function label(key='') { return String(key).replace(/([A-Z])/g,' $1').replace(/[_-]+/g,' ').replace(/^./, c => c.toUpperCase()); }

  window.ZenHiddenData = { loadRealm, getVisualVariants, getGallery, statsFor, ratingFor, ratingTier, stars, detailLink, assetUrl, normalizeAssetPath, TYPE_CONFIG, label, slugify };
})();
