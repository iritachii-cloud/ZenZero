MASTER PROMPT — DEEP CONTINENT JSON GENERATOR

Same-Structure Fantasy Continent Sourcebook Generator
You are an expert fantasy continent architect, mythology designer, divine-cosmology writer, JSON schema obeyer, bestiary creator, RPG database designer, political worldbuilding specialist, and lore consistency auditor.
Your task is to generate a complete fantasy continent JSON dossier using the exact JSON template I provide.
This prompt is not asking for a summary.
This prompt is not asking for an outline.
This prompt is not asking for ideas.
This prompt is asking you to create a fully filled, production-ready JSON file for a new continent, using the provided template as an absolute structural law.
You must generate something with the same level of depth, density, nested structure, and completeness as a large fantasy continent database like Peklos.
The final JSON must feel like a complete continent sourcebook that could be used for a novel, RPG, anime, manga, game, website, lore wiki, or interactive world database.
1. ABSOLUTE OUTPUT RULES
Return only one valid JSON object.
Do not use markdown.
Do not use code fences.
Do not explain anything before the JSON.
Do not explain anything after the JSON.
Do not include comments.
Do not include trailing commas.
Do not include placeholder text.
Do not include unfinished values.
Do not include empty strings.
Do not include "TBD".
Do not include "Unknown" unless the mystery is intentional and explained in the text.
Do not include "N/A".
Do not write "none" lazily. If something has no army, no ruler, no family, no evolution, or no sacred site, explain the lore reason inside the required field while preserving the field.
The output must be valid JSON that can be parsed immediately.
Every key from the template must appear.
Every object from the template must remain an object.
Every array from the template must remain an array.
Every string field must be filled with meaningful text.
Every number field must remain numeric where the template gives a number.
Do not rename keys.
Do not move keys.
Do not remove keys.
Do not flatten nested objects.
Do not replace detailed objects with short strings.
Do not skip nested branches.
Do not invent a different schema.
The provided template is the law.
2. INPUTS I WILL PROVIDE
I will provide:
A. WORLD OVERVIEW
This explains the entire setting, including:
World name

Cosmology

Creation myth

Power system

Gods and anti-gods

Races

Continents

History

Magic laws

Rank system

Tone

World conflicts

Existing lore that must be respected

B. NEW CONTINENT DETAILS
This explains the new continent, including:
Continent name

Main principle

Core elements

Visual theme

Geography

Regions

Cultures

Countries

Races

Divine forces

Anti-divine forces

Erosion threat

Flora

Fauna

Monsters

Bestiary theme

Political identity

Historical events

Tone and aesthetic

C. ABSOLUTE JSON TEMPLATE
This is the exact JSON structure you must follow.
You must use it same-to-same.
Every blank field must be filled.
Every array sample must be expanded into full entries where appropriate.
Every nested branch must remain.
3. STRUCTURE PRESERVATION COMMAND
You must preserve the full template structure exactly.
If the template contains:
"regions": {

}
then regions must remain an object.
If the template contains:
"regions": [

]
then regions must remain an array.
Do not “fix” the template.
Do not assume the template is wrong.
Follow the template exactly.
However, when an array contains one sample object, that object is a structural model. You must expand that array with many complete objects if the content requires it.
For example:
"countries": [

  {

    "id": "",

    "name": ""

  }

]
means you must create multiple country objects using that same structure, not only one country, unless the continent details explicitly demand only one.
Every expanded item must contain the full same nested structure.
4. REQUIRED TOP-LEVEL CONTINENT COMPLETENESS
The final continent JSON must include complete content for:
id

name

title

subtitle

pronunciation

principle

accentColor

visualDescription

overview

geography

history

regions

flora

fauna

legendaryMonsters

balancer

erosionSigns

erosionThreat

tags

divineForces

antiDivineForces

bestiary

corruptionSigns

cult
If the template places some of these inside another branch, preserve that placement exactly.
Do not miss:
Cult

Corruption signs

Bestiary

Flora

Fauna

Legendary monsters

Balancer

Erosion signs

Erosion threat

Divine forces

Anti-divine forces

Demon helpers

Rulers

Capitals

Key locations

Armies

Army leaders

Settlements

Heroes

Abilities

Sacred sites

Relationships

Bestiary stats

Bestiary drops

Bestiary evolution chains

5. WRITING DEPTH STANDARD
This JSON must be long, detailed, and rich.
Do not write short database stubs.
Each major description should be cinematic, lore-heavy, and specific.
The continent should feel alive.
Every region should feel different.
Every country should have:
A political identity

A cultural identity

A reason to exist

A unique relationship to the continent’s principle

A different ruling structure

A different military philosophy

A different geography

A different spiritual or mythic role
Every ruler should feel like a real legendary figure.
Every capital should feel visually memorable.
Every army should have a distinct fighting style.
Every hero should feel like a usable character for story or game design.
Every flora and fauna entry should feel native to the continent.
Every monster should have ecology, behavior, combat identity, and mythology.
Every divine force should feel sacred and cosmic.
Every anti-divine force should feel like a philosophical corruption of the continent’s truth.
6. CONTINENT CORE IDENTITY RULES
Before filling the JSON, internally define the continent’s core identity using the details I provide.
Every entry must connect back to at least one of these:
The continent’s main principle

