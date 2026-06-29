MASTER PROMPT — ZEN ZERO CODEX WEBSITE
Complete Dynamic Fantasy Lore Website Project Plan
HTML + CSS + JavaScript + JSON
Fully Responsive, Data-Driven, Modular, Dark/Light Theme, Page-by-Page Build System
0. ROLE AND PROJECT GOAL

You are an expert front-end architect, vanilla JavaScript developer, UI/UX designer, fantasy encyclopedia designer, JSON database planner, and worldbuilding web systems engineer.

Your task is to help build a full dynamic website for a fantasy worldbuilding project called:

ZEN ZERO CODEX

This website is the official interactive lore archive for the world of Zen Zero.

The site must feel like:

a premium fantasy encyclopedia
a living world archive
a divine/cosmic codex
an RPG campaign bible
an anime/game story database
a wiki-like lore system with a custom visual identity
a modern responsive web app built with plain HTML, CSS, JavaScript, and JSON

The website must be built phase by phase, one page or system at a time.

Do not build everything in one response unless explicitly asked.
When generating code, only generate the current requested phase.
However, this master prompt must describe all phases fully so the entire project direction is clear.

1. TECH STACK

Use only:

HTML
CSS
JavaScript
JSON

Do not use:

React
Vue
Angular
Svelte
Next.js
Nuxt
Tailwind
Bootstrap
jQuery
heavy UI libraries

Use vanilla JavaScript modules and clean modular CSS.

The project must run with a simple local server, such as:

VS Code Live Server
python -m http.server
any static server

Because JSON fetch will not work reliably through file://, clearly mention local server usage in setup notes.

2. CORE WEBSITE IDENTITY
2.1 Site Name

Primary name:

Zen Zero Codex

Secondary labels:

The Zen Zero Encyclopedia
Codex of Om
The Living Archive of Zen Zero
The Sixfold World Codex
2.2 Core Tagline

Suggested main tagline:

A living archive of Om, the Six Continents, the Erosion, and the stories of a world learning not to become its own cage.

2.3 World Identity

Zen Zero is a vast fantasy world built around:

Om, the primordial vibration
the Omphalic Heart
the Aethereal Mantle
Zen Meridians
six major continents
divine and anti-divine forces
Kha-Vash enlightenment
Erosion apocalypse cycles
Whispering Splinters in the sky
the Subterranean Ennead below
oceans, leviathans, underworld peoples, factions, relics, gods, heroes, villains, and story arcs

The website must organize this world into a clean, searchable, beautiful, dynamic codex.

3. VISUAL DESIGN DIRECTION

The website should feel like a fusion of:

dark fantasy codex
cosmic spiritual archive
mythic parchment manuscript
magical UI
sacred geometry
glowing runes
celestial shards
ink-wash fantasy scrolls
glassmorphism
aurora effects
elegant lore database
RPG encyclopedia

It must not feel like a generic wiki.

3.1 Core Motifs

Use visual inspiration from:

Om symbols
cracked moon shards
glowing rune lines
circular mandalas
continent sigils
divine relic cards
floating panels
soft light beams
shadowed scroll textures
subtle aurora backgrounds
sacred borders
gemstone accents
parchment-light theme
deep cosmic dark theme
3.2 Animation Feel

Animations should be smooth but subtle.

Use:

fade-in
slide-up
card hover lift
glowing border hover
slow aurora background movement
menu slide animation
smooth detail expansion
filter transition
theme fade
page section reveal

Avoid:

too much bouncing
distracting motion
heavy particle effects
slow performance
unreadable glow

Respect:

@media (prefers-reduced-motion: reduce)
4. THEME SYSTEM

The website must support two themes.

4.1 Dark Theme — Omphalic Night

Dark, cosmic, mystical, premium fantasy archive.

Suggested CSS variables:

:root[data-theme="dark"] {
  --bg-main: #070A12;
  --bg-panel: #101624;
  --bg-card: rgba(18, 25, 40, 0.86);
  --bg-card-solid: #12192A;

  --text-main: #F4EFE2;
  --text-soft: #D8D0E8;
  --text-muted: #AFA6C5;

  --accent-primary: #8FD6FF;
  --accent-secondary: #B17CFF;
  --accent-gold: #D9B76F;
  --accent-green: #7CD992;
  --accent-red: #D75C5C;

  --border-soft: rgba(255, 255, 255, 0.12);
  --shadow-soft: 0 18px 60px rgba(0, 0, 0, 0.38);
}
4.2 Light Theme — Aether Dawn

