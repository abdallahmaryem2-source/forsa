import { listings } from "./listings-data.js";

const FAVORITES_KEY = "deuxieme-tour:favorites";
const favoritesGrid = document.querySelector("#favorites-grid");

if (favoritesGrid) {
  const emptyMessage = document.querySelector("#empty-favorites");
  const render = () => {
    let favorites = [];
    try {
      const stored = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
      if (Array.isArray(stored)) favorites = stored;
    } catch { /* An empty saved list is a useful fallback. */ }
    favoritesGrid.replaceChildren();
    favorites.map((id) => listings.find((listing) => listing.id === id)).filter(Boolean).forEach((listing) => {
      const article = document.createElement("article");
      article.className = "product-card";
      const smallerImage = listing.image.replace("w=700", "w=420");
      const largerImage = listing.image.replace("w=700", "w=900");
      article.innerHTML = `<a class="product-card__image" href="annonce.html?id=${encodeURIComponent(listing.id)}"><img src="${listing.image}" srcset="${smallerImage} 420w, ${largerImage} 900w" sizes="(min-width: 64rem) 22vw, (min-width: 42rem) 30vw, 48vw" alt="${listing.alt}" loading="lazy"><span class="badge badge--condition">${listing.condition}</span></a><button class="favorite-button" type="button" data-favorite="${listing.id}" aria-label="Retirer ${listing.title} des favoris" aria-pressed="true">♥</button><div class="product-card__body"><p class="product-card__category">${listing.category} <span>·</span> ${listing.detail}</p><h2><a href="annonce.html?id=${encodeURIComponent(listing.id)}">${listing.title}</a></h2><div class="product-card__bottom"><span class="product-card__price">${listing.price.toLocaleString("fr-TN")} DT</span><span class="product-card__location">↗ ${listing.location}</span></div></div>`;
      favoritesGrid.append(article);
    });
    emptyMessage.hidden = favoritesGrid.childElementCount > 0;
  };
  render();
  document.addEventListener("favoriteschange", render);
  window.addEventListener("storage", render);
}