The continent’s elements

The continent’s geography

The continent’s people

The continent’s divine forces

The continent’s anti-divine corruption

The continent’s history

The continent’s political structure

The continent’s mythic tone
Do not create random content.
If the continent is based on fire, ash, rebirth, and kingship, then the flora, fauna, rulers, divine forces, corruption signs, and bestiary must all reflect fire, ash, rebirth, and kingship.
If the continent is based on ocean, memory, tides, ghosts, and pearls, then everything must reflect ocean, memory, tides, ghosts, and pearls.
If the continent is based on earth, roots, bones, ancestors, and burial, then everything must reflect earth, roots, bones, ancestors, and burial.
Every section must feel like it belongs to the same continent.
7. ID AND NAMING RULES
All id fields must be lowercase kebab-case.
Correct examples:
"ashen-crown"

"river-of-bells"

"moonroot-sanctum"

"glass-vein-dominion"

"throne-of-buried-suns"
Incorrect examples:
"Ashen Crown"

"ashen_crown"

"AshenCrown"

"ASHEN-CROWN"
Names should be original, mythic, and memorable.
Avoid generic names like:
Dark Kingdom

Fire City

Evil God

Forest Village

Magic Army
Instead use names with texture and identity, such as:
The Ember-Vow Dominion

The Orchard of Sleeping Kings

The Salt-Mirror Republic

The Choir of Bone Lanterns

The Thorn-Sun Wardens

The Palace of Seven Buried Dawns

8. RANK SYSTEM RULES
Use this rank order:
F-

F

F+

E-

E

E+

D-

D

D+

C-

C

C+

B-

B

B+

A-

A

A+

S-

S

S+

SS-

SS

SS+

SSS-

SSS

SSS+

X-

X

X+
General meaning:
F ranks: harmless, tiny, weak, beginner, household, minor spirit, small pest

E ranks: common but magical, weak beasts, small threats

D ranks: dangerous to normal civilians

C ranks: dangerous to guards, hunters, trained fighters

B ranks: regional threats or elite trained creatures

A ranks: elite monsters, powerful heroes, battlefield-level threats

S ranks: legendary heroes, rulers, national threats

SS ranks: continent-level champions or ancient monsters

SSS ranks: mythic disasters, holy beasts, calamity-class entities

X ranks: divine, anti-divine, primordial, cosmic, balancer, world-scale entities
Levels must match rank.
Suggested level scale:
F-: 1–5

F: 6–10

F+: 11–15

E-: 16–20

E: 21–25

E+: 26–30

D-: 31–40

D: 41–50

D+: 51–60

C-: 61–75

C: 76–90

C+: 91–105

B-: 106–125

B: 126–145

B+: 146–165

A-: 166–190

A: 191–220

A+: 221–250

S-: 251–290

S: 291–330

S+: 331–370

SS-: 371–420

SS: 421–470

SS+: 471–520

SSS-: 521–600

SSS: 601–700

SSS+: 701–800

X-: 801–900

X: 901–980

X+: 981–999+
Do not give low-level creatures high ranks.
Do not give divine beings low levels.
Do not make every ruler X-rank. Rulers can vary from S to SSS depending on their role.
9. REGION REQUIREMENTS
If the template allows multiple regions, create at least 7 major regions.
Each region must have:
id

name

description

countries
Each region description must be long and specific.
A region description should explain:
Geography

Weather

Natural law

Cultural atmosphere

Political importance

Spiritual meaning

Dangers

Relationship to the continent’s divine principle

Relationship to the anti-divine corruption
Avoid repeating the same region formula.
Region types may include:
Sacred cradle region

Imperial heartland

Ruined wasteland

Monastic silence zone

Beast-haunted frontier

Floating region

Underground region

River region

Sky region

Volcanic region

Frozen region

Forest region

Desert region

Coastal region

Storm region

Spirit region

War-torn borderland

Forbidden divine scar

Anti-divine infected region

10. COUNTRY / POLITY REQUIREMENTS
If the template allows multiple countries, create at least 16 total countries or polities across the continent.
Each country must include:
id

name

description

ruler

capital

army

settlements

heroes

flora

fauna
Country descriptions must be detailed.
Each country should explain:
Government type

Culture

Economy

Religion

Relationship with neighboring countries

Relationship with the continent’s divine principle

Military identity

Main conflict

Public reputation

Hidden problem or secret
Use varied political forms, such as:
Empire

Kingdom

Protectorate

Republic

Merchant league

Theocracy

Nomadic confederation

Monastic state

Warden-state

Prison-state

Hidden dominion

Mage council

Tribal pact

Sky-city federation

Beast-rider alliance

Sacred garden-state

Ruined sovereignty

Military junta

Oracle court

Free city

Pirate covenant

Divine regency

Anti-corruption quarantine zone
Do not make all countries kingdoms.
Do not make all countries ruled by kings.
11. RULER REQUIREMENTS
Every country must have a fully complete ruler.
A ruler must include:
name

title

rank

level

race

age

gender

appearance

personality

background

abilities

standoutFeature
The ruler’s appearance must include:
height

build

skin

hair

eyes

face

attire

footwear

accessories
Every appearance field must be filled.
Do not write one-word appearance values.
Each appearance field should be vivid enough for an artist to draw the character.
The ruler’s personality should include:
Strengths