Soft parchment, readable, sacred manuscript, clean codex.

Suggested CSS variables:

:root[data-theme="light"] {
  --bg-main: #F5EFE2;
  --bg-panel: #FFF9EC;
  --bg-card: rgba(255, 250, 238, 0.94);
  --bg-card-solid: #FFF7E8;

  --text-main: #191622;
  --text-soft: #372F46;
  --text-muted: #655E71;

  --accent-primary: #296B91;
  --accent-secondary: #7A4DB8;
  --accent-gold: #A87A2B;
  --accent-green: #33805A;
  --accent-red: #A13B3B;

  --border-soft: rgba(40, 30, 20, 0.14);
  --shadow-soft: 0 18px 60px rgba(80, 60, 30, 0.16);
}
4.3 Theme Requirements

The theme system must:

use CSS variables
include a visible theme toggle
persist user preference using localStorage
load saved theme before page flash if possible
support all pages
update icons/text according to theme
work on mobile and desktop
5. RESPONSIVE DESIGN REQUIREMENTS

The website must work beautifully on:

desktop PC
laptop
tablet
smartphone / SP
5.1 Desktop

Use:

sticky top nav
optional sidebar on detail pages
wide hero banners
multi-column grids
large lore cards
search and filter bars
smooth hover states
5.2 Tablet

Use:

two-column card grids
compact nav or tablet drawer
readable detail pages
reduced spacing compared to desktop
5.3 Mobile / SP

Use:

hamburger menu
slide-in or full-screen mobile nav
single-column layouts
large buttons
sticky search/filter where useful
no horizontal overflow
readable 16px+ body text
touch-friendly cards
compact detail metadata
5.4 Breakpoints

Suggested breakpoints:

--bp-sm: 480px;
--bp-md: 768px;
--bp-lg: 1024px;
--bp-xl: 1280px;
6. GLOBAL FOLDER STRUCTURE

Use this complete folder structure.

