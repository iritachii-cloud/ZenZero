import { qs, qsa } from "./utils.js";

const storageKey = "zen-zero-theme";
const themes = ["dark", "light"];

function preferredTheme() {
  const saved = localStorage.getItem(storageKey);

  if (themes.includes(saved)) {
    return saved;
  }

  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function updateToggle(theme) {
  qsa("[data-theme-label]").forEach((label) => {
    label.textContent = theme === "dark" ? "Night" : "Dawn";
  });

  qsa("[data-theme-toggle]").forEach((button) => {
    button.setAttribute("aria-label", theme === "dark" ? "Switch to Aether Dawn" : "Switch to Omphalic Night");
  });
}

export function applyTheme(theme) {
  const nextTheme = themes.includes(theme) ? theme : "dark";
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem(storageKey, nextTheme);
  updateToggle(nextTheme);
}

export function initTheme() {
  applyTheme(preferredTheme());

  qs("[data-theme-toggle]")?.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  });
}
