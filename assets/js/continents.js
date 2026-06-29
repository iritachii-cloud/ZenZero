import { loadCollection, getNavigation, loadJSON } from "./data-service.js";
import { initNavbar } from "./navbar.js";
import { initTheme } from "./theme.js";
import { qs, qsa, escapeHTML, firstLetter } from "./utils.js";

// ============================================================
// STATE
// ============================================================
let allContinents = [];
let swiperInstance = null;

// ============================================================
// DOM REFS
// ============================================================
const grid = qs("[data-continent-grid]");
const modal = qs("[data-continent-modal]");
const modalClose = qsa("[data-modal-close]");
const modalName = qs("[data-modal-name]");
const modalSubtitle = qs("[data-modal-subtitle]");
const modalPrinciple = qs("[data-modal-principle]");
const modalSigil = qs("[data-modal-sigil]");
const modalSlides = qs("[data-modal-slides]");
const modalDanger = qs("[data-modal-danger]");
const modalTags = qs("[data-modal-tags]");
const modalCounter = qs("[data-modal-counter]");

// ============================================================
// LOAD DETAIL
// ============================================================
async function loadDetail(id) {
  try {
    const url = `../data/continents/detail/${id}.json`;
    return await loadJSON(url);
  } catch (error) {
    console.warn(`Could not load detail for ${id}, using fallback.`, error);
    return null;
  }
}

// ============================================================
// RENDER CARDS
// ============================================================
function renderCard(continent) {
  const color = continent.visualAccent?.primary || continent.accentColor || "#8fd6ff";
  const tags = continent.tags || [];

  return `
    <article
      class="continent-card--atlas reveal"
      style="--card-color: ${escapeHTML(color)}"
      data-continent-id="${escapeHTML(continent.id)}"
      role="button"
      tabindex="0"
      aria-label="Open ${escapeHTML(continent.name)} codex"
    >
      <div class="continent-card--atlas__inner">
        <div class="continent-card--atlas__top">
          <div>
            <h3>${escapeHTML(continent.name)}</h3>
            <p class="continent-card--atlas__title">${escapeHTML(continent.title)}</p>
          </div>
          <span class="continent-card--atlas__sigil" aria-hidden="true">${escapeHTML(firstLetter(continent.name))}</span>
        </div>

        <p class="continent-card--atlas__summary">${escapeHTML(continent.summary)}</p>

        <div class="continent-card--atlas__meta">
          ${tags.slice(0, 4).map(t => `<span class="tag-chip" style="--continent-color: ${escapeHTML(color)}">${escapeHTML(t)}</span>`).join("")}
        </div>

        <div class="continent-card--atlas__footer">
          <span class="danger-badge">${escapeHTML(continent.erosionThreat?.level || "Erosion Watch")}</span>
          <span class="continent-card--atlas__explore">Explore Codex</span>
        </div>
      </div>
    </article>
  `;
}

function renderCards(continents) {
  if (!continents || !continents.length) {
    grid.innerHTML = `<div class="state-card">No continents found in the archive.</div>`;
    return;
  }

  grid.innerHTML = continents.map(renderCard).join("");

  qsa(".continent-card--atlas", grid).forEach((card) => {
    const id = card.dataset.continentId;
    const continent = allContinents.find(c => c.id === id);
    if (continent) {
      card.addEventListener("click", () => openModal(continent));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(continent);
        }
      });
    }
  });
}

