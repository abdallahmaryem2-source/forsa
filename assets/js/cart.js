import { listings } from "./listings-data.js";

const CART_KEY = "deuxieme-tour:cart";
const DELIVERY_FEE = 8;
const FREE_DELIVERY_FROM = 250;

function readCart() {
  try {
    const cart = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
    return cart && typeof cart === "object" && !Array.isArray(cart) ? cart : {};
  } catch { return {}; }
}

function saveCart(cart) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { /* Current-page feedback still works. */ }
  renderCart();
}

const currency = (amount) => `${amount.toLocaleString("fr-TN")} DT`;

function renderCart() {
  const cart = readCart();
  const selected = Object.entries(cart).map(([id, quantity]) => ({ listing: listings.find((item) => item.id === id), quantity: Number(quantity) })).filter(({ listing, quantity }) => listing && Number.isInteger(quantity) && quantity > 0);
  const quantity = selected.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach((counter) => {
    counter.textContent = String(quantity);
    counter.setAttribute("aria-label", `Panier, ${quantity} article${quantity === 1 ? "" : "s"}`);
  });
  const cartLayout = document.querySelector("#cart-layout");
  const cartEmpty = document.querySelector("#cart-empty");
  if (!cartLayout || !cartEmpty) return;
  const itemsNode = document.querySelector("#cart-items");
  itemsNode.replaceChildren();
  selected.forEach(({ listing, quantity: itemQuantity }) => {
    const row = document.createElement("article");
    row.className = "cart-item";
    const smallImage = listing.image.replace("w=700", "w=240");
    const mediumImage = listing.image.replace("w=700", "w=500");
    row.innerHTML = `<a class="cart-item__image" href="annonce.html?id=${encodeURIComponent(listing.id)}"><img src="${mediumImage}" srcset="${smallImage} 240w, ${mediumImage} 500w" sizes="(min-width: 52rem) 6rem, 5.2rem" alt="${listing.alt}" loading="lazy"></a><div class="cart-item__details"><p class="product-card__category">${listing.category} · ${listing.location}</p><h3><a href="annonce.html?id=${encodeURIComponent(listing.id)}">${listing.title}</a></h3><span class="cart-item__condition">${listing.condition}</span><div class="cart-item__controls"><div class="quantity-control" aria-label="Quantité de ${listing.title}"><button type="button" data-quantity-change="-1" data-item-id="${listing.id}" aria-label="Retirer une unité de ${listing.title}">−</button><span>${itemQuantity}</span><button type="button" data-quantity-change="1" data-item-id="${listing.id}" aria-label="Ajouter une unité de ${listing.title}">+</button></div><button type="button" class="cart-item__remove" data-cart-remove="${listing.id}">Retirer</button></div></div><strong class="cart-item__price">${currency(listing.price * itemQuantity)}</strong>`;
    itemsNode.append(row);
  });
  const subtotal = selected.reduce((sum, { listing, quantity: itemQuantity }) => sum + listing.price * itemQuantity, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  document.querySelector("#cart-item-count").textContent = `${quantity} article${quantity === 1 ? "" : "s"}`;
  document.querySelector("#cart-subtotal").textContent = currency(subtotal);
  document.querySelector("#cart-shipping").textContent = shipping === 0 ? "Offerte" : currency(shipping);
  document.querySelector("#cart-total").textContent = currency(subtotal + shipping);
  cartLayout.hidden = quantity === 0;
  cartEmpty.hidden = quantity > 0;
}

function addToCart(id) {
  const listing = listings.find((item) => item.id === id);
  if (!listing) return;
  const cart = readCart();
  cart[id] = (Number(cart[id]) || 0) + 1;
  saveCart(cart);
  const status = document.querySelector("#cart-live-status");
  if (status) status.textContent = `${listing.title} ajouté au panier.`;
}

document.querySelectorAll(".product-card").forEach((card) => {
  const listingLink = card.querySelector('a[href^="annonce.html?id="]');
  const id = new URL(listingLink?.href || "annonce.html", window.location.href).searchParams.get("id");
  const listing = listings.find((item) => item.id === id);
  const body = card.querySelector(".product-card__body");
  if (!listing || !body || body.querySelector("[data-cart-add]")) return;
  const button = document.createElement("button");
  button.className = "cart-add-button";
  button.type = "button";
  button.dataset.cartAdd = listing.id;
  button.textContent = "Ajouter au panier";
  body.append(button);
});

const liveStatus = document.createElement("p");
liveStatus.id = "cart-live-status";
liveStatus.className = "sr-only";
liveStatus.setAttribute("role", "status");
liveStatus.setAttribute("aria-live", "polite");
document.body.append(liveStatus);

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-cart-add]");
  if (addButton) addToCart(addButton.dataset.cartAdd);

  const changeButton = event.target.closest("[data-quantity-change]");
  if (changeButton) {
    const cart = readCart();
    const id = changeButton.dataset.itemId;
    const next = (Number(cart[id]) || 0) + Number(changeButton.dataset.quantityChange);
    if (next <= 0) delete cart[id]; else cart[id] = next;
    saveCart(cart);
  }

  const removeButton = event.target.closest("[data-cart-remove]");
  if (removeButton) {
    const cart = readCart();
    delete cart[removeButton.dataset.cartRemove];
    saveCart(cart);
  }
});

const checkoutForm = document.querySelector("#checkout-form");
if (checkoutForm) {
  checkoutForm.querySelector("button[type='button']")?.addEventListener("click", () => {
    if (!checkoutForm.reportValidity()) return;
    saveCart({});
    document.querySelector("#cart-layout").hidden = true;
    document.querySelector("#cart-empty").hidden = true;
    document.querySelector("#order-success").hidden = false;
    document.querySelector("#order-success h2").focus?.();
  });
}

renderCart();
window.addEventListener("storage", renderCart);
