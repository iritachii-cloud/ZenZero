const root = document.querySelector('meta[name="app-root"]')?.content || "./";
const cache = new Map();

function resolvePath(path) {
  return new URL(`${root}${path}`.replace(/\/{2,}/g, "/"), document.baseURI).toString();
}

export async function loadJSON(path) {
  const url = resolvePath(path);

  if (cache.has(url)) {
    return cache.get(url);
  }

  const request = fetch(url).then(async (response) => {
    if (!response.ok) {
      throw new Error(`Could not load ${path}: ${response.status}`);
    }

    return response.json();
  });

  cache.set(url, request);
  return request;
}

export function getSite() {
  return loadJSON("data/site.json");
}

export function getNavigation() {
  return loadJSON("data/navigation.json");
}

export function getManifest() {
  return loadJSON("data/manifest.json");
}

export async function loadCollectionIndex(collectionId) {
  const manifest = await getManifest();
  const collection = manifest.collections?.[collectionId];

  if (!collection) {
    throw new Error(`Unknown collection: ${collectionId}`);
  }

  return loadJSON(collection.index);
}

export async function loadCollection(collectionId) {
  const manifest = await getManifest();
  const collection = manifest.collections?.[collectionId];

  if (!collection) {
    throw new Error(`Unknown collection: ${collectionId}`);
  }

  const index = await loadJSON(collection.index);
  const entries = index.items || [];

  return Promise.all(entries.map((entry) => {
    const itemPath = entry.path || `${collection.itemsPath}${entry.file || `${entry.id}.json`}`;
    return loadJSON(itemPath);
  }));
}
