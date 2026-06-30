# Nepalaya — The World of Nepal

A complete static fantasy project inspired by Nepalese geography, history, folklore, festivals, and sacred art. This is **not** the World of Zen; it is a separate World of Nepal project.

## Run

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Pages

- `index.html`
- `pages/regions.html`
- `pages/countries.html`
- `pages/gods.html`
- `pages/demons.html`
- `pages/heroes.html`
- `pages/rulers.html`
- `pages/beasts.html`
- `pages/races.html`
- `pages/classes.html`
- `pages/landmarks.html`
- `pages/all.html`
- `pages/detail.html?type=heroes&id=kaji-kalu-pandey`
- `pages/gacha.html`

## Data

Main data lives in `data/world-of-nepal.json`.

The project contains:

- 7 Nepal-inspired regions
- 21 fantasy countries/polities
- 20 gods/sacred forces
- 18 demons/folkloric spirits
- 18 heroes
- 15 rulers
- 20 beasts
- 14 fantasy races/culture paths
- 24 class systems
- 22 landmarks
- modal popup system
- full detail page system
- gacha lottery page
- responsive layouts for >1440, 1280, 1080, 720, 480, and 375 px
- index loading screen that runs once per session and resets after one hour

## Respect note

Historical figures, gods, rituals, ethnic communities, festivals, and sacred landmarks are used as respectful inspiration for fantasy storytelling. This project is not a religious authority or a historical textbook.

## Research sources used

- UNESCO World Heritage Centre — Kathmandu Valley: https://whc.unesco.org/en/list/121/
- Britannica — Nepal: https://www.britannica.com/place/Nepal
- Britannica — Prithvi Narayan Shah: https://www.britannica.com/biography/Prithvi-Narayan-Shah
- Nepal Tourism Board: https://ntb.gov.np/
- Kumari tradition overview: https://en.wikipedia.org/wiki/Kumari_(goddess)
- Rato Machindranath Jatra overview: https://en.wikipedia.org/wiki/Rato_Machindranath_Jatra
- Seto Machindranath overview: https://en.wikipedia.org/wiki/Seto_Machindranath
- Kalu Pande overview: https://en.wikipedia.org/wiki/Kalu_Pande
- Jaya Prakash Malla overview: https://en.wikipedia.org/wiki/Jaya_Prakash_Malla
- Newar people/cultural syncretism overview: https://en.wikipedia.org/wiki/Newar_people
- Limbu people overview: https://en.wikipedia.org/wiki/Limbu_people
- Gurung people overview: https://en.wikipedia.org/wiki/Gurung_people

## Where to add images

Each entity has an empty folder under `assets/images/worldNepal/<category>/<id>/`. Suggested files:

- `cover.png`
- `map.png`
- `emblem.png`
- `icon.png`
- `real.png`
- `anime.png`
- `90s.png`
- `pixel.png`
- `gallery/01.png` through `gallery/05.png`

Fallback SVGs are in `assets/images/fallbacks/`.