zen-zero-codex/
│
├── index.html
├── README.md
│
├── pages/
│   ├── collection.html
│   ├── entry.html
│   ├── continents.html
│   ├── continent-detail.html
│   ├── regions.html
│   ├── region-detail.html
│   ├── characters.html
│   ├── character-detail.html
│   ├── rulers.html
│   ├── npcs.html
│   ├── bestiary.html
│   ├── beast-detail.html
│   ├── artifacts.html
│   ├── artifact-detail.html
│   ├── factions.html
│   ├── faction-detail.html
│   ├── gods.html
│   ├── god-detail.html
│   ├── timeline.html
│   ├── power-system.html
│   ├── story-bible.html
│   ├── search.html
│   └── about.html
│
├── assets/
│   ├── css/
│   │   ├── tokens.css
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   ├── navbar.css
│   │   ├── cards.css
│   │   ├── filters.css
│   │   ├── detail-pages.css
│   │   ├── themes.css
│   │   ├── responsive.css
│   │   └── animations.css
│   │
│   ├── js/
│   │   ├── app.js
│   │   ├── router.js
│   │   ├── data-service.js
│   │   ├── theme.js
│   │   ├── navbar.js
│   │   ├── search.js
│   │   ├── filters.js
│   │   ├── render-cards.js
│   │   ├── render-entry.js
│   │   ├── render-continent.js
│   │   ├── render-region.js
│   │   ├── render-character.js
│   │   ├── render-beast.js
│   │   ├── render-artifact.js
│   │   ├── render-faction.js
│   │   ├── render-god.js
│   │   ├── render-timeline.js
│   │   ├── render-power.js
│   │   ├── render-story.js
│   │   └── utils.js
│   │
│   ├── images/
│   │   ├── logos/
│   │   ├── backgrounds/
│   │   ├── icons/
│   │   ├── continents/
│   │   ├── regions/
│   │   ├── characters/
│   │   ├── beasts/
│   │   ├── artifacts/
│   │   ├── factions/
│   │   ├── gods/
│   │   └── maps/
│   │
│   └── fonts/
│       └── README.md
│
├── data/
│   ├── manifest.json
│   ├── site.json
│   ├── navigation.json
│   │
│   ├── world/
│   │   ├── cosmology.json
│   │   ├── timeline.json
│   │   ├── power-system.json
│   │   ├── professions.json
│   │   ├── races.json
│   │   ├── religions.json
│   │   ├── economy.json
│   │   ├── law.json
│   │   ├── languages.json
│   │   ├── kha-vash.json
│   │   ├── erosion.json
│   │   ├── whispering-splinters.json
│   │   ├── subterranean-ennead.json
│   │   ├── oceans.json
│   │   ├── technology.json
│   │   └── daily-life.json
│   │
│   ├── continents/
│   │   ├── index.json
│   │   ├── peklos.json
│   │   ├── myampaks.json
│   │   ├── fyamji.json
│   │   ├── lah-mika.json
│   │   ├── jaduuh.json
│   │   └── seika.json
│   │
│   ├── regions/
│   │   ├── index.json
│   │   ├── peklos/
│   │   ├── myampaks/
│   │   ├── fyamji/
│   │   ├── lah-mika/
│   │   ├── jaduuh/
│   │   └── seika/
│   │
│   ├── characters/
│   │   ├── heroes/
│   │   │   ├── index.json
│   │   │   ├── liora-still-gale.json
│   │   │   ├── telia-spore-root.json
│   │   │   ├── aldric-blue-cinder.json
│   │   │   ├── eira-still-blood.json
│   │   │   ├── lyra-quiet-voice.json
│   │   │   ├── mira-half-lit.json
│   │   │   └── nim-moonless-bowl.json
│   │   │
│   │   ├── rulers/
│   │   │   ├── index.json
│   │   │   └── sample-ruler.json
│   │   │
│   │   ├── villains/
│   │   │   ├── index.json
│   │   │   ├── sael-vorith.json
│   │   │   ├── elen-veyra-sterile-bloom.json
│   │   │   ├── brunak-cold-forge.json
│   │   │   ├── lady-sorya-dry-eye.json
│   │   │   ├── orin-blank-scribe.json
│   │   │   ├── noxara-split-dawn.json
│   │   │   └── the-last-architect.json
│   │   │
│   │   └── npcs/
│   │       ├── index.json
│   │       └── sample-npc.json
│   │
│   ├── bestiary/
│   │   ├── index.json
│   │   ├── root-lurker.json
│   │   ├── magma-worm.json
│   │   ├── red-ice-hound.json
│   │   ├── echo-bat.json
│   │   ├── glyph-slime.json
│   │   ├── reflection-hound.json
│   │   ├── black-coral-crab.json
│   │   └── sample-beast.json
│   │
│   ├── artifacts/
│   │   ├── index.json
│   │   ├── empty-enlightenment-bowl.json
│   │   ├── map-before-continents.json
│   │   ├── shelter-flame.json
│   │   ├── bell-of-unfinished-moon.json
│   │   ├── mirror-without-face-fragment.json
│   │   └── sample-artifact.json
│   │
│   ├── factions/
│   │   ├── index.json
│   │   ├── cyclone-guard.json
│   │   ├── omphalic-sanctum.json
│   │   ├── free-forge-guilds.json
│   │   ├── sanguine-guard.json
│   │   ├── grammarian-council.json
│   │   ├── two-faced-order.json
│   │   └── sample-faction.json
│   │
│   ├── gods/
│   │   ├── index.json
│   │   ├── divine/
│   │   │   ├── vajra-om.json
│   │   │   ├── sylvara-om.json
│   │   │   ├── pyraxis-om.json
│   │   │   ├── cryos-om.json
│   │   │   ├── logos-om.json
│   │   │   └── lumina-om.json
│   │   ├── anti-divine/
│   │   │   ├── zephyrax.json
│   │   │   ├── wiltraxx.json
│   │   │   ├── therraxis.json
│   │   │   ├── desiccara.json
│   │   │   ├── nullaxis.json
│   │   │   └── eclipso-rax.json
│   │   └── balancers/
│   │       ├── aeryonyx.json
│   │       ├── yggdrasyl-ion.json
│   │       ├── pyrovoros-ion.json
│   │       ├── cryovoros-ion.json
│   │       ├── arcaneion-om.json
│   │       └── aequilibrion-om.json
│   │
│   └── story/
│       ├── main-saga.json
│       ├── arcs.json
│       ├── protagonists.json
│       ├── villains.json
│       ├── plot-hooks.json
│       ├── side-quests.json
│       └── endings.json
7. GLOBAL DATA ARCHITECTURE

All lore must be stored in JSON files.

The HTML pages should act as reusable templates.
JavaScript should load JSON and render the content dynamically.

7.1 Manifest File

data/manifest.json should register all collections.

Example:

{
  "collections": {
    "continents": {
      "index": "data/continents/index.json",
      "itemsPath": "data/continents/"
    },
    "regions": {
      "index": "data/regions/index.json",
      "itemsPath": "data/regions/"
    },
    "heroes": {
      "index": "data/characters/heroes/index.json",
      "itemsPath": "data/characters/heroes/"
    },
    "rulers": {
      "index": "data/characters/rulers/index.json",
      "itemsPath": "data/characters/rulers/"
    },
    "villains": {
      "index": "data/characters/villains/index.json",
      "itemsPath": "data/characters/villains/"
    },
    "npcs": {
      "index": "data/characters/npcs/index.json",
      "itemsPath": "data/characters/npcs/"
    },
    "bestiary": {
      "index": "data/bestiary/index.json",
      "itemsPath": "data/bestiary/"
    },
    "artifacts": {
      "index": "data/artifacts/index.json",
      "itemsPath": "data/artifacts/"
    },
    "factions": {
      "index": "data/factions/index.json",
      "itemsPath": "data/factions/"
    },
    "gods": {
      "index": "data/gods/index.json",
      "itemsPath": "data/gods/"
    }
  }
}
7.2 Universal Entry Schema

Every major entry should follow a shared structure when possible.

{
  "id": "entry-id",
  "slug": "entry-id",
  "type": "hero",
  "category": "protagonist",
  "name": "Entry Name",
  "title": "Entry Title",
  "subtitle": "Optional subtitle",
  "continent": "peklos",
  "principle": "Breath without escape",
  "summary": "Short summary for cards and search.",
  "description": "Longer overview for detail pages.",
  "tags": ["Peklos", "Breath", "Hero"],
  "image": "assets/images/characters/placeholder.webp",
  "accentColor": "#8FD6FF",
  "metadata": {
    "rank": "A-",
    "race": "Wind-touched human",
    "faction": "Silent Guard"
  },
  "sections": [
    {
      "heading": "Overview",
      "body": "Long text."
    },
    {
      "heading": "Story Role",
      "body": "Long text."
    }
  ],
  "relations": {
    "allies": [],
    "enemies": [],
    "factions": [],
    "artifacts": [],
    "locations": []
  }
}
8. GLOBAL JAVASCRIPT SYSTEMS

Build these reusable systems.

8.1 data-service.js

Must include:

loadJSON(path)
loadManifest()
loadCollection(collectionName)
loadEntry(collectionName, id)
loadMultiple(paths)
searchAllCollections(query)
getRelatedEntries(entry)
clearDataCache()

Requirements:

fetch JSON
cache results in memory
handle loading state
handle missing files gracefully
return useful error messages
support relative paths from root and pages folder
8.2 theme.js

Must include:

initTheme()
setTheme(themeName)
toggleTheme()
getSavedTheme()
applyTheme(themeName)

Requirements:

save to localStorage
apply before visible flash if possible
update theme button state
support dark and light
8.3 navbar.js

Must include:

renderNavbar()
initMobileNav()
setActiveNavLink()
closeMobileNav()

Requirements:

dynamic nav from data/navigation.json
desktop nav
mobile hamburger
theme toggle
search shortcut
active page state
accessible ARIA
8.4 render-cards.js

Must include:

renderLoreCard(entry)
renderContinentCard(continent)
renderCharacterCard(character)
renderBeastCard(beast)
renderArtifactCard(artifact)
renderFactionCard(faction)
renderGodCard(god)
renderEmptyState(message)
renderLoadingState()
renderErrorState(error)
8.5 filters.js

Must include:

initFilters(config)
applyFilters(items, filters)
renderFilterChips()
clearFilters()

Support:

continent
rank
type
category
tags
danger level
faction
element/principle
search text
8.6 search.js

Must include:

initGlobalSearch()
performSearch(query)
renderSearchResults(results)
highlightMatch(text, query)
debounceSearch()

Support:

global search page
home search shortcut
searchable JSON fields
result grouping by type
9. GLOBAL COMPONENT SYSTEM

Create reusable UI components:

Navbar
Mobile drawer
Hero banner
Search strip
Lore card
Continent card
Character card
Beast card
Artifact card
Faction card
God card
Tag chips
Metadata grid
Filter bar
Breadcrumbs
Section navigation
Detail header
Related entries
Timeline item
Rank badge
Danger badge
Theme toggle
Footer
Loading state
Error state
Empty state

Every component should be reusable and data-driven.

10. FULL DEVELOPMENT PHASES

Build the website in the following phases.

