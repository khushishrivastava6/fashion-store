// Available Fashion Options showcase (T-Shirts, Sun Glasses, Shirts, Shoes, Pants, Perfumes).
import { FASHION_OPTIONS } from "../data/categories.js";
import { renderGarmentSvg } from "./artwork.js";
import { escapeHtml } from "../utils/dom.js";

export function renderFashionOptions(onSelectCategory) {
  const grid = document.getElementById("optionsGrid");
  if (!grid) return;

  grid.innerHTML = FASHION_OPTIONS.map(option => `
    <button class="option-card" type="button" data-category="${escapeHtml(option.category)}">
      <div class="option-art">
        ${renderGarmentSvg(option.icon, option.color)}
      </div>
      <strong>${escapeHtml(option.label)}</strong>
      <small>${escapeHtml(option.subtitle)}</small>
    </button>
  `).join("");

  grid.addEventListener("click", event => {
    const btn = event.target.closest("button[data-category]");
    if (!btn) return;
    onSelectCategory(btn.dataset.category);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  });
}
