import { escapeHTML, qs } from "./utils.js";

function navItemTemplate(item) {
  return `
    <li>
      <a href="${escapeHTML(item.href)}" ${item.current ? 'aria-current="page"' : ""}>
        ${escapeHTML(item.label)}
      </a>
    </li>
  `;
}

function closeMenu(button) {
  document.body.classList.remove("nav-open");
  button?.setAttribute("aria-expanded", "false");
}

export function initNavbar(navigation) {
  const navList = qs("[data-nav-list]");
  const menuToggle = qs("[data-menu-toggle]");
  const navPanel = qs("[data-nav-panel]");

  if (navList && navigation?.primary) {
    navList.innerHTML = navigation.primary.map(navItemTemplate).join("");
  }

  menuToggle?.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("nav-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navPanel?.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      closeMenu(menuToggle);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu(menuToggle);
    }
  });
}