Each phase should include:

Goal
Files created or edited
JSON data created or edited
UI behavior
Responsive behavior
Completion criteria
Next phase suggestion
PHASE 1 — FOUNDATION + HOME PAGE
Goal

Create the base project, global design system, responsive navbar, theme system, data loading, and dynamic home page.

Build

Files:

index.html
README.md

assets/css/tokens.css
assets/css/base.css
assets/css/layout.css
assets/css/components.css
assets/css/navbar.css
assets/css/cards.css
assets/css/themes.css
assets/css/responsive.css
assets/css/animations.css

assets/js/app.js
assets/js/theme.js
assets/js/navbar.js
assets/js/data-service.js
assets/js/render-cards.js
assets/js/utils.js

data/site.json
data/navigation.json
data/manifest.json
data/continents/index.json
data/continents/peklos.json
data/continents/myampaks.json
data/continents/fyamji.json
data/continents/lah-mika.json
data/continents/jaduuh.json
data/continents/seika.json
Home Page Sections

Navbar
Hero section
Search strip
Six continent cards
Featured codex section cards
Main Saga preview
Footer

Home Page Hero

Title:

Zen Zero Codex

Subtitle:

A living archive of Om, the Six Continents, the Erosion, and the stories of a world learning not to become its own cage.

Buttons:

Explore Continents
Open Story Bible
Completion Criteria

Phase 1 is complete when:

homepage loads correctly
continents render dynamically from JSON
dark/light theme works
mobile nav works
layout is responsive
no console errors
README explains local server usage
PHASE 2 — CONTINENTS LISTING PAGE
Goal

Build the page that shows all six continents with filtering, search, and continent-specific design.

Files
pages/continents.html
assets/js/render-continent.js
assets/css/detail-pages.css

Edit:

