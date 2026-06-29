// scripts/data-loader.js
export let worldData = null;

const DATA_URL = new URL('../zenData/zenzero-completeworld.json', import.meta.url);

/**
 * Load the complete world data from the JSON file.
 * @returns {Promise<object>} The parsed JSON.
 */
export async function loadWorldData() {
    if (worldData) return worldData;

    try {
        const response = await fetch(DATA_URL);
        if (!response.ok) throw new Error(`HTTP ${response.status} - ${response.statusText}`);
        worldData = await response.json();
        return worldData;
    } catch (error) {
        console.error('Failed to load Zen Zero data:', error);
        worldData = getDummyData();
        return worldData;
    }
}

/**
 * Extract all continents from the data.
 */
export function getContinents() {
    const continents = asArray(worldData?.continents);
    const continentIndex = new Map(asArray(worldData?.continentIndex).map(cont => [cont.id, cont]));

    if (continents.length > 0) {
        return continents.map(cont => normalizeEntity({
            ...continentIndex.get(cont.id),
            ...cont
        }));
    }

    return asArray(worldData?.continentIndex).map(cont => normalizeEntity(cont));
}

/**
 * Flatten all countries from all continents.
 */
export function getAllCountries() {
    const nestedCountries = getCountriesFromContinents();
    if (nestedCountries.length > 0) return nestedCountries;

    return asArray(worldData?.politicalAtlas?.continents).flatMap(continent =>
        asArray(continent.countries).map(country => normalizeEntity(country, {
            continentName: continent.continentName,
            continentId: continent.continentId,
            accentColor: getContinentById(continent.continentId)?.accentColor
        }))
    );
}

/**
 * Gather all heroes from the compiled character atlas, with an older nested fallback.
 */
export function getAllHeroes() {
    const indexedHeroes = asArray(worldData?.charactersAtlas?.heroes).map(hero => normalizeEntity(hero, {
        continentName: getContinentName(hero.continentId),
        type: 'hero'
    }));

    if (indexedHeroes.length > 0) return indexedHeroes;

    return getAllCountries().flatMap(country =>
        asArray(country.heroes).map(hero => normalizeEntity(hero, {
            countryName: country.name,
            continentName: country.continentName,
            continentId: country.continentId,
            type: 'hero'
        }))
    );
}

/**
 * Gather all rulers from the compiled character atlas, with an older nested fallback.
 */
export function getAllRulers() {
    const indexedRulers = asArray(worldData?.charactersAtlas?.rulers).map(ruler => normalizeEntity(ruler, {
        continentName: getContinentName(ruler.continentId),
        type: 'ruler'
    }));

    if (indexedRulers.length > 0) return indexedRulers;

    return getAllCountries()
        .filter(country => country.ruler)
        .map(country => normalizeEntity(country.ruler, {
            countryName: country.name,
            continentName: country.continentName,
            continentId: country.continentId,
            type: 'ruler'
        }));
}

/**
 * Gather gods, helper gods, and balancers.
 */
export function getGods() {
    const indexedGods = asArray(worldData?.divineCosmologyIndex?.continents).flatMap(continent => {
        const context = {
            continentName: continent.continentName,
            continentId: continent.continentId,
            group: 'divine'
        };

        return [
            continent.overseeing && normalizeEntity(continent.overseeing, {
                ...context,
                type: 'overseeing-god'
            }),
            ...asArray(continent.helpers).map(god => normalizeEntity(god, {
                ...context,
                type: 'helper-god'
            })),
            continent.balancer && normalizeEntity(continent.balancer, {
                ...context,
                type: 'balancer'
            })
        ].filter(Boolean);
    });

    if (indexedGods.length > 0) return indexedGods;

    return [
        ...asArray(worldData?.cosmology?.overseeingGods).map(god => normalizeEntity(god, { type: 'overseeing-god' })),
        ...getContinents().flatMap(continent =>
            asArray(continent.divine?.helperGods).map(god => normalizeEntity(god, {
                continentName: continent.name,
                continentId: continent.id,
                type: 'helper-god'
            }))
        )
    ];
}

/**
 * Gather anti-gods and demon helpers.
 */
export function getDemons() {
    const indexedDemons = asArray(worldData?.antiDivineIndex?.continents).flatMap(continent => {
        const context = {
            continentName: continent.continentName,
            continentId: continent.continentId,
            group: 'anti-divine'
        };

        return [
            continent.overseeing && normalizeEntity(continent.overseeing, {
                ...context,
                type: 'anti-god'
            }),
            ...asArray(continent.demonHelpers).map(demon => normalizeEntity(demon, {
                ...context,
                type: 'demon-helper'
            }))
        ].filter(Boolean);
    });

    if (indexedDemons.length > 0) return indexedDemons;

    return [
        ...asArray(worldData?.cosmology?.antiGods).map(demon => normalizeEntity(demon, { type: 'anti-god' })),
        ...getContinents().flatMap(continent =>
            asArray(continent.antiDivine?.demonHelpers).map(demon => normalizeEntity(demon, {
                continentName: continent.name,
                continentId: continent.id,
                type: 'demon-helper'
            }))
        )
    ];
}