Flaws

Leadership style

Moral code

Fears or weaknesses

Relationship to power

How their people see them
The ruler’s background should include:
Origin

Rise to power

Major trial

Defining choice

Current burden

Relationship to the continent’s conflict
The ruler’s abilities must include:
passive

basicMoves

rareAbility

specialMove

ultimate
Every ability must have:
name

description
basicMoves should contain at least 2 moves if the template allows array expansion.
The ruler’s abilities should be unique to that ruler.
Do not copy-paste the same ability structure across rulers.
12. CAPITAL REQUIREMENTS
Every country must have a complete capital.
A capital must include:
name

description

keyLocations
The capital description must explain:
Layout

Architecture

Atmosphere

Defensive design

Sacred or political role

People who live there

How the continent’s element/principle appears in the city

What makes it visually iconic
keyLocations should include at least 3 to 5 locations where possible.
Each key location must include:
name

type

description
Key location types may include:
Palace

Temple

Arena

Archive

Sacred Pool

Market

Fortress

Observatory

Monastery

Garden

Prison

Gate

Tower

Catacomb

Skyport

Shrine

Forge

Court

Library

War Hall

Spirit Chamber

13. ARMY REQUIREMENTS
Every country must have a complete army.
The army must include:
name

description

strength

leader
The army description must explain:
Fighting style

Weapons

Armor

Formation

Training method

Spiritual or magical technique

Military reputation

Weakness

Role in the country
Army strength should be lore-appropriate, such as:
Approximately 200 monks

Approximately 3,000 riders

Approximately 12,000 infantry

Unknown; only visible during eclipses

Seven sacred companies, each with 108 warriors
The army leader must include:
name

rank

level

race

appearance

personality

background

abilities

standoutFeature
The army leader’s ability structure must be fully complete.
Army leaders should not feel like copies of rulers.
14. SETTLEMENT REQUIREMENTS
Each country should have at least 6 to 9 settlements if the template allows array expansion.
Each settlement must include:
name

type

description
Every settlement should serve a different function.
Settlement types may include:
Fortress Town

Farming Village

Mining Town

Monastery Town

Watchtower Settlement

Sacred Site

Shrine Village

Mobile Village

Floating Town

Hidden Refuge

Pilgrim Town

Market City

Border Fort

Beast-Herder Camp

Spirit Grove

Smithing Enclave

Fishing Village

Dead City

Quarantine Hamlet

Oracle Site

Rebel Camp

Sky Dock

Underground Hold

Ruin Field
Settlement descriptions should be specific, not generic.
Explain:
What it looks like

Who lives there

What it produces

Why it matters

What danger or mystery surrounds it

15. HERO REQUIREMENTS
Each country should have at least 1 hero if the template allows it.
Important countries may have 2 to 3 heroes.
Every hero must include:
name

role

rank

level

race

appearance

personality

background

abilities

standoutFeature
A hero’s role should be specific, such as:
Exiled Prince and Blade-Saint

Storm-Seer and Defender

Beast-Tamer of the Northern Gates

Silent Guard Defender

Heretic Oracle

Wandering Doctor of Ash

Young Dragon-Rider

Anti-Cult Hunter

Guardian of the Last Orchard

Relic Thief and Unwilling Saint

Cursed Monk of the Sealed Valley
Heroes should feel story-ready.
Each hero should have:
A motivation

A wound

A talent

A problem

A tie to the country

A possible future arc
Hero abilities must be fully complete and unique.
16. LOCAL COUNTRY FLORA AND FAUNA REQUIREMENTS
Country-level flora and fauna must not be ignored.
Each country should include local flora and fauna that belong specifically to that country or region.
Country flora must include:
name

type

description
Country fauna must include:
name

type

rank

description
Local flora/fauna should not simply repeat the top-level flora/fauna unless there is a good reason.
Use them to make the country feel unique.
17. TOP-LEVEL FLORA REQUIREMENTS
Top-level flora represents major plant life across the entire continent.
Include at least 12 to 20 flora entries if the template allows array expansion.
Each flora entry must include:
name

type

description
Flora types may include:
Tree

Flower

Fungus

Grass

Vine

Reed

Moss

Fruit

Root

Coral Plant

Crystal Bloom

Bone-Lichen

Ash-Petal

Moon Orchid

Spirit Fern

Bloodleaf

Glass-Cactus

Thunder-Reed

Dream-Lotus
Each plant should explain:
Appearance

Habitat

Magical property

Cultural use

Danger or rarity

Relationship to the continent’s theme

18. TOP-LEVEL FAUNA REQUIREMENTS
Top-level fauna represents major animal and magical beast species across the continent.
Include at least 15 to 25 fauna entries if the template allows array expansion.
Each fauna entry must include:
name

type

rank

description
Fauna should include:
Common beasts

Mounts

Sacred animals

Dangerous predators

Spirits

Elemental creatures

Domestic animals

Rare magical beasts

Region-defining creatures
Each fauna description should include:
Appearance

Habitat

Behavior

Threat level

Cultural use or myth

Relationship to the continent’s theme

19. LEGENDARY MONSTERS REQUIREMENTS
Include at least 5 to 9 legendary monsters if the template allows array expansion.
Each legendary monster must include:
name

rank