// ============================================================
// MODAL — BUILD SLIDES
// ============================================================
function buildSlides(continent, detail) {
  const overview = detail?.overview || continent.description || continent.summary || "No description available.";
  const geography = detail?.geography || "No geography recorded.";
  const history = detail?.history || "No history recorded.";
  const regions = detail?.regions || continent.regions || [];
  const races = detail?.races || continent.races || [];
  const religion = detail?.religion || "No religious data recorded.";
  const keyLocations = detail?.keyLocations || [];
  const erosionSigns = detail?.erosionSigns || [];
  const divine = detail?.divineForces || continent.divineForce || null;
  const antiDivine = detail?.antiDivineForces || continent.antiDivineForce || null;
  const balancer = detail?.balancer || null;
  const heroes = detail?.heroes || [];
  const rulers = detail?.rulers || [];
  const armies = detail?.armies || [];
  const floraFauna = detail?.floraFauna || [];
  const erosionThreat = detail?.erosionThreat || continent.erosionThreat || null;

  return `
    <!-- Slide 1: Overview + Geography -->
    <div class="swiper-slide">
      <h3>Overview</h3>
      <p>${escapeHTML(overview)}</p>
      <h3 style="margin-top: var(--space-4);">Geography</h3>
      <p>${escapeHTML(geography)}</p>
    </div>

    <!-- Slide 2: History -->
    <div class="swiper-slide">
      <h3>History &amp; Origins</h3>
      <p>${escapeHTML(history)}</p>
      ${keyLocations.length ? `
        <h3 style="margin-top: var(--space-4);">Key Locations</h3>
        <ul>${keyLocations.map(l => `<li><strong>${escapeHTML(l.name)}</strong> (${escapeHTML(l.type || "Location")})<br>${escapeHTML(l.description)}</li>`).join("")}</ul>
      ` : ""}
    </div>

    <!-- Slide 3: Regions + Polities -->
    <div class="swiper-slide">
      <h3>Seven Sacred Regions</h3>
      ${regions.length ? regions.map(r => `
        <h4 style="margin-top: var(--space-3); color: var(--accent-gold);">${escapeHTML(r.name)}</h4>
        <p style="font-size:0.92rem;">${escapeHTML(r.summary)}</p>
        ${r.polities ? `<ul style="margin-top: var(--space-2); font-size:0.9rem;">${r.polities.map(p => `
          <li><strong>${escapeHTML(p.name)}</strong> — ${escapeHTML(p.ruler)}<br>${escapeHTML(p.summary || "")}</li>
        `).join("")}</ul>` : ""}
      `).join("") : "<p>No regions documented.</p>"}
    </div>

    <!-- Slide 4: Peoples + Races -->
    <div class="swiper-slide">
      <h3>Peoples &amp; Races</h3>
      ${races.length ? races.map(r => `
        <h4 style="margin-top: var(--space-3);">${escapeHTML(r.name)}</h4>
        <p style="font-size:0.92rem;">${escapeHTML(r.description)}</p>
        ${r.lifespan ? `<p style="font-size:0.85rem; color:var(--text-muted);">Lifespan: ${escapeHTML(r.lifespan)}</p>` : ""}
      `).join("") : "<p>No races recorded.</p>"}
      ${religion ? `<h3 style="margin-top: var(--space-4);">Religion &amp; Philosophy</h3><p>${escapeHTML(religion)}</p>` : ""}
    </div>

    <!-- Slide 5: Divine, Anti-Divine & Balancer -->
    <div class="swiper-slide">
      <h3>Divine Forces</h3>
      ${divine ? `
        <p><strong>Overseeing:</strong> ${escapeHTML(divine.overseeing?.name || divine.name || "Unknown")}</p>
        <p><em>${escapeHTML(divine.overseeing?.title || divine.title || "")}</em></p>
        <p style="font-size:0.92rem;">${escapeHTML(divine.overseeing?.description || divine.description || "")}</p>
        ${divine.helpers?.length ? `
          <p style="margin-top: var(--space-2);"><strong>Helpers:</strong></p>
          <ul style="font-size:0.9rem;">${divine.helpers.map(h => `
            <li><strong>${escapeHTML(h.name)}</strong> — ${escapeHTML(h.domain)}</li>
          `).join("")}</ul>
        ` : ""}
      ` : "<p>No divine data recorded.</p>"}

      ${antiDivine ? `
        <h3 style="margin-top: var(--space-4); color: var(--accent-red);">Anti-Divine</h3>
        <p><strong>${escapeHTML(antiDivine.name)}</strong></p>
        <p><em>${escapeHTML(antiDivine.title || "")}</em></p>
        <p style="font-size:0.92rem;">${escapeHTML(antiDivine.description || "")}</p>
        ${antiDivine.demonHelpers?.length ? `
          <ul style="font-size:0.9rem; margin-top: var(--space-2);">${antiDivine.demonHelpers.map(d => `
            <li><strong>${escapeHTML(d.name)}</strong> — ${escapeHTML(d.domain)}</li>
          `).join("")}</ul>
        ` : ""}
      ` : ""}

      ${balancer ? `
        <h3 style="margin-top: var(--space-4);">Primordial Balancer</h3>
        <p><strong>${escapeHTML(balancer.name)}</strong></p>
        <p><em>${escapeHTML(balancer.title || "")}</em></p>
        <p style="font-size:0.92rem;">${escapeHTML(balancer.description || "")}</p>
      ` : ""}
    </div>

    <!-- Slide 6: Rulers, Heroes & Armies -->
    <div class="swiper-slide">
      <h3>Rulers &amp; Leaders</h3>
      ${rulers.length ? `<ul style="font-size:0.9rem;">${rulers.map(r => `
        <li><strong>${escapeHTML(r.name)}</strong> — ${escapeHTML(r.title)} (${escapeHTML(r.rank || "Unknown Rank")})</li>
      `).join("")}</ul>` : "<p>No rulers recorded.</p>"}

      <h3 style="margin-top: var(--space-4);">Heroes</h3>
      ${heroes.length ? `<ul style="font-size:0.9rem;">${heroes.map(h => `
        <li><strong>${escapeHTML(h.name)}</strong> — ${escapeHTML(h.role)} (${escapeHTML(h.rank || "Unknown")}, ${escapeHTML(h.race || "Unknown")})</li>
      `).join("")}</ul>` : "<p>No heroes recorded.</p>"}

      <h3 style="margin-top: var(--space-4);">Armies</h3>
      ${armies.length ? `<ul style="font-size:0.9rem;">${armies.map(a => `
        <li><strong>${escapeHTML(a.name)}</strong> (${escapeHTML(a.polity)})<br>${escapeHTML(a.description)}</li>
      `).join("")}</ul>` : "<p>No armies recorded.</p>"}
    </div>

    <!-- Slide 7: Erosion, Threats & Ecology -->
    <div class="swiper-slide">
      <h3 style="color: var(--accent-red);">Erosion Threat</h3>
      ${erosionThreat ? `
        <p><strong>Level:</strong> ${escapeHTML(erosionThreat.level || "Unknown")}</p>
        <p>${escapeHTML(erosionThreat.summary || "No summary available.")}</p>
        ${erosionThreat.antiDivineDriver ? `<p><strong>Driver:</strong> ${escapeHTML(erosionThreat.antiDivineDriver)}</p>` : ""}
      ` : "<p>No Erosion data recorded.</p>"}

      ${erosionSigns.length ? `
        <h3 style="margin-top: var(--space-4);">Signs of Inversion</h3>
        <ul style="font-size:0.9rem;">${erosionSigns.map(s => `<li>${escapeHTML(s)}</li>`).join("")}</ul>
      ` : ""}

      ${floraFauna.length ? `
        <h3 style="margin-top: var(--space-4);">Flora &amp; Fauna</h3>
        <ul style="font-size:0.9rem;">${floraFauna.slice(0, 8).map(f => `
          <li><strong>${escapeHTML(f.name)}</strong> (${escapeHTML(f.type)}) — ${escapeHTML(f.description)}</li>
        `).join("")}</ul>
        ${floraFauna.length > 8 ? `<p style="color:var(--text-muted); font-size:0.85rem;">+ ${floraFauna.length - 8} more species</p>` : ""}
      ` : ""}
    </div>
  `;
}

