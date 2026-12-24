// Product catalog grid, filter chips, pagination, and card interactions.
import { CATEGORY_LABELS } from "../data/categories.js";
import { renderGarmentSvg } from "./artwork.js";
import { escapeHtml } from "../utils/dom.js";
import { formatCurrency, formatStars, getDiscountPercent } from "../utils/format.js";

export function renderCategoryPills(activeCategory, onSelect) {
  const host = document.getElementById("categoryPills");
  if (!host) return;
  host.innerHTML = Object.entries(CATEGORY_LABELS).map(([key, label]) => `
    <button class="pill-btn ${key === activeCategory ? "active" : ""}" data-cat="${escapeHtml(key)}" type="button">
      ${escapeHtml(label)}
    </button>
  `).join("");
  host.onclick = event => {
    const btn = event.target.closest("button[data-cat]");
    if (btn) onSelect(btn.dataset.cat);
  };
}

export function renderActiveChips(filters, onRemoveFilter, onClearAll) {
  const bar = document.getElementById("activeFilters");
  if (!bar) return;

  const chips = [];
  if (filters.category && filters.category !== "all") {
    chips.push({ key: "category", label: CATEGORY_LABELS[filters.category] || filters.category });
  }
  if (filters.size) chips.push({ key: "size", label: `Size: ${filters.size}` });
  if (filters.maxPrice < 150) chips.push({ key: "maxPrice", label: `Under $${filters.maxPrice}` });
  if (filters.saleOnly) chips.push({ key: "saleOnly", label: "On Sale" });
  if (filters.newOnly) chips.push({ key: "newOnly", label: "New Arrivals" });
  if (filters.query) chips.push({ key: "query", label: `“${filters.query}”` });

  if (!chips.length) {
    bar.innerHTML = "";
    bar.classList.add("hidden");
    return;
  }

  bar.classList.remove("hidden");
  bar.innerHTML =
    chips.map(chip => `
      <button class="filter-chip" type="button" data-clear="${escapeHtml(chip.key)}">
        ${escapeHtml(chip.label)} <span aria-hidden="true">×</span>
      </button>
    `).join("") +
    `<button class="filter-chip clear-all" type="button" data-clear="ALL">Clear all</button>`;

  bar.onclick = event => {
    const btn = event.target.closest("button[data-clear]");
    if (!btn) return;
    if (btn.dataset.clear === "ALL") onClearAll();
    else onRemoveFilter(btn.dataset.clear);
  };
}

export function renderProductGrid({
  products,
  visibleCount,
  wishlistIds,
  selectedColors,
  onColorSelect,
  onToggleWishlist,
  onQuickAdd,
  onQuickView,
  onLoadMore
}) {
  const grid = document.getElementById("productGrid");
  const countEl = document.getElementById("catalogCount");
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  if (!grid) return;

  if (countEl) {
    countEl.textContent = `${products.length} style${products.length === 1 ? "" : "s"}`;
  }

  if (!products.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <strong>No styles match your filters</strong>
        <p class="muted">Try broadening your search, increasing the price range, or clearing filters.</p>
      </div>`;
    if (loadMoreBtn) loadMoreBtn.classList.add("hidden");
    return;
  }

  const slice = products.slice(0, visibleCount);
  grid.innerHTML = slice.map(product => {
    const activeColorIdx = selectedColors[product.id] || 0;
    const color = product.colors[activeColorIdx] || product.colors[0];
    const discount = getDiscountPercent(product.price, product.compareAtPrice);
    const saved = wishlistIds.includes(product.id);
    const defaultSize = product.sizes.includes("M") ? "M" : product.sizes[0];

    return `
      <article class="product-card" data-product-id="${escapeHtml(product.id)}">
        <div class="product-media">
          <div class="card-badges">
            ${discount > 0 ? `<span class="tag tag-sale">-${discount}%</span>` : ""}
            ${product.badge && discount === 0 ? `<span class="tag">${escapeHtml(product.badge)}</span>` : ""}
          </div>
          <button class="wish-btn ${saved ? "is-saved" : ""}" type="button"
                  data-action="wish" data-id="${escapeHtml(product.id)}"
                  aria-label="${saved ? "Remove from wishlist" : "Add to wishlist"}"
                  aria-pressed="${saved}">${saved ? "♥" : "♡"}</button>
          <button class="media-trigger" type="button" data-action="view" data-id="${escapeHtml(product.id)}" aria-label="Quick view ${escapeHtml(product.name)}">
            ${renderGarmentSvg(product.silhouette, color.hex)}
          </button>
          <button class="quick-add-btn" type="button" data-action="add" data-id="${escapeHtml(product.id)}" data-size="${escapeHtml(defaultSize)}">
            ＋ Quick Add (${escapeHtml(defaultSize)})
          </button>
        </div>
        <div class="product-body">
          <div class="swatch-row" aria-label="Color options">
            ${product.colors.map((c, idx) => `
              <button class="swatch-dot ${idx === activeColorIdx ? "active" : ""}"
                      type="button"
                      style="background:${escapeHtml(c.hex)}"
                      data-action="swatch"
                      data-id="${escapeHtml(product.id)}"
                      data-idx="${idx}"
                      aria-label="${escapeHtml(c.name)}"
                      title="${escapeHtml(c.name)}"></button>
            `).join("")}
          </div>
          <h3 class="product-title">
            <button class="title-link" type="button" data-action="view" data-id="${escapeHtml(product.id)}">
              ${escapeHtml(product.name)}
            </button>
          </h3>
          <div class="product-meta">
            <span class="stars" aria-label="Rated ${product.rating} out of 5">${formatStars(product.rating)}</span>
            <small class="muted">(${product.reviewCount})</small>
          </div>
          <div class="price-row">
            <strong>${formatCurrency(product.price)}</strong>
            ${product.compareAtPrice ? `<s class="compare-price">${formatCurrency(product.compareAtPrice)}</s>` : ""}
          </div>
        </div>
      </article>`;
  }).join("");

  if (loadMoreBtn) {
    loadMoreBtn.classList.toggle("hidden", products.length <= visibleCount);
    loadMoreBtn.textContent = `Show more (${products.length - slice.length} remaining)`;
    loadMoreBtn.onclick = onLoadMore;
  }

  grid.onclick = event => {
    const btn = event.target.closest("button[data-action]");
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === "swatch") onColorSelect(id, Number(btn.dataset.idx));
    else if (action === "wish") onToggleWishlist(id);
    else if (action === "add") onQuickAdd(id, btn.dataset.size);
    else if (action === "view") onQuickView(id, btn);
  };
}
