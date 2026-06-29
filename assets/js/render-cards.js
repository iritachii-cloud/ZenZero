import { escapeHTML, firstLetter, listText } from "./utils.js";

function tagTemplate(tag, color) {
  return `<span class="tag-chip" style="--continent-color: ${escapeHTML(color)}">${escapeHTML(tag)}</span>`;
}

function regionTemplate(region) {
  return `<li><strong>${escapeHTML(region.name)}:</strong> ${escapeHTML(region.summary)}</li>`;
}

export function renderContinentCards(continents, target) {
  if (!target) {
    return;
  }

  if (!continents.length) {
    target.innerHTML = '<div class="state-card">No continents matched that archive query.</div>';
    return;
  }

  target.innerHTML = continents.map((continent) => {
    const color = continent.visualAccent?.primary || continent.accentColor || "#8fd6ff";
    const elements = listText(continent.elements);
    const regions = (continent.regions || []).slice(0, 7);
    const tags = continent.tags || [];

    return `
      <article class="continent-card reveal" style="--continent-color: ${escapeHTML(color)}" aria-labelledby="${escapeHTML(continent.id)}-title">
        <div class="continent-card__inner">
          <div class="continent-card__top">
            <div>
              <h3 id="${escapeHTML(continent.id)}-title">${escapeHTML(continent.name)}</h3>
              <p class="continent-card__title">${escapeHTML(continent.title)}</p>
            </div>
            <span class="continent-card__sigil" aria-hidden="true">${escapeHTML(firstLetter(continent.name))}</span>
          </div>

          <p class="continent-card__summary">${escapeHTML(continent.summary)}</p>

          <div class="tag-list" aria-label="${escapeHTML(continent.name)} tags">
            ${tags.slice(0, 4).map((tag) => tagTemplate(tag, color)).join("")}
          </div>

          <div class="continent-card__meta">
            <div class="meta-tile">
              <span>Principle</span>
              <strong>${escapeHTML(continent.principle)}</strong>
            </div>
            <div class="meta-tile">
              <span>Elements</span>
              <strong>${escapeHTML(elements)}</strong>
            </div>
            <div class="meta-tile">
              <span>Divine Force</span>
              <strong>${escapeHTML(continent.divineForce?.name || "Unknown")}</strong>
            </div>
            <div class="meta-tile">
              <span>Anti-Divine</span>
              <strong>${escapeHTML(continent.antiDivineForce?.name || "Unknown")}</strong>
            </div>
          </div>

          <details class="region-peek">
            <summary>Seven sacred regions</summary>
            <ul>
              ${regions.map(regionTemplate).join("")}
            </ul>
          </details>

          <div class="continent-card__footer">
            <span class="danger-badge">${escapeHTML(continent.erosionThreat?.level || "Erosion Watch")}</span>
            <a class="button button--ghost" href="#codex-sections" aria-label="View future archive path for ${escapeHTML(continent.name)}">Archive Path</a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

export function renderHeroStats(stats, target) {
  if (!target || !Array.isArray(stats)) {
    return;
  }

  target.innerHTML = stats.map((stat) => `
    <div class="hero-stat reveal">
      <strong>${escapeHTML(stat.value)}</strong>
      <span>${escapeHTML(stat.label)}</span>
    </div>
  `).join("");
}

export function renderFeatureCards(features, target) {
  if (!target || !Array.isArray(features)) {
    return;
  }

  target.innerHTML = features.map((feature) => `
    <article class="feature-card reveal">
      <div>
        <span class="feature-card__meta">${escapeHTML(feature.status)}</span>
        <h3>${escapeHTML(feature.title)}</h3>
      </div>
      <p>${escapeHTML(feature.summary)}</p>
      <a href="${escapeHTML(feature.href)}">${escapeHTML(feature.cta)}</a>
    </article>
  `).join("");
}

export function renderSagaPreview(saga, summaryTarget, listsTarget) {
  if (!saga) {
    return;
  }

  if (summaryTarget) {
    summaryTarget.textContent = saga.summary;
  }

  if (listsTarget) {
    listsTarget.innerHTML = `
      <div class="saga-list">
        <h3>Protagonist Party</h3>
        <ul>${(saga.protagonists || []).map((name) => `<li>${escapeHTML(name)}</li>`).join("")}</ul>
      </div>
      <div class="saga-list">
        <h3>Main Villains</h3>
        <ul>${(saga.villains || []).map((name) => `<li>${escapeHTML(name)}</li>`).join("")}</ul>
      </div>
    `;
  }
}