data/continents/index.json
data/continents/*.json
UI Sections

Page hero
Continent search
Continent cards grid
Principle filter
Danger/Erosion preview
CTA to detail page

Continent Card Must Show
name
title
principle
elemental affinities
summary
divine force
anti-divine force
Erosion threat
accent color
detail link
Completion Criteria
all six continents load dynamically
cards are color-accented by continent
search/filter works
mobile layout is clean
links go to detail page with query parameter
PHASE 3 — CONTINENT DETAIL PAGE
Goal

Build dynamic detail pages for each continent.

Files
pages/continent-detail.html
assets/js/render-continent.js
URL Pattern
continent-detail.html?id=peklos
Detail Page Sections

Hero header
Metadata chips
Overview
Geography
Climate
Major regions
People/races
Nations/polities
Major settlements
Factions
Heroes/rulers
Bestiary preview
Artifacts preview
Daily life
Erosion threat
Related entries
Back to continents

Completion Criteria
one template renders all continents
missing data shows clean TODO or empty state
page supports deep content blocks
related entries render if available
sidebar section nav works on desktop
collapses well on mobile
PHASE 4 — REGIONS SYSTEM
Goal

Create regions listing and region detail system.

Files
pages/regions.html
pages/region-detail.html
assets/js/render-region.js
data/regions/index.json
data/regions/peklos/*.json
data/regions/myampaks/*.json
data/regions/fyamji/*.json
data/regions/lah-mika/*.json
data/regions/jaduuh/*.json
data/regions/seika/*.json
Region Listing Features

Filters:

continent
biome
danger level
faction control
spiritual affinity
Erosion risk
Region Detail Sections
overview
continent
biome
climate
landmarks
settlements
factions
beasts
resources
travel routes
dangers
story hooks
Completion Criteria
regions load from index
filters work
detail page renders any region
region cards link correctly
continent relation appears
PHASE 5 — CHARACTERS HUB
Goal

Create the main character hub for heroes, rulers, villains, NPCs, mentors, and faction leaders.

Files
pages/characters.html
assets/js/render-character.js

data/characters/heroes/index.json
data/characters/rulers/index.json
data/characters/villains/index.json
data/characters/npcs/index.json
Hub Features

Tabs or filter buttons:

All
Heroes
Rulers
Villains
NPCs
Mentors
Divine Agents
Anti-Divine Vessels

Filters:

continent
role
rank
faction
race
principle
tag
Character Card Must Show
name
title
role
continent
race
rank
faction
principle
short quote/tagline
detail link
Completion Criteria
all character categories appear
tabs/filter work
cards are responsive
search works inside page
hero/villain data can be loaded from separate folders
PHASE 6 — CHARACTER DETAIL PAGE
Goal

Create a reusable detail page for heroes, rulers, villains, and NPCs.

Files
pages/character-detail.html
assets/js/render-character.js
URL Pattern
character-detail.html?type=heroes&id=liora-still-gale
character-detail.html?type=villains&id=sael-vorith
Detail Sections
hero profile header
portrait placeholder
name/title
role/category
continent
race/species
age range if known
rank
profession/class
faction ties
visual description
personality
wound
false belief
character arc
abilities
weapons/tools
allies
enemies
related factions
related artifacts
story hooks
Completion Criteria
one page handles all character types
metadata grid displays cleanly
relationships render as links where possible
missing fields handled cleanly
mobile page remains readable
PHASE 7 — RULERS PAGE
Goal

Create a focused page for kings, queens, emperors, chiefs, council leaders, divine rulers, faction heads, and political authorities.

Files
pages/rulers.html
data/characters/rulers/index.json
data/characters/rulers/*.json
Features

Filters:

continent
polity/nation
leadership style
rank
divine relation
conflict type
Ruler Card Must Show
name
title
nation/polity
continent
leadership style
rank
major conflict
allies/enemies
detail link
Completion Criteria
rulers are separate from general characters
political conflict is visible on card
filters work
links use character detail template
PHASE 8 — NPC PAGE
Goal

Create a page that makes ordinary NPCs useful for story, campaigns, quests, and world texture.

Files
pages/npcs.html
data/characters/npcs/index.json
data/characters/npcs/*.json
NPC Entry Must Include
name
occupation
settlement
continent
daily-life role
secret
quest hook
faction relation
danger level
emotional function
related location
Filters
continent
occupation
faction
settlement
quest type
danger level
Completion Criteria
NPCs feel useful, not throwaway
NPC page supports campaign/story use
cards show quest hooks
detail links work through character detail page
PHASE 9 — BESTIARY PAGE
Goal

Create monster and beast listing system.

Files
pages/bestiary.html
assets/js/render-beast.js
data/bestiary/index.json
data/bestiary/*.json
Filters
continent
habitat
rank range
danger level
classification
monster family
tameable
sacred
hostile
personhood candidate
Erosion variant
Beast Card Must Show
name
classification
habitat
continent
rank range
danger level
summary
tags
detail link
Completion Criteria
all beasts render dynamically
filters work
danger badges are styled
mobile grid works
detail links use beast detail page
PHASE 10 — BEAST DETAIL PAGE
Goal

Create detailed beast/monster pages.

Files
pages/beast-detail.html
assets/js/render-beast.js
Detail Sections
name
classification
rank range
danger level
continent
habitat
appearance
ecology
behavior
abilities
weaknesses
evolution chain
resources/loot
cultural meaning
Erosion variant
story hooks
related regions
Completion Criteria
one detail template handles all beasts
danger/rank displayed clearly
ecology and story hooks have strong layout
related regions link if available
PHASE 11 — ARTIFACTS PAGE
Goal

Create artifacts, weapons, relics, divine tools, cursed items, and previous-cycle objects listing.

Files
pages/artifacts.html
assets/js/render-artifact.js
data/artifacts/index.json
data/artifacts/*.json
Filters
artifact type
rank
rarity
origin
continent
curse type
wielder
legal status
personhood risk
previous-cycle
divine/cursed
Artifact Card Must Show
name
type
rank
rarity
origin
summary
legal status
danger/corruption marker
detail link
Completion Criteria
artifacts list dynamically
strong rarity/rank visual badges
filters work
previous-cycle relics stand out visually
PHASE 12 — ARTIFACT DETAIL PAGE
Goal

Create detailed artifact pages.

Files
pages/artifact-detail.html
assets/js/render-artifact.js
Detail Sections
name
type
rank
rarity
origin
material
maker
current wielder
appearance
power
cost
curse
awakening stage
legal status
personhood risk
history
story hooks
related characters/factions
Completion Criteria
one template handles weapons/relics/cursed items
power/cost relationship is clear
legal/personhood info is visible
related entries work
PHASE 13 — FACTIONS PAGE
Goal

Create faction listing system.

Files
pages/factions.html
assets/js/render-faction.js
data/factions/index.json
data/factions/*.json
Filters
faction type
continent
scale
alignment
public/private
cult/non-cult
military/guild/school/religious
anti-divine relation
Faction Card Must Show
name
type
continent
headquarters
symbol
core belief
public purpose
hidden risk
detail link
Completion Criteria
factions are filterable
cults and sacred orders are visually distinct
cards show belief and risk
links go to detail page
PHASE 14 — FACTION DETAIL PAGE
Goal

Create detailed faction pages.

Files
pages/faction-detail.html
assets/js/render-faction.js
Detail Sections
name
type
symbol
continent
headquarters
scale
core belief
public purpose
hidden risk
ranks
initiation
uniform/symbol design
allies
enemies
known members
story hooks
Erosion vulnerability
Completion Criteria
one page handles all faction types
ranks render as list/timeline
allies/enemies link where possible
story hooks are visible
PHASE 15 — GODS AND COSMIC FORCES PAGE
Goal

Create a system for divine gods, helper gods, anti-divine forces, demon helpers, primordial balancers, and cosmic concepts.

Files
pages/gods.html
pages/god-detail.html
assets/js/render-god.js

data/gods/index.json
data/gods/divine/*.json
data/gods/anti-divine/*.json
data/gods/balancers/*.json
data/world/cosmology.json
Categories
Om
Omphalic Heart
Aethereal Mantle
Divine Gods
Helper Gods
Anti-Divine Forces
Demon Helpers
Primordial Balancers
Previous-Cycle Forces
God/Cosmic Card Must Show
name
type
domain
associated continent
symbol
philosophy
corruption/inversion
related cults
detail link
Detail Sections
overview
domain
symbol
philosophy
worship
artifacts
helper forces
opposition
Erosion relation
story function
Completion Criteria
divine and anti-divine forces are separated clearly
cosmic concepts can also be displayed
detail pages render correctly
visual design feels more sacred/cosmic
PHASE 16 — TIMELINE PAGE
Goal

Create an interactive timeline for world history and saga events.

Files
pages/timeline.html
assets/js/render-timeline.js
data/world/timeline.json
Timeline Sections
Creation
Previous Cycle
Shattering / Whispering Splinters
Early Ages
Continental Civilizations
Wars
Erosion Cycles
Current Saga
Possible Future Endings
Features
filter by age
filter by continent
filter by event type
expandable timeline events
major event cards
linked related entries
Completion Criteria
timeline renders dynamically
event filters work
responsive vertical timeline on mobile
desktop can use alternating timeline layout
PHASE 17 — POWER SYSTEM PAGE
Goal

Create an interactive readable page for the Zen Zero rank system and cultivation rules.

Files
pages/power-system.html
assets/js/render-power.js
data/world/power-system.json
Sections
overview
rank ladder
full ascending order
rank meanings
level ranges
stats
ability suite
professions/classes
examples
Kha-Vash relation
Erosion risk
Required Rank Ladder
F- → F → F+ → E- → E → E+ → D- → D → D+ → C- → C → C+ → B- → B → B+ → A- → A → A+ → S- → S → S+ → SS- → SS → SS+ → SSS- → SSS → SSS+ → X- → X → X+
Completion Criteria
rank ladder is visually clear
mobile rank ladder scrolls or wraps cleanly
stats are shown in cards
ability suite is explained
power is not presented as only combat
PHASE 18 — STORY BIBLE PAGE
Goal

Create the final story engine page.

Files
pages/story-bible.html
assets/js/render-story.js

data/story/main-saga.json
data/story/arcs.json
data/story/protagonists.json
data/story/villains.json
data/story/plot-hooks.json
data/story/side-quests.json
data/story/endings.json
Sections
main premise
central question
themes
protagonist party
main villains
seven-act saga structure
continent arcs
faction conflict engine
previous-cycle mystery
Kha-Vash final arc
side quest engine
possible endings
Features
tabbed sections
arc cards
protagonist/villain cards
expandable plot hooks
ending cards
related links to characters/factions/artifacts
Completion Criteria
story bible feels like a campaign dashboard
protagonists and villains load dynamically
arcs render from JSON
plot hooks are easy to browse
PHASE 19 — GLOBAL SEARCH PAGE
Goal

Build full-site search across all JSON collections.

Files
pages/search.html
assets/js/search.js
Search Must Include

Collections:

continents
regions
heroes
rulers
villains
NPCs
beasts
artifacts
factions
gods
world entries
story entries
Search Features
input search
filter by category/type
search result cards
highlighted matches
no result state
debounced typing
optional URL query support:
search.html?q=kha-vash
Completion Criteria
search loads all registered indexes
results grouped by type
works on mobile
clicking result opens correct page
no heavy lag with moderate JSON size
PHASE 20 — FINAL POLISH, ACCESSIBILITY, RESPONSIVE QA
Goal

Polish the entire website into a finished smooth codex.

Tasks
check all pages on mobile
check all pages on desktop
improve spacing consistency
polish hover states
improve loading states
improve error states
add footer consistency
add breadcrumbs everywhere
add related entries
add active nav state
ensure theme works everywhere
ensure no horizontal overflow
ensure keyboard navigation
ensure focus styles
ensure ARIA labels
ensure reduced motion support
ensure readable contrast
ensure broken JSON handled gracefully
add README usage instructions
add placeholder image strategy
Completion Criteria

The website is complete when:

every page loads
data is JSON-driven
nav works
mobile menu works
theme persists
search works
filters work
detail pages work
no major console errors
site is readable on phone and desktop
project is easy to expand
11. DESIGN PERSONALITY BY CONTINENT

Each continent must have a visual accent.

Peklos — Tempest Throne

Colors:

sky blue
white
storm grey
lightning silver

Motifs:

wind
bells
sky bridges
lightning
cloud-silk
stormglass

UI style:

thin wind lines
diagonal motion
airy card glow
subtle bell iconography
Myampaks — Verdant Heart

Colors:

green
moss
amber
gold

Motifs:

roots
leaves
seeds
fungi
living circles

UI style:

organic borders
soft green pulse
root patterns
leaf chips
Fyamji — Crucible of Cinders

Colors:

ember red
orange
black
bronze

Motifs:

fire
ash
forge
obsidian
hammer marks

UI style:

ember glow
basalt panels
heat shimmer hover
sharp borders
Lah Mika — Crimson-Tear Expanse

Colors:

crimson
frost white
deep blue
silver

Motifs:

tears
blood-coral
ice
warmth
mourning beads

UI style:

frosted glass
red glow
thaw animation
bead dividers
Jaduuh — Storm-Arcane Reach

Colors:

violet
blue
silver
black

Motifs:

runes
books
spell circles
syntax lines
glyphs

UI style:

animated glyph borders
magical grids
rune chips
structured panels
Seika — Duality Veil

Colors:

black
white
gold
violet
grey

Motifs:

mirrors
masks
light
shadow
prisms
duality

UI style:

split gradients
reflection effects
mirrored hover
balanced two-tone cards
12. KEY CANON DATA TO USE
Six Continents
Peklos — The Tempest Throne
Myampaks — The Verdant Heart
Fyamji — The Crucible of Cinders
Lah Mika — The Crimson-Tear Expanse
Jaduuh — The Storm-Arcane Reach
Seika — The Duality Veil
Core Concepts
Om
Omphalic Heart
Aethereal Mantle
Zen Meridians
Soul Tide
Erosion
Kha-Vash
Sixfold Vessel
Whispering Splinters
Crown of Return
Previous Cycle
Subterranean Ennead
Pressure Seas
Nine-Hull Compact
Main Protagonists
Liora Still-Gale
Telia Spore-Root
Aldric Blue-Cinder
Eira Still-Blood
Lyra Quiet-Voice
Mira Half-Lit
Nim of the Moonless Bowl
Main Villains
Sael Vorith, the Lungless Saint
Elen Veyra Sterile-Bloom
Brunak Cold-Forge
Lady Sorya Dry-Eye
Orin Blank-Scribe
Noxara Split-Dawn
The Last Architect
13. OUTPUT RULES FOR EACH CODING PHASE

When I ask you to build a phase, respond with:

Brief summary of what the phase builds
Folder/file list
Full code for every file in that phase
Explanation of how to run locally
What is now working
What the next phase should be

Do not skip files.

Do not say “repeat similar for other files.”

Do not build future phases unless I explicitly ask.

Always keep code clean, commented, and modular.

14. FIRST COMMAND

When I say:

Start Phase 1

Begin building only:

foundation
home page
theme system
navbar
JSON data loading
dynamic continent cards
responsive layout

Do not build the other pages yet.

After Phase 1, wait for my instruction.

15. FINAL PROJECT QUALITY TARGET

The final Zen Zero Codex should feel like:

a real fantasy world website
a premium lore archive
a dynamic RPG codex
a responsive wiki alternative
a cinematic story bible
a data-driven encyclopedia
a scalable worldbuilding system

It must be beautiful, smooth, organized, dynamic, readable, and expandable.

The final goal is not only to display lore.

The final goal is to make Zen Zero feel alive.