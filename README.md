# Zen Zero Complete Project

This build includes the public Zen Zero site and the premium hidden-continent system.

## Run locally

Because JSON files are loaded with `fetch`, run from the project root with a local server:

```bash
python -m http.server 8000
```

Open:

```txt
http://localhost:8000
```

## Latest fixes in this build

### Hidden premium pages completed

The hidden system now has full standalone pages, not only the two archive gates:

- `hidden/index.html` — premium gate hub
- `hidden/swnargah.html` — Swnargah archive
- `hidden/five-hidden.html` — five hidden continents archive
- `hidden/all.html` — overall hidden archive
- `hidden/continents.html`
- `hidden/regions.html`
- `hidden/countries.html`
- `hidden/gods.html`
- `hidden/demons.html`
- `hidden/heroes.html`
- `hidden/rulers.html`
- `hidden/leaders.html`
- `hidden/beasts.html`
- `hidden/landmarks.html`
- `hidden/cults.html`
- `hidden/gacha.html` — premium gacha / lottery summon system
- `hidden/continent.html` — full continent detail
- `hidden/entity.html` — full entity detail

Use query strings to choose the hidden realm:

```txt
hidden/heroes.html?realm=swnargah
hidden/heroes.html?realm=hidden5
hidden/gacha.html?realm=swnargah
hidden/gacha.html?realm=hidden5
```

### Passwords

- Swnargah: `Swnargah-007`
- Five hidden continents: `Hidden-007`

Static site note: this is a browser-side gate. The UI does not fetch the hidden JSON until unlocked, but true paid production security needs server-side route/file protection.

### Hidden gacha system

The hidden gacha page can draw from:

- all entries
- continents
- regions
- countries
- gods
- demons
- heroes
- rulers
- army leaders
- beasts
- landmarks
- cults

Filters include type, continent, country, region, rank, and kind.

### Advanced effects added

Hidden pages now include:

- floating glyph field animation
- pointer-reactive glow
- card tilt and shine
- gacha mandala/orbit animation
- gacha rift summon animation
- animated cards, galleries, visual tabs, stat bars, and ratings
- continent-themed aura classes for Swnargah, Gekos, Hinde, Sawisteria, Chicofuka, and Neplos

### Responsive support

The hidden CSS includes tuned breakpoints for:

- very large screens above 1440px
- 1280px
- 1080px
- 720px
- 480px
- 375px

### Main index loader

The public homepage loader is only on `index.html`. It now runs only once per browser session and will run again after about 1 hour.

## Important files

Public site:

- `index.html`
- `pages/*.html`
- `styles/main.css`
- `styles/pages.css`
- `styles/swipers.css`
- `scripts/app.js`
- `scripts/swipers.js`

Hidden premium system:

- `hidden/*.html`
- `hidden/styles/hidden.css`
- `hidden/scripts/hidden-auth.js`
- `hidden/scripts/hidden-data.js`
- `hidden/scripts/hidden-ui.js`
- `hidden/scripts/hidden-effects.js`
- `data/hidden/swnargah.hidden.json`
- `data/hidden/five-hidden-continents.hidden.json`

Image assets:

- `assets/images/fallbacks/`
- `assets/images/zenZero/`

The image folder structure is ready for you to add real images later.
