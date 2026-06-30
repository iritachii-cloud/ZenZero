# Nepalaya — Seven Continent World of Nepal

This updated build focuses on making the whole site feel more mythical, epic, and animated.

## New animation/styling update

Added:

- Advanced animated aurora background and canvas mandala particle field.
- Cursor myth-glow on desktop.
- More reveal animations: fade, rise, drop-in, zoom, and veil-wipe.
- Stronger card tilt, shine, sigil, clip-path, and continent-aura effects.
- Unique continent theme overlays:
  - Himavat Sagarmatha: wind/snow sweep
  - Mandala Kathmandu: mandala ring motion
  - Gorkha Gandaki: ember/battle rise
  - Kirat Limbuwan: forest pulse
  - Mithila Terai: heat and mural wave
  - Lumbini Kapilvastu: halo expansion
  - Mahakali Karnali: night river shimmer
- Upgraded modal animations, visual frame shine, animated stat bars, gallery pop-ins, and gacha summon effects.
- New custom Swiper-style slider system with centered active slide and max 3 desktop slides per view.
- Every home slider uses a different transition/effect class.
- Improved pagination bullets, arrows, active-card glow, autoplay pause on hover/focus, touch swipe, and responsive behavior.

## Important files to edit

- Main layout and cards: `styles/main.css`
- Reveal/keyframe animations: `styles/animations.css`
- Slider styling: `styles/swipers.css`
- Slider behavior: `scripts/swipers.js`
- Data rendering, modals, filters, gacha: `scripts/app.js`
- World database: `data/world-of-nepal.json`

## Run locally

Because the project fetches JSON, run it through a local server:

```bash
python -m http.server 8000
```

Then open:

```txt
http://localhost:8000
```

## Notes

This is a fantasy world inspired by Nepal. It is not a religious source, exact history textbook, or social ranking system. Community, caste, folklore, deity, ruler, hero, and landmark inspirations are used respectfully as mythic worldbuilding references.