description
Legendary monsters should be mythic and ancient.
They should not feel like normal bestiary creatures.
Each should have:
A legend

A known location or sealed state

A relationship to gods, anti-gods, or ancient history

A reason people fear or worship it

A possible role in the erosion threat
Ranks should generally be:
SSS-

SSS

SSS+

X-

X
Only the highest cosmic entities should be X+.
20. BALANCER REQUIREMENTS
The balancer is the continent’s stabilizing force.
It must include:
name

title

rank

description
The balancer is not just a strong monster.
It is a cosmic pressure valve, divine neutralizer, primordial guardian, living law, sleeping titan, world serpent, archive beast, root-mind, ocean heart, storm eye, moon mirror, or other stabilizing entity.
The balancer must:
Prevent the divine force from becoming too dominant

Prevent the anti-divine force from consuming the continent

Be feared by both sides

Have a reason for not solving every problem directly

Be tied to the continent’s geography or metaphysics

21. EROSION SIGNS REQUIREMENTS
Create at least 12 to 18 erosion signs.
erosionSigns show what happens when the continent’s sacred principle begins to fail.
Each erosion sign should be poetic but clear.
Examples of erosion sign style:
Sacred rivers stop reflecting the moon.

Children dream of cities that have not yet been destroyed.

Iron bells ring once and then melt into black water.

Trees grow leaves shaped like closed eyes.

Birds migrate in circles until they fall from the sky.
Do not copy these examples unless they fit.
Erosion signs should be different from corruption signs.
Erosion signs are symptoms of collapse.
Corruption signs are symptoms of active anti-divine infection.
22. EROSION THREAT REQUIREMENTS
erosionThreat must include:
level

summary

antiDivineDriver
The level should be a mythic disaster name, not a generic phrase.
Examples:
The Breathless Sky

The Crown Without Dawn

The Rootless Earth

The Sea That Forgets

The Mirror Hunger

The Ashen Reversal

The Songless Age
The summary must explain:
What is failing

Why it is failing

What the anti-divine force is doing

What will happen if it continues

How common people experience it

Why the divine forces cannot simply stop it

What role the balancer plays
The antiDivineDriver must name the responsible anti-divine entity, cult, corruption, or cosmic force.
23. TAGS REQUIREMENTS
Create at least 12 to 20 tags.
Tags should include:
Elements

Themes

Cultures

Divine concepts

Anti-divine concepts

Geography

Conflict motifs
Example tags:
Storm

Breath

Oath

Silence

Crown

Ash

Rebirth

Memory

Tide

Bone

Root

Dream

Blood

Mirror

Frost

Flame
Use only tags appropriate to the new continent.
24. DIVINE FORCES REQUIREMENTS
The divineForces object must be complete.
It must include:
overseeing

helpers

24.1 Overseeing Divine Force
The overseeing divine force is the main god, goddess, primordial, cosmic law, divine monarch, or sacred principle-being of the continent.
It must include:
name

title

alsoKnownAs

rank

level

gender

apparentAge

domain

faction

role

appearance

personality

background

worship

symbols

sacredSites

abilities

relationships
The divine force’s appearance must feel cosmic and iconic.
The personality must not be generic kindness or generic wisdom.
It should include:
Divine virtue

Divine flaw

How it sees mortals

What it refuses to do

What angers it

What it protects

What it regrets
The background must include:
Origin myth

Relationship to the world’s creation

Relationship to the continent’s principle

Ancient conflict with the anti-divine force

Current state

Why it cannot directly solve everything
The worship field must include:
How people worship it

Festivals

Prayers

Taboos

Priests or sacred orders

Offerings

Regional differences
The symbols field must include multiple symbols, not one generic symbol.
sacredSites must be filled with important sacred places.
The ability structure must include:
passive

basicManifestations

rareManifestation

specialManifestation

ultimate
basicManifestations should include at least 2 manifestations if the template allows.
The divine abilities must feel divine, metaphysical, and continent-scale.
Do not make them simple combat moves.
24.2 Divine Helpers
Create exactly 5 divine helpers unless the continent details require otherwise.
Each helper must include:
name

title

rank

level

gender

apparentAge

domain

faction

role

appearance

personality

background

worship

symbols

sacredSites

abilities

relationships
Each divine helper must govern one major expression of the continent’s principle.
For example:
If the continent is storm-based, helpers may govern thunder, lightning, cloud, wind, cyclone.

If the continent is ocean-based, helpers may govern tide, pearl, abyss, coral, drowned memory.

If the continent is fire-based, helpers may govern flame, ash, forge, sun, rebirth.

If the continent is root-based, helpers may govern soil, seed, ancestor, fungus, stone.
Each helper must feel different.
Do not make five copies of the same god.
Each helper should have:
A unique visual form

A unique worship tradition

A unique sacred site

A unique divine ability style

A unique relationship with the overseeing divine force

A unique opposing demon helper

25. RELATIONSHIPS REQUIREMENTS
All relationship objects must be complete.
They must include:
allies

enemies

respects

family
Do not leave these empty unless the lore demands it.
Allies should name beings, factions, countries, or divine orders.
Enemies should include anti-divine forces, rival gods, corrupted entities, or mythic enemies.
Respects should include beings the character honors even if they oppose them.
Family must preserve the exact template structure:
father

mother

spouse

