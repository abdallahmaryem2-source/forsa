import "./catalog.js";
import "./favorites.js";
import "./detail.js";
import "./cart.js";

const FAVORITES_KEY = "deuxieme-tour:favorites";
const THEME_KEY = "deuxieme-tour:theme";

function readFavorites() {
  try {
    const stored = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function writeFavorites(favorites) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch {
    // The page still works if storage is disabled; the current interaction remains visible.
  }
}

function syncFavorites() {
  const favorites = readFavorites();
  document.querySelectorAll("[data-favorite]").forEach((button) => {
    const isFavorite = favorites.includes(button.dataset.favorite);
    button.setAttribute("aria-pressed", String(isFavorite));
    if (button.classList.contains("favorite-button")) button.textContent = isFavorite ? "♥" : "♡";
    else button.textContent = isFavorite ? "♥ Retirer des favoris" : "♡ Ajouter aux favoris";
  });
  document.querySelectorAll("[data-favorite-count]").forEach((counter) => {
    counter.textContent = String(favorites.length);
    counter.setAttribute("aria-label", `${favorites.length} favori${favorites.length > 1 ? "s" : ""}`);
  });
}

function setupTheme() {
  let savedTheme = null;
  try { savedTheme = localStorage.getItem(THEME_KEY); } catch { /* System default stays usable. */ }
  if (savedTheme === "dark" || savedTheme === "light") document.documentElement.dataset.theme = savedTheme;
  const button = document.querySelector(".theme-toggle");
  if (!button) return;
  const updateButton = () => {
    const isDark = document.documentElement.dataset.theme === "dark";
    button.setAttribute("aria-label", isDark ? "Activer le mode clair" : "Activer le mode sombre");
    button.querySelector("span").textContent = isDark ? "☀" : "☾";
  };
  updateButton();
  button.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch { /* Theme remains active for this page. */ }
    updateButton();
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== THEME_KEY) return;
    if (event.newValue === "dark" || event.newValue === "light") document.documentElement.dataset.theme = event.newValue;
    else delete document.documentElement.dataset.theme;
    updateButton();
  });
}

function setupMenu() {
  const button = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".site-nav");
  if (!button || !navigation) return;
  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    button.querySelector(".sr-only").textContent = isOpen ? "Ouvrir le menu" : "Fermer le menu";
    navigation.classList.toggle("is-open", !isOpen);
  });
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      button.setAttribute("aria-expanded", "false");
      button.querySelector(".sr-only").textContent = "Ouvrir le menu";
      navigation.classList.remove("is-open");
    }
  });
}

function setupFavorites() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-favorite]");
    if (!button) return;
    const id = button.dataset.favorite;
    const favorites = readFavorites();
    const updated = favorites.includes(id) ? favorites.filter((favorite) => favorite !== id) : [...favorites, id];
    writeFavorites(updated);
    syncFavorites();
    document.dispatchEvent(new CustomEvent("favoriteschange", { detail: { favorites: updated } }));
  });
  syncFavorites();
  window.addEventListener("storage", (event) => {
    if (event.key === FAVORITES_KEY) syncFavorites();
  });
}

setupTheme();
setupMenu();
setupFavorites();

const listingForm = document.querySelector("#listing-form");
if (listingForm) {
  const status = document.querySelector("#form-status");
  const previewButton = listingForm.querySelector("button[type='button']");
  const photoInput = listingForm.querySelector("#photo");
  const validatePhoto = () => {
    const file = photoInput?.files?.[0];
    photoInput?.setCustomValidity(file && file.size > 5 * 1024 * 1024 ? "La photo doit peser 5 Mo maximum." : "");
  };
  photoInput?.addEventListener("change", validatePhoto);
  previewButton?.addEventListener("click", () => {
    status.textContent = "";
    listingForm.querySelectorAll("[data-error-for]").forEach((element) => { element.textContent = ""; });
    validatePhoto();
    if (!listingForm.reportValidity()) {
      status.textContent = "Vérifie les champs indiqués avant de continuer.";
      return;
    }
    const data = new FormData(listingForm);
    const title = String(data.get("title")).trim();
    status.textContent = `Belle idée ! « ${title} » est prête à être prévisualisée. Cette démo ne publie pas l'annonce.`;
    status.focus?.();
  });
}