/**
 * Gather beasts / monsters.
 */
export function getAllBeasts() {
    const indexedBeasts = asArray(worldData?.bestiaryIndex?.allCreatures).map(beast => normalizeEntity(beast, {
        continentName: beast.continentName || getContinentName(beast.continentId),
        type: 'beast'
    }));

    if (indexedBeasts.length > 0) return indexedBeasts;

    return getContinents().flatMap(continent =>
        [
            ...asArray(continent.fauna).map(beast => normalizeEntity(beast, {
                continentName: continent.name,
                continentId: continent.id,
                type: 'beast'
            })),
            ...asArray(continent.regions).flatMap(region =>
                [
                    ...asArray(region.fauna),
                    ...asArray(region.legendaryMonsters),
                    ...asArray(region.bestiary)
                ].map(beast => normalizeEntity(beast, {
                    continentName: continent.name,
                    continentId: continent.id,
                    regionName: region.name,
                    type: 'beast'
                }))
            )
        ]
    );
}

export function getImagePath(entity, preferredKeys = ['default', 'real', 'cover', 'banner', 'portrait', 'icon', 'thumbnail']) {
    const images = entity?.images;
    if (typeof entity?.image === 'string') return normalizeAssetPath(entity.image);
    if (typeof images === 'string') return normalizeAssetPath(images);
    if (!images || typeof images !== 'object') return '';

    for (const key of preferredKeys) {
        if (typeof images[key] === 'string') return normalizeAssetPath(images[key]);
    }

    if (Array.isArray(images.gallery) && typeof images.gallery[0] === 'string') {
        return normalizeAssetPath(images.gallery[0]);
    }

    return '';
}

function getCountriesFromContinents() {
    return getContinents().flatMap(continent =>
        asArray(continent.regions).flatMap(region =>
            asArray(region.countries).map(country => normalizeEntity(country, {
                continentName: continent.name,
                continentId: continent.id,
                regionName: region.name,
                accentColor: continent.accentColor
            }))
        )
    );
}

function getContinentById(continentId) {
    return getContinents().find(continent => continent.id === continentId);
}

function getContinentName(continentId) {
    if (!continentId) return '';
    return getContinentById(continentId)?.name || '';
}

function normalizeEntity(entity = {}, context = {}) {
    return {
        ...entity,
        id: entity.id || slugify(entity.name),
        image: entity.image || getImagePath(entity),
        description: getEntityDescription(entity),
        ...context
    };
}

function getEntityDescription(entity = {}) {
    if (typeof entity.description === 'string') return entity.description;
    if (typeof entity.background === 'string') return entity.background;
    if (typeof entity.personality === 'string') return entity.personality;
    if (typeof entity.domain === 'string') return entity.domain;
    if (typeof entity.role === 'string') return entity.role;
    if (typeof entity.physicalDescription?.overview === 'string') return entity.physicalDescription.overview;
    if (typeof entity.summary === 'string') return entity.summary;
    return '';
}

function normalizeAssetPath(path) {
    if (!path) return '';
    if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
    return path.replace(/^\/+/, '');
}

function asArray(value) {
    if (!value) return [];
    return Array.isArray(value) ? value : [value];
}

function slugify(value = '') {
    return String(value)
        .trim()
        .toLowerCase()
        .replace(/['"]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'unknown';
}

// Dummy data for development fallback
function getDummyData() {
    return {
        continents: [
            {
                id: 'peklos',
                name: 'Peklos',
                title: 'The Tempest Throne',
                overview: 'A continent of breath, storm, oath, and motion.',
                regions: [
                    {
                        name: 'Cyclone Cradle',
                        countries: [
                            {
                                id: 'eyeward-protectorate',
                                name: 'Eyeward Protectorate',
                                description: 'A storm-eye nation guarding sacred weather routes.',
                                ruler: { name: 'Myra Windspun', rank: 'SS+', title: 'High-Cycloner' },
                                heroes: [{ name: 'Zephrael', rank: 'S+' }]
                            }
                        ]
                    }
                ]
            }
        ],
        cosmology: {
            overseeingGods: [{ name: 'Vajra-Om', rank: 'X-', title: 'Primordial Breath' }],
            antiGods: [{ name: 'Zephyrax', rank: 'X-', title: 'Suffocating Silence' }]
        }
    };
}