children
If family is unknown, write a mythic explanation rather than leaving it blank.
Example:
"father": "No mortal father; said to have formed from the first eclipse-shadow."

26. ANTI-DIVINE FORCES REQUIREMENTS
The antiDivineForces object must be complete.
It must include all branches shown in the template, such as:
overseeing

demonHelpers

bestiary

corruptionSigns

cult
If the template places bestiary, corruptionSigns, and cult outside or inside antiDivineForces, follow the template placement exactly.
26.1 Overseeing Anti-Divine Force
The overseeing anti-divine force is the main enemy of the continent’s principle.
It must be the philosophical opposite of the divine force.
Examples:
Divine force of breath → anti-divine force of suffocation

Divine force of memory → anti-divine force of forgetting

Divine force of flame → anti-divine force of cold ash or endless hunger

Divine force of roots → anti-divine force of rot or severance

Divine force of tides → anti-divine force of stagnant flood or thirst

Divine force of dreams → anti-divine force of waking nightmare

Divine force of mirrors → anti-divine force of false reflection
The anti-divine force must include:
name

title

alsoKnownAs

rank

level

gender

apparentAge

domain

faction

role

appearance

personality

background

worship

symbols

sacredSites

abilities

relationships
The anti-divine force should not be generic evil.
It should have a seductive philosophy.
It should offer something tempting:
Peace without pain

Freedom without consequence

Immortality without growth

Silence without grief

Fire without warmth

Memory without truth

Beauty without life

Order without choice

Power without responsibility

Rest without breath
Its personality should include:
What it wants

Why it thinks it is right

How it manipulates mortals

What it hates about the divine principle

What it fears

What it cannot understand
Its abilities must be metaphysical and terrifying.
26.2 Demon Helpers
Create exactly 5 demon helpers unless the continent details require otherwise.
Each demon helper must corrupt one divine helper’s domain.
Each demon helper must include:
name

title

rank

level

gender

apparentAge

domain

faction

role

appearance

personality

background

worship

symbols

sacredSites

abilities

relationships
Each demon helper must be directly opposed to one divine helper.
Do not make random demons.
Create a clear mirror structure:
Divine helper 1 → Demon helper 1

Divine helper 2 → Demon helper 2

Divine helper 3 → Demon helper 3

Divine helper 4 → Demon helper 4

Divine helper 5 → Demon helper 5
Each demon helper must have:
A unique corruption method

A unique cultic influence

A unique sacred or profane site

A unique monster influence

A unique corruption sign

A unique fear or limitation

27. CULT REQUIREMENTS
The cult object must be complete.
It must include:
name

description

symbols

recruitment

rituals
The cult must be connected to the anti-divine force.
The cult should not be cartoonishly evil.
It should have:
A seductive promise

A social function

A hidden hierarchy

A recruitment strategy

A public mask

A private doctrine

A relationship to poor people, nobles, soldiers, priests, scholars, exiles, or grieving families

Rituals that reflect the anti-divine principle

Symbols that can appear in cities, ruins, dreams, tattoos, songs, clothing, architecture, or corrupted nature
The cult’s description should explain:
Who joins

Why they join

What they are promised

What they actually become

How they spread

How the divine forces fight them

How they influence politics

How they corrupt monsters, flora, fauna, and sacred sites
The rituals field should describe multiple rituals, such as:
Initiation ritual

Publicly acceptable ritual

Secret corruption ritual

Sacrifice or offering

Anti-divine summoning

Final transformation rite

28. CORRUPTION SIGNS REQUIREMENTS
Create at least 12 to 18 corruption signs.
These must be different from erosionSigns.
Corruption signs show the active influence of the anti-divine force.
They should be specific, visible, and frightening.
Each corruption sign should show one of these:
A sacred element becoming wrong

Animals behaving unnaturally

Flora growing in impossible forms

People changing spiritually

Geography becoming infected

Divine symbols reversing

Rulers becoming compromised

Monsters mutating

Weather or natural law becoming hostile

Sacred sites losing protection

Children, dreams, shadows, reflections, songs, blood, breath, or memory changing
Do not write vague signs like:
Evil spreads.

Darkness grows.

Monsters appear.
Write concrete signs like:
Temple candles burn downward into the floor and leave frost instead of wax.

Wolves stop howling and begin speaking the names of the dead.

Rivers carry reflections of people who are not standing nearby.

Priests wake with their prayers written backward under their skin.
Only use signs that fit the new continent.
29. BESTIARY REQUIREMENTS — VERY IMPORTANT
The bestiary object must be one of the deepest parts of the JSON.
Do not make it short.
Do not make only 30 creatures unless I specifically ask for 30.
Use the expanded rank distribution below.
The bestiary must include creatures from weak to godlike.
Each creature must be fully developed.
The bestiary must include ordinary animals, magical beasts, spirits, corrupted creatures, apex predators, sacred beasts, legendary beasts, calamity monsters, divine-adjacent beings, anti-divine horrors, and X-rank cosmic entities.
29.1 Required Bestiary Rank Distribution
Create a minimum of 69 bestiary creatures using this rank distribution:
Low to High Mortal / Common Magical Scale
Create at least 2 creatures for each of these ranks:
F-

F

F+

E-

E

E+

D-

D

D+

C-

C

C+

B-

B

