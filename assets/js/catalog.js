const grid = document.querySelector("#product-grid");
if (grid) {
  const cards = [...grid.querySelectorAll(".product-card")];
  const search = document.querySelector("#catalog-search");
  const category = document.querySelector("#category-filter");
  const sort = document.querySelector("#sort-filter");
  const count = document.querySelector("#results-count");
  const empty = document.querySelector("#empty-state");

  const applyFilters = () => {
    const query = search.value.trim().toLocaleLowerCase("fr");
    const selectedCategory = category.value;
    const visible = cards.filter((card) => {
      const matchesCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;
      const matchesQuery = card.dataset.name.includes(query);
      card.hidden = !matchesCategory || !matchesQuery;
      return !card.hidden;
    });
    const direction = sort.value;
    visible.sort((a, b) => {
      if (direction === "price-up") return Number(a.dataset.price) - Number(b.dataset.price);
      if (direction === "price-down") return Number(b.dataset.price) - Number(a.dataset.price);
      return cards.indexOf(a) - cards.indexOf(b);
    }).forEach((card) => grid.append(card));
    count.textContent = `${visible.length} annonce${visible.length > 1 ? "s" : ""} à découvrir`;
    empty.hidden = visible.length > 0;
  };

  search.addEventListener("input", applyFilters);
  [category, sort].forEach((control) => control.addEventListener("change", applyFilters));
  const params = new URLSearchParams(window.location.search);
  if (params.has("q")) search.value = params.get("q");
  const categoryParam = params.get("categorie");
  if ([...category.options].some((option) => option.value === categoryParam)) category.value = categoryParam;
  applyFilters();
}
