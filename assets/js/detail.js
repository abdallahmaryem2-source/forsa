import { listings } from "./listings-data.js";

const detail = document.querySelector(".detail-info");
if (detail) {
  const listing = listings.find((item) => item.id === new URLSearchParams(window.location.search).get("id"));
  if (listing) {
    detail.querySelector(".eyebrow").innerHTML = `${listing.category.toLocaleUpperCase("fr")} <span>·</span> ${listing.detail.toLocaleUpperCase("fr")}`;
    detail.querySelector("h1").textContent = listing.title;
    detail.querySelector(".detail-info__price").textContent = `${listing.price.toLocaleString("fr-TN")} DT`;
    detail.querySelector(".detail-info__facts").innerHTML = `<span class="badge badge--condition">${listing.condition}</span><span>${listing.size}</span><span>Publiée il y a 2 jours</span>`;
    detail.querySelector(".seller-card strong").textContent = listing.seller;
    detail.querySelector(".seller-card div span").textContent = `Membre depuis 2024 · ${listing.location}`;
    detail.querySelector(".detail-info__description").textContent = listing.description;
    const mainImage = document.querySelector(".detail-gallery__main img");
    mainImage.src = listing.image.replace("w=700", "w=1200").replace("q=78", "q=84");
    mainImage.alt = listing.alt;
    mainImage.style.objectPosition = listing.imagePosition || "center";
    const thumbnails = document.querySelector(".detail-gallery__thumbs");
    if (listing.galleryImages?.length) {
      thumbnails.innerHTML = listing.galleryImages.map((src, index) => `<img src="${src}" alt="${listing.alt} — photo ${index + 1}" loading="lazy">`).join("");
      thumbnails.hidden = false;
    } else {
      thumbnails.hidden = listing.id !== "veste-jean";
    }
    detail.querySelector(".detail-favorite").dataset.favorite = listing.id;
    const addToCart = detail.querySelector(".detail-add-cart");
    if (addToCart) addToCart.dataset.cartAdd = listing.id;
    detail.querySelector("a.button--primary").href = `mailto:bonjour@forsa.example?subject=${encodeURIComponent(`Intéressé·e par ${listing.title}`)}`;
    document.title = `${listing.title} — FORSA`;
  }
}