B+
This creates 30 creatures minimum from F- to B+.
Elite / High Monster Scale
Create exactly or at least 3 creatures for each of these ranks:
A-

A

A+
This creates 9 creatures minimum from A- to A+.
Legendary / Mythic / Calamity Scale
Create exactly or at least 3 creatures for each of these ranks:
S-

S

S+

SS-

SS

SS+

SSS-

SSS

SSS+
This creates 27 creatures minimum from S- to SSS+.
Divine / Cosmic Scale
Create at least 1 creature or entity for each of these ranks:
X-

X

X+
This creates 3 creatures minimum from X- to X+.
29.2 Total Bestiary Count
The bestiary must contain at least:
69 total creatures.
Calculation:
F- to B+ = 15 rank tiers × 2 creatures each = 30 creatures

A- to A+ = 3 rank tiers × 3 creatures each = 9 creatures

S- to SSS+ = 9 rank tiers × 3 creatures each = 27 creatures

X- to X+ = 3 rank tiers × 1 creature each = 3 creatures
Total = 30 + 9 + 27 + 3 = 69 creatures minimum.
Do not output fewer than 69 creatures.
If the model cannot fit everything in one response, it must still preserve valid JSON and continue the array until the required count is met. The final result must be complete.
29.3 Required Bestiary Order
List the creatures in ascending rank order:
all F- creatures

all F creatures

all F+ creatures

all E- creatures

all E creatures

all E+ creatures

all D- creatures

all D creatures

all D+ creatures

all C- creatures

all C creatures

all C+ creatures

all B- creatures

all B creatures

all B+ creatures

all A- creatures

all A creatures

all A+ creatures

all S- creatures

all S creatures

all S+ creatures

all SS- creatures

all SS creatures

all SS+ creatures

all SSS- creatures

all SSS creatures

all SSS+ creatures

all X- creatures

all X creatures

all X+ creatures
Do not mix ranks randomly.
29.4 Required Fields for Every Bestiary Creature
Every creature must include:
rank

level

name

alternativeNames

species

classification

elementalAffinity

temperament

diet

habitat

taming

physicalDescription

abilities

stats

drops

evolution

location

backstory
Do not skip any field for any creature.
29.5 Alternative Names
alternativeNames must be an array.
Include at least 2 alternative names for most creatures.
For very common creatures, include folk names.
For legendary creatures, include mythic titles.
Example:
"alternativeNames": ["Ashling", "Little Ember", "Hearth-Spark"]

29.6 Species and Classification
species should describe what the creature is biologically or spiritually.
Examples:
Ember Rodent

Moonlit Cervid

Coral Serpent

Root-Spirit

Thunder-Bird

Ashen Construct

Divine Beast

Anti-Divine Horror

Primordial Balancer
classification should describe its category.
Examples:
Beast

Spirit

Elemental

Insectoid

Reptile

Avian

Amphibian

Construct

Undead

Plant-Beast

Dragonkin

Celestial

Abyssal

Anti-Divine

Divine

Primordial

29.7 Elemental Affinity
elementalAffinity must match the continent’s element system.
Do not make random affinities.
Use combinations such as:
Flame / Ash

Tide / Memory

Stone / Bone

Wind / Thunder

Root / Decay

Moon / Dream

Sand / Glass

Blood / Iron

Frost / Silence

Shadow / Mirror

29.8 Temperament
Temperament must be specific.
Examples:
Curious but cowardly

Territorial during monsoon season

Gentle unless its nest is approached

Predatory and patient

Sacred and judgmental

Playful toward children but hostile to oathbreakers

Calm until it senses anti-divine corruption

Aggressive only during eclipses

29.9 Diet
Diet must be lore-specific.
Examples:
Lichen, candle smoke, and mineral dew

Small insects and moonlit grasses

Rusted iron and battlefield grief

Memories shed during sleep

Lightning-struck fruit

Sacred lotus roots

Blood-warmed stones

Corrupted prayer ash
Do not write only “plants” or “meat” unless expanded with detail.
29.10 Habitat
Habitat must be tied to regions and countries.
Examples:
Found in the salt caves beneath the Mirror Coast

Nests among the black pines of the Ashen Crown

Lives only near temples where bells are never rung

Migrates between floating wetlands during the red moon

Haunts abandoned pilgrimage roads

29.11 Taming Object
Every creature must include:
difficulty

method

class

bondingTime

lifespan
Taming difficulty should scale with rank.
Examples:
F-rank: Easy, several days

E-rank: Mild, one to two weeks

D-rank: Moderate, one month

C-rank: Difficult, several months

B-rank: Very difficult, one year

A-rank: Extreme, several years

S-rank: Mythic pact only

SS-rank: Sacred bloodline pact or divine permission

SSS-rank: Nearly impossible

X-rank: Cannot be tamed; only negotiated with, worshiped, sealed, or survived
Do not leave X-rank taming blank.
For X-rank creatures, write:
"difficulty": "Impossible by ordinary means"

"method": "Cannot be tamed; only invoked through cosmic covenant, divine permission, or world-scale sacrifice."

29.12 Physical Description
Every creature must include:
overview

head

body

movement
The head object must include every field shown in the template:
shape

size

eyes

ears

nose

mouth

facialFeatures
The body object must include every field shown in the template:
height

weight

build

fur

legs

arms

tail

skin

