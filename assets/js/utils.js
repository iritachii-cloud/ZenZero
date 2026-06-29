export function qs(selector, root = document) {
  return root.querySelector(selector);
}

export function qsa(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

export function escapeHTML(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function normalizeText(value = "") {
  return String(value).trim().toLowerCase();
}

export function listText(items = [], fallback = "Unknown") {
  return Array.isArray(items) && items.length ? items.join(", ") : fallback;
}

export function firstLetter(value = "") {
  return String(value).trim().charAt(0).toUpperCase() || "?";
}

export function debounce(callback, delay = 140) {
  let timer = 0;

  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => callback(...args), delay);
  };
}

export function searchBlob(item) {
  return normalizeText(JSON.stringify(item));
}
