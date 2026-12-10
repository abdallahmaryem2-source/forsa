(() => {
  const favoriteKey = "deuxieme-tour:favorites";
  const cartKey = "deuxieme-tour:cart";
  const themeKey = "deuxieme-tour:theme";
  const products = window.marketListings || [];
  const byId = (id) => products.find((item) => item.id === id);
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); } catch { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* UI still updates for this page. */ } };
  const money = (value) => `${Number(value).toLocaleString("fr-TN")} DT`;
  let favorites = read(favoriteKey, []);
  let cart = read(cartKey, {});

  function syncCounts() {
    document.querySelectorAll("[data-favorite-count]").forEach((node) => { node.textContent = favorites.length; node.setAttribute("aria-label", `${favorites.length} favori${favorites.length === 1 ? "" : "s"}`); });
    const count = Object.values(cart).reduce((sum, value) => sum + (Number(value) || 0), 0);
    document.querySelectorAll("[data-cart-count]").forEach((node) => { node.textContent = count; node.setAttribute("aria-label", `Panier, ${count} article${count === 1 ? "" : "s"}`); });
    document.querySelectorAll("[data-favorite]").forEach((button) => {
      const active = favorites.includes(button.dataset.favorite);
      button.setAttribute("aria-pressed", String(active));
      button.textContent = button.classList.contains("favorite-button") ? (active ? "♥" : "♡") : (active ? "♥ Retirer des favoris" : "♡ Ajouter aux favoris");
    });
  }

  function cardMarkup(item) {
    const smallImage = item.image.replace("w=700", "w=420");
    const largeImage = item.image.replace("w=700", "w=900");
    return `<article class="product-card"><a class="product-card__image" href="annonce.html?id=${item.id}"><img src="${item.image}" srcset="${smallImage} 420w, ${largeImage} 900w" sizes="(min-width: 64rem) 22vw, (min-width: 42rem) 30vw, 48vw" alt="${item.alt}" loading="lazy"><span class="badge badge--condition">${item.condition}</span></a><button class="favorite-button" type="button" data-favorite="${item.id}" aria-label="Ajouter ${item.title} aux favoris" aria-pressed="false">♡</button><div class="product-card__body"><p class="product-card__category">${item.category} <span>·</span> ${item.detail}</p><h2><a href="annonce.html?id=${item.id}">${item.title}</a></h2><div class="product-card__bottom"><span class="product-card__price">${money(item.price)}</span><span class="product-card__location">↗ ${item.location}</span></div><button class="cart-add-button" type="button" data-cart-add="${item.id}">Ajouter au panier</button></div></article>`;
  }

  function renderFavorites() {
    const grid = document.querySelector("#favorites-grid");
    if (!grid) {
      syncCounts();
      return;
    }
    grid.innerHTML = favorites.map(byId).filter(Boolean).map(cardMarkup).join("");
    document.querySelector("#empty-favorites").hidden = grid.childElementCount > 0;
    syncCounts();
  }

  function renderCart() {
    cart = read(cartKey, {});
    const selected = Object.entries(cart).map(([id, qty]) => ({ item: byId(id), qty: Number(qty) })).filter((row) => row.item && Number.isInteger(row.qty) && row.qty > 0);
    const totalItems = selected.reduce((sum, row) => sum + row.qty, 0);
    syncCounts();
    const layout = document.querySelector("#cart-layout");
    const empty = document.querySelector("#cart-empty");
    if (!layout || !empty) return;
    document.querySelector("#cart-items").innerHTML = selected.map(({ item, qty }) => `<article class="cart-item"><a class="cart-item__image" href="annonce.html?id=${item.id}"><img src="${item.image}" alt="${item.alt}" loading="lazy"></a><div class="cart-item__details"><p class="product-card__category">${item.category} · ${item.location}</p><h3><a href="annonce.html?id=${item.id}">${item.title}</a></h3><span class="cart-item__condition">${item.condition}</span><div class="cart-item__controls"><div class="quantity-control"><button type="button" data-quantity-change="-1" data-item-id="${item.id}" aria-label="Retirer une unité de ${item.title}">−</button><span>${qty}</span><button type="button" data-quantity-change="1" data-item-id="${item.id}" aria-label="Ajouter une unité de ${item.title}">+</button></div><button type="button" class="cart-item__remove" data-cart-remove="${item.id}">Retirer</button></div></div><strong class="cart-item__price">${money(item.price * qty)}</strong></article>`).join("");
    const subtotal = selected.reduce((sum, row) => sum + row.item.price * row.qty, 0);
    const shipping = subtotal === 0 || subtotal >= 250 ? 0 : 8;
    document.querySelector("#cart-item-count").textContent = `${totalItems} article${totalItems === 1 ? "" : "s"}`;
    document.querySelector("#cart-subtotal").textContent = money(subtotal);
    document.querySelector("#cart-shipping").textContent = shipping ? money(shipping) : "Offerte";
    document.querySelector("#cart-total").textContent = money(subtotal + shipping);
    layout.hidden = totalItems === 0;
    empty.hidden = totalItems > 0;
  }

  function addCart(id) {
    if (!byId(id)) return;
    cart = read(cartKey, {});
    cart[id] = (Number(cart[id]) || 0) + 1;
    write(cartKey, cart);
    renderCart();
    const status = document.querySelector("#cart-live-status");
    if (status) status.textContent = `${byId(id).title} ajouté au panier.`;
  }

  // Theme and mobile navigation
  let savedTheme = null;
  try { savedTheme = localStorage.getItem(themeKey); } catch { /* Use the light theme when storage is unavailable. */ }
  if (savedTheme === "dark" || savedTheme === "light") document.documentElement.dataset.theme = savedTheme;
  const themeButton = document.querySelector(".theme-toggle");
  if (themeButton) {
    const updateThemeLabel = () => { const dark = document.documentElement.dataset.theme === "dark"; themeButton.setAttribute("aria-label", dark ? "Activer le mode clair" : "Activer le mode sombre"); themeButton.querySelector("span").textContent = dark ? "☀" : "☾"; };
    updateThemeLabel();
    themeButton.addEventListener("click", () => { const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = next; try { localStorage.setItem(themeKey, next); } catch { /* Theme remains active for this page. */ } updateThemeLabel(); });
  }
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".site-nav");
  menuButton?.addEventListener("click", () => { const open = menuButton.getAttribute("aria-expanded") === "true"; menuButton.setAttribute("aria-expanded", String(!open)); menuButton.querySelector(".sr-only").textContent = open ? "Ouvrir le menu" : "Fermer le menu"; navigation.classList.toggle("is-open", !open); });

  // Add-to-cart controls on static listing cards
  document.querySelectorAll(".product-card").forEach((card) => {
    const link = card.querySelector('a[href^="annonce.html?id="]');
    const id = link && new URL(link.href).searchParams.get("id");
    const item = byId(id);
    const body = card.querySelector(".product-card__body");
    if (item && body && !body.querySelector("[data-cart-add]")) {
      const button = document.createElement("button"); button.type = "button"; button.className = "cart-add-button"; button.dataset.cartAdd = id; button.textContent = "Ajouter au panier"; body.append(button);
    }
  });

  // Render saved favorites before syncing heart states.
  renderFavorites();

  // Product detail selected by the query string.
  const detail = document.querySelector(".detail-info");
  const selectedDetail = byId(new URLSearchParams(location.search).get("id"));
  if (detail && selectedDetail) {
    detail.querySelector(".eyebrow").innerHTML = `${selectedDetail.category.toLocaleUpperCase("fr")} <span>·</span> ${selectedDetail.detail.toLocaleUpperCase("fr")}`;
    detail.querySelector("h1").textContent = selectedDetail.title;
    detail.querySelector(".detail-info__price").textContent = money(selectedDetail.price);
    detail.querySelector(".detail-info__facts").innerHTML = `<span class="badge badge--condition">${selectedDetail.condition}</span><span>${selectedDetail.size}</span><span>Annonce de démonstration</span>`;
    detail.querySelector(".detail-info__description").textContent = selectedDetail.description;
    detail.querySelector(".seller-card strong").textContent = selectedDetail.seller;
    detail.querySelector(".seller-card div span").textContent = `Membre de démonstration · ${selectedDetail.location}`;
    const image = document.querySelector(".detail-gallery__main img"); image.src = selectedDetail.image.replace("w=700", "w=1200"); image.alt = selectedDetail.alt; image.style.objectPosition = selectedDetail.imagePosition || "center";
    const thumbnails = document.querySelector(".detail-gallery__thumbs");
    if (selectedDetail.galleryImages?.length) {
      thumbnails.innerHTML = selectedDetail.galleryImages.map((src, index) => `<img src="${src}" alt="${selectedDetail.alt} — photo ${index + 1}" loading="lazy">`).join("");
      thumbnails.hidden = false;
    } else {
      thumbnails.hidden = selectedDetail.id !== "veste-jean";
    }
    detail.querySelector(".detail-favorite").dataset.favorite = selectedDetail.id;
    detail.querySelector(".detail-add-cart").dataset.cartAdd = selectedDetail.id;
    const contact = detail.querySelector("a.button--primary"); contact.href = `mailto:contact@example.invalid?subject=${encodeURIComponent(`Intéressé·e par ${selectedDetail.title}`)}`;
    document.title = `${selectedDetail.title} — FORSA`;
  }

  // Catalog search, category and price sorting
  const catalog = document.querySelector("#product-grid");
  if (catalog) {
    const cards = [...catalog.querySelectorAll(".product-card")];
    const search = document.querySelector("#catalog-search");
    const category = document.querySelector("#category-filter");
    const sort = document.querySelector("#sort-filter");
    const apply = () => {
      const query = search.value.trim().toLocaleLowerCase("fr");
      const visible = cards.filter((card) => { const matches = (category.value === "all" || card.dataset.category === category.value) && card.dataset.name.includes(query); card.hidden = !matches; return matches; });
      visible.sort((a,b) => sort.value === "price-up" ? Number(a.dataset.price)-Number(b.dataset.price) : sort.value === "price-down" ? Number(b.dataset.price)-Number(a.dataset.price) : cards.indexOf(a)-cards.indexOf(b)).forEach((card) => catalog.append(card));
      document.querySelector("#results-count").textContent = `${visible.length} annonce${visible.length === 1 ? "" : "s"} à découvrir`;
      document.querySelector("#empty-state").hidden = visible.length > 0;
    };
    [search, category, sort].forEach((control) => control.addEventListener("input", apply));
    const params = new URLSearchParams(location.search); if (params.has("q")) search.value = params.get("q");
    if ([...category.options].some((option) => option.value === params.get("categorie"))) category.value = params.get("categorie");
    apply();
  }

  document.addEventListener("click", (event) => {
    const favButton = event.target.closest("[data-favorite]");
    if (favButton) { favorites = read(favoriteKey, []); const id = favButton.dataset.favorite; favorites = favorites.includes(id) ? favorites.filter((value) => value !== id) : [...favorites, id]; write(favoriteKey, favorites); renderFavorites(); }
    const addButton = event.target.closest("[data-cart-add]"); if (addButton) addCart(addButton.dataset.cartAdd);
    const change = event.target.closest("[data-quantity-change]");
    if (change) { cart = read(cartKey, {}); const id = change.dataset.itemId; const next = (Number(cart[id]) || 0) + Number(change.dataset.quantityChange); if (next <= 0) delete cart[id]; else cart[id] = next; write(cartKey, cart); renderCart(); }
    const remove = event.target.closest("[data-cart-remove]");
    if (remove) { cart = read(cartKey, {}); delete cart[remove.dataset.cartRemove]; write(cartKey, cart); renderCart(); }
    if (event.target.closest(".site-nav a")) { menuButton?.setAttribute("aria-expanded", "false"); navigation?.classList.remove("is-open"); }
  });

  const listingForm = document.querySelector("#listing-form");
  if (listingForm) {
    const status = document.querySelector("#form-status");
    const photoInput = listingForm.querySelector("#photo");
    const validatePhoto = () => { const file = photoInput?.files?.[0]; photoInput?.setCustomValidity(file && file.size > 5 * 1024 * 1024 ? "La photo doit peser 5 Mo maximum." : ""); };
    photoInput?.addEventListener("change", validatePhoto);
    listingForm.querySelector("button[type='button']")?.addEventListener("click", () => { validatePhoto(); if (!listingForm.reportValidity()) { status.textContent = "Vérifie les champs indiqués avant de continuer."; return; } status.textContent = `Belle idée ! « ${new FormData(listingForm).get("title").trim()} » est prête à être prévisualisée. Cette démo ne publie pas l'annonce.`; status.focus(); });
  }

  const checkout = document.querySelector("#checkout-form");
  checkout?.querySelector("button[type='button']")?.addEventListener("click", () => { if (!checkout.reportValidity()) return; write(cartKey, {}); cart = {}; renderCart(); document.querySelector("#cart-layout").hidden = true; document.querySelector("#cart-empty").hidden = true; document.querySelector("#order-success").hidden = false; document.querySelector("#order-success h2").focus(); });

  const status = document.createElement("p"); status.id = "cart-live-status"; status.className = "sr-only"; status.setAttribute("role", "status"); status.setAttribute("aria-live", "polite"); document.body.append(status);
  syncCounts(); renderCart();
  window.addEventListener("storage", () => { favorites = read(favoriteKey, []); cart = read(cartKey, {}); renderFavorites(); renderCart(); });
})();