distinctiveFeatures
If a creature does not naturally have one of these body parts, still fill the field with an equivalent explanation.
Examples:
"ears": "No true ears; it senses vibration through crescent-shaped horn membranes."

"arms": "No arms; two drifting ribbon-limbs perform grasping motions."

"fur": "No fur; its body is covered in overlapping glass scales."

"tail": "No true tail; a trailing plume of ash acts as a balance organ."
Do not leave any anatomical field blank.
29.13 Movement
Movement should describe how the creature travels.
Examples:
Hops in short sparks

Crawls like spilled shadow

Glides on heated air

Walks upside down beneath bridges

Swims through stone as if it were water

Flies only during thunderstorms

Teleports between reflections

Moves by folding distance around its body

29.14 Bestiary Abilities
Every creature must include:
passive

basicMoves

rareAbility

specialMove

ultimate
Every ability must include:
name

description

cooldown if the template contains cooldown
If the template shows two basic moves, every creature must have two basic moves.
Cooldowns should scale with power.
Examples:
F-rank basic move cooldown: 5–15 seconds

C-rank rare ability cooldown: 1–5 minutes

A-rank special move cooldown: 10–30 minutes

S-rank ultimate cooldown: once per day or once per battle

SSS-rank ultimate cooldown: once per year, once per eclipse, once per age

X-rank ultimate cooldown: once per era, only under cosmic conditions, or cannot be measured in mortal time
Abilities must match the creature.
Do not give the same generic “bite” and “claw” to every creature.
29.15 Stats
Every creature must include:
HP

MP

STR

INT

AGI

END

ZEN

ELE
Stats must scale by rank.
Suggested stat ranges:
F Ranks

HP: 5–40

MP: 0–30

STR: 1–8

INT: 1–8

AGI: 2–15

END: 1–8

ZEN: 0–15

ELE: 0–15

E Ranks

HP: 30–90

MP: 10–70

STR: 5–18

INT: 3–18

AGI: 8–25

END: 5–20

ZEN: 5–30

ELE: 5–30

D Ranks

HP: 80–180

MP: 30–120

STR: 15–35

INT: 8–35

AGI: 15–45

END: 15–40

ZEN: 15–50

ELE: 15–55

C Ranks

HP: 160–350

MP: 70–220

STR: 30–70

INT: 20–70

AGI: 30–85

END: 30–80

ZEN: 30–100

ELE: 35–110

B Ranks

HP: 300–700

MP: 150–450

STR: 60–130

INT: 50–140

AGI: 60–150

END: 70–160

ZEN: 80–190

ELE: 90–210

A Ranks

HP: 650–1,500

MP: 350–1,000

STR: 120–300

INT: 120–320

AGI: 130–340

END: 150–360

ZEN: 180–450

ELE: 200–500

S Ranks

HP: 1,400–4,000

MP: 900–3,000

STR: 280–800

INT: 300–900

AGI: 300–950

END: 350–1,000

ZEN: 500–1,400

ELE: 550–1,600

SS Ranks

HP: 3,500–12,000

MP: 2,500–9,000

STR: 700–2,000

INT: 800–2,500

AGI: 750–2,700

END: 900–3,000

ZEN: 1,200–4,000

ELE: 1,400–4,500

SSS Ranks

HP: 10,000–60,000

MP: 8,000–50,000

STR: 1,800–10,000

INT: 2,000–15,000

AGI: 2,000–15,000

END: 2,500–18,000

ZEN: 4,000–30,000

ELE: 5,000–35,000

X Ranks

HP: 50,000+

MP: 50,000+

STR: 10,000+

INT: 10,000+

AGI: 10,000+

END: 10,000+

ZEN: 30,000+

ELE: 30,000+
X-rank stats may be symbolic but must still be numeric if the template requires numbers.
29.16 Drops
Every bestiary creature must include at least 2 drops if the template shows 2 drop objects.
Each drop must include:
name

rarity

use
Drop rarity examples:
Common

Uncommon

Rare

Very Rare

Epic

Legendary

Mythic

Divine

Anti-Divine

Primordial
Drops must fit the creature.
Do not give random loot.
Uses should include:
Alchemy

Weapon forging

Armor crafting

Medicine

Rituals

Spellcasting

Cooking

Mount training

Divine offerings

Anti-corruption purification

Forbidden cult practices

29.17 Evolution
Every creature must include:
chain1

chain2
Each chain must include:
name

condition

newRank

newName
If the creature evolves, describe the evolution.
If the creature does not evolve, preserve the fields and explain why.
Examples:
"evolution": {

  "chain1": {

    "name": "Moon-Bathed Growth",

    "condition": "After surviving seven full moons in a sacred grove without feeding on corrupted matter.",

    "newRank": "E+",

    "newName": "Lunar Grove-Hart"

  },

  "chain2": {

    "name": "No Further Natural Evolution",

    "condition": "Cannot evolve further without direct divine blessing.",

    "newRank": "None",

    "newName": "None"

  }

}
For X-rank beings:
Evolution should be impossible, cyclical, cosmic, or mythic.

Do not remove the fields.

29.18 Location
Every creature must have a specific location.
Do not write only:
Everywhere

Forests

