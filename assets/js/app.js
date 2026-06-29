import { loadCollection, getNavigation, getSite } from "./data-service.js";
import { initNavbar } from "./navbar.js";
import { renderContinentCards, renderFeatureCards, renderHeroStats, renderSagaPreview } from "./render-cards.js";
import { initTheme } from "./theme.js";
import { debounce, normalizeText, qs, searchBlob } from "./utils.js";

let allContinents = [];

function setText(selector, value) {
  const target = qs(selector);

  if (target && value) {
    target.textContent = value;
  }
}

function filterContinents(query) {
  const normalized = normalizeText(query);

  if (!normalized) {
    return allContinents;
  }

  return allContinents.filter((continent) => searchBlob(continent).includes(normalized));
}

function initHomeSearch() {
  const form = qs("[data-home-search]");
  const input = qs("#home-search");
  const clearButton = qs("[data-clear-search]");
  const status = qs("[data-search-status]");
  const grid = qs("[data-continent-grid]");

  if (!form || !input || !grid) {
    return;
  }

  const renderSearch = () => {
    const results = filterContinents(input.value);
    renderContinentCards(results, grid);

    if (status) {
      status.textContent = input.value.trim()
        ? `${results.length} continent entries matched.`
        : "Showing all six continent entries.";
    }
  };

  input.addEventListener("input", debounce(renderSearch, 120));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    renderSearch();
    qs("#continents")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  clearButton?.addEventListener("click", () => {
    input.value = "";
    renderSearch();
    input.focus();
  });

  renderSearch();
}

async function initHome() {
  initTheme();

  try {
    const [site, navigation, continents] = await Promise.all([
      getSite(),
      getNavigation(),
      loadCollection("continents")
    ]);

    allContinents = continents.sort((a, b) => a.order - b.order);

    initNavbar(navigation);
    setText("[data-site-kicker]", site.kicker);
    setText("[data-site-title]", site.name);
    setText("[data-site-tagline]", site.tagline);

    renderHeroStats(site.heroStats, qs("[data-hero-stats]"));
    renderContinentCards(allContinents, qs("[data-continent-grid]"));
    renderFeatureCards(site.featuredSections, qs("[data-feature-grid]"));
    renderSagaPreview(site.mainSaga, qs("[data-saga-summary]"), qs("[data-saga-lists]"));
    initHomeSearch();
  } catch (error) {
    console.error(error);
    const grid = qs("[data-continent-grid]");

    if (grid) {
      grid.innerHTML = `<div class="state-card">The codex could not load. Start a local server and refresh the page.</div>`;
    }
  }
}

initHome();