// ============================================================
// OPEN / CLOSE MODAL
// ============================================================
async function openModal(continent) {
  const color = continent.visualAccent?.primary || continent.accentColor || "#8fd6ff";

  // Show loading state
  modalSlides.innerHTML = `<div class="swiper-slide" style="display:grid;place-items:center;min-height:200px;"><p>Loading codex entry...</p></div>`;
  if (modalCounter) modalCounter.textContent = "Loading...";

  // Load detail
  const detail = await loadDetail(continent.id);

  // Set header
  modalName.textContent = detail?.name || continent.name;
  modalSubtitle.textContent = detail?.title || continent.title || "Continent";
  modalPrinciple.textContent = detail?.principle || continent.principle || "";
  modalSigil.textContent = firstLetter(continent.name);
  modalSigil.style.background = color;
  modalSigil.style.color = "#fff";

  // Danger
  const threat = detail?.erosionThreat || continent.erosionThreat;
  modalDanger.textContent = threat?.level || "Erosion Watch";
  modalDanger.style.borderColor = color;
  modalDanger.style.color = color;

  // Tags
  const tags = detail?.tags || continent.tags || [];
  modalTags.innerHTML = tags.map(t =>
    `<span class="tag-chip" style="--continent-color: ${color}">${escapeHTML(t)}</span>`
  ).join("");

  // Build slides
  modalSlides.innerHTML = buildSlides(continent, detail);

  // Show modal
  modal.classList.add("active");
  document.body.style.overflow = "hidden";

  // Init Swiper
  requestAnimationFrame(() => {
    if (swiperInstance) {
      swiperInstance.destroy(true, true);
      swiperInstance = null;
    }

    const slides = qsa(".swiper-slide", modalSlides);
    const totalSlides = slides.length;

    swiperInstance = new Swiper("[data-modal-swiper]", {
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: "auto",
      coverflowEffect: {
        rotate: 30,
        stretch: 0,
        depth: 120,
        modifier: 1.5,
        slideShadows: true,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      breakpoints: {
        320: { slidesPerView: 1, coverflowEffect: { rotate: 10, depth: 60 } },
        768: { slidesPerView: 1.5, coverflowEffect: { rotate: 20, depth: 80 } },
        1024: { slidesPerView: 2.2, coverflowEffect: { rotate: 30, depth: 120 } },
      },
      on: {
        slideChange: function () {
          if (modalCounter && totalSlides > 0) {
            modalCounter.textContent = `${this.activeIndex + 1} / ${totalSlides}`;
          }
        },
        init: function () {
          if (modalCounter && totalSlides > 0) {
            modalCounter.textContent = `1 / ${totalSlides}`;
          }
        }
      }
    });
  });
}

function closeModal() {
  modal.classList.remove("active");
  document.body.style.overflow = "";
  if (swiperInstance) {
    swiperInstance.destroy(true, true);
    swiperInstance = null;
  }
}

// Close handlers
modalClose.forEach((el) => el.addEventListener("click", closeModal));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    closeModal();
  }
});

// ============================================================
// INIT
// ============================================================
async function init() {
  initTheme();

  try {
    const [navigation, continents] = await Promise.all([
      getNavigation(),
      loadCollection("continents")
    ]);

    allContinents = continents.sort((a, b) => a.order - b.order);
    initNavbar(navigation);
    renderCards(allContinents);

  } catch (error) {
    console.error(error);
    grid.innerHTML = `<div class="state-card">The continents could not load. Start a local server and refresh the page.</div>`;
  }
}

init();