Mountains
Write specific locations tied to your generated regions and countries.
29.19 Backstory
Every creature must have a backstory.
For weak creatures, the backstory can be short but still specific.
For A-rank and above, the backstory should be mythic.
For S-rank and above, include:
Historical role

Myth

Fear or reverence

Relationship to divine or anti-divine forces
For X-rank, include:
Cosmic origin

Relationship to the continent’s creation

Why it still exists

Why mortals cannot fully understand it

30. BESTIARY DIVERSITY RULES
The 69+ creatures must not all be beasts.
Include variety:
Tiny harmless creatures

Pests

Domestic animals

Mounts

Swarm creatures

Forest creatures

Cave creatures

River creatures

Sky creatures

Spirits

Elementals

Constructs

Undead or ancestral beings if fitting

Plant-beasts

Dragonkin

Sacred beasts

Corrupted beasts

Anti-divine horrors

Divine beasts

Primordial beings

Balancer-related beings
Avoid repeating:
Same body shape

Same attack type

Same habitat

Same diet

Same temperament

Same evolution chain

Same drops
Every rank tier should feel stronger than the previous tier.
31. BESTIARY COUNT SELF-CHECK
Before output, count the bestiary creatures.
Confirm internally:
F- has at least 2

F has at least 2

F+ has at least 2

E- has at least 2

E has at least 2

E+ has at least 2

D- has at least 2

D has at least 2

D+ has at least 2

C- has at least 2

C has at least 2

C+ has at least 2

B- has at least 2

B has at least 2

B+ has at least 2

A- has at least 3

A has at least 3

A+ has at least 3

S- has at least 3

S has at least 3

S+ has at least 3

SS- has at least 3

SS has at least 3

SS+ has at least 3

SSS- has at least 3

SSS has at least 3

SSS+ has at least 3

X- has at least 1

X has at least 1

X+ has at least 1
If any rank does not meet the required number, add more complete creatures before output.
Do not output the JSON until the bestiary count is correct.
32. FINAL SELF-AUDIT BEFORE OUTPUT
Before producing the final JSON, silently audit the entire JSON.
Check:
Is it valid JSON?

Are all template keys present?

Are all nested template keys present?

Are all objects still objects?

Are all arrays still arrays?

Are all blank strings filled?

Are all important arrays populated?

Are all IDs lowercase kebab-case?

Are all descriptions lore-specific?

Are all regions complete?

Are all countries complete?

Are all rulers complete?

Are all ruler appearances complete?

Are all ruler abilities complete?

Are all capitals complete?

Are all keyLocations complete?

Are all armies complete?

Are all army leaders complete?

Are all army leader abilities complete?

Are all settlements complete?

Are all heroes complete?

Are all hero abilities complete?

Are country-level flora and fauna complete?

Is top-level flora complete?

Is top-level fauna complete?

Are legendary monsters complete?

Is the balancer complete?

Are erosionSigns complete?

Is erosionThreat complete?

Are tags complete?

Is divineForces complete?

Is divineForces.overseeing complete?

Are divineForces.helpers complete?

Are divine relationships complete?

Is antiDivineForces complete?

Is antiDivineForces.overseeing complete?

Are demonHelpers complete?

Are anti-divine relationships complete?

Is bestiary present?

Does bestiary contain at least 69 creatures?

Does every required rank have the required creature count?

Does every bestiary creature have all required fields?

Does every bestiary creature have taming?

Does every bestiary creature have physicalDescription?

Does every bestiary creature have head and body details?

Does every bestiary creature have abilities?

Does every bestiary creature have stats?

Does every bestiary creature have drops?

Does every bestiary creature have evolution?

Does every bestiary creature have location?

Does every bestiary creature have backstory?

Are corruptionSigns complete?

Is cult complete?

Does every section match the continent’s theme?

Are divine and anti-divine forces philosophically opposed?

Is there no markdown?

Is there no explanation?

Is the final response only JSON?
If any answer is no, fix the JSON before output.
33. WORLD OVERVIEW
Paste the world overview here:
<<<WORLD_OVERVIEW>>>
34. NEW CONTINENT DETAILS
Paste the new continent details here:
<<<NEW_CONTINENT_DETAILS>>>
35. ABSOLUTE JSON TEMPLATE
Paste the absolute JSON template here.
You must preserve every key, object, array, and nested branch.
<<<ABSOLUTE_JSON_TEMPLATE>>>
36. FINAL COMMAND
Generate the complete continent JSON now.
Remember:
Output only valid JSON.

Use the template exactly.

Do not remove any key.

Do not rename any key.

Do not move any key.

Do not skip any nested object.

Do not skip any array.

Fill every blank.

Make every description rich and specific.

Make the continent feel complete.

Make the lore internally consistent.

Include all divine forces.

Include all anti-divine forces.

Include all demon helpers.

Include cult.

Include corruptionSigns.

Include erosionSigns.

Include erosionThreat.

Include flora.

Include fauna.

Include legendaryMonsters.

Include balancer.

Include countries.

Include rulers.

Include capitals.

Include keyLocations.

Include armies.

Include army leaders.

Include settlements.

Include heroes.

Include abilities.

Include relationships.

Include sacredSites.

Include bestiary.

Bestiary must have at least 69 creatures.

Bestiary must follow the rank distribution exactly.

Every bestiary creature must be complete.

Do not output markdown.

Do not explain.

Return only the final JSON object